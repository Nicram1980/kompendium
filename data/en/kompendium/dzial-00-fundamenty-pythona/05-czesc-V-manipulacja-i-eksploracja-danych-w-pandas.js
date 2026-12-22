// EN — nakładka na data/kompendium/dzial-00-fundamenty-pythona/05-czesc-V-manipulacja-i-eksploracja-danych-w-pandas.js
// Tylko pola po angielsku; null = zostaw polskie (np. kod na przycisku). Kontrola: _dev/narzedzia/en/spojnosc.py
Object.assign(window.EN_NAKLADKI = window.EN_NAKLADKI || {}, {
 "lex-pd-braki": {
  "title": "Missing data"
 },
 "obsluga-brakow-danych": {
  "title": "Missing data (NaN)",
  "intro": "<p>First find the gaps, then decide: drop them or fill them in — and with what.</p>"
 },
 "metoda-obsluga-brakow-danych-2": {
  "nazwa": "fillna(value)",
  "regula": "fillna(value) puts the given value (0, the median, \"unknown\"…) into the empty cells instead of dropping rows.",
  "sens": "In the example the gaps got the median, 30. Filling keeps every row — usually you pick the median for numbers and the most frequent value or \"unknown\" for text.",
  "na_tabeli": "df[\"price\"] = df[\"price\"].fillna(df[\"price\"].median())",
  "opis": "<ul><li>value — a constant (0, \"unknown\") or a statistic (<code>col.median()</code>, <code>col.mode()[0]</code>)</li><li>a dictionary <code>{\"age\": 30, \"city\": \"unknown\"}</code> — a different fill value for each column</li><li><code>inplace=True</code> — changes the data in place and returns None (safer: <code>s = s.fillna(…)</code>)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "fill value and assignment",
     "opcje": [
      [
       "median"
      ],
      [
       "mean"
      ],
      null,
      [
       "no assignment"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _m0, _m1 = wiek.mean(), wynik.mean()\n    _o = f'Mean before: {_m0:.1f}, after filling: {_m1:.1f}. '\n    if (wynik == 0).any() and not (wiek == 0).any(): _o += '<span class=\"zle\">Filling with 0 pulled the mean down</span> — a missing age is not 0 years.'\n    elif abs(_m1 - _m0) <= 0.05: _o += 'The mean did not move — the fill value was the mean itself.'\n    else: _o += f'The mean moved towards the median ({wiek.median():.0f}) — one large value (70) pulls the mean up, the median is robust to it.'\n    _o += f' Spread (std): {wiek.std():.1f} → {wynik.std():.1f} — ' + ('<span class=\"zle\">filling with a single value artificially shrinks it</span>.' if wynik.std() < wiek.std() else 'distorted too.')\n    if 'wynik = wiek\\n' in '''{ZAPIS}\\n''' and wynik.isna().any(): _o = '<span class=\"zle\">wiek still has gaps</span> — fillna returns a NEW series; without <code>wiek = wiek.fillna(…)</code> the result is lost.'\n    _rys = {'tabele': [_tab(pd.DataFrame({'before': wiek, 'after': wynik}), 'wiek')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "zero instead of a gap",
     "uwaga": "<code>fillna(0)</code>: the mean age drops from 40 to 24 — two \"zero-year-olds\" in the survey."
    },
    {
     "etykieta": "no assignment",
     "uwaga": "<code>wiek.fillna(…)</code> on its own changes nothing — fillna returns a NEW series, you have to assign it."
    },
    {
     "etykieta": "spread shrinks",
     "uwaga": "Filling with the mean keeps the mean (40), but std drops from 26.5 to 18.7 — the data look more alike than they are."
    }
   ]
  },
  "dalej": [
   [
    null,
    "dropna"
   ],
   [
    null,
    "ffill / bfill"
   ],
   [
    null,
    "interpolate"
   ],
   [
    null,
    "fillna with the group median (transform)"
   ],
   [
    null,
    ".median()"
   ],
   [
    null,
    "why data go missing (MCAR, MAR, MNAR)"
   ]
  ],
  "_nazwy": {
   "wiek": "age",
   "wynik": "result"
  }
 },
 "lex-czesc-v-manipulacja-i-eksploracja-danych-w-pandas": {
  "title": "pandas"
 },
 "lex-pd-tworzenie": {
  "title": "Creating"
 },
 "lex-pd-wczytywanie": {
  "title": "Reading and writing"
 },
 "lex-pd-podglad": {
  "title": "Preview and structure"
 },
 "lex-pd-wybor": {
  "title": "Selecting rows and columns"
 },
 "lex-pd-duplikaty": {
  "title": "Duplicates and unique values"
 },
 "lex-pd-typy": {
  "title": "Data types"
 },
 "lex-pd-kolumny": {
  "title": "New columns and transformations"
 },
 "lex-pd-tekst": {
  "title": "Text (.str)"
 },
 "lex-pd-daty": {
  "title": "Dates (.dt)"
 },
 "lex-pd-sortowanie": {
  "title": "Sorting and ranking"
 },
 "lex-pd-statystyki": {
  "title": "Statistics"
 },
 "lex-pd-groupby": {
  "title": "Grouping (groupby)"
 },
 "lex-pd-ksztalt": {
  "title": "Shape and joining"
 },
 "lex-pd-czas": {
  "title": "Changes over time"
 },
 "metoda-audyt-jakosci-danych-1": {
  "_nazwy": {
   "ankieta": "survey",
   "imie": "name",
   "wiek": "age",
   "miasto": "city",
   "brak": "missing"
  },
  "nazwa": "isna()  /  isnull()",
  "regula": "isna() marks empty cells (NaN / None) as True; with .sum() it tells you how many gaps each column has.",
  "sens": "Read the result as a list of problems: in the example age has 2 gaps and city has 1. The next step is a decision — drop them (<code>dropna</code>) or fill them in (<code>fillna</code>).",
  "na_tabeli": "df.isna().sum()",
  "opis": "<p><code>.sum()</code> — gaps per column; <code>.mean()</code> — share of gaps; <code>.sum().sum()</code> — all of them; <code>isnull()</code> is the same thing.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "cities 2–4"
    },
    {
     "etykieta": "counting"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _ukr = int(((ankieta == '') | (ankieta == 'brak')).sum().sum())\n    if '==' in '''{W}''': _o = '<span class=\"zle\">== np.nan always gives False</span> — NaN is not equal to anything, not even itself. Only <code>isna()</code> checks for gaps.'\n    elif 'mean' in '''{W}''': _o = 'mean() of True/False = the SHARE of gaps: 0.4 → 40% empty in the age column.'\n    else: _o = 'Number of gaps in each column (True counts as 1).'\n    if _ukr: _o += f' <span class=\"zle\">Hidden gaps: {_ukr}</span> — an empty string \"\" and the word \"missing\" are ordinary values for pandas. Replace them: <code>replace([\"\", \"brak\"], np.nan)</code>.'\n    _rys = {'tabele': [_tab(ankieta, 'survey (NaN in red)')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "an empty string is not a gap",
     "uwaga": "The cities \"\" and \"missing\" are not counted: isna().sum() for city = 1, although 3 are really missing."
    },
    {
     "etykieta": "== np.nan",
     "uwaga": "<code>survey[\"age\"] == np.nan</code> → all False, although there are two gaps. For gaps use only <code>isna()</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "notna()"
   ],
   [
    null,
    "dropna"
   ],
   [
    null,
    "fillna"
   ],
   [
    null,
    "replace(\"missing\", np.nan)"
   ],
   [
    null,
    "missing data"
   ]
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-26": {
  "_nazwy": {
   "ankieta": "survey",
   "imie": "name",
   "wiek": "age",
   "miasto": "city",
   "brak": "missing",
   "wynik": "result"
  },
  "nazwa": "series.notna()",
  "regula": "notna() marks as True the cells where a value IS present — the opposite of isna(); useful for filtering.",
  "na_tabeli": "df[df[\"price\"].notna()]",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "column",
     "opcje": [
      [
       "age"
      ],
      [
       "city"
      ]
     ]
    },
    {
     "etykieta": "show",
     "opcje": [
      [
       "rows"
      ],
      [
       "~ (reversed)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _k = '{K}'\n    _o = ('The ~ sign reverses the mask: the rows WITHOUT a value stay — ' + ', '.join(wynik['imie']) + '.') if '{NEG}' else f'Filled in column {_k}: {int(ankieta[_k].notna().sum())} of 5; the filter keeps ' + ', '.join(wynik['imie']) + '.'\n    if _k == 'miasto' and not '{NEG}': _o = f'<span class=\"zle\">notna() treats \"\" and \"missing\" as VALUES</span> — kept: ' + ', '.join(wynik['imie']) + ', although Jan and Piotr gave no city.'\n    _rys = {'tabele': [_tab(ankieta, 'survey (crossed out = dropped)', skresl=[i for i in range(5) if i not in wynik.index])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "hidden gaps",
     "uwaga": "In the city column <code>notna()</code> lets \"\" and \"missing\" through — 4 people stay instead of 2."
    },
    {
     "etykieta": "~ notna = isna",
     "uwaga": "<code>~survey[\"age\"].notna()</code> is the same as <code>isna()</code> — Jan and Piotr stay (no age)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "isna()"
   ],
   [
    null,
    "dropna(subset=…)"
   ],
   [
    null,
    "df[mask]"
   ]
  ],
  "sens": "Use it when a calculation needs only rows with that column filled in. The sum <code>df[\"price\"].notna().sum()</code> tells you how many values there really are."
 },
 "metoda-obsluga-brakow-danych-1": {
  "_nazwy": {
   "dane": "data",
   "wiek": "age",
   "miasto": "city",
   "wynik": "result"
  },
  "nazwa": "dropna()",
  "regula": "dropna() removes rows (or columns) with gaps; the parameters say in which columns and how many gaps count.",
  "sens": "Dropping is simple but costly: in the example only 2 of 5 rows are left. When there are many gaps, it is better to fill them in.",
  "na_tabeli": "df = df.dropna(subset=[\"price\"])",
  "opis": "<ul><li><code>subset=[…]</code> — gaps counted only in these columns</li><li><code>how=\"all\"</code> — only completely empty rows</li><li><code>thresh=n</code> — keep a row with at least n values</li><li><code>axis=1</code> — remove columns</li><li><code>inplace=True</code> — changes the frame in place and returns None (safer: <code>df = df.dropna()</code>)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "parameter",
     "opcje": [
      [
       "(none)"
      ]
     ]
    },
    {
     "etykieta": "age in row 3"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _A = '''{A}'''\n    _sk = [p for p, e in enumerate(dane.index) if e not in wynik.index] if 'axis' not in _A else []\n    _wyr = [k for k in dane.columns if k not in wynik.columns] if 'axis' in _A else []\n    _o = {'': 'Without parameters it removes a row with <b>any</b> gap.', 'how=\"all\"': '<code>how=\"all\"</code>: removes only COMPLETELY empty rows.', 'thresh=2': '<code>thresh=2</code>: rows with at least 2 values stay.', 'subset=[\"wiek\"]': 'Gaps counted <b>only</b> in the age column.', 'axis=1': '<code>axis=1</code>: removes COLUMNS with a gap (outlined).'}[_A]\n    _o += f' Rows left: <b>{len(wynik)}</b> of {len(dane)}, columns: <b>{wynik.shape[1]}</b>.'\n    if len(wynik) == 0: _o = '<span class=\"zle\">Zero rows!</span> Gaps in DIFFERENT columns add up — every row has a hole somewhere, so dropna() throws everything out.'\n    _rys = {'tabele': [_tab(dane, 'data (crossed out = removed)', skresl=_sk, wyroznij=_wyr)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "gaps add up",
     "uwaga": "One more gap in age (row 3) and <code>dropna()</code> keeps only 1 of 5 rows — gaps in DIFFERENT columns add up. Always check <code>len</code> before and after."
    },
    {
     "etykieta": "axis=1",
     "uwaga": "<code>axis=1</code> throws out every column with even one gap — here all three."
    },
    {
     "etykieta": "holes in numbering",
     "uwaga": "<code>dropna(subset=[\"age\"])</code> keeps labels 0, 2, 3 — with a hole after 1. New numbering: <code>reset_index(drop=True)</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "fillna"
   ],
   [
    null,
    "isna().sum()"
   ],
   [
    null,
    "reset_index(drop=True)"
   ],
   [
    null,
    "drop"
   ]
  ]
 },
 "metoda-obsluga-brakow-danych-5": {
  "_nazwy": {
   "dane": "data",
   "sklep": "shop",
   "cena": "price",
   "wynik": "result"
  },
  "nazwa": "ffill()  /  bfill()",
  "regula": "ffill fills a gap with the last known value (downwards), bfill — with the nearest next one (upwards).",
  "sens": "It fits data over time where a value lasts until it changes (a price, stock level) — in the example the gap at the end of shop B gets the last price, 5.0.",
  "na_tabeli": "df[\"price\"] = df.groupby(\"city\")[\"price\"].ffill()",
  "opis": "<p><code>limit=n</code> — fill at most n gaps in a row. The data must be sorted by time.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "first price",
     "opcje": [
      null,
      [
       "missing"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _ile = int(wynik.isna().sum())\n    _o = '<code>ffill</code>: a gap gets the last KNOWN value from above.' if 'ffill' in '''{F}''' else '<code>bfill</code>: a gap gets the nearest value from below.'\n    if 'groupby' in '''{F}''': _o = 'In groups: the price of shop A does not pass to the first row of shop B — NaN stays there (B has no earlier price).'\n    elif _ile: _o += f' <span class=\"zle\">{_ile} × NaN left</span> — ' + ('at the very start there is nothing to fill with.' if 'ffill' in '''{F}''' else 'at the end there is no next value.')\n    if 'groupby' not in '''{F}''' and dane['sklep'].nunique() > 1 and 'ffill' in '''{F}''' and pd.isna(dane['cena'].iloc[2]) and wynik.iloc[2] == dane['cena'].iloc[1 if not pd.isna(dane['cena'].iloc[1]) else 0]:\n        _o = '<span class=\"zle\">The price of shop A \"leaked\" into shop B</span> (row 2). With several groups: <code>dane.groupby(\"sklep\")[\"cena\"].ffill()</code>.'\n    _rys = {'tabele': [_tab(dane.assign(wynik=wynik), 'price → result', wyroznij=['wynik'])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "leak between groups",
     "uwaga": "A plain <code>ffill()</code> puts the price from shop A (4.5) into the first row of shop B. Fill within groups: <code>groupby(\"shop\")[\"price\"].ffill()</code>."
    },
    {
     "etykieta": "gap at the start",
     "uwaga": "<code>ffill</code> has nothing to fill the first gap with — NaN stays."
    },
    {
     "etykieta": "bfill at the end",
     "uwaga": "<code>bfill</code> will not fill the last row — there is nothing below."
    }
   ]
  },
  "dalej": [
   [
    null,
    "interpolate"
   ],
   [
    null,
    "fillna"
   ],
   [
    null,
    "groupby"
   ],
   [
    null,
    "sort_values (by time first)"
   ]
  ]
 },
 "metoda-obsluga-brakow-danych-6": {
  "_nazwy": {
   "temperatury": "temperatures",
   "wynik": "result"
  },
  "nazwa": ".interpolate()",
  "regula": ".interpolate() guesses missing values \"along a straight line\" between known neighbours — e.g. 10, ?, ?, 40 → 10, 20, 30, 40.",
  "na_tabeli": "df[\"price\"] = df[\"price\"].interpolate()",
  "opis": "<p><code>method=\"time\"</code> — with a date index it takes uneven gaps in time into account; <code>limit=n</code> — at most n gaps in a row; <code>limit_direction</code> — which way to fill.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "first reading",
     "opcje": [
      null,
      [
       "missing"
      ]
     ]
    },
    {
     "etykieta": "last reading",
     "opcje": [
      null,
      [
       "missing"
      ]
     ]
    },
    {
     "etykieta": "parameter"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _x = list(range(len(temperatury)))\n    _z = [[i, float(v)] for i, v in zip(_x, temperatury) if not pd.isna(v)]\n    _w = [[i, float(v)] for i, v in zip(_x, wynik) if not pd.isna(v)]\n    _o = 'Gaps filled along a straight line between neighbours.'\n    if pd.isna(wynik.iloc[0]): _o += ' <span class=\"zle\">A gap at the start stays NaN</span> — there is no left neighbour.'\n    if pd.isna(temperatury.iloc[-1]): _o += ' <span class=\"zle\">A gap at the end got the last known value</span> — that is not a \"line\", just a copy.'\n    _rys = {'punkty': _z, 'linie': [{'xy': _w, 'kolor': '#2d6a8f', 'etykieta': 'interpolate'}], 'osie': {'x': 'hour (position)', 'y': 'temperatures'}, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "gap at the end",
     "uwaga": "The last gap has no right neighbour — interpolate puts the last known value (16.0) there, not the trend."
    },
    {
     "etykieta": "gap at the start",
     "uwaga": "The first gap stays NaN. <code>limit_direction=\"both\"</code> fills it with a copy of the first known value."
    },
    {
     "etykieta": "limit=1",
     "uwaga": "<code>limit=1</code> fills only the first of two gaps in a row — the second stays NaN."
    }
   ]
  },
  "dalej": [
   [
    null,
    "ffill / bfill"
   ],
   [
    null,
    "fillna"
   ],
   [
    null,
    "reindex (missing days)"
   ],
   [
    null,
    "time series"
   ]
  ]
 },
 "tworzenie-ramek-danych-dataframe": {
  "title": "DataFrame and Series",
  "intro": "<p>A DataFrame is a table (rows × columns), a Series — one column with labels.</p>"
 },
 "metoda-tworzenie-ramek-danych-dataframe-1": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "waga": "weight",
   "chleb": "bread",
   "mleko": "milk",
   "ser": "cheese"
  },
  "nazwa": "pd.DataFrame(dict_of_columns)",
  "regula": "pd.DataFrame from a dictionary builds a table column by column: the key is the column name, the list — its values from top to bottom.",
  "na_tabeli": "df = pd.DataFrame({\"city\": cities, \"price\": prices})",
  "opis": "<p><code>index=[…]</code> — your own row labels instead of 0, 1, 2; <code>columns=[…]</code> — which columns and in what order.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "prices",
     "opcje": [
      [
       "3 prices"
      ],
      [
       "2 prices"
      ]
     ]
    },
    {
     "opcje": [
      [
       "—"
      ]
     ]
    },
    {
     "opcje": [
      [
       "—"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _b = _blad\n    if 'same length' in _b: _t = 'the lists in the dictionary have different lengths (3 products, 2 prices) — every column must have the same number of values.'\n    elif 'match length of index' in _b: _t = 'your own <code>index</code> has a different length than the columns — there must be as many labels as rows.'\n    else: _t = _b\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _pust = [k for k in df.columns if df[k].isna().all()]\n    _o = f'Table {df.shape[0]} × {df.shape[1]}: dictionary keys → column names, lists → values from the top. Rows ' + ('have your labels (index).' if '{I}' else 'are numbered automatically: 0, 1, 2.')\n    if _pust: _o = f'<span class=\"zle\">Column {_pust[0]!r} is completely empty (NaN)</span> — <code>columns=</code> PICKS columns from the dictionary; a name that is not in it is not reported as an error.'\n    elif '{K}': _o = '<code>columns=</code> picks columns from the dictionary and sets their order: ' + ', '.join(df.columns) + '.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "different lengths",
     "uwaga": "3 products and 2 prices → ValueError: All arrays must be of the same length. Every list in the dictionary must have the same number of elements."
    },
    {
     "etykieta": "columns with an unknown name",
     "uwaga": "<code>columns=[\"price\", \"weight\"]</code>: weight is not in the dictionary, but there is no error — an empty NaN column appears, and \"product\" disappears."
    },
    {
     "etykieta": "index too short",
     "uwaga": "2 labels for 3 rows → ValueError: Length of values (3) does not match length of index (2)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "from a list of dicts"
   ],
   [
    null,
    "pd.Series"
   ],
   [
    null,
    "pd.read_csv"
   ],
   [
    null,
    "index / columns"
   ],
   [
    null,
    "DataFrame"
   ]
  ]
 },
 "metoda-tworzenie-ramek-danych-dataframe-2": {
  "_nazwy": {
   "paragony": "receipts",
   "sklep": "shop",
   "kwota": "amount",
   "Kwota": "Amount"
  },
  "nazwa": "pd.DataFrame(list_of_dicts)",
  "regula": "pd.DataFrame from a list of dictionaries builds a table row by row: each dictionary is one row, its keys are the columns.",
  "sens": "This is what data from APIs and JSON files usually look like — a list of records that pandas turns into a table right away.",
  "na_tabeli": "df = pd.DataFrame(records)  # a list of dicts",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "third receipt",
     "opcje": [
      [
       "complete"
      ],
      [
       "no amount"
      ],
      [
       "\"Amount\" with a capital letter"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _n = int(df.isna().sum().sum())\n    _o = f'Each dictionary = one row, keys = columns ({\", \".join(df.columns)}).'\n    if _n: _o = f'<span class=\"zle\">Missing keys → {_n} × NaN</span>. ' + ('The amount column became float64 (54 → 54.0), because NaN is a floating-point number.' if str(df['kwota'].dtype) == 'float64' else '')\n    if 'Kwota' in df.columns: _o = '<span class=\"zle\">\"amount\" and \"Amount\" are two DIFFERENT columns</span> — letter case in keys matters; both have NaN gaps.'\n    _rys = {'tabele': [_tab(df, 'result (NaN in red)')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "missing key",
     "uwaga": "A receipt without \"amount\" → NaN in that spot, and the whole column changes type from int64 to float64 (54 → 54.0)."
    },
    {
     "etykieta": "typo in a key",
     "uwaga": "<code>\"Amount\"</code> ≠ <code>\"amount\"</code> — a third column appears, and both amount columns have gaps."
    }
   ]
  },
  "dalej": [
   [
    null,
    "from a dict of columns"
   ],
   [
    null,
    "to_dict(orient=\"records\")"
   ],
   [
    null,
    "isna()"
   ],
   [
    null,
    ".dtypes"
   ]
  ]
 },
 "metoda-tworzenie-ramek-danych-dataframe-3": {
  "_nazwy": {
   "temperatury": "temperatures",
   "zmiana": "change",
   "numery": "numbers",
   "wynik": "result",
   "pon": "mon",
   "wt": "tue",
   "śr": "wed",
   "czw": "thu"
  },
  "nazwa": "pd.Series(data, index=...)",
  "regula": "pd.Series is one column of values with labels (an index) — e.g. the temperature for each day of the week.",
  "sens": "Labels let you get a value by name (<code>temperatures['tue']</code>) instead of by number. Every DataFrame column is a Series.",
  "na_tabeli": "s = pd.Series(prices, index=cities)",
  "opis": "<p><code>index=[…]</code> — labels (0, 1, 2 by default); <code>name</code> — the series name (it becomes the column name in a DataFrame).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    }
   ],
   "dane": "_D = '''{D}'''\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    if '+' in _D:\n        _o = '<span class=\"zle\">Addition matches LABELS, not positions</span>: wt + wt = ' + str(wynik.get('wt')) + ', while pon, śr and czw have no pair → NaN.'\n    elif 'iloc[-1]' in _D: _o = '<code>.iloc[-1]</code> counts POSITIONS from the end → the last value, ' + str(wynik) + '.'\n    elif _D == 'numery[1]': _o = '<span class=\"zle\">numery[1] = ' + str(wynik) + ', not 20</span> — with number labels the brackets look for the LABEL 1 (the last row). The second position: <code>numery.iloc[1]</code>.'\n    elif 'iloc[1]' in _D: _o = '<code>.iloc[1]</code> — the second POSITION (from 0) → ' + str(wynik) + ', whatever the labels.'\n    else: _o = 'A label in brackets → the value for that day: ' + str(wynik) + '.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "numbers as labels",
     "uwaga": "<code>numbers[1]</code> → 30: with labels 3, 2, 1 the brackets look for label 1, not the second position. For a position — always <code>.iloc</code>."
    },
    {
     "etykieta": "adding two series",
     "uwaga": "<code>temperatures + change</code> joins by labels: tue = 23.1 + 1.0 = 24.1; mon, wed and thu have no pair → NaN."
    }
   ]
  },
  "dalej": [
   [
    null,
    "pd.DataFrame"
   ],
   [
    null,
    "iloc (positions)"
   ],
   [
    null,
    "loc (labels)"
   ],
   [
    null,
    "Series"
   ],
   [
    null,
    "index"
   ]
  ]
 },
 "lex-pd-k-ciag-dat": {
  "title": "A sequence of dates",
  "intro": "<p>A ready time axis instead of typing dates by hand.</p>"
 },
 "metoda-pandas-leksykon-dodatkowe-1": {
  "_nazwy": {
   "dni": "days"
  },
  "nazwa": "pd.date_range(start, periods, freq)",
  "regula": "pd.date_range creates a ready sequence of dates — e.g. 7 consecutive days or the ends of 12 months — instead of typing them by hand.",
  "na_tabeli": "pd.date_range(df[\"date\"].min(), df[\"date\"].max(), freq=\"D\")",
  "opis": "<p><code>start</code> — the first date; <code>periods</code> — how many dates (or <code>end=</code>); <code>freq</code> — how often: \"D\" day, \"B\" business days, \"W\" week, \"MS\"/\"ME\" month start/end, \"h\" hour.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "opcje": [
      [
       "day D"
      ],
      [
       "business days B"
      ],
      [
       "week W"
      ],
      [
       "month end ME"
      ],
      [
       "month start MS"
      ]
     ]
    }
   ],
   "dane": "_PL = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _l = [f'{d:%Y-%m-%d} ({_PL[d.dayofweek]})' for d in dni]\n    _o = 'Dates: ' + ', '.join(_l) + '.'\n    if '{F}' == 'W': _o = '<span class=\"zle\">\"W\" means weeks ending on SUNDAY</span> — the first date is ' + _l[0] + ', not 1 March. From Monday: <code>\"W-MON\"</code>.'\n    elif '{F}' == 'B': _o += ' \"B\" skips Saturday and Sunday.'\n    if '{S}' == '01.03.2024': _o = '<span class=\"zle\">pandas reads \"01.03.2024\" the American way (month.day)</span> → ' + _l[0] + ' = 3 JANUARY. Write the date as \"2024-03-01\".'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "week = Sundays",
     "uwaga": "<code>freq=\"W\"</code> from Friday 1 March gives 3, 10, 17… March — all Sundays. A week from Monday: <code>\"W-MON\"</code>."
    },
    {
     "etykieta": "date with dots",
     "uwaga": "<code>\"01.03.2024\"</code> → 3 January (month before day, no warning). Safe: <code>\"2024-03-01\"</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "reindex (full calendar)"
   ],
   [
    null,
    "pd.to_datetime"
   ],
   [
    null,
    ".dt"
   ],
   [
    null,
    "time series"
   ]
  ]
 },
 "audyt-jakosci-danych": {
  "title": "Duplicates and unique values",
  "intro": "<p>Repeated records and how many different values there are.</p>"
 },
 "metoda-audyt-jakosci-danych-2": {
  "_nazwy": {
   "paragony": "receipts",
   "klient": "customer",
   "kwota": "amount",
   "maska": "mask",
   "duplikat": "duplicate"
  },
  "nazwa": "duplicated().sum()",
  "regula": "duplicated() marks rows that repeat earlier ones; with .sum() it tells you how many duplicates there are.",
  "sens": "In the example Ala has three identical receipts of 50 — two of them are duplicates that would inflate the sales total.",
  "na_tabeli": "df.duplicated().sum()",
  "opis": "<p><code>subset=[…]</code> — compare only these columns; <code>keep</code> — \"first\" (default), \"last\", False (mark every copy).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "customers"
    },
    {
     "etykieta": "cleaning",
     "opcje": [
      [
       "—"
      ]
     ]
    },
    null
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _m = maska.tolist()\n    _o = f'Duplicates: <b>{sum(_m)}</b>. ' + {'\"first\"': 'The first occurrence = the original (False), later ones = True.', '\"last\"': 'The LAST occurrence is the original.', 'False': '<code>keep=False</code> marks ALL copies of a repeat.'}['''{K}''']\n    if not sum(_m) and '''{CZ}''' == '': _o = '<span class=\"zle\">0 duplicates</span>, although it is the same customer — \"Ala\", \"Ala \" and \"ala\" are three different strings for pandas. First <code>.str.strip().str.lower()</code>.'\n    _rys = {'tabele': [_tab(paragony.assign(duplikat=_m), 'receipts', grupy=[0 if v else -1 for v in _m])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "space and letter case",
     "uwaga": "\"Ala\", \"Ala \" and \"ala\" → <code>duplicated().sum()</code> = 0. After <code>.str.strip().str.lower()</code> there are 2 duplicates."
    },
    {
     "etykieta": "keep=False",
     "uwaga": "<code>keep=False</code> marks all 3 copies of Ala — handy to see whole repeats, but <code>.sum()</code> is no longer \"how many to remove\"."
    }
   ]
  },
  "dalej": [
   [
    null,
    "drop_duplicates"
   ],
   [
    null,
    ".str.strip"
   ],
   [
    null,
    ".str.lower"
   ],
   [
    null,
    "isna()"
   ]
  ]
 },
 "metoda-laczenie-i-tabele-przestawne-3": {
  "_nazwy": {
   "zam": "orders",
   "klient": "customer",
   "data": "date",
   "kwota": "amount",
   "wynik": "result"
  },
  "nazwa": ".drop_duplicates()",
  "regula": ".drop_duplicates() removes repeated rows, keeping one copy (the first by default).",
  "na_tabeli": "df = df.drop_duplicates()",
  "opis": "<p><code>subset=[…]</code> — a repeat = the same values in these columns; <code>keep</code> — \"first\" / \"last\" / False; <code>ignore_index=True</code> — renumber from scratch.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "parameters",
     "opcje": [
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _sk = [p for p, e in enumerate(zam.index) if e not in wynik.index]\n    _o = f'{len(wynik)} of 4 rows stay; labels: {list(wynik.index)}.'\n    if 'subset' in '''{A}''': _o = '<span class=\"zle\">subset=[\"klient\"] also removed the order from 05.03 (80 PLN)</span> — it treated rows with a different date and amount as repeats. ' + ('With <code>keep=\"last\"</code> the customer\\'s NEWEST order stays.' if 'last' in '''{A}''' else '')\n    elif list(wynik.index) != list(range(len(wynik))): _o += ' A hole in the numbering — <code>ignore_index=True</code> or <code>reset_index(drop=True)</code>.'\n    _rys = {'tabele': [_tab(zam, 'orders (crossed out = removed)', skresl=_sk)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "subset too broad",
     "uwaga": "<code>subset=[\"customer\"]</code> keeps one order of Ala — the one from 05.03 for 80 PLN disappears too, although it was NOT a repeat."
    },
    {
     "etykieta": "keep=False",
     "uwaga": "<code>keep=False</code> removes ALL copies of a repeat — the original from 01.03 disappears too."
    }
   ]
  },
  "dalej": [
   [
    null,
    "duplicated"
   ],
   [
    null,
    "reset_index"
   ],
   [
    null,
    "sort_values (before keep=\"last\")"
   ],
   [
    null,
    "dropna"
   ]
  ]
 },
 "metoda-podstawowe-statystyki-i-opisy-3": {
  "_nazwy": {
   "miasta": "cities"
  },
  "nazwa": "unique()  nunique()",
  "regula": "unique() shows WHICH different values are in a column; nunique() — HOW MANY there are.",
  "sens": "A quick quality test: if nunique shows more categories than you expect, the reason is often typos, spaces or different letter case.",
  "na_tabeli": "df[\"city\"].nunique()",
  "opis": "<p><code>nunique(dropna=False)</code> — count NaN too; <code>.is_unique</code> — True when nothing repeats.</p><p><code>.is_monotonic_increasing</code> — whether the values grow (e.g. dates in order before interpolation); <code>.hasnans</code> — whether there is at least one gap.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "call"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _W = '''{W}'''\n    if 'nunique(dropna' in _W: _o = 'With <code>dropna=False</code> the gap counts too → 3.'\n    elif 'nunique' in _W: _o = '<span class=\"zle\">nunique() = 2, but unique() has 3 elements</span> — nunique does NOT count NaN, unique shows it as a value.'\n    elif 'is_unique' in _W: _o = 'is_unique — False, because the same city repeats (such a column is not fit to be a key).'\n    else: _o = 'unique() — WHICH values, in order of appearance; NaN is on the list too.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "nunique skips NaN",
     "uwaga": "<code>unique()</code> gives 3 values (two cities and nan), but nunique() → 2. The numbers do not match because of the gap."
    },
    {
     "etykieta": "dropna=False",
     "uwaga": "<code>nunique(dropna=False)</code> = 3 — the gap counted as a separate value."
    }
   ]
  },
  "dalej": [
   [
    null,
    "value_counts"
   ],
   [
    null,
    "np.unique"
   ],
   [
    null,
    "unique values"
   ],
   [
    null,
    "agg(\"nunique\") in groups"
   ],
   [
    null,
    "equals — are two tables identical"
   ]
  ]
 },
 "metoda-pd-equals": {
  "_nazwy": {
   "cena": "price"
  },
  "nazwa": "a.equals(b) — are the tables identical",
  "regula": "a.equals(b) answers with a single True / False whether two tables are IDENTICAL: the same values, labels and column types.",
  "sens": "The == sign compares cell by cell and returns a whole table of True / False. Most often equals is used to check that data did not change after a rework (cleaning, a new version of a function, loading from a database). When the answer is False, find the cause. The method <code>a.compare(b)</code> shows the differing cells (only with the same labels). The function <code>pd.testing.assert_frame_equal(a, b)</code> says WHAT differs — type, column, value; with <code>check_dtype=False</code> it ignores a type difference.",
  "na_tabeli": "df.equals(backup)",
  "opis": "<ul><li><code>a.equals(b)</code> — everything identical (NaN = NaN)</li><li><code>(a == b).all().all()</code> — all cells equal</li><li><code>a.compare(b)</code> — a table of differences</li><li><code>pd.testing.assert_frame_equal(a, b, check_dtype=False, rtol=1e-5)</code> — an error describing the difference</li><li>for NumPy arrays: <code>np.array_equal(a, b, equal_nan=True)</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "middle price"
    },
    {
     "etykieta": "b is a copy of a and…",
     "opcje": [
      [
       "nothing else"
      ],
      [
       "a different type"
      ],
      [
       "different labels"
      ]
     ]
    }
   ],
   "dane": "_rb = [[None if pd.isna(v) else float(v)] for v in b['cena']]\n_T = {'identically-labeled': 'the tables have different row labels — == compares only identical labels.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _e = a.equals(b); _q = bool((a == b).all().all())\n    _o = f'equals = {_e}, == everywhere = {_q}.'\n    if _e != _q: _o += ' <span class=\"zle\">The answers differ</span> — ' + ('NaN == NaN is False, but equals treats gaps in the same place as matching.' if not _q else f'the type of b is {b.dtypes.iloc[0]}, and the type of a is {a.dtypes.iloc[0]}.')\n    _rys = {'tabele': [{'tytul': f'a ({a.dtypes.iloc[0]})', 'kolumny': ['cena'], 'indeks': [str(x) for x in a.index], 'wiersze': [[None if pd.isna(v) else float(v)] for v in a['cena']]}, {'tytul': f'b ({b.dtypes.iloc[0]})', 'kolumny': ['cena'], 'indeks': [str(x) for x in b.index], 'wiersze': _rb}], 'opis': _o, 'porownaj': {'equals': str(_e), '==': str(_q)}}\nif _blad: _rys = {'tabele': [{'tytul': 'a', 'kolumny': ['cena'], 'indeks': [str(x) for x in a.index], 'wiersze': [[None if pd.isna(v) else float(v)] for v in a['cena']]}, {'tytul': 'b', 'kolumny': ['cena'], 'indeks': [str(x) for x in b.index], 'wiersze': _rb}], 'opis': '<span class=\"zle\">ValueError</span> — the tables have different row labels (' + str(list(b.index)) + '), so == cannot compare them. equals: ' + str(a.equals(b)) + '.'}",
   "pulapki": [
    {
     "etykieta": "gap in both tables",
     "uwaga": "NaN in the same place: <code>equals</code> treats it as a match (True), but == says False, because NaN is not equal to anything — not even itself."
    },
    {
     "etykieta": "a different type (float32)",
     "uwaga": "The same numbers, but a different column type (float32 instead of float64): == gives True, while <code>equals</code> — False. Check <code>b.dtypes</code>."
    },
    {
     "etykieta": "different row labels",
     "uwaga": "After <code>set_axis</code> the index is 5, 6, 7 instead of 0, 1, 2: <code>equals</code> → False, and == cannot compare at all (ValueError: differently labelled tables). <code>reset_index(drop=True)</code> helps."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.allclose / np.array_equal"
   ],
   [
    null,
    "duplicated — repeated rows"
   ],
   [
    null,
    "astype — column type"
   ],
   [
    null,
    "index alignment"
   ]
  ]
 },
 "optymalizacja-pamieci-ramki": {
  "title": "Changing the type",
  "intro": "<p>Numbers read as text, dates as strings, categories as codes — each conversion has its own tool.</p>"
 },
 "metoda-obsluga-brakow-danych-3": {
  "_nazwy": {
   "szt": "qty",
   "rok": "year",
   "cena": "price",
   "kod": "postcode",
   "wynik": "result"
  },
  "nazwa": "astype(type)",
  "regula": "astype(type) changes the type of a column — e.g. the text \"12\" into the number 12, a number into text, or repeating strings into \"category\".",
  "sens": "The sum of the texts from the example is '312', glued together — only after changing to int do you get 3 + 12 = 15. Changing the type is a common first step in cleaning data from a file.",
  "na_tabeli": "df[\"price\"] = df[\"price\"].astype(float)",
  "opis": "<p><code>int</code> / <code>float</code> / <code>str</code>; <code>\"Int64\"</code> — integers with gaps; <code>\"category\"</code> — repeating strings; <code>int8</code>/<code>float32</code> — smaller types (watch the range).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "change"
    }
   ],
   "dane": "if _blad:\n    _b = _blad\n    if 'non-finite' in _b: _t = 'a plain int knows no gaps — a column with NaN will not convert to int. Integers with gaps: <code>astype(\"Int64\")</code> (capital I).'\n    elif 'could not convert' in _b: _t = '\"1,5\" with a comma is not a number for Python. First <code>.str.replace(\",\", \".\")</code>.'\n    else: _t = _b\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _W = '''{W}'''\n    _o = 'Type after the change: <b>' + str(wynik.dtype) + '</b>, values: ' + str(wynik.tolist()) + '.'\n    if 'int8' in _W: _o = '<span class=\"zle\">300 in int8 turned into 44</span> — int8 holds only −128…127; the number \"wraps around\" without an error.'\n    elif 'bool' in _W: _o = '<span class=\"zle\">\"False\" → True</span> — every NON-EMPTY string is true. Convert yes/no text with <code>map({\"True\": True, \"False\": False})</code>.'\n    elif 'kod' in _W and 'int' in _W: _o = '<span class=\"zle\">The leading zeros disappeared</span> (00123 → 123) — a postcode is TEXT, not a number.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "NaN to int",
     "uwaga": "<code>df[\"year\"].astype(int)</code> → IntCastingNaNError: Cannot convert non-finite values (NA or inf) to integer. Use <code>\"Int64\"</code>."
    },
    {
     "etykieta": "type too small",
     "uwaga": "<code>astype(\"int8\")</code> on 300 → 44, with no error and no warning."
    },
    {
     "etykieta": "text to bool",
     "uwaga": "<code>astype(bool)</code> on \"True\", \"False\" → [True, True]. Every non-empty string is True."
    },
    {
     "etykieta": "comma in a number",
     "uwaga": "<code>df[\"price\"].astype(float)</code> → ValueError: could not convert string to float: '1,5'."
    }
   ]
  },
  "dalej": [
   [
    null,
    "pd.to_numeric"
   ],
   [
    null,
    ".dtypes"
   ],
   [
    null,
    "category and memory"
   ],
   [
    null,
    "dtype"
   ],
   [
    null,
    "categorical type"
   ]
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-18": {
  "_nazwy": {
   "kwota": "amount",
   "czyste": "clean",
   "wynik": "result",
   "brak": "missing"
  },
  "nazwa": "pd.to_numeric(data)",
  "regula": "pd.to_numeric turns text into numbers; with errors=\"coerce\" whatever cannot be converted (e.g. \"none\") becomes NaN instead of an error.",
  "na_tabeli": "pd.to_numeric(df[\"price\"].replace(r\"[\\s$,]\", \"\", regex=True), errors=\"coerce\")",
  "opis": "<p><code>errors</code> — \"raise\" (default: an error), \"coerce\" (a bad value → NaN); <code>downcast=\"integer\"</code> / <code>\"float\"</code> — a smaller type.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "cleaning",
     "opcje": [
      [
       "—"
      ],
      [
       "spaces, currency, comma"
      ]
     ]
    },
    {
     "opcje": [
      null,
      [
       "(default \"raise\")"
      ]
     ]
    },
    {
     "opcje": [
      [
       "—"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the first value that is not a number stops everything. <code>errors=\"coerce\"</code> turns it into NaN.'}\nelse:\n    _n = int(wynik.isna().sum())\n    _o = f'Numbers: {len(wynik) - _n}, gaps (NaN): {_n}.'\n    if '''{CZ}''' == '' and _n > 1: _o = f'<span class=\"zle\">coerce lost {_n} of 5 values</span> — including <code>20,5</code>, <code>1 200</code> and <code>15 zł</code>, which are numbers written the human way. Clean the text first.'\n    elif _n == 1: _o += ' Only the real gap is left (<code>missing</code>). Compare the number of gaps before and after the conversion.'\n    _rys = {'tabele': [_tab(pd.DataFrame({'text': kwota, 'number': wynik}), 'amount')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "coerce without cleaning",
     "uwaga": "Without cleaning <code>errors=\"coerce\"</code> makes NaN out of 4 of 5 values — you silently lose <code>20,5</code>, <code>1 200</code> and <code>15 zł</code>."
    },
    {
     "etykieta": "without coerce",
     "uwaga": "By default (<code>errors=\"raise\"</code>) \"none\" → ValueError: Unable to parse string \"none\"."
    }
   ]
  },
  "dalej": [
   [
    null,
    "astype"
   ],
   [
    null,
    ".str.replace"
   ],
   [
    null,
    "isna().sum()"
   ],
   [
    null,
    "errors"
   ]
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-15": {
  "_nazwy": {
   "napisy": "strings",
   "daty": "dates"
  },
  "nazwa": "pd.to_datetime(data)",
  "regula": "pd.to_datetime turns strings with dates into real dates — then you can sort them, subtract them and pull out the month or the weekday.",
  "sens": "After the conversion you can count gaps in time (14 days in the ➕ <code>days</code> example), sort chronologically and get the month or weekday through <code>.dt</code>.",
  "na_tabeli": "df[\"date\"] = pd.to_datetime(df[\"date\"], format=\"%d.%m.%Y\")",
  "opis": "<p><code>format=\"%d.%m.%Y\"</code> — an explicit pattern (Polish/European notation); <code>dayfirst=True</code> — day before month; <code>errors=\"coerce\"</code> — a bad entry → NaT; <code>format=\"mixed\"</code> — different notations in one column.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "strings",
     "opcje": [
      [
       "01.03 and 02.04"
      ],
      [
       "01.03 and 15.03"
      ],
      [
       "with an error 32.03"
      ]
     ]
    },
    {
     "opcje": [
      null,
      [
       "—"
      ]
     ]
    },
    {
     "opcje": [
      [
       "—"
      ]
     ]
    }
   ],
   "dane": "_PL = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']\nif _blad:\n    _t = 'the string does not match the pattern (e.g. the 32nd day of the month or another notation). <code>errors=\"coerce\"</code> turns it into NaT (no date).' if \"doesn't match\" in _blad else _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _l = [('NaT' if pd.isna(d) else f'{d:%Y-%m-%d} ({_PL[d.dayofweek]})') for d in daty]\n    _o = 'Dates: ' + ', '.join(_l) + '.'\n    if '''{F}''' == '' and not daty.isna().any() and daty.iloc[0].month == 1: _o = '<span class=\"zle\">Without format pandas took 01.03 as 3 JANUARY</span> (month.day) — with no warning. Day-first dates: <code>format=\"%d.%m.%Y\"</code>.'\n    elif daty.isna().any(): _o += ' NaT = a date that could not be read.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without format",
     "uwaga": "<code>\"01.03.2024\"</code> and <code>\"02.04.2024\"</code> without a format → months [1, 2]: pandas reads them the American way, with no warning."
    },
    {
     "etykieta": "bad date",
     "uwaga": "\"32.03.2024\" → ValueError: time data doesn't match format. With <code>errors=\"coerce\"</code> — NaT instead of an error."
    }
   ]
  },
  "dalej": [
   [
    null,
    ".dt (year, month…)"
   ],
   [
    null,
    "pd.date_range"
   ],
   [
    null,
    "read_csv(parse_dates=…)"
   ],
   [
    null,
    "datetime.strptime"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: days"
   }
  ]
 },
 "metoda-tworzenie-nowych-cech-feature-engineering-8": {
  "_nazwy": {
   "tytul": "title",
   "kody": "codes",
   "kategorie": "categories"
  },
  "nazwa": "pd.factorize()",
  "regula": "pd.factorize gives each category a number 0, 1, 2… (in order of appearance) and also returns the list of categories.",
  "sens": "The numbers are only labels, but a model may decide that Miss (2) is \"bigger\" than Mr (0). For linear models it is safer to use <code>get_dummies</code>.",
  "na_tabeli": "df[\"city_no\"], cities = pd.factorize(df[\"city\"])",
  "opis": "<p><code>sort=True</code> — codes in alphabetical order; <code>use_na_sentinel=False</code> — a gap as its own category instead of −1.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      null,
      [
       "Mrs, Mr (a different order)"
      ]
     ]
    },
    {
     "opcje": [
      [
       "—"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Codes: ' + str(list(kody)) + ', categories: ' + str(list(kategorie)) + ' (code = position in the list).'\n    if -1 in list(kody): _o += ' <span class=\"zle\">The gap got code −1</span> — easy to mistake for an ordinary number (e.g. in a mean).'\n    if len(kody) == 2: _o = '<span class=\"zle\">\"Mrs\" got code 0 here, but 1 in the first series</span> — the codes depend on the ORDER in the data. Training and test will get different ones. A fixed dictionary: <code>map</code>.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "different order, different codes",
     "uwaga": "In the series \"Mrs, Mr\" Mrs has code 0, but in the first one — 1. Codes from factorize are not stable between datasets."
    },
    {
     "etykieta": "sort=True",
     "uwaga": "<code>sort=True</code> orders the categories alphabetically: Miss = 0, Mr = 1, Mrs = 2 — codes different from the unsorted ones. A gap is still −1."
    }
   ]
  },
  "dalej": [
   [
    null,
    "map (a fixed code dictionary)"
   ],
   [
    null,
    "get_dummies"
   ],
   [
    null,
    "label encoding"
   ],
   [
    null,
    "OneHotEncoder"
   ]
  ]
 },
 "indeksowanie-i-selekcja-danych-loc-vs-iloc": {
  "title": "Selecting data",
  "intro": "<p>Columns by name, rows by position, label or condition.</p>"
 },
 "metoda-pd-kolumny": {
  "_nazwy": {
   "sprzedaz": "sales",
   "sklep": "shop",
   "kwota": "amount",
   "Kwota": "Amount",
   "wynik": "result"
  },
  "nazwa": "df[\"col\"]  /  df[[\"a\", \"b\"]]",
  "regula": "df[\"col\"] selects one column (Series), and df[[\"a\", \"b\"]] — several columns at once as a smaller table.",
  "sens": "One pair of brackets gives a Series (e.g. for a sum), two pairs — a smaller table for further work.",
  "na_tabeli": "df[[\"city\", \"price\"]]",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "selection"
    }
   ],
   "dane": "_W = '''{W}'''\nif _blad:\n    if 'Kwota' in _W: _t = 'the column name must match letter by letter — it is <code>kwota</code>, not <code>Kwota</code>.'\n    elif '\"sklep\", \"kwota\"]' in _W and '[[' not in _W: _t = 'pandas reads two names in SINGLE brackets as one tuple name (\"sklep\", \"kwota\"). Several columns: double brackets <code>[[\"sklep\", \"kwota\"]]</code>.'\n    else: _t = _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _ty = type(wynik).__name__\n    if 'count' in _W and '[' not in _W: _o = '<span class=\"zle\">sprzedaz.count is a METHOD, not the \"count\" column</span> — the dot shortcut loses to method names. Safe: <code>sprzedaz[\"count\"]</code>.'\n    elif _ty == 'Series': _o = 'One name → <b>Series</b> (one column): you can compute right away, e.g. <code>.sum()</code>.'\n    else: _o = 'A list of names (double brackets) → <b>DataFrame</b> with ' + str(wynik.shape[1]) + ' column(s), in the given order.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "single brackets, two names",
     "uwaga": "<code>sprzedaz[\"sklep\", \"kwota\"]</code> → KeyError: ('shop', 'amount'). Several columns — a list in double brackets."
    },
    {
     "etykieta": "capital letter",
     "uwaga": "<code>sprzedaz[\"Kwota\"]</code> → KeyError: 'Amount'. Column names are case-sensitive."
    },
    {
     "etykieta": "dot instead of brackets",
     "uwaga": "<code>sprzedaz.count</code> is the DataFrame.count method, not the \"count\" column. The dot works only for names that do not clash with methods."
    }
   ]
  },
  "dalej": [
   [
    null,
    "df[mask] (rows)"
   ],
   null,
   null,
   [
    null,
    "drop (removing)"
   ]
  ]
 },
 "metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-1": {
  "_nazwy": {
   "sprzedaz": "sales",
   "paragon": "receipt",
   "sklep": "shop",
   "kwota": "amount",
   "wynik": "result"
  },
  "nazwa": "iloc[rows, columns]",
  "regula": "iloc selects rows and columns by position NUMBER (from 0) — like a list slice: the end of the range is not included.",
  "na_tabeli": "df.iloc[:10, :3]",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "selection"
    }
   ],
   "dane": "\ndef _zost(df, w):\n    _i = list(w.index) if hasattr(w, 'index') and isinstance(w, pd.DataFrame) else []\n    return [p for p, e in enumerate(df.index) if e not in _i]\nif _blad:\n    _b = _blad\n    if 'out-of-bounds' in _b: _t = 'a single position out of range — there are 5 rows (positions 0–4).'\n    elif 'Location based indexing' in _b or 'integer' in _b: _t = '<code>iloc</code> takes only position NUMBERS — a column name goes into <code>loc</code>.'\n    else: _t = _b\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _W = '''{W}'''\n    _o = {'0:2, 1:3': 'Rows 0–1, columns 1–2: <b>the end of the range is NOT included</b> (as in a list slice).', '-1': 'Position −1 = the last row (as a Series).', '1:10': '<span class=\"zle\">The slice 1:10 with 5 rows</span> raises no error — it silently returns what there is (4 rows).', '[0, 2], 2': 'The position list [0, 2] and column no. 2 (kwota).'}.get(_W, '')\n    _sk = _zost(sprzedaz, wynik) if isinstance(wynik, pd.DataFrame) else ([0, 1, 2, 3] if _W == '-1' else [p for p in range(5) if sprzedaz.index[p] not in wynik.index])\n    _rys = {'tabele': [_tab(sprzedaz, 'sprzedaz (crossed out = skipped)', skresl=_sk)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "position too far",
     "uwaga": "<code>iloc[5]</code> with 5 rows → IndexError: single positional indexer is out-of-bounds."
    },
    {
     "etykieta": "slice too far",
     "uwaga": "<code>iloc[1:10]</code> — no error: a slice beyond the range returns what there is. It is easy to miss that there were fewer rows."
    },
    {
     "etykieta": "column name in iloc",
     "uwaga": "<code>iloc[0:2, \"kwota\"]</code> → ValueError: Location based indexing can only have [integer …]. Names go in <code>loc</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "loc (by name)"
   ],
   null,
   [
    null,
    "list slicing"
   ],
   [
    null,
    "indexing"
   ]
  ],
  "sens": "Use it when the place in the table matters, not the name: the first row, the last column, every tenth record. When you know the names, <code>loc</code> is easier to read."
 },
 "metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-2": {
  "_nazwy": {
   "sprzedaz": "sales",
   "paragon": "receipt",
   "sklep": "shop",
   "kwota": "amount",
   "wynik": "result",
   "Sklep": "Shop",
   "duze": "big",
   "zostają": "labels",
   "etykiety": "left"
  },
  "nazwa": "loc[label, column]",
  "regula": "loc selects rows and columns by NAME (label) — the end of the range is included; in place of rows it also takes a condition.",
  "sens": "Why: selecting by names survives a change in the order of rows and columns, and <code>loc[condition, 'column']</code> combines filtering with picking a column in one step.",
  "na_tabeli": "df.loc[df[\"price\"] > 100, \"city\"]",
  "opis": "<p><code>df.loc[mask, \"col\"] = value</code> — a safe change of selected cells in the original.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "selection",
     "opcje": [
      [
       "\"P2\", \"shop\""
      ],
      [
       "\"P2\":\"P4\", \"amount\""
      ],
      [
       "condition, \"amount\""
      ],
      [
       "\"P2\", \"Shop\""
      ],
      [
       "after a filter: loc[1]"
      ]
     ]
    }
   ],
   "dane": "_W = '''{W}'''\nif _blad:\n    if 'Sklep' in _W: _t = 'the column name is <code>sklep</code> (lowercase).'\n    elif 'duze' in _W: _t = 'after the filter labels 0, 2, 4 remain — label <b>1</b> is gone, and loc looks for a LABEL. The first remaining row by position: <code>duze.iloc[0]</code>.'\n    else: _t = _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    if '\"P2\":\"P4\"' in _W: _o = '<b>The end of the range IS included</b> (P2, P3 and P4) — unlike in iloc.'\n    elif '==' in _W: _o = 'A condition in place of rows: amounts from shop A only.'\n    else: _o = 'One cell: row P2, column sklep.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "the end is included",
     "uwaga": "<code>loc[\"P2\":\"P4\"]</code> gives 3 rows (P2, P3, P4) — while <code>iloc[1:3]</code> gives only 2. Labels are counted up to and including the end."
    },
    {
     "etykieta": "hole after a filter",
     "uwaga": "After <code>duze[duze[\"kwota\"] &gt; 50]</code> labels 0, 2, 4 remain — <code>duze.loc[1]</code> → KeyError: 1. The first remaining row by position: <code>.iloc[0]</code>."
    },
    {
     "etykieta": "capital letter",
     "uwaga": "<code>loc[\"P2\", \"Sklep\"]</code> → KeyError: 'Shop'."
    }
   ]
  },
  "dalej": [
   [
    null,
    "iloc (by position)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-3": {
  "_nazwy": {
   "sprzedaz": "sales",
   "paragon": "receipt",
   "sklep": "shop",
   "kwota": "amount",
   "wynik": "result"
  },
  "nazwa": "df[mask]",
  "regula": "df[mask] keeps only the rows that meet the condition — the condition gives a list of True/False, and the table takes the rows with True.",
  "sens": "This is the basic way of asking data questions: \"show the receipts above 50\". <code>mask.mean()</code> tells you what share of all rows that is.",
  "na_tabeli": "df[(df[\"price\"] > 100) & (df[\"city\"] == \"London\")]",
  "opis": "<p>comparisons <code>&gt; &gt;= &lt; == !=</code>; several conditions: <code>&amp;</code> (and), <code>|</code> (or), <code>~</code> (not) — each in parentheses; <code>mask.sum()</code> — how many rows meet the condition.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "condition",
     "opcje": [
      [
       "amount > 50"
      ],
      null,
      [
       "… & … without parentheses"
      ],
      null,
      null,
      [
       "amount <= 50"
      ]
     ]
    },
    {
     "opcje": [
      null,
      [
       "missing (NaN)"
      ]
     ]
    }
   ],
   "dane": "\ndef _zost(df, w):\n    _i = list(w.index) if hasattr(w, 'index') and isinstance(w, pd.DataFrame) else []\n    return [p for p, e in enumerate(df.index) if e not in _i]\nif _blad:\n    _b = _blad\n    if 'ambiguous' in _b: _t = '<code>and</code> / <code>or</code> ask for ONE yes/no, but the mask has 5 values. Between conditions: <code>&amp;</code> (and), <code>|</code> (or).'\n    elif 'rand_' in _b or 'ror_' in _b or 'Cannot perform' in _b: _t = 'without parentheses <code>&amp;</code> is computed BEFORE the comparison: <code>50 &amp; sprzedaz[\"kwota\"]</code>. Each condition in parentheses.'\n    else: _t = _b\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'Left: ' + ', '.join(wynik['paragon']) + f' ({len(wynik)} of 5).'\n    if sprzedaz['kwota'].isna().any():\n        _a, _b2 = (sprzedaz['kwota'] > 50).sum(), (sprzedaz['kwota'] <= 50).sum()\n        _o = f'<span class=\"zle\">The row with NaN drops out of BOTH filters</span>: kwota &gt; 50 → {_a}, kwota ≤ 50 → {_b2}, together {_a + _b2} of 5. A comparison with NaN always gives False.'\n    _rys = {'tabele': [_tab(sprzedaz, 'sprzedaz (crossed out = filtered out)', skresl=_zost(sprzedaz, wynik))], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "and instead of &",
     "uwaga": "<code>and</code> between masks → ValueError: The truth value of a Series is ambiguous."
    },
    {
     "etykieta": "without parentheses",
     "uwaga": "<code>kwota &gt; 50 &amp; kwota &lt; 100</code> without parentheses → TypeError: Cannot perform 'rand_'… — <code>&amp;</code> binds tighter than <code>&gt;</code>."
    },
    {
     "etykieta": "NaN in both filters",
     "uwaga": "With a gap in P2: <code>kwota &gt; 50</code> gives 3 rows, <code>kwota ≤ 50</code> — 1. Together 4, not 5: NaN meets no comparison."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "WHERE in SQL"
   ],
   null
  ]
 },
 "metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-4": {
  "_nazwy": {
   "sprzedaz": "sales",
   "paragon": "receipt",
   "sklep": "shop",
   "kwota": "amount",
   "wynik": "result",
   "nr": "num"
  },
  "nazwa": ".isin([...])  /  ~ (negation)",
  "regula": ".isin([…]) keeps the rows whose value is on the list (e.g. shop A or C); the ~ sign reverses the selection — everything OUTSIDE the list.",
  "na_tabeli": "df[df[\"city\"].isin([\"London\", \"Leeds\"])]",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "list"
    },
    {
     "etykieta": "column"
    },
    {
     "etykieta": "negation"
    }
   ],
   "dane": "\ndef _zost(df, w):\n    _i = list(w.index) if hasattr(w, 'index') and isinstance(w, pd.DataFrame) else []\n    return [p for p, e in enumerate(df.index) if e not in _i]\nif _blad:\n    _t = '<code>isin</code> needs a LIST — the string \"AC\" alone is not a list of shops. Write <code>[\"A\", \"C\"]</code>.' if 'list-like' in _blad else _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'Left: ' + (', '.join(wynik['paragon']) if len(wynik) else '(nothing)') + f' ({len(wynik)} of 5).'\n    if '{NEG}': _o += ' The <code>~</code> sign reverses the mask — everything OUTSIDE the list.'\n    if len(wynik) == 0: _o = '<span class=\"zle\">Empty and no error</span> — ' + ('the values in the column are capital letters, but the list has \"a\".' if '\"a\"' in '''{L}''' else 'the column has numbers, but the list has strings: 1 ≠ \"1\".')\n    _rys = {'tabele': [_tab(sprzedaz, 'sprzedaz (crossed out = filtered out)', skresl=_zost(sprzedaz, wynik))], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a string instead of a list",
     "uwaga": "<code>isin(\"AC\")</code> → TypeError: only list-like objects are allowed to be passed to isin()."
    },
    {
     "etykieta": "numbers vs strings",
     "uwaga": "Column <code>nr</code> has the numbers 1…5, but the list <code>[\"1\", \"2\"]</code> has strings — nothing matches, empty with no warning."
    },
    {
     "etykieta": "letter case",
     "uwaga": "<code>isin([\"a\"])</code> will not find shop \"A\"."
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
    "between (range)"
   ]
  ],
  "sens": "Use it instead of several conditions joined with <code>|</code>. The list can also come from another table, e.g. only customers who are in the regular customer base."
 },
 "metoda-pd-between": {
  "_nazwy": {
   "ceny": "prices",
   "maska": "mask"
  },
  "nazwa": "series.between(a, b)",
  "regula": "between(a, b) checks whether a value lies in the range from a to b — it gives a True/False mask for filtering, shorter than (s >= a) & (s <= b).",
  "na_tabeli": "df[df[\"price\"].between(50, 100)]",
  "opis": "<p><code>left, right</code> — the bounds; <code>inclusive=\"both\"</code> (default: both ends included) / <code>\"neither\"</code> / <code>\"left\"</code> / <code>\"right\"</code>. Works on numbers, dates (<code>between(\"2024-01-01\", \"2024-03-31\")</code>) and text (alphabetically).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "from"
    },
    {
     "etykieta": "to"
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'In the range: ' + str(int(maska.sum())) + ' of 5.'\n    if {A} > {B}: _o = '<span class=\"zle\">Bounds reversed — empty</span>, and pandas raises no error.'\n    _rys = {'slupki': [[str(v), int(v), ZI if m else SZ] for v, m in zip(ceny, maska)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "bounds reversed",
     "uwaga": "between(60, 40): nothing is both ≥ 60 and ≤ 40 — an empty list, with no error at all. The smaller bound goes first."
    },
    {
     "etykieta": "without the ends",
     "uwaga": "<code>inclusive=\"neither\"</code>: 40 and 60 drop out, only 55 is left. By default (\"both\") the ends count."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "pd.cut (ranges)"
   ]
  ]
 },
 "metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-5": {
  "_nazwy": {
   "sprzedaz": "sales",
   "paragon": "receipt",
   "sklep": "shop",
   "kwota": "amount",
   "wynik": "result",
   "Kwota": "Amount",
   "prog": "threshold"
  },
  "nazwa": ".query(\"condition\")",
  "regula": ".query(\"condition\") filters rows with a condition written like a sentence in a string — more readable with several conditions.",
  "na_tabeli": "df.query(\"price > 100 and city == 'London'\")",
  "opis": "<p><code>and</code> / <code>or</code> / <code>not</code>; <code>@name</code> — a Python variable; a name with a space goes in backticks: <code>`net price`</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "condition"
    }
   ],
   "dane": "\ndef _zost(df, w):\n    _i = list(w.index) if hasattr(w, 'index') and isinstance(w, pd.DataFrame) else []\n    return [p for p, e in enumerate(df.index) if e not in _i]\nif _blad:\n    _b = _blad\n    if \"'prog'\" in _b: _t = 'a Python variable must be preceded by <code>@</code> — without it query looks for a COLUMN named prog.'\n    elif \"'A'\" in _b: _t = 'For query, A without quotes is a name (a column or a variable). Text in a condition: <code>sklep == \\'A\\'</code>.'\n    elif \"'Kwota'\" in _b: _t = 'there is no Kwota column — a typo in the condition text shows up only when it runs.'\n    else: _t = _b\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'Left: ' + ', '.join(wynik['paragon']) + f' ({len(wynik)} of 5).'\n    _rys = {'tabele': [_tab(sprzedaz, 'sprzedaz (crossed out = filtered out)', skresl=_zost(sprzedaz, wynik))], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "variable without @",
     "uwaga": "<code>query(\"kwota &gt; prog\")</code> → UndefinedVariableError: name 'threshold' is not defined. A Python variable: <code>@prog</code>."
    },
    {
     "etykieta": "text without quotes",
     "uwaga": "<code>sklep == A</code> → UndefinedVariableError: name 'A' is not defined. A string in a condition: <code>sklep == 'A'</code>."
    },
    {
     "etykieta": "typo in a name",
     "uwaga": "The condition is plain text — \"Amount\" instead of \"amount\" shows up only when it runs (UndefinedVariableError)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "WHERE in SQL"
   ]
  ]
 },
 "metoda-indeksowanie-i-selekcja-danych-loc-vs-iloc-6": {
  "_nazwy": {
   "ramka": "frame",
   "sprzedaz_NA": "sales_NA",
   "sprzedaz_EU": "sales_EU",
   "rok": "year",
   "sprzedaz": "sales",
   "Sprzedaz": "Sales",
   "wynik": "result"
  },
  "regula": ".filter picks COLUMNS (not rows!) by a part of the name or a pattern — e.g. all that start with \"sales_\".",
  "na_tabeli": "df.filter(like=\"price\")",
  "opis": "<p><code>like=\"text\"</code> — the name contains the text; <code>regex=\"^…\"</code> — a pattern; <code>items=[…]</code> — an exact list; <code>axis=0</code> — ROW labels.</p>",
  "sterowanie": {
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _k = wynik.columns.tolist()\n    _o = 'Selected columns: ' + (', '.join(_k) if _k else '(none)') + '.'\n    if not _k: _o = '<span class=\"zle\">Empty</span> — ' + ('filter looks at column NAMES, not at values: 2020 is in the data, but not in a name.' if '2020' in '''{A}''' else 'letter case matters: \"Sprzedaz\" ≠ \"sprzedaz\".')\n    if 'items' in '''{A}''': _o += ' Names not in the frame (x) are silently skipped.'\n    _rys = {'tabele': [_tab(ramka, 'ramka (framed = selected)', wyroznij=_k, indeks=False)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "it is not a row filter",
     "uwaga": "<code>filter(like=\"2020\")</code> does not look for the year 2020 in the data — it looks at column names, so it returns 0 columns. Rows are filtered by <code>df[mask]</code>."
    },
    {
     "etykieta": "capital letter",
     "uwaga": "<code>like=\"Sprzedaz\"</code> → empty: matching is case-sensitive."
    }
   ]
  },
  "dalej": [
   [
    null,
    "select_dtypes (by type)"
   ],
   null,
   [
    null,
    "df[mask] (rows)"
   ]
  ]
 },
 "lex-pd-k-usuwanie-kopia": {
  "title": "Dropping and copying",
  "intro": "<p>Throwing out rows/columns and a safe copy before changes.</p>"
 },
 "metoda-pandas-leksykon-dodatkowe-11": {
  "_nazwy": {
   "paragon": "receipt",
   "kwota": "amount",
   "notatka": "note",
   "notka": "nte",
   "zwrot": "refund",
   "ma": "has",
   "wynik": "result"
  },
  "regula": "df.drop removes the given columns or rows and returns a NEW table without them (the original stays until you assign the result).",
  "sens": "A common pitfall: <code>df.drop(columns='x')</code> on its own changes nothing in df — you have to assign the result: <code>df = df.drop(...)</code>.",
  "na_tabeli": "df = df.drop(columns=[\"note\"])",
  "opis": "<p><code>columns=[…]</code> — columns; <code>index=[…]</code> — row labels; <code>errors=\"ignore\"</code> — a missing name is not an error.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "arguments"
    }
   ],
   "dane": "if _blad:\n    _t = 'without <code>columns=</code> drop looks for the name among ROW LABELS (0, 1) — and it is not there.' if 'not found' in _blad and 'columns' not in '''{W}''' else ('there is no notka column (a typo). <code>errors=\"ignore\"</code> would silence the error.' if 'not found' in _blad else _blad)\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    if wynik is None: _o = '<span class=\"zle\">wynik = None</span> — with <code>inplace=True</code> drop changes df in place and RETURNS None. Write <code>df = df.drop(columns=[…])</code>.'\n    else: _o = 'A new table without the given columns/rows; df still has: ' + ', '.join(df.columns) + ' (the original is unchanged until you assign the result).'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "inplace returns None",
     "uwaga": "<code>wynik = df.drop(…, inplace=True)</code> → result is None (and df is already without the column). Do not combine assignment with inplace."
    },
    {
     "etykieta": "without columns=",
     "uwaga": "<code>df.drop(\"notatka\")</code> → KeyError: ['note'] not found in axis — it looks among the rows."
    },
    {
     "etykieta": "typo",
     "uwaga": "<code>columns=[\"notka\"]</code> → KeyError. With <code>errors=\"ignore\"</code> the error disappears — but the note column is still there."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "df[[\"a\", \"b\"]] (keep)"
   ],
   null
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-12": {
  "_nazwy": {
   "oryg": "orig",
   "kwota": "amount",
   "kopia": "clone",
   "duze": "big"
  },
  "regula": "df.copy() makes an independent copy of the table — changes in the copy do not break the original.",
  "na_tabeli": "backup = df.copy()",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "change",
     "opcje": [
      [
       "clone = orig.copy()"
      ],
      [
       "alias = orig"
      ],
      [
       "slice .copy()"
      ],
      [
       "loc in the original"
      ]
     ]
    }
   ],
   "dane": "_W = '''{W}'''\n_po = oryg['kwota'].tolist()\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    if _po == [10, 20, 30]: _o = 'oryg unchanged ' + str(_po) + ' — ' + ('<code>.copy()</code> is a separate object.' if 'copy' in _W else 'it was the slice copy that changed.')\n    elif 'alias' in _W: _o = f'<span class=\"zle\">oryg changed too: {_po}</span> — <code>alias = oryg</code> is a second NAME for the same table, not a copy.'\n    else: _o = f'<code>.loc[maska, \"kwota\"] = 0</code> changes the ORIGINAL on purpose: {_po}.'\n    _rys = {'tabele': [_tab(oryg, 'oryg after the change')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "= is not a copy",
     "uwaga": "<code>alias = oryg</code>, then <code>alias[\"kwota\"] = 0</code> → orig also has only zeros. It is the same table under two names."
    },
    {
     "etykieta": "you want to change the original",
     "uwaga": "Change selected rows of the original through <code>loc[mask, column] = …</code>, not through a slice. A slice without <code>.copy()</code> gives SettingWithCopyWarning (in pandas 3 there is no warning — the original silently stays unchanged)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "mutability"
   ],
   [
    null,
    "loc (change in the original)"
   ],
   [
    null,
    "copy in NumPy"
   ],
   null
  ],
  "sens": "Use it when you cut out part of a table and want to keep changing it: <code>large = df[df[\"amount\"] &gt; 100].copy()</code>. It is also useful before risky cleaning."
 },
 "lex-pd-k-str": {
  "title": "Text methods for a column",
  "intro": "<p><code>.str</code> gives Python string methods for a whole column at once; gaps (NaN) cause no error.</p>"
 },
 "metoda-pd-str-lower": {
  "_nazwy": {
   "miasta": "cities",
   "wynik": "result"
  },
  "regula": ".str.lower() / .str.upper() change the letter case of all texts in a column at once.",
  "sens": "In the example 4 spellings turn into 2 cities — without it groupby would count <code>Poznań</code> three times separately.",
  "na_tabeli": "df[\"city\"] = df[\"city\"].str.lower()",
  "opis": "<p><code>.str.lower()</code>, <code>.str.upper()</code>, <code>.str.title()</code> (First Capital), <code>.str.capitalize()</code>.</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: nunique"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "strings only"
      ],
      [
       "with a number"
      ]
     ]
    },
    {
     "etykieta": "method"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a Series has no string methods — the <code>.str</code> \"adapter\" leads to the text in a column: <code>miasta.str.lower()</code>.'}\nelse:\n    _o = f'Different cities: {miasta.nunique()} → {wynik.nunique()}.'\n    if 'lower' in '''{M}''' and miasta.dtype == object and not wynik.isna().any(): _o += ' <code>Poznań, POZNAŃ, poznań</code> are now one.'\n    if wynik.isna().any(): _o = '<span class=\"zle\">The number 1 turned into NaN</span> — .str works only on text; other values in a mixed column are lost.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without .str",
     "uwaga": "<code>miasta.lower()</code> → AttributeError: 'Series' object has no attribute 'lower'. String methods work through <code>.str</code>."
    },
    {
     "etykieta": "a number in the column",
     "uwaga": "In a mixed column <code>.str.lower()</code> turns the number 1 into NaN — with no warning."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "lower() on a string"
   ]
  ]
 },
 "metoda-pd-str-strip": {
  "_nazwy": {
   "miasta": "cities",
   "wynik": "result",
   "Nowy": "New",
   "Sącz": "York"
  },
  "regula": ".str.strip() removes spaces (and newlines) from the start and end of every text in a column.",
  "sens": "In the example 4 different texts become 3: spaces at the edges turned one city into two different ones.",
  "na_tabeli": "df[\"city\"] = df[\"city\"].str.strip()",
  "opis": "<p>no argument — whitespace; <code>strip(\"$\")</code> — the given characters; <code>lstrip</code> / <code>rstrip</code> — only left / right.</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: nunique"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "fourth",
     "opcje": [
      [
       "\"New York\""
      ],
      [
       "\"New  York\" (2 spaces)"
      ]
     ]
    },
    {
     "etykieta": "method"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = f'Different cities: {miasta.nunique()} → {wynik.nunique()}: <code>' + ', '.join(repr(v) for v in wynik.unique()) + '</code>.'\n    if any('  ' in v for v in wynik): _o += ' <span class=\"zle\">A double space IN THE MIDDLE stays</span> (\"Nowy  Sącz\") — strip cleans only the edges.'\n    if r'''{M}''' == '.str.rstrip()': _o += ' <span class=\"zle\">rstrip cleans only the right edge</span> — <code> Poznań</code> with a leading space stays separate.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "spaces in the middle",
     "uwaga": "<code>.str.strip()</code> does not touch the middle: \"New  York\" (2 spaces) stays. For that: <code>.str.replace(r\"\\s+\", \" \", regex=True)</code>."
    },
    {
     "etykieta": "right side only",
     "uwaga": "<code>.str.rstrip()</code> cleans only the end — <code> Poznań</code> is still a different city."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "map (matching after cleaning)"
   ]
  ]
 },
 "metoda-pd-str-len": {
  "_nazwy": {
   "kody": "codes",
   "wynik": "result"
  },
  "regula": ".str.len() counts the characters in every text of a column — e.g. to catch postcodes that are too short.",
  "na_tabeli": "df[df[\"code\"].str.len() != 6]",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "third code",
     "opcje": [
      [
       "\"60-101 \" (space)"
      ],
      [
       "missing"
      ]
     ]
    },
    {
     "etykieta": "conversion"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Lengths: ' + str(wynik.tolist()) + '.'\n    if '''{A}''' and 3 in wynik.tolist(): _o = '<span class=\"zle\">The gap has length 3</span> — <code>astype(str)</code> turned NaN into the string \"nan\". A missing code looks like an \"almost correct\" entry.'\n    elif wynik.isna().any(): _o += ' NaN stays NaN, and the whole series is float (6.0 instead of 6).'\n    _zle = kody[(wynik != 6)].tolist()\n    _o += ' Suspicious (≠ 6 characters): ' + ', '.join(repr(v) for v in _zle) + '.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "nan as a string",
     "uwaga": "<code>kody.astype(str).str.len()</code> → the gap has length 3 (the string \"nan\"). (In pandas 3 the gap stays a gap: NaN)."
    },
    {
     "etykieta": "invisible space",
     "uwaga": "\"60-101 \" with a space has 7 characters — it looks fine, but will not pass the test. First <code>.str.strip()</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "df[mask]"
   ],
   null
  ],
  "sens": "Use it to check fields of fixed length: postcodes, phone numbers, ID numbers. The length of a description can also be an ordinary feature for a model."
 },
 "metoda-pd-str-contains": {
  "_nazwy": {
   "produkty": "products",
   "nazwa": "name",
   "maska": "hits",
   "wynik": "result",
   "Mysz": "Mouse",
   "kabel": "cable",
   "Kabel": "Cable",
   "Zasilacz": "Charger",
   "Klawiatura": "Keyboard"
  },
  "nazwa": ".str.contains(pattern)",
  "regula": ".str.contains(pattern) checks whether a text contains a given fragment (e.g. \"usb\") — it gives a True/False mask for filtering rows.",
  "sens": "Why: filtering by a piece of text — all \"USB\" products, all addresses from a given city.",
  "na_tabeli": "df[df[\"product\"].str.contains(\"usb\", case=False, na=False)]",
  "opis": "<p><code>case=False</code> — ignore letter case; <code>na=False</code> — gaps as \"no\"; <code>regex=False</code> — search literally (by default the pattern is a regex, e.g. <code>\"usb|hdmi\"</code>).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "search"
    },
    null,
    null,
    null,
    {
     "etykieta": "fourth"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'an empty name (None) gives a gap in the mask instead of True/False — the filter does not know what to do with it. Add <code>na=False</code>.'}\nelse:\n    _o = 'Found: ' + (', '.join(wynik['nazwa']) if len(wynik) else '(nothing)') + '.'\n    if '''{Q}''' == '\"3.5\"' and '{RX}' == '': _o = '<span class=\"zle\">\"Zasilacz 345W\" matches too</span> — by default the pattern is a regex, and a dot means \"any character\". Literally: <code>regex=False</code>.'\n    if '{CS}' == '' and '''{Q}''' == '\"usb\"': _o += ' Without <code>case=False</code> \"Mysz USB\" does not match \"usb\".'\n    _rys = {'tabele': [_tab(produkty, 'produkty (crossed out = no match)', skresl=[i for i in range(len(produkty)) if i not in wynik.index])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "gap without na=False",
     "uwaga": "An empty name (None) gives a gap in the mask → ValueError: Cannot mask with non-boolean array containing NA / NaN values. (In pandas 3 there is no error, a gap counts as False). <code>na=False</code> helps."
    },
    {
     "etykieta": "dot in a regex",
     "uwaga": "<code>contains(\"3.5\")</code> also catches \"345W\" — in a regex a dot is any character. Literally: <code>regex=False</code>."
    },
    {
     "etykieta": "letter case",
     "uwaga": "Without <code>case=False</code> \"usb\" will not find \"Mouse USB\"."
    }
   ]
  },
  "dalej": [
   [
    null,
    ".isin (whole values)"
   ],
   null,
   [
    null,
    "df[mask]"
   ],
   null
  ]
 },
 "metoda-pd-str-replace": {
  "_nazwy": {
   "ceny": "prices",
   "wynik": "result"
  },
  "nazwa": ".str.replace(old, new)",
  "regula": ".str.replace(old, new) swaps a FRAGMENT of text in every value of a column (e.g. removes a currency sign, turns a comma into a dot).",
  "na_tabeli": "df[\"price\"] = df[\"price\"].str.replace(\" PLN\", \"\").str.replace(\",\", \".\")",
  "opis": "<p><code>regex=False</code> (the default in pandas 2) — literally; <code>regex=True</code> — a pattern, e.g. <code>r\"\\s+\"</code> (any spaces). The result is still text — finish with <code>astype(float)</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "steps",
     "opcje": [
      [
       "currency, spaces, comma"
      ],
      [
       "without removing spaces"
      ],
      [
       ".replace instead of .str.replace"
      ],
      [
       "regex dot"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    if 'z\\u0142' in _blad: _t = 'the text still has <code>zł</code> — <code>.replace</code> (without .str) changes only WHOLE cells equal to <code> zł</code>, and there are none here.'\n    elif \"''\" in _blad or 'empty' in _blad: _t = 'a dot in a regex is \"any character\" — everything was removed and empty strings were left.'\n    elif '1 200' in _blad: _t = 'the space separating thousands (\"1 200\") is still in the number.'\n    else: _t = _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': 'Each step swaps a fragment in every cell; at the end text → float: ' + str(wynik.tolist()) + f', sum {wynik.sum():.2f}.'}",
   "pulapki": [
    {
     "etykieta": "thousands space",
     "uwaga": "Without removing spaces \"1 200.00\" is not a number → ValueError: could not convert string to float: '1 200.00'."
    },
    {
     "etykieta": ".replace is not .str.replace",
     "uwaga": "<code>.replace(\" zł\", \"\")</code> looks for a cell exactly equal to <code> zł</code> — it changes nothing, <code>zł</code> stays → ValueError."
    },
    {
     "etykieta": "dot with regex=True",
     "uwaga": "<code>.str.replace(\".\", \"\", regex=True)</code> removes ALL characters (dot = any character) → an empty string and ValueError."
    }
   ]
  },
  "dalej": [
   [
    null,
    ".replace (whole values)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-3": {
  "_nazwy": {
   "osoby": "people",
   "wynik": "result",
   "Kowalski": "Smith",
   "Jan": "John",
   "Nowak": "Brown",
   "Wiśniewska": "Taylor",
   "Ewa": "Eve",
   "Piotr": "Peter"
  },
  "regula": ".str.split(sep) cuts every text of a column at the separator (e.g. a comma) into parts — as lists or as separate columns.",
  "na_tabeli": "df[[\"surname\", \"name\"]] = df[\"person\"].str.split(\", \", expand=True)",
  "opis": "<p><code>expand=True</code> — each part in its own column; <code>.str[0]</code> / <code>.str[-1]</code> — the first / last part; <code>n=1</code> — at most one split.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "third",
     "opcje": [
      null,
      [
       "\"Peter\" (no comma)"
      ]
     ]
    },
    null,
    {
     "etykieta": "then",
     "opcje": [
      null,
      [
       ".str[1] (first name)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Result: ' + str(wynik.values.tolist() if hasattr(wynik, 'columns') else wynik.tolist()) + '.'\n    if hasattr(wynik, 'columns') and wynik.isna().any().any(): _o = '<span class=\"zle\">\"Piotr\" has no comma</span> → None in the second column. With expand=True missing parts are gaps.'\n    elif not hasattr(wynik, 'columns') and any(isinstance(v, str) and v.startswith(' ') for v in wynik): _o += ' <span class=\"zle\">The space after the comma stayed</span> (\" Jan\") — add <code>.str.strip()</code> or split on <code>\", \"</code>.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "the space stays",
     "uwaga": "<code>split(\",\")</code> + <code>.str[1]</code> → ' John' with a leading space. Split on <code>\", \"</code> or add <code>.str.strip()</code>."
    },
    {
     "etykieta": "no separator",
     "uwaga": "\"Peter\" without a comma: with expand=True the second column gets None, with <code>.str[1]</code> — NaN."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "explode (list → rows)"
   ],
   null,
   [
    null,
    "split on a string"
   ]
  ]
 },
 "metoda-tworzenie-nowych-cech-feature-engineering-6": {
  "_nazwy": {
   "imiona": "names",
   "wynik": "result"
  },
  "nazwa": ".str.extract(regex) — a feature from text",
  "regula": ".str.extract(regex) pulls out of a text the fragment that matches a pattern — e.g. the title \"Mr\" from \"Braund, Mr. Owen\".",
  "na_tabeli": "df[\"code\"] = df[\"address\"].str.extract(r\"(\\d{2}-\\d{3})\")",
  "opis": "<p>a group in parentheses <code>( )</code> — this goes into the result; <code>expand=False</code> — one group → Series; several groups → a DataFrame (a column per group).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "pattern",
     "opcje": [
      null,
      [
       " ([A-Za-z]+).  (no \\)"
      ],
      [
       " [A-Za-z]+\\.  (no parentheses)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _t = 'the pattern has no group in parentheses ( ) — extract does not know what to pull out.' if 'capture group' in _blad else _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'Extracted: ' + str(wynik.tolist()) + '.'\n    if 'tytu' in wynik.tolist(): _o = '<span class=\"zle\"><code>Bez tytułu</code> gave <code>tytu</code></span> — a dot without <code>\\\\</code> is \"any character\" (here <code>ł</code>). A literal dot: <code>\\\\.</code>.'\n    elif wynik.isna().any(): _o += ' No match → NaN (check <code>isna().sum()</code>).'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "dot without \\",
     "uwaga": "<code>r\" ([A-Za-z]+).\"</code> — from <code>Bez tytułu</code> (\"no title\") it extracts <code>tytu</code> (the dot caught <code>ł</code>)."
    },
    {
     "etykieta": "no parentheses",
     "uwaga": "A pattern without ( ) → ValueError: pattern contains no capture groups."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "feature engineering"
   ]
  ]
 },
 "lex-pd-k-dt": {
  "title": "Date components",
  "intro": "<p>Year, month, day of the week from a datetime column.</p>"
 },
 "metoda-pandas-leksykon-dodatkowe-5": {
  "_nazwy": {
   "daty": "dates",
   "wynik": "result"
  },
  "nazwa": ".dt  (date accessor)",
  "regula": ".dt pulls the individual components out of a date column: year, month, day, day of the week, quarter…",
  "na_tabeli": "df[\"month\"] = df[\"date\"].dt.month",
  "opis": "<ul><li><code>.dt.year</code>, <code>.month</code>, <code>.day</code>, <code>.hour</code></li><li><code>.dt.dayofweek</code> (0 = Mon; the same: <code>.dt.day_of_week</code>, <code>.dt.weekday</code>); <code>.dt.day_name()</code>; <code>.dt.quarter</code></li><li><code>.dt.to_period(\"M\")</code> — \"2024-03\" for grouping</li></ul><p><code>.dt.isocalendar().week</code> — the week number (the old <code>.dt.week</code> was removed in pandas 2); <code>.dt.month_name()</code> — the month name; <code>.dt.is_month_end</code> — whether it is the last day of the month.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "column",
     "opcje": [
      [
       "dates (to_datetime)"
      ],
      [
       "text"
      ]
     ]
    },
    {
     "etykieta": "component"
    }
   ],
   "dane": "_PL = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']\nif _blad:\n    _t = 'the column is TEXT, not dates — first <code>pd.to_datetime</code>.' if 'datetimelike' in _blad else _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _W = '''{W}'''\n    _o = 'Result: ' + str(wynik.tolist()) + '.'\n    if 'dayofweek' in _W: _o = '<b>0 = Monday</b>, 6 = Sunday (not 1–7!): ' + ', '.join(f'{v}={_PL[v]}' for v in wynik.tolist()) + '.'\n    elif 'day_name' in _W: _o = 'Day names are in ENGLISH — for a report in another language translate them with <code>map</code>.'\n    elif '>= 5' in _W: _o = 'Weekend: dayofweek ≥ 5 (Saturday = 5, Sunday = 6).'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "the week starts at zero",
     "uwaga": "<code>dt.dayofweek</code>: Monday 4 March → 0, Saturday → 5, Sunday → 6. Not 1–7."
    },
    {
     "etykieta": "dates as text",
     "uwaga": "On a text column <code>.dt</code> → AttributeError: Can only use .dt accessor with datetimelike values."
    },
    {
     "etykieta": "names in English",
     "uwaga": "<code>dt.day_name()</code> → Monday, Saturday, Sunday."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "groupby (e.g. by month)"
   ],
   null,
   [
    null,
    "time series"
   ],
   null,
   null,
   [
    null,
    "UTC time and time zones"
   ]
  ]
 },
 "metoda-pd-dt-to-period": {
  "_nazwy": {
   "sprzedaz": "sales",
   "data": "date",
   "kwota": "amount",
   "wynik": "result",
   "kolumna": "column",
   "zostaje": "stays",
   "tekstem": "text"
  },
  "nazwa": "series.dt.to_period(\"M\")",
  "regula": ".dt.to_period(\"M\") turns a date into a PERIOD — a month (2024-03), a quarter, a week or a year.",
  "sens": "A typical step before groupby: monthly sales without separately cutting out the year and month.",
  "na_tabeli": "df.groupby(df[\"date\"].dt.to_period(\"M\"))[\"amount\"].sum()",
  "opis": "<ul><li><code>freq</code>: <code>\"M\"</code> — month, <code>\"Q\"</code> — quarter, <code>\"Y\"</code> — year, <code>\"W\"</code> — week (Mon–Sun), <code>\"D\"</code> — day</li><li>Back to a date (the 1st day of the period): <code>.dt.to_timestamp()</code></li><li>The same through a time index: <code>resample(\"MS\")</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "date",
     "opcje": [
      null,
      [
       "text"
      ]
     ]
    },
    {
     "etykieta": "group by"
    }
   ],
   "dane": "_T = {'datetimelike': 'the date column is text — .dt works only on dates. First pd.to_datetime.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _klucz = sprzedaz.groupby({G}).ngroup()\n    _o = 'Groups: ' + str(len(wynik)) + '.'\n    if 'month' in '''{G}''': _o = '<span class=\"zle\">December 2023 + December 2024 in one group</span> — dt.month loses the year.'\n    _rys = {'tabele': [_tab(sprzedaz, 'input (colour = group)', grupy=_klucz.tolist())], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "dt.month",
     "uwaga": "<code>dt.month</code> knows only the month number: December 2023 and December 2024 end up in one group (190). <code>to_period(\"M\")</code> keeps the year too."
    },
    {
     "etykieta": "dates as text",
     "uwaga": "A column read from CSV without <code>parse_dates</code> is text — <code>.dt</code> does not work (AttributeError). First <code>pd.to_datetime</code>."
    }
   ]
  }
 },
 "metoda-pd-dt-isocalendar": {
  "_nazwy": {
   "sprzedaz": "sales",
   "data": "date",
   "kwota": "amount",
   "wynik": "result"
  },
  "nazwa": "series.dt.isocalendar()",
  "regula": ".dt.isocalendar() splits a date into the year, week number and day of the week according to the ISO calendar (the week starts on Monday) — the basis of weekly reports.",
  "na_tabeli": "df[\"week\"] = df[\"date\"].dt.isocalendar().week",
  "opis": "<p>No parameters; returns a DataFrame with the columns <code>year</code>, <code>week</code>, <code>day</code> (1 = Monday … 7 = Sunday — unlike <code>dt.dayofweek</code>, where Monday = 0). The week number alone: <code>.dt.isocalendar().week</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "group by",
     "opcje": [
      [
       "ISO year + week"
      ],
      [
       "week only"
      ],
      [
       "dt.year + week"
      ]
     ]
    }
   ],
   "dane": "_T = {}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _klucz = sprzedaz.groupby({K}).ngroup()\n    _o = 'Weeks in the result: ' + str(len(wynik)) + ' — 30.12.2024 is separate (week 1 of 2025).'\n    if len(wynik) < 3: _o = '<span class=\"zle\">30.12.2024 glued to 1–3 January 2024</span> — the same week number (1), a different ISO year.'\n    _rys = {'tabele': [_tab(pd.concat([sprzedaz, iso], axis=1), 'input + isocalendar (colour = group)', grupy=_klucz.tolist())], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "week number only",
     "uwaga": "Grouping by <code>week</code> alone: 30.12.2024 (a Monday) is week 1… of 2025, so it lands together with 1–3 January 2024 (sum 200). Group by the ISO year and the week."
    },
    {
     "etykieta": "calendar year + ISO week",
     "uwaga": "The year from <code>dt.year</code> (2024) and the ISO week (1) also glue 30.12.2024 to the start of January. The year must be ISO: <code>iso[\"year\"]</code>."
    }
   ]
  }
 },
 "lex-pd-k-sort": {
  "title": "Order and positions",
  "intro": "<p>Ordering rows, the largest/smallest values and the position in a ranking.</p>"
 },
 "metoda-pandas-leksykon-dodatkowe-10": {
  "_nazwy": {
   "sklepy": "shops",
   "miasto": "city",
   "obrot": "turnover",
   "wynik": "result"
  },
  "nazwa": "df.sort_values(column)",
  "regula": "sort_values puts rows in order by the values in a column (ascending or descending) — e.g. receipts from the largest.",
  "na_tabeli": "df.sort_values(\"amount\", ascending=False)",
  "opis": "<p><code>by</code> — a column or a list (the second one breaks ties); <code>ascending=False</code> — descending (with a list: a list of True/False); <code>na_position=\"first\"</code>; <code>key=</code> — sort by a transformed value.</p>",
  "sterowanie": {
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Order: <code>' + ', '.join(wynik['miasto']) + '</code>; labels travel with the rows: ' + str(list(wynik.index)) + '.'\n    if '''{B}''' == '\"miasto\"' and '{K}' == '': _o = '<span class=\"zle\"><code>warszawa</code> before <code>Łódź</code>, but after <code>Kraków</code></span> — text is sorted by character codes: lowercase after uppercase, non-English letters (<code>Ł</code>) at the very end.'\n    elif '\\u0141\\u00f3d\\u017a' == wynik['miasto'].iloc[-1] and '\"obrot\"' in '''{B}''': _o += ' Gaps (<code>Łódź</code>) go to the end — <code>na_position=\"first\"</code> puts them first.'\n    _rys = {'tabele': [_tab(sklepy, 'before sorting')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "sorting text",
     "uwaga": "<code>sort_values(\"miasto\")</code>: <code>Bydgoszcz, Gdańsk, Kraków, warszawa, Łódź</code> — lowercase \"w\" after the capitals, <code>Ł</code> at the end (character-code order, not dictionary order)."
    },
    {
     "etykieta": "gap at the end",
     "uwaga": "NaN (<code>Łódź</code>) always lands at the end — also with descending sorting. <code>na_position=\"first\"</code> changes that."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "nlargest (top N)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-21": {
  "_nazwy": {
   "sprzedaz": "sales",
   "wynik": "result",
   "sty": "jan",
   "lut": "feb"
  },
  "regula": "sort_index puts rows in the order of their labels (the index), not their values.",
  "na_tabeli": "df.sort_index()",
  "opis": "<p><code>ascending=False</code> — descending; <code>axis=1</code> — sorts COLUMNS by name.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "labels",
     "opcje": [
      [
       "numbers 10, 2, 1"
      ],
      [
       "strings \"10\", \"2\", \"1\""
      ],
      [
       "jan, feb, mar"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Labels after sorting: ' + str(list(wynik.index)) + '.'\n    if '\"10\"' in '''{IX}''': _o = '<span class=\"zle\">String labels: \"1\", \"10\", \"2\"</span> — sorted like in a dictionary, character by character. Keep months as numbers.'\n    elif 'sty' in '''{IX}''': _o = '<span class=\"zle\">feb, jan, mar</span> — alphabetically, not by the calendar. Numbers 1–12 or an ordered type give the month order.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "numbers as text",
     "uwaga": "The labels \"10\", \"2\", \"1\" sort as \"1\", \"10\", \"2\"."
    },
    {
     "etykieta": "months as words",
     "uwaga": "\"jan\", \"feb\", \"mar\" after sort_index → feb, jan, mar (the alphabet)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "reindex (your own order)"
   ]
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-25": {
  "_nazwy": {
   "ceny": "prices",
   "wynik": "result",
   "mysz": "mouse",
   "kabel": "cable"
  },
  "nazwa": "series.nlargest(n)",
  "regula": "nlargest(n) returns the n largest values (from the largest) — a shortcut for \"sort descending and take the first n\"; nsmallest — the n smallest.",
  "na_tabeli": "df.nlargest(5, \"amount\")",
  "opis": "<p><code>n</code> — how many values; <code>keep</code> — a tie at the boundary: \"first\" (default), \"last\", \"all\"; on a DataFrame: <code>df.nlargest(3, \"amount\")</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    null,
    {
     "opcje": [
      [
       "(default first)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Result: ' + ', '.join(f'{k} ({v})' for k, v in wynik.items()) + '.'\n    if '''{KP}''' == '' and {N} == 2: _o += ' <span class=\"zle\">tablet (also 900) dropped out</span> — with a tie at the boundary the first one stays by default. All ties: <code>keep=\"all\"</code>.'\n    if '''{KP}''' and len(wynik) > {N}: _o += ' <code>keep=\"all\"</code>: a tie at the boundary → more results than n.'\n    _rys = {'slupki': [[k, int(v), '#a35a3c' if k in wynik.index else '#c8bfa8'] for k, v in ceny.items()], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "tie at the boundary",
     "uwaga": "<code>nlargest(2)</code> → laptop, monitor. The tablet also costs 900, but drops out without a word."
    },
    {
     "etykieta": "keep=\"all\"",
     "uwaga": "<code>nlargest(2, keep=\"all\")</code> → laptop, monitor, tablet: 3 results, because of the tie for second place."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "top N in a group"
   ]
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-19": {
  "_nazwy": {
   "sprzedaz": "sales",
   "wynik": "result",
   "sty": "jan",
   "lut": "feb",
   "kwi": "apr"
  },
  "nazwa": "series.idxmax() / series.idxmin()",
  "regula": "idxmax() tells you WHERE the largest value is (idxmin — the smallest) — it returns the label, not the number itself.",
  "na_tabeli": "df.loc[df[\"amount\"].idxmax()]",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "etykieta": "April"
    }
   ],
   "dane": "if _blad:\n    _t = 'an empty series has no maximum.' if 'empty' in _blad else _blad.split(': ', 1)[-1]\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _W = '''{W}'''\n    _mx = sprzedaz.max()\n    _rem = sprzedaz[sprzedaz == _mx].index.tolist()\n    _o = 'Result: ' + repr(wynik) + '.'\n    if 'idxmax' in _W and len(_rem) > 1: _o = f'<span class=\"zle\">idxmax → {wynik!r}, but {_rem[1]!r} has the same ({_mx:g})</span> — with a tie the FIRST occurrence counts. All of them: <code>s[s == s.max()].index</code>.'\n    elif 'argmax' in _W: _o = f'argmax → {wynik} — this is a POSITION (from 0), not a month label.'\n    elif 'max()' in _W and 'idx' not in _W: _o = f'max() → {wynik} — HOW MUCH, but not WHERE. Where: <code>idxmax()</code>.'\n    _rys = {'slupki': [[k, (float(v) if v == v else 0), '#a35a3c' if k == wynik else None] for k, v in sprzedaz.items()], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "tie",
     "uwaga": "April = 300, the same as February: <code>idxmax()</code> → 'feb'. The second maximum disappears from the answer."
    },
    {
     "etykieta": "argmax is a position",
     "uwaga": "<code>argmax()</code> → 1 (the second position), not 'feb'. <code>idxmax()</code> gives the label."
    }
   ]
  },
  "sens": "Use it when you ask \"who\" or \"when\", not \"how much\": in which month sales were highest. With <code>loc</code> you get the whole row at once."
 },
 "metoda-pd-rank": {
  "_nazwy": {
   "wyniki": "scores",
   "zawodnik": "player",
   "punkty": "points",
   "miejsce": "place"
  },
  "regula": ".rank() gives each value its place in the ranking (1, 2, 3…) without changing the order of rows; method says what to do with a tie.",
  "na_tabeli": "df[\"place\"] = df[\"amount\"].rank(ascending=False)",
  "opis": "<p><code>ascending=False</code> — 1 = the largest; <code>method</code> — \"average\" (default), \"min\", \"max\", \"dense\", \"first\"; <code>pct=True</code> — a percentile 0–1.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "opcje": [
      null,
      [
       "(default True)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = {'average': 'average: a tie gets the MEAN of the places (3 and 4 → 3.5).', 'min': 'min: like on a podium — a tie gets the better place (3, 3), and the next one is 5.', 'dense': 'dense: no gaps — 3, 3, then 4.', 'first': 'first: the order in the data breaks a tie.'}['{M}']\n    if '{A}' == '': _o = '<span class=\"zle\">Place 1 went to the WORST score</span> — by default the ranking is ascending (1 = the smallest value). A \"who is best\" ranking: <code>ascending=False</code>.'\n    _rys = {'tabele': [_tab(wyniki, 'wyniki', wyroznij=['miejsce'])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "ascending by default",
     "uwaga": "Without <code>ascending=False</code> place 1 goes to Ewa with 60 points — the weakest."
    },
    {
     "etykieta": "mean on a tie",
     "uwaga": "The default <code>method=\"average\"</code>: Ala and Cyryl get 3.5 — an odd \"half place\"."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "RANK() in SQL"
   ],
   [
    null,
    "rank correlation"
   ]
  ]
 },
 "tworzenie-nowych-cech-feature-engineering": {
  "title": "New columns and replacing values",
  "intro": "<p>Computing a new column from existing ones, swapping values, splitting numbers into ranges, encoding categories.</p>"
 },
 "metoda-tworzenie-nowych-cech-feature-engineering-1": {
  "_nazwy": {
   "koszyk": "basket",
   "produkt": "product",
   "szt": "qty",
   "cena": "price",
   "chleb": "bread",
   "mleko": "milk",
   "ser": "cheese",
   "nowa": "new"
  },
  "nazwa": "df['new'] = operation",
  "regula": "df[\"new\"] = operation creates a new column from existing ones (e.g. amount = qty × price) — pandas computes all rows at once, without a loop.",
  "na_tabeli": "df[\"amount\"] = df[\"price\"] * df[\"qty\"]",
  "opis": "<p>column with column — row by row; column with a number — the same number for every row; a condition (<code>&gt;</code>) — a True/False column.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation",
     "opcje": [
      [
       "qty * price"
      ],
      [
       "price / qty"
      ],
      [
       "price * 1.23"
      ],
      [
       "price > 4"
      ]
     ]
    },
    {
     "etykieta": "qty of milk"
    },
    {
     "etykieta": "cheese price",
     "opcje": [
      null,
      [
       "missing"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _w = koszyk['nowa'].tolist()\n    _o = 'The operation is computed row by row, without a loop: ' + str([round(v, 2) if v == v else 'NaN' for v in _w]) + '.'\n    if any(v != v for v in _w): _o = '<span class=\"zle\">NaN in any column → NaN in the result</span> (the cheese price is missing). ' + ('<span class=\"zle\">0 / 0 also gives NaN, not an error.</span>' if '/' in '''{OP}''' else '')\n    elif any(v in (float('inf'), float('-inf')) for v in _w): _o = '<span class=\"zle\">Division by 0 gives inf</span>, not an error — a later mean will also come out inf.'\n    _rys = {'tabele': [_tab(koszyk.astype(object).where(~koszyk.isin([np.inf, -np.inf]), 'inf'), 'koszyk', wyroznij=['nowa'])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "missing data",
     "uwaga": "The cheese price is missing → NaN in the new column too. Operations on columns carry gaps forward."
    },
    {
     "etykieta": "division by 0",
     "uwaga": "<code>cena / szt</code> with qty = 0 → inf (infinity), with no error and no warning."
    }
   ]
  },
  "dalej": [
   [
    null,
    ".apply (logic with if)"
   ],
   [
    null,
    "np.where (condition)"
   ],
   [
    null,
    "percentage share"
   ],
   [
    null,
    "vectorisation"
   ],
   [
    null,
    "feature engineering"
   ],
   [
    null,
    "assign (in a chain)"
   ]
  ]
 },
 "metoda-pd-assign": {
  "_nazwy": {
   "koszyk": "basket",
   "cena": "price",
   "szt": "qty",
   "cena_zl": "price_pln",
   "wartosc": "value",
   "wynik": "result"
  },
  "nazwa": "df.assign(new=...)",
  "regula": "assign(new=…) adds a column and returns a NEW frame (the original stays unchanged) — so it can be plugged into a method chain: read → filter → assign → groupby.",
  "na_tabeli": "df.assign(gross=df[\"price\"] * 1.23)",
  "opis": "<ul><li>Column name = argument name (<code>value=…</code>, no quotes; a name with a space: <code>**{\"gross price\": …}</code>)</li><li>value: a series, a number or <code>lambda d: …</code> — the lambda gets the frame from the previous step of the chain</li><li>several columns at once, later ones can use earlier ones</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "value",
     "opcje": [
      null,
      [
       "basket[\"price_pln\"] * …"
      ]
     ]
    },
    {
     "etykieta": "show"
    }
   ],
   "dane": "_T = {'cena_zl': 'the cena_zl column is not in the original — it was created in the chain. Use lambda d: d[\"cena_zl\"].'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'Shown frame: <b>{POK}</b>, columns: ' + ', '.join({POK}.columns) + '.'\n    if '{POK}' == 'koszyk': _o = '<span class=\"zle\">The original is unchanged</span> — columns: ' + ', '.join(koszyk.columns) + '. The new frame is in <code>wynik</code>.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without assignment",
     "uwaga": "The shown <code>koszyk</code> is the original. It has no \"value\" column, and the price is still called \"price\": assign and rename return a new frame. Write: <code>koszyk = koszyk.assign(…)</code>."
    },
    {
     "etykieta": "a column from outside the chain",
     "uwaga": "<code>koszyk[\"cena_zl\"]</code> looks for the column in the ORIGINAL, but it was only created in the chain (rename) — KeyError. The lambda <code>lambda d: d[\"cena_zl\"]…</code> gets the frame from the previous step."
    }
   ]
  },
  "dalej": [
   [
    null,
    "df['new'] ="
   ],
   null,
   null,
   null
  ]
 },
 "metoda-pd-pipe": {
  "_nazwy": {
   "bez_zwrotow": "no_refunds",
   "paragony": "receipts",
   "kwota": "amount",
   "wynik": "result"
  },
  "nazwa": "df.pipe(function)",
  "regula": "pipe(function) puts YOUR OWN function into a pandas method chain: df.pipe(f) is the same as f(df), only it reads left to right, step by step.",
  "na_tabeli": "df.pipe(clean)  # clean = your function",
  "opis": "<p>Extra arguments go to the function: <code>df.pipe(f, threshold=100)</code> = <code>f(df, threshold=100)</code>. The function must RETURN a frame (or a series) for the chain to go on.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function",
     "opcje": [
      null,
      [
       "df = df[…] (no return)"
      ]
     ]
    },
    {
     "etykieta": "order"
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'NoneType': 'the function returned nothing (no return), so pipe gave None.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'Sum without refunds: <b>' + str(wynik) + '</b>.'\n    if wynik == 120: _o = '<span class=\"zle\">120 instead of 180</span> — head(2) took 120 and −40, the refund was dropped only afterwards.'\n    _rys = {'slupki': [[str(i), int(v), RD if v < 0 else NB] for i, v in paragony['kwota'].items()], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "function without return",
     "uwaga": "The function changes df locally but returns nothing → pipe gives None and the next step crashes (AttributeError: 'NoneType'…). A function in a chain MUST return a frame."
    },
    {
     "etykieta": "order of steps",
     "uwaga": "First <code>head(2)</code>, then without refunds: of the first two receipts one is a refund — sum 120 instead of 180. In a chain the order changes the result."
    }
   ]
  }
 },
 "metoda-tworzenie-nowych-cech-feature-engineering-2": {
  "_nazwy": {
   "sklepy": "shops",
   "sklep": "shop",
   "obrot": "turnover",
   "udzial_": "share_"
  },
  "nazwa": "percentage share",
  "regula": "Percentage share: you divide each value by the column sum and multiply by 100 — this shows what part of the whole it is.",
  "na_tabeli": "df[\"share\"] = df[\"amount\"] / df[\"amount\"].sum() * 100",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "turnover",
     "opcje": [
      null,
      null,
      [
       "500, 300, missing"
      ]
     ]
    },
    {
     "etykieta": "operation"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _u = sklepy['udzial_%'].tolist()\n    _s = round(sum(v for v in _u if v == v), 1)\n    _o = f'Shares: {_u}, sum {_s}%.'\n    if '//' in '''{OP}''': _o = '<span class=\"zle\">Only zeros</span> — <code>//</code> is INTEGER division: 500 // 1000 = 0. For shares use plain <code>/</code>.'\n    elif any(v != v for v in _u): _o = f'<span class=\"zle\">The shop with a gap has NaN</span>, and sum() skipped the gap — the other shares add up to {_s}%, as if the third shop did not exist.'\n    elif _s != 100: _o += f' <span class=\"zle\">After rounding the sum is {_s}, not 100</span> — that is normal, round only at the end.'\n    _rys = {'slupki': [[s, (v if v == v else 0)] for s, v in zip(sklepy['sklep'], _u)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "sum 99.9",
     "uwaga": "Three equal shops: 33.3 + 33.3 + 33.3 = 99.9. Rounding loses the tails — that is normal."
    },
    {
     "etykieta": "// instead of /",
     "uwaga": "<code>500 // 1000 * 100</code> = 0 — integer division cuts off the fraction, only zeros are left."
    },
    {
     "etykieta": "missing data",
     "uwaga": "Turnover C = NaN: the share of C is NaN, and A and B add up to 100% — the gap silently disappears from the denominator."
    }
   ]
  },
  "dalej": [
   [
    null,
    "share in a group (transform)"
   ],
   null,
   null,
   null,
   null
  ],
  "sens": "Use it when proportions matter, not amounts: which shop brings the largest part of the turnover. Shares also let you compare periods of different scale."
 },
 "metoda-pd-mul-div": {
  "_nazwy": {
   "sprzedaz": "sales",
   "suma": "total",
   "udzial": "share",
   "styczeń": "jan",
   "luty": "feb",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk"
  },
  "nazwa": "df.div(series, axis=0)  /  mul  add  sub",
  "regula": "df.div(series, axis=0) divides each ROW of the table by its number from the series — e.g. by the row sum, to get shares.",
  "sens": "Without axis=0 (and with a plain /) pandas matches the series to the COLUMNS. The same family: add, sub, mul, div. The result always goes \"by labels\", not by order: pandas pairs rows and columns with the same names (<a class=\"analiza-xlink\" data-id=\"pojecie-wyrownywanie\">alignment</a>), and where no pair is found it puts NaN. Methods instead of the signs + − × ÷ give two things: <code>axis</code> (whether the series matches the rows or the columns) and <code>fill_value</code> (what replaces a gap when two tables are combined). Share in percent: <code>sprzedaz.div(suma, axis=0).mul(100)</code>.",
  "na_tabeli": "df[[\"amount\", \"price\"]].div(df[\"qty\"], axis=0)",
  "opis": "<ul><li><code>axis=0</code> / <code>\"index\"</code> — the series matches the rows</li><li><code>axis=1</code> / <code>\"columns\"</code> (default) — the columns</li><li><code>fill_value=0</code> — treat a gap on one side as 0 (only table with table)</li><li><b>sign equivalents:</b> <code>add</code> +, <code>sub</code> −, <code>mul</code> ×, <code>div</code> / <code>truediv</code> ÷, <code>floordiv</code> //, <code>pow</code> **</li><li><code>radd</code>, <code>rsub</code>, <code>rdiv</code> — in reverse order</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "operation"
    },
    {
     "etykieta": "total"
    }
   ],
   "dane": "_T = {'fill_value': 'fill_value does not work for a table with a series — only table with table.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _u = udzial.round(2)\n    _nan = int(_u.isna().sum().sum())\n    _o = f'Shares in a row add up to 1: {_u.sum(axis=1).round(2).tolist()}.'\n    if _nan: _o = f'<span class=\"zle\">{_nan} NaN</span> — the series index ({list(suma.index)}) does not match the ' + ('columns' if udzial.shape[1] > 2 else 'rows') + ' of the table.'\n    _rys = {'tabele': [{'tytul': 'suma', 'kolumny': ['suma'], 'indeks': [str(x) for x in suma.index], 'wiersze': [[int(x)] for x in suma]}, {'tytul': 'result', 'kolumny': [str(c) for c in _u.columns], 'indeks': [str(x) for x in _u.index], 'wiersze': [[None if pd.isna(v) else float(v) for v in w] for w in _u.values.tolist()]}], 'opis': _o, 'porownaj': {'NaN in the result': _nan}}",
   "pulapki": [
    {
     "etykieta": "plain /",
     "uwaga": "<code>sprzedaz / suma</code> matches the series index (cities) to the COLUMN NAMES (months). Nothing matches → all NaN and 3 extra columns named after the cities."
    },
    {
     "etykieta": "column sum instead of row sum",
     "uwaga": "<code>sum()</code> without axis sums the COLUMNS (jan, feb) — its index is the months, and div(…, axis=0) looks for cities → only NaN."
    },
    {
     "etykieta": "fill_value with a series",
     "uwaga": "<code>fill_value</code> works only between two TABLES (e.g. <code>df1.add(df2, fill_value=0)</code>). When dividing by a series → NotImplementedError (in pandas up to 3.0)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "percentage share"
   ],
   [
    null,
    "groupby().transform — share in a group"
   ],
   [
    null,
    "axis — rows or columns"
   ],
   [
    null,
    "alignment by index"
   ],
   [
    null,
    "division by 0 (NumPy)"
   ]
  ]
 },
 "metoda-pd-map": {
  "_nazwy": {
   "ankieta": "survey",
   "odp": "answer",
   "kod": "coded",
   "nie": "no",
   "tak": "yes",
   "Tak": "Yes",
   "chyba": "maybe"
  },
  "nazwa": "Series.map(dict / function)",
  "regula": "Series.map swaps every value of a column according to a dictionary (e.g. \"yes\" → 1, \"no\" → 0) or a function.",
  "sens": "Typical use: turning text answers into numbers (yes / no → 1 / 0), to compute a mean from them or feed them to a model.",
  "na_tabeli": "df[\"vip\"] = df[\"vip\"].map({\"yes\": 1, \"no\": 0})",
  "opis": "<p>a dictionary <code>{old: new}</code> — values outside it get NaN; a function / lambda — for every value; <code>na_action=\"ignore\"</code> — NaN does not go into the function.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "answers",
     "opcje": [
      [
       "yes, no, yes"
      ],
      [
       "yes, no, \"Yes \", maybe"
      ]
     ]
    },
    {
     "etykieta": "cleaning"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _n = int(ankieta['kod'].isna().sum())\n    _o = 'Every value replaced according to the dictionary.'\n    if _n: _o = f'<span class=\"zle\">{_n} × NaN</span> — values outside the dictionary (' + ', '.join(repr(v) for v in ankieta.loc[ankieta['kod'].isna(), 'odp']) + ') disappear without a warning. After map check <code>isna().sum()</code>.'\n    if 'strip' in '''{CZ}''' and _n == 1: _o += ' strip + lower fixed \"Tak \" — only \"chyba\" is left.'\n    _rys = {'tabele': [_tab(ankieta, 'odp → kod', wyroznij=['kod'])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "cleaning is not everything",
     "uwaga": "After <code>.str.strip().str.lower()</code> \"Yes \" matches, but \"maybe\" still → NaN: the dictionary must know EVERY answer."
    },
    {
     "etykieta": "clean data",
     "uwaga": "When all answers are in the dictionary, map replaces them all — no NaN."
    }
   ]
  },
  "dalej": [
   [
    null,
    ".replace (only the given ones)"
   ],
   null,
   null,
   null,
   [
    null,
    "label encoding"
   ]
  ]
 },
 "metoda-pd-replace": {
  "_nazwy": {
   "pomiary": "readings",
   "miasta": "cities",
   "wynik": "result",
   "Kraków": "Krakow"
  },
  "nazwa": ".replace(old, new)",
  "regula": ".replace swaps the given values for others (e.g. the error code −999 for a gap), and leaves all the rest unchanged.",
  "na_tabeli": "df[\"price\"] = df[\"price\"].replace(-999, np.nan)",
  "opis": "<p><code>replace(a, b)</code> — one value; <code>replace({a: b, c: d})</code> — several at once; <code>replace([a, c], b)</code> — several into one.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "series"
    },
    {
     "etykieta": "swap"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Only the given values were swapped, the rest unchanged: ' + str(wynik.tolist()) + '.'\n    if '{ZRO}' == 'miasta' and '-999' not in '''{R}''': _o = '<span class=\"zle\">\"Kraków\" unchanged</span> — replace swaps the WHOLE cell value, not a fragment. A fragment of text: <code>.str.replace</code>.'\n    elif '{ZRO}' == 'miasta': _o = 'There is no −999 among the cities — nothing changed.'\n    elif '-999' in '''{R}''': _o = f'Code −999 → NaN: mean {pomiary.mean():.2f} → {wynik.mean():.2f}.'\n    else: _o = f'<span class=\"zle\">−999 stayed</span> (you are swapping \"Kr\") — the mean {pomiary.mean():.2f} makes no sense.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "does not change a fragment",
     "uwaga": "<code>miasta.replace(\"Kr\", \"X\")</code> changes only a cell exactly equal to \"Kr\" — \"Krakow\" stays."
    },
    {
     "etykieta": "error code as a number",
     "uwaga": "Without the swap −999 counts as an ordinary number: the mean of the readings is −489. After <code>replace(-999, np.nan)</code> — 20.65."
    }
   ]
  },
  "dalej": [
   [
    null,
    "map (everything by a dictionary)"
   ],
   [
    null,
    ".str.replace (fragment)"
   ],
   null,
   null,
   [
    null,
    "where / mask (swap by a condition)"
   ]
  ]
 },
 "metoda-pd-where-mask": {
  "_nazwy": {
   "kwoty": "amounts",
   "wynik": "result"
  },
  "nazwa": "series.where(condition, other) / series.mask(condition, other)",
  "regula": "s.mask(condition, other) swaps the values that MEET the condition (e.g. negative amounts → 0); s.where(condition, other) works the other way — it keeps those that meet it and swaps the rest.",
  "na_tabeli": "df[\"amount\"] = df[\"amount\"].mask(df[\"amount\"] < 0, 0)",
  "opis": "<p><code>cond</code> — a mask or a function <code>lambda s: s &lt; 0</code>; <code>other</code> — what to replace with (a number, a series, a function; none → NaN). The index stays (unlike <code>np.where</code>, which returns a bare array).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    },
    {
     "opcje": [
      null,
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'Result: ' + str(wynik.tolist()) + '.'\n    if '{M}' == 'where': _o = '<span class=\"zle\">where keeps the values that meet the condition</span> — the negatives stayed, and the positives were swapped.'\n    elif wynik.isna().any(): _o = '<span class=\"zle\">Gaps instead of zero and a float type</span> — add a second argument, e.g. 0.'\n    _rys = {'slupki': [[str(i), float(v) if v == v else 0, RD if v != v or v < 0 else NB] for i, v in wynik.items()], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "where instead of mask",
     "uwaga": "The same condition <code>kwoty &lt; 0</code>, but where: the negatives STAY, and the positives turn into 0 — the opposite of what you wanted."
    },
    {
     "etykieta": "without the second argument",
     "uwaga": "Without <code>other</code> the swap goes to NaN, and integers turn into floats (120.0) — because of NaN the series must be float."
    }
   ]
  }
 },
 "metoda-tworzenie-nowych-cech-feature-engineering-3": {
  "_nazwy": {
   "kat": "cat",
   "cena": "price",
   "kat_bez_return": "cat_no_return",
   "koszyk": "basket",
   "produkt": "product",
   "guma": "gum",
   "ser": "cheese",
   "wino": "wine",
   "tania": "cheap",
   "średnia": "medium",
   "droga": "pricey"
  },
  "nazwa": ".apply(function)",
  "regula": ".apply(function) calls your function for every value of a column (or for every row) and collects the results.",
  "sens": "Handy for logic that cannot be written as one operation. Simple calculations are faster on the whole column at once or with <code>np.where</code>.",
  "na_tabeli": "df[\"category\"] = df[\"price\"].apply(cat)  # cat = your function",
  "opis": "<p><code>series.apply(f)</code> — f gets one value; <code>df.apply(f, axis=1)</code> — the whole row (<code>row[\"qty\"] * row[\"price\"]</code>); <code>axis=0</code> — the whole column.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "price of \"?\"",
     "opcje": [
      null,
      [
       "missing"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'The function was called for every price separately.'\n    if koszyk['cena'].isna().any(): _o = '<span class=\"zle\">The missing price got the category \"droga\"</span> — NaN &lt;= 20 and NaN &lt;= 100 give False, so the function reaches the last return. Check <code>pd.isna(cena)</code> at the start.'\n    if '{F}' == 'kat_bez_return': _o = '<span class=\"zle\">None where the function did not reach a return</span> — Python then returns None. Every path must return something.'\n    _rys = {'tabele': [_tab(koszyk, 'koszyk', wyroznij=['kat'])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "NaN goes into the function",
     "uwaga": "A missing price passes through <code>if</code> as False and lands in \"pricey\". For NaN: <code>if pd.isna(cena): return None</code>."
    },
    {
     "etykieta": "missing return",
     "uwaga": "<code>kat_bez_return</code> has no return for expensive items — they get None."
    }
   ]
  },
  "dalej": [
   [
    null,
    "pd.cut (thresholds without a loop)"
   ],
   null,
   null,
   null,
   [
    null,
    "apply on groups"
   ]
  ]
 },
 "metoda-tworzenie-nowych-cech-feature-engineering-4": {
  "_nazwy": {
   "paragony": "receipts",
   "koszyk": "basket",
   "mały": "small",
   "średni": "medium",
   "duży": "large",
   "kwota": "amount"
  },
  "nazwa": "pd.cut(data, bins, labels)",
  "regula": "pd.cut puts numbers into ranges you set yourself (e.g. up to 50 \"small\", up to 100 \"medium\") — it turns a number into a category.",
  "sens": "Why: you turn a number into a category that is easy to describe and compare — \"how many small, medium and large baskets are there\" (then <code>value_counts()</code>).",
  "na_tabeli": "pd.cut(df[\"price\"], bins=[0, 50, 100, 1000], labels=[\"cheap\", \"mid\", \"pricey\"])",
  "opis": "<p><code>bins</code> — the edges (or the number of equal ranges); <code>labels</code> — names (one fewer than the edges); <code>right=False</code> — [a, b); <code>include_lowest=True</code> — the first edge counts too.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "which bound belongs to the range",
     "opcje": [
      [
       "right=True (default)"
      ],
      null
     ]
    },
    {
     "etykieta": "basket names",
     "opcje": [
      [
       "labels=[\"small\", \"medium\", \"large\"]"
      ],
      null,
      null
     ]
    },
    {
     "etykieta": "third receipt"
    },
    {
     "etykieta": "fifth receipt"
    },
    {
     "etykieta": "first edge",
     "opcje": [
      [
       "include_lowest=False (default)"
      ],
      null
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _n = int(koszyk.isna().sum())\n    _o = 'Ranges ' + ('(a, b] — the right bound belongs to the range' if not '''{R}''' else '[a, b) — the left bound belongs to the range') + '.'\n    if '{X}' in ('50', '100'): _o += ' {X} falls into <b>' + str(koszyk.iloc[2]) + '</b>.'\n    if _n: _o = f'<span class=\"zle\">{_n} × NaN</span> — values outside the edges (' + ', '.join(str(v) for v in paragony[koszyk.isna()]) + ') have no range. 0 at edge 0: the first bound does NOT count (<code>include_lowest=True</code>).'\n    _rys = {'tabele': [_tab(pd.DataFrame({'kwota': paragony, 'koszyk': koszyk.astype(str)}), 'kwota → koszyk')], 'opis': _o}\n# p2: include_lowest\nif not _blad and '''{IL}''':\n    if '''{R}''': _rys['opis'] += ' <code>include_lowest=True</code> with <code>right=False</code> adds the LAST edge (1000) to the last range.'\n    elif '{MIN}' == '0': _rys['opis'] = 'Ranges (a, b] — the right bound belongs to the range. <code>include_lowest=True</code>: 0 goes into the first bin — the first range starts just below zero (−0.001, 50].'\n    else: _rys['opis'] += ' <code>include_lowest=True</code> — the first edge (0) also belongs to the first range; here no value lies on it.'",
   "pulapki": [
    {
     "etykieta": "bound 50",
     "uwaga": "50 with <code>bins=[0, 50, …]</code> is still \"small\" (the range (0, 50]). With <code>right=False</code> — already \"medium\"."
    },
    {
     "etykieta": "outside the edges",
     "uwaga": "1500 &gt; the last edge 1000 → NaN, with no error."
    },
    {
     "etykieta": "zero on the edge",
     "uwaga": "0 → NaN: the range (0, 50] does not contain zero. <code>include_lowest=True</code> or an edge of −1 helps."
    },
    {
     "etykieta": "zero with include_lowest",
     "uwaga": "0 with <code>include_lowest=True</code> goes into the first bin instead of NaN — the first edge counts."
    }
   ]
  },
  "dalej": [
   [
    null,
    "pd.qcut (equal groups)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-tworzenie-nowych-cech-feature-engineering-5": {
  "_nazwy": {
   "wydatki": "spending"
  },
  "nazwa": "pd.qcut(data, q) — quantile bins",
  "regula": "pd.qcut splits data into groups with an EQUAL number of elements (e.g. 4 groups of 25% of customers) — it sets the edges itself from the data.",
  "sens": "In the example each of the 4 groups has 2 customers. The edges depend on the data, so in another dataset they will move — it is a split \"by order\", not by amount.",
  "na_tabeli": "pd.qcut(df[\"amount\"], q=4, labels=False)",
  "opis": "<ul><li><code>q</code> — the number of groups (4 = quartiles, 10 = deciles) or a list of quantiles</li><li><code>labels</code> — names (False — numbers)</li><li><code>duplicates=\"drop\"</code> — when edges repeat</li><li><code>retbins=True</code> — also returns the computed edges: <code>seg, edges = pd.qcut(…, retbins=True)</code></li></ul>",
  "inne_kody": [
   {
    "opis": "another example — adds: labels="
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "different amounts"
      ],
      [
       "many zeros"
      ]
     ]
    },
    {
     "etykieta": "split"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('with <code>retbins=True</code> qcut returns a PAIR: (groups, edges), and a pair has no <code>value_counts</code>. Unpack it: <code>segment, edges = pd.qcut(wydatki, q=4, retbins=True)</code> — the edges are the quartile boundaries, useful for cutting new data the same way (<code>pd.cut(new, bins=edges)</code>).' if 'tuple' in _blad else '') + ('' if 'tuple' in _blad else 'the quartile edges repeat (five zeros → 0, 0, 0). <code>duplicates=\"drop\"</code> merges them — but there are fewer than 4 groups.')}\nelse:\n    _vc = segment.value_counts(sort=False)\n    _o = 'Group sizes: ' + ', '.join(f'{k}: {v}' for k, v in _vc.items()) + '.'\n    if 'cut' in '''{F}''' and 'qcut' not in '''{F}''': _o = '<span class=\"zle\">pd.cut: equal WIDTHS</span> — ' + ', '.join(str(v) for v in _vc) + ' people in the groups: almost everyone in the first, because one customer spent 2200. qcut gives equal SIZES.'\n    _rys = {'slupki': [[str(k), int(v)] for k, v in _vc.items()], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "cut on skewed data",
     "uwaga": "<code>pd.cut(…, bins=4)</code> on the same spending: 6, 1, 0, 1 — equal widths, but not equal groups."
    },
    {
     "etykieta": "many identical values",
     "uwaga": "Five zeros: the quartile edges repeat (0, 0, 0) → ValueError: Bin edges must be unique. <code>duplicates=\"drop\"</code> helps (but there are fewer groups)."
    },
    {
     "etykieta": "retbins returns a pair",
     "uwaga": "<code>pd.qcut(…, retbins=True)</code> returns two things at once (groups and edges) — assigned to one variable they give a tuple → AttributeError at value_counts."
    }
   ]
  },
  "dalej": [
   [
    null,
    "pd.cut (your own thresholds)"
   ],
   null,
   [
    null,
    "percentile"
   ],
   null
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-17": {
  "_nazwy": {
   "trening": "train",
   "platnosc": "payment",
   "karta": "card",
   "gotówka": "cash",
   "kwota": "amount",
   "wynik": "result"
  },
  "nazwa": "pd.get_dummies(data)",
  "regula": "pd.get_dummies turns a column of categories (e.g. the payment method) into several 0/1 columns — one for each category (one-hot encoding).",
  "sens": "Why: models compute only on numbers, and category numbers (0, 1, 2) would suggest that one is \"bigger\" than another. Separate 0/1 columns do not have this flaw.",
  "na_tabeli": "pd.get_dummies(df, columns=[\"city\"], dtype=int)",
  "opis": "<p><code>columns=[…]</code> — which columns to encode; <code>dtype=int</code> — 0/1 instead of True/False; <code>drop_first=True</code> — without the first category (linear regression); <code>prefix</code> — a name prefix.</p><p><code>drop_first=True</code> — removes the first column of each variable (of 3 categories 2 remain). Without it the 0/1 columns add up to 1 and duplicate the intercept — in linear regression (statsmodels) the matrix becomes singular; models with regularisation and trees do not mind.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    },
    {
     "opcje": [
      null,
      [
       "(default bool)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Columns: ' + ', '.join(wynik.columns) + '.'\n    if '{DT}' == '': _o += ' <span class=\"zle\">True/False values</span> — in pandas 2 the default is bool. Numbers 0/1: <code>dtype=int</code>.'\n    if 'drop_first' in '''{DF}''': _o += ' drop_first skipped \"blik\" — blik = all zeros in the others.'\n    if '{CO}' == 'test': _o = '<span class=\"zle\">The test set has only the payment_card column</span> — no \"blik\" and \"gotówka\" in the data = no columns. The model from training would get a different table.'\n    _rys = {'tabele': [_tab({CO}, 'input data', indeks=False)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "True/False instead of 0/1",
     "uwaga": "Without <code>dtype=int</code> pandas 2 gives True/False columns."
    },
    {
     "etykieta": "different columns in the test set",
     "uwaga": "The test set has only the card → one column instead of three. In ML encode with a OneHotEncoder fitted on the training set (or <code>reindex(columns=…)</code>)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "map (codes by hand)"
   ],
   null,
   null
  ]
 },
 "metoda-pd-iterrows": {
  "_nazwy": {
   "koszyk": "basket",
   "szt": "qty",
   "cena": "price",
   "wiersz": "row"
  },
  "nazwa": "iterrows()  (a loop over rows)",
  "regula": "iterrows() is a for loop over the rows of a frame — it works, but it is usually the slowest and least reliable way.",
  "na_tabeli": "for i, r in df.iterrows(): print(r[\"city\"], r[\"price\"])",
  "opis": "<p>returns pairs (index, row as a Series); <code>itertuples()</code> — a faster version (the row as a tuple, <code>w.price</code>).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method",
     "opcje": [
      [
       "loop: row[…] = 0"
      ],
      [
       "loop: loc[i, …] = 0"
      ],
      [
       "no loop"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _s = koszyk['szt'].tolist()\n    if 'wiersz[\"szt\"] = 0' in '''{W}''': _o = f'<span class=\"zle\">szt is still {_s}</span> — <code>wiersz</code> is a COPY, the change does not go back to the frame. Types get lost too: szt 2 in the row is 2.0.'\n    elif 'loc' in '''{W}''': _o = f'<code>koszyk.loc[i, \"szt\"] = 0</code> changes the frame: {_s} — it works, but much slower than one operation on the column.'\n    else: _o = f'The same without a loop: one operation on the whole column → {_s}.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "changing a copy",
     "uwaga": "<code>wiersz[\"szt\"] = 0</code> in a loop does not change the frame — qty is still [2, 3]. On top of that qty in the row is 2.0 (the row mixes int and float)."
    },
    {
     "etykieta": "loc in a loop",
     "uwaga": "<code>koszyk.loc[i, \"szt\"] = 0</code> works, but it is the same work as <code>koszyk[\"szt\"] = 0</code> — hundreds of times slower on big data."
    }
   ]
  },
  "dalej": [
   [
    null,
    "df[\"new\"] = operation"
   ],
   null,
   [
    null,
    "vectorisation"
   ],
   null,
   [
    null,
    "itertuples — a faster loop"
   ]
  ]
 },
 "metoda-pd-itertuples": {
  "_nazwy": {
   "koszyk": "basket",
   "szt": "qty",
   "cena": "price",
   "ilość": "num"
  },
  "nazwa": "itertuples()  (a faster loop over rows)",
  "regula": "itertuples() is a loop over the rows of a frame in which every row is a tuple with named fields (w.price).",
  "sens": "It is several times faster than iterrows and does not change types — but still slower than an operation on the whole column. When you really need a loop (e.g. calling a function for every row), choose itertuples over iterrows. The row index is in the field <code>w.Index</code>.",
  "na_tabeli": "for r in df.itertuples(): print(r.city, r.price)",
  "opis": "<p><code>index=False</code> — no Index field; <code>name=None</code> — plain tuples without names (only <code>w[0]</code>); columns whose names are not Python names (a space, a digit at the start) get the names <code>_1</code>, <code>_2</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "name of column 1"
    },
    null,
    {
     "etykieta": "in the loop"
    }
   ],
   "dane": "_T = {\"has no attribute 'szt'\": 'there is no szt field — the column has a different name (here \"ilość szt\" → _1).', \"can't set attribute\": 'a tuple is immutable — a row field cannot be overwritten.', 'object has no setter': 'a tuple is immutable — a row field cannot be overwritten.', 'has no attribute': 'this field is not in the row tuple.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _w = next(koszyk.itertuples({I}))\n    _o = f'Row fields: {list(_w._fields)}.'\n    if '_1' in _w._fields: _o = f'<span class=\"zle\">Column \"{K}\" was renamed to _1</span> — fields: {list(_w._fields)}.'\n    elif 'Index' not in _w._fields and 'w[0]' in '''{A}''': _o += ' <span class=\"zle\">w[0] is the first column, not the index</span>.'\n    elif 'Index' in _w._fields and 'w[0]' in '''{A}''': _o += ' w[0] is the row index (0, 1), w[1] — the first column.'\n    _rys = {'bez_rysunku': True, 'opis': _o, 'porownaj': {'fields': ', '.join(_w._fields)}}",
   "pulapki": [
    {
     "etykieta": "column with a space",
     "uwaga": "The name \"num qty\" cannot be a field name → pandas changes it to _1. <code>w.num qty</code> is impossible — what remains is <code>w[1]</code> or renaming the columns."
    },
    {
     "etykieta": "index=False and numbers",
     "uwaga": "With <code>index=False</code> field 0 is already the first COLUMN (qty), not the index — w[0] gives 2, not 0."
    },
    {
     "etykieta": "changing a tuple",
     "uwaga": "A tuple is immutable: <code>w.szt = 0</code> → AttributeError. Save changes in the frame (best without a loop: <code>df[\"szt\"] = 0</code>)."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "df[\"new\"] = operation"
   ],
   null,
   [
    null,
    "vectorisation"
   ]
  ]
 },
 "podstawowe-statystyki-i-opisy": {
  "title": "Column summaries",
  "intro": "<p>One number from a column (mean, sum…), value counts and relationships between columns.</p>"
 },
 "metoda-pd-mean": {
  "_nazwy": {
   "rachunki": "bills",
   "sklep": "shop",
   "kwota": "amount",
   "wynik": "result"
  },
  "regula": ".mean() computes the mean: the sum of the values divided by their count (gaps are skipped).",
  "sens": "The mean is sensitive to extreme values — for receipts or salaries compare it with the median.",
  "na_tabeli": "df[\"price\"].mean()",
  "opis": "<p><code>skipna=False</code> — with a gap the result is NaN; on a frame <code>numeric_only=True</code> — skips text; <code>axis=1</code> — the mean of each row.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "call"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('the sklep column is text — pandas 2 does not skip it by itself. Add <code>numeric_only=True</code>.' if 'convert' in _blad else _blad.split(': ', 1)[-1])}\nelse:\n    _o = 'Result: ' + str(wynik if not hasattr(wynik, 'to_dict') else wynik.to_dict()) + '.'\n    if 'fillna(0)' in '''{W}''': _o = f'<span class=\"zle\">The mean dropped from 50 to {wynik}</span> — the gap was treated as 0.'\n    elif '''{W}''' == 'rachunki[\"kwota\"].mean()': _o = 'The gap is skipped: (40 + 50 + 60) / 3 = 50 — the mean of 3 values, not 4.'\n    elif 'vip' in '''{W}''': _o = 'The mean of a 0/1 column = the SHARE of ones: 0.75 → 75% of customers are VIP.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "text in the frame",
     "uwaga": "<code>rachunki.mean()</code> with the shop column → TypeError (pandas 2 does not skip text). <code>numeric_only=True</code> helps."
    },
    {
     "etykieta": "a gap as zero",
     "uwaga": "<code>fillna(0).mean()</code> → 37.5 instead of 50: \"no data\" became \"0\"."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "mean in groups"
   ],
   [
    null,
    "mean"
   ],
   null
  ]
 },
 "metoda-pd-median": {
  "_nazwy": {
   "pensje": "salaries",
   "średnia": "Mean",
   "mediana": "Median"
  },
  "regula": ".median() returns the middle value after ordering the numbers from smallest to largest — half the data is below, half above.",
  "sens": "Takeaway: for salaries, flat prices or purchase amounts the median describes the typical case better than the mean. When the mean and the median differ a lot, the data are skewed.",
  "na_tabeli": "df[\"price\"].median()",
  "opis": "<p>an even number of values → the mean of the two middle ones; gaps are skipped; on a frame — the median of each column (<code>numeric_only=True</code> with text).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "CEO",
     "opcje": [
      [
       "yes"
      ],
      [
       "none"
      ]
     ]
    },
    {
     "etykieta": "CEO's salary"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _m, _me = pensje.mean(), pensje.median()\n    _o = f'Mean {_m:.0f}, median {_me:.0f}. '\n    _o += ('<span class=\"zle\">The CEO pulls the mean up</span>, the median stays put — it shows the \"typical\" salary.' if _m > 1.3 * _me else 'Without extremes the mean and the median are close.')\n    if len(pensje) % 2 == 0: _o += f' An even number of salaries → the median is the mean of the two middle ones ({_me:.0f}) — nobody may earn exactly that.'\n    _rys = {'min': 0, 'max': max(40000, int(pensje.max()) + 1000), 'punkty': [{'x': float(v), 'et': ''} for v in pensje] + [{'x': float(_m), 'et': 'średnia', 'kolor': '#2d6a8f'}, {'x': float(_me), 'et': 'mediana', 'kolor': '#4f7a3a'}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "CEO's salary",
     "uwaga": "A CEO with 38 000: the mean jumps to 11 520, the median stays at 5 100."
    },
    {
     "etykieta": "even count",
     "uwaga": "Without the CEO (4 salaries) median = (4800 + 5100) / 2 = 4950 — nobody earns that much."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "quantile (0.5 = median)"
   ],
   [
    null,
    "fillna(median)"
   ],
   [
    null,
    "median"
   ],
   [
    null,
    "outlier"
   ],
   [
    null,
    "mode"
   ],
   [
    null,
    "robust z-score (median and MAD)"
   ]
  ]
 },
 "metoda-pd-mode": {
  "_nazwy": {
   "rozmiary": "sizes",
   "wynik": "result"
  },
  "nazwa": "series.mode()",
  "regula": "mode() returns the mode — the value that occurs most often (e.g. the most often bought size).",
  "sens": "It also works on text, where the mean and the median make no sense.",
  "na_tabeli": "df[\"city\"].mode()[0]",
  "opis": "<p>Returns a SERIES, because there may be several modes (a tie) — you take one value with <code>s.mode()[0]</code>; <code>dropna=True</code> (default) — gaps are skipped; on a frame <code>df.mode()</code> — the mode of each column. Typically: filling gaps in a text column <code>s.fillna(s.mode()[0])</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "extra",
     "opcje": [
      null,
      null,
      [
       "+ 4 gaps"
      ]
     ]
    },
    {
     "opcje": [
      [
       "True (default)"
      ],
      null
     ]
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _vc = rozmiary.value_counts(dropna=False)\n    _w = [str(x) for x in wynik.tolist()]\n    if len(_w) > 1: _o = '<span class=\"zle\">Tie — ' + str(len(_w)) + ' modes: ' + ', '.join(_w) + '</span>. <code>mode()[0]</code> picks the first after sorting.'\n    elif _w == ['None'] or _w == ['nan']: _o = '<span class=\"zle\">The most frequent \"value\" is a gap</span> — with <code>dropna=False</code> gaps count too.'\n    else: _o = 'Mode: <b>' + _w[0] + '</b> (' + str(int(_vc.max())) + ' times).'\n    _rys = {'slupki': [[str(k), int(v), RD if str(k) in _w else NB] for k, v in _vc.items()], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "tie",
     "uwaga": "M and L 3 times each — <code>mode()</code> returns BOTH (sorted: L, M). <code>mode()[0]</code> picks L only because it comes first alphabetically, not because it is more frequent."
    },
    {
     "etykieta": "gaps counted",
     "uwaga": "Four gaps and <code>dropna=False</code>: the most frequent \"value\" is a gap. <code>fillna(s.mode(dropna=False)[0])</code> would replace gaps… with a gap."
    }
   ]
  }
 },
 "metoda-pd-sum": {
  "_nazwy": {
   "dzien": "day",
   "kwota": "amount",
   "karta": "card",
   "puste": "empty",
   "wynik": "result"
  },
  "regula": ".sum() adds up all the values of a column (gaps are skipped).",
  "na_tabeli": "df[\"amount\"].sum()",
  "opis": "<p><code>min_count=1</code> — with no values at all the result is NaN instead of 0; on a frame — the sum of each column, <code>axis=1</code> — of each row.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "call"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _W = '''{W}'''\n    _o = 'Result: ' + repr(wynik) + '.'\n    if 'nan, np.nan' in _W.replace('np.', '') or 'puste' in _W:\n        _o = '<span class=\"zle\">The sum of gaps only = 0.0</span>, not NaN — \"0 in sales\" may mean \"no data\".' if 'min_count' not in _W else 'With <code>min_count=1</code> the sum of gaps only is NaN — you can see there was no data.'\n    elif 'txt' in _W: _o = f'<span class=\"zle\">\"10\" + \"20\" + \"5\" = {wynik!r}</span> — on text sum GLUES the strings.'\n    elif 'karta' in _W: _o = f'The sum of True/False = the number of True: {wynik} card payments.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "gaps only",
     "uwaga": "<code>pd.Series([NaN, NaN]).sum()</code> → 0.0. With <code>min_count=1</code> → NaN."
    },
    {
     "etykieta": "text",
     "uwaga": "A text column: <code>.sum()</code> → '10205' (glued)."
    }
   ]
  }
 },
 "metoda-pd-std": {
  "_nazwy": {
   "czas": "time",
   "wynik": "result",
   "minuty": "commute",
   "dojazdu": "minutes",
   "w": "over",
   "dni": "days",
   "ostatni": "last",
   "dzień": "day",
   "ustawiasz": "set",
   "suwakiem": "by_slider"
  },
  "regula": ".std() computes the standard deviation — how much values typically differ from the mean; small = similar data, large = spread out.",
  "sens": "You read it in data units: a deviation of 15 minutes with a mean of 25 means that a typical commute falls roughly between 10 and 40 minutes.",
  "na_tabeli": "df[\"price\"].std()",
  "opis": "<p><code>ddof</code> — 1 (the pandas default: divides by n−1), 0 (by n, like NumPy); gaps are skipped; <code>var()</code> — variance = std².</p>",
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
     "variance: 32 / (8 − 1)"
    ],
    [
     null,
     null,
     "square root → back in data units"
    ],
    [
     null,
     null,
     "the \"divide by n\" version: √(32 / 8) — this is how np.std computes"
    ]
   ],
   "wniosek": "std is \"the typical distance from the mean\" in data units. pandas divides by n−1, NumPy by default by n — with small samples the results differ."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "last day"
    },
    {
     "opcje": [
      [
       "(default 1)"
      ],
      null
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _s, _s0 = czas.std(), czas.std(ddof=0)\n    _o = f'On average {czas.mean():.1f} min, typically ±{wynik:.1f} min from the mean.'\n    if '{D}' == 'ddof=0': _o += f' ddof=0 divides by n → {_s0:.2f}; pandas by default by n−1 → {_s:.2f}.'\n    if {X} >= 60: _o = f'<span class=\"zle\">One late day ({X} min) blew std up to {wynik:.1f}</span> — the deviation, like the mean, follows outliers.'\n    _m = czas.mean()\n    _rys = {'min': 0, 'max': max(95, {X} + 5), 'punkty': [{'x': float(v), 'et': ''} for v in czas] + [{'x': float(_m), 'et': f'mean {_m:.1f}', 'kolor': '#2d6a8f'}], 'przedzial': [float(_m - wynik), float(_m + wynik)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "pandas ≠ NumPy",
     "uwaga": "The same data: <code>czas.std()</code> = 1.52, <code>np.std(czas.to_numpy())</code> = 1.36 — pandas divides by n−1, NumPy by n. <code>ddof</code> evens this out."
    },
    {
     "etykieta": "one outlier",
     "uwaga": "A 90-minute day pushes std from 1.5 to about 29."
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
    "standard deviation"
   ]
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-13": {
  "_nazwy": {
   "czekanie": "waiting",
   "wynik": "result",
   "minuty": "queue",
   "w": "minutes",
   "kolejce": "of",
   "klientów": "customers"
  },
  "nazwa": "series.quantile(q)",
  "regula": "quantile(q) returns the value below which a given share of the data lies — e.g. quantile(0.9) = \"90% of customers waited less than…\".",
  "sens": "In the example half the customers waited up to 6.5 min, and the middle half — from 5.25 to 8.75 min (that is what <code>quantile([0.25, 0.75])</code> gives). The extreme 25 minutes does not change these numbers, but it would raise the mean a lot.",
  "na_tabeli": "df[\"price\"].quantile(0.9)",
  "opis": "<p><code>q</code> — from 0 to 1 (0.25 = Q1, 0.5 = median, 0.75 = Q3) or a list; <code>interpolation</code> — when the boundary falls between two values (\"linear\", \"lower\", \"higher\"…).</p>",
  "sterowanie": {
   "dane": "if _blad:\n    _t = 'q is given as a FRACTION from 0 to 1 — the 90th percentile is 0.9, not 90.' if 'interval' in _blad else _blad.split(': ', 1)[-1]\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = f'{int(round({Q} * 100))}% of customers waited no longer than {wynik:g} min.'\n    if wynik not in czekanie.values: _o += ' <span class=\"zle\">There is no such value in the data</span> — the boundary fell between two measurements and pandas computes a point in between (interpolation=\"linear\").'\n    _rys = {'min': 0, 'max': 27, 'punkty': [{'x': float(v), 'et': ''} for v in czekanie] + [{'x': float(wynik), 'et': 'q={Q}', 'kolor': '#a35a3c'}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "q in percent",
     "uwaga": "<code>quantile(90)</code> → ValueError: percentiles should all be in the interval [0, 1]. Write 0.9."
    },
    {
     "etykieta": "a value outside the data",
     "uwaga": "<code>quantile(0.9)</code> → 13.3 min — nobody waited that long (a point between 12 and 25)."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "describe() (quartiles)"
   ],
   null,
   null,
   [
    null,
    "percentile"
   ]
  ]
 },
 "metoda-podstawowe-statystyki-i-opisy-2": {
  "_nazwy": {
   "osiedle": "district",
   "wynik": "result",
   "Leśne": "Forest",
   "Podgórze": "Hillside",
   "Centrum": "Centre",
   "centrum": "centre"
  },
  "regula": "value_counts() counts how many times each value occurs in a column (e.g. how many receipts from each district), from the most frequent.",
  "sens": "Why: a first look at a category column — which values dominate, which are rare and whether there are typos.",
  "na_tabeli": "df[\"city\"].value_counts(normalize=True)",
  "opis": "<p><code>normalize=True</code> — shares; <code>dropna=False</code> — gaps as a separate item; <code>sort=False</code> — the category order (e.g. from pd.cut); <code>bins=4</code> — for numbers.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "cleaning"
    },
    {
     "etykieta": "arguments"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Counts from the most frequent.' if 'normalize' not in '{ARG}' else 'Shares (sum 1).'\n    if 'dropna' not in '{ARG}': _o += ' <span class=\"zle\">The gap (None) is skipped</span> — also in the denominator of the shares.' if 'normalize' in '{ARG}' else ' The gap (None) is skipped.'\n    if 'Centrum' in wynik.index and 'centrum' in wynik.index: _o += ' <span class=\"zle\">\"Centrum\" and \"centrum\" counted separately</span> — first <code>.str.lower()</code>.'\n    _rys = {'slupki': [[str(k), float(v)] for k, v in wynik.items()], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "shares without gaps",
     "uwaga": "<code>normalize=True</code>: Forest = 0.5 (3 of 6), though there are 7 rows — the gap dropped out of the denominator. With <code>dropna=False</code> → 0.43."
    },
    {
     "etykieta": "letter case",
     "uwaga": "Without <code>.str.lower()</code> \"Centre\" and \"centre\" are two items of 1 each, not one of 2."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "size() in groups"
   ],
   null
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-14": {
  "_nazwy": {
   "oceny": "grades",
   "mat": "math",
   "fiz": "phys",
   "wynik": "result"
  },
  "regula": "any — whether AT LEAST ONE value meets the condition; all — whether ALL do; with axis=1 it checks each row separately.",
  "na_tabeli": "df[df.isna().any(axis=1)]",
  "opis": "<p><code>axis=1</code> — a result per row; <code>axis=0</code> (default) — per column; typically <code>df.isna().any(axis=1)</code> — rows with any gap.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "condition",
     "opcje": [
      [
       "== 1 (lowest grade)"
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
       "1 (rows)"
      ],
      [
       "(default 0)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _t = '<code>and</code> / <code>if</code> need ONE yes/no, but here there is a series. One statement about the whole: <code>.any()</code> / <code>.all()</code> once more.' if 'ambiguous' in _blad else _blad.split(': ', 1)[-1]\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _ax = '{AX}'\n    if _ax == '': _o = '<span class=\"zle\">Without axis=1 the answer is for COLUMNS</span> (subjects), not for students: ' + str(wynik.to_dict()) + '.'\n    else: _o = 'One yes/no per ROW (student): ' + str(wynik.to_dict()) + '.'\n    _rys = {'tabele': [_tab(oceny, 'oceny')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without axis=1",
     "uwaga": "<code>(oceny == 1).any()</code> → math True, phys False, chem False — an answer about SUBJECTS, not students."
    },
    {
     "etykieta": "all = all of them",
     "uwaga": "<code>(oceny &gt;= 3).all(axis=1)</code>: only Ala has everything ≥ 3; Bob and Cyryl each have one lower grade."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "df[mask]"
   ],
   [
    null,
    "any / all in Python"
   ],
   null
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-16": {
  "_nazwy": {
   "kl": "cust",
   "plec": "sex",
   "kupil": "bought",
   "tak": "yes",
   "nie": "no",
   "płeć": "Sex",
   "zakup": "Purchase",
   "K": "F",
   "wynik": "result"
  },
  "regula": "pd.crosstab counts how many times each pair of categories from two columns occurred (e.g. sex × bought or not) — a cross table.",
  "sens": "In the example 3 of 4 women bought and 1 of 3 men. A cross table is the starting point for the question \"do the groups behave differently\" (the chi-square test).<p>Two kinds of questions for the same table. Marginal — \"what share bought at all?\" (you sum over the other feature: <code>margins=True</code>). Conditional — \"what share bought, given it is a woman?\" (you divide the row by ITS sum: <code>normalize=\"index\"</code>). P(bought | woman) and P(woman | bought) are two different numbers. When the shares in every row are the same as in the whole — the features are independent.</p>",
  "na_tabeli": "pd.crosstab(df[\"city\"], df[\"category\"])",
  "opis": "<p><code>normalize</code> — \"index\" (row = 1), \"columns\" (column = 1), True (the whole = 1); <code>margins=True</code> — \"All\" totals; <code>values=</code> + <code>aggfunc=</code> — instead of counts e.g. a sum of amounts.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "percentages"
    },
    {
     "etykieta": "totals"
    },
    {
     "etykieta": "table axis names",
     "opcje": [
      null,
      [
       "rownames=[\"Sex\"], colnames=[\"Purchase\"]"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _N = '''{NM}'''\n    if 'index' in _N: _o = 'Each ROW adds up to 1: \"75% of women bought, 33% of men\".'\n    elif 'columns' in _N: _o = '<span class=\"zle\">Each COLUMN adds up to 1</span>: \"75% of buyers are women\" — a DIFFERENT question from \"how many women bought\".'\n    elif 'True' in _N: _o = 'The whole table adds up to 1 — the share of each pair in the whole.'\n    else: _o = 'Pair counts: how many people in each sex × bought combination.'\n    _rys = {'tabele': [_tab(kl, 'data', indeks=False)], 'opis': _o}\n# p2: rownames / colnames\nif not _blad and '''{NZ}''': _rys['opis'] += ' <code>rownames=[\"płeć\"]</code>, <code>colnames=[\"zakup\"]</code> — readable axis headers instead of the data column names (plec, kupil); the numbers themselves do not change.'",
   "pulapki": [
    {
     "etykieta": "direction of the percentages",
     "uwaga": "<code>normalize=\"columns\"</code> → among buyers 75% are women. <code>\"index\"</code> → among women 75% bought. Similar numbers, different questions."
    },
    {
     "etykieta": "counts only",
     "uwaga": "Without normalize: F–yes = 3, M–yes = 1. There are more women (4 vs 3), so counts mislead — compare the shares in the rows."
    },
    {
     "etykieta": "normalize=True",
     "uwaga": "<code>normalize=True</code> divides by the WHOLE table: F–yes = 0.43 is \"a woman who bought\" among all 7 people (the joint distribution). The chance of buying among women is the row divided by the row sum: 0.75 (<code>normalize=\"index\"</code>)."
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
    "chi2_contingency (independence)"
   ]
  ]
 },
 "metoda-pd-corr": {
  "_nazwy": {
   "dane": "data",
   "reklama": "ads",
   "sprzedaz": "sales",
   "sklep": "shop",
   "wynik": "result"
  },
  "regula": ".corr() computes the correlation: a number from −1 to 1 saying how strongly two columns grow (or fall) together — for every pair of numeric columns.",
  "sens": "In the example 0.993 means: the more advertising, almost always the more sales. Correlation, however, does not prove that advertising is the cause.",
  "na_tabeli": "df[\"price\"].corr(df[\"amount\"])",
  "opis": "<p><code>method</code> — \"pearson\" (linear, default), \"spearman\" (on ranks, robust to outliers), \"kendall\"; on a frame <code>df.corr(numeric_only=True)</code> — the matrix of all pairs.</p>",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "perfectly along a line upwards → 1"
    ],
    [
     null,
     null,
     "perfectly along a line downwards → −1"
    ],
    [
     null,
     null,
     "a weak, chaotic relationship"
    ],
    [
     null,
     null,
     "y = x²: a full relationship, but NOT linear → 0"
    ],
    [
     null,
     null,
     "one big value: Pearson falls, Spearman (ranks) = 1"
    ]
   ],
   "wniosek": "Correlation measures how well the points line up along a straight line. 0 does not mean \"no relationship\" — it means \"no linear relationship\"; look at the chart too."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "temperature (u)"
      ]
     ]
    },
    {
     "etykieta": "sales",
     "opcje": [
      [
       "grows linearly"
      ],
      [
       "parabola (for u)"
      ],
      [
       "with an outlier"
      ]
     ]
    },
    {
     "etykieta": "last sales"
    }
   ],
   "dane": "if _blad:\n    _t = 'the frame has a text column (sklep) — correlation is computed only on numbers. Add <code>numeric_only=True</code>.' if 'convert' in _blad else _blad.split(': ', 1)[-1]\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _x = dane['{XX}']; _y = dane['sprzedaz']\n    _o = f'r = {wynik:.3f}. '\n    if '{XX}' == 'u' : _o = f'<span class=\"zle\">r = {wynik:.3f} — \"no relationship\", yet sales depend on temperature perfectly</span> (a parabola: best at 0). Pearson measures only a LINEAR relationship — always look at the chart.'\n    elif '{M}' == 'pearson' and {OUT} > 100: _o += f'<span class=\"zle\">One outlier lowered r</span> — Spearman (on ranking positions) gives ' + f\"{_x.corr(_y, method='spearman'):.3f}\" + '.'\n    elif abs(wynik) > 0.9: _o += 'A very strong linear relationship.'\n    _rys = {'punkty': [[float(a), float(b)] for a, b in zip(_x, _y)], 'osie': {'x': '{XX}', 'y': 'sprzedaz'}, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a non-linear relationship",
     "uwaga": "Sales as a parabola of temperature (u) → r = 0. Pearson correlation does not see relationships that are not a straight line."
    },
    {
     "etykieta": "an outlier",
     "uwaga": "The last sales 300 instead of 52: Pearson drops from 0.99 to 0.76, Spearman stays at 1.0."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "sns.heatmap (matrix)"
   ],
   [
    null,
    "correlation"
   ],
   [
    null,
    "rank correlation (Spearman)"
   ],
   [
    null,
    "corrwith (with one series)"
   ]
  ]
 },
 "metoda-pd-corrwith": {
  "_nazwy": {
   "mieszkania": "flats",
   "metraz": "area",
   "pietro": "floor",
   "dzielnica": "district",
   "cena": "price",
   "cechy": "features",
   "wynik": "result"
  },
  "nazwa": "df.corrwith(series)",
  "regula": "df.corrwith(series) computes the correlation of EVERY column of the frame with one series (e.g. with the price) — in one move you see which features go together with what you want to predict.",
  "na_tabeli": "df.corrwith(df[\"price\"], numeric_only=True)",
  "opis": "<p><code>other</code> — a series (each column with it) or a frame (column with the column of the same name); <code>method=\"pearson\"</code> / <code>\"spearman\"</code> / <code>\"kendall\"</code>; <code>numeric_only=True</code> — skips text columns. The strongest on top: <code>.sort_values(key=abs, ascending=False)</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "opcje": [
      null,
      [
       "(none)"
      ]
     ]
    },
    {
     "etykieta": "price of 95 m²"
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'could not convert': 'the dzielnica column is text — add numeric_only=True.', 'unsupported': 'the dzielnica column is text — add numeric_only=True.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'area–price: ' + format(float(wynik['metraz']), '.2f') + ' (' + '{M}' + ').'\n    if '{M}' == 'pearson' and float(wynik['metraz']) < 0.9: _o = '<span class=\"zle\">Pearson: ' + format(float(wynik['metraz']), '.2f') + '</span> — one outlying price pulls the correlation down; Spearman looks at the order.'\n    _rys = {'slupki': [[k, round(float(v), 2), NB if v >= 0 else RD] for k, v in wynik.items()], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "text in the frame",
     "uwaga": "The district column is text — without <code>numeric_only=True</code> corrwith cannot compute the correlation and raises an error."
    },
    {
     "etykieta": "one outlying price",
     "uwaga": "One flat for 2000 thousand: the Pearson correlation of area with price drops from 1.00 to 0.84. Spearman (looks at the order, not the values) stays at 1.00."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "rank correlation (Spearman)"
   ],
   null
  ]
 },
 "grupowanie-wielopoziomowe-groupby": {
  "title": "Grouping",
  "intro": "<p>Split rows into groups by a column, compute something in each group, combine the result.</p>"
 },
 "metoda-grupowanie-wielopoziomowe-groupby-1": {
  "_nazwy": {
   "sprzedaz": "sales",
   "sklep": "shop",
   "kwota": "amount",
   "wynik": "result"
  },
  "nazwa": "groupby(column)",
  "regula": "groupby splits rows into groups (e.g. by shop) and in each computes one number (a sum, a mean…) — \"split, apply, combine\".",
  "sens": "The result is a small table: one row per group. Usually you then sort it to find the best group, or draw a bar chart from it.",
  "na_tabeli": "df.groupby(\"city\")[\"amount\"].sum()",
  "opis": "<ul><li><code>groupby(\"col\")</code> or a list of columns</li><li><code>[\"amount\"]</code> — what to compute</li><li><code>as_index=False</code> — groups as an ordinary column</li><li><code>dropna=False</code> — a group for gaps too</li><li><code>observed=True</code> — with the category type</li><li><code>sort=False</code> — groups in order of appearance (alphabetical by default)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "7th receipt",
     "opcje": [
      null,
      [
       "no shop (None)"
      ]
     ]
    },
    {
     "etykieta": "gaps in the key",
     "opcje": [
      [
       "dropna=True (default)"
      ],
      null
     ]
    },
    {
     "etykieta": "result shape",
     "opcje": [
      [
       "Series (default)"
      ],
      null
     ]
    },
    {
     "etykieta": "shop as",
     "opcje": [
      [
       "text"
      ],
      [
       "category A–D"
      ]
     ]
    },
    {
     "etykieta": "empty categories",
     "opcje": [
      [
       "(default)"
      ],
      null,
      null
     ]
    },
    {
     "etykieta": "key in the index (with apply)",
     "opcje": [
      [
       "group_keys=True (default)"
      ],
      null
     ]
    }
   ],
   "dane": "_gr = {s: i for i, s in enumerate(sorted(sprzedaz['sklep'].dropna().unique()))}\n_g = [(_gr[s] if s in _gr else -1) for s in sprzedaz['sklep']]\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Split (colours) → compute in each pile → combine: ' + ', '.join(f'{k}: {v:g}' for k, v in (wynik.set_index('sklep')['kwota'] if hasattr(wynik, 'columns') else wynik).items()) + '.'\n    if sprzedaz['sklep'].isna().any() and '{DN}' == '': _o = '<span class=\"zle\">The receipt without a shop (50) disappeared</span> — groupby skips gaps in the key by default. With <code>dropna=False</code> it gets its own NaN group.'\n    _rys = {'tabele': [_tab(sprzedaz, 'sprzedaz (colour = group)', grupy=_g)], 'opis': _o}\nif not _blad and '{AI}':\n    _rys['tabele'].append(_tab(wynik, 'result (as_index=False)'))\n    _rys['opis'] += ' <b>as_index=False</b>: the shop is an ordinary column, and the index is 0, 1, 2… — handy when the result goes on to a merge or a chart.'\nif not _blad and '''{KAT}''':\n    _rys['opis'] += (' Shop D is among the categories, but has not a single receipt — <b>observed=False</b> shows it with a result of 0 / NaN, <b>observed=True</b> shows only the groups present in the data.' if '{OB}' != ', observed=True' else ' <b>observed=True</b>: only the shops that really occurred (D disappeared).')\n# p2: group_keys\nif not _blad and 'apply' in '''{F}''':\n    _rys['tabele'].append(_tab(wynik, 'result of apply'))\n    _rys['opis'] = 'apply(lambda s: s.nlargest(1)) — the largest receipt from each shop. ' + ('<b>group_keys=True</b> (default): the result index has the shop first, then the row number — you can see which group a row is from.' if not '''{GK}''' else '<b>group_keys=False</b>: the result has only the row numbers from the original, without the shop in the index — handy when the result is to go back into the frame (e.g. through <code>loc</code>).')\nelif not _blad and '''{GK}''': _rys['opis'] += ' <code>group_keys=False</code> changes nothing here — it works only with <code>apply</code>, when the function returns a piece of data instead of one number.'",
   "pulapki": [
    {
     "etykieta": "gap in the key",
     "uwaga": "A receipt without a shop (None) does not go into any group — the sum of all groups is 750 instead of 800."
    },
    {
     "etykieta": "mean ≠ sum",
     "uwaga": "<code>mean</code>: shop A 70 on average, B 120 — B has fewer, but bigger receipts. The sum and the mean answer different questions."
    },
    {
     "etykieta": "a category without receipts",
     "uwaga": "Shop as a category A–D: shop D has not a single receipt, and yet it is in the result with a sum of 0. With <code>observed=False</code> groupby shows ALL categories. Setting <code>observed=True</code> keeps only A, B, C."
    },
    {
     "etykieta": "the result as a table",
     "uwaga": "<code>as_index=False</code>: the result is a frame with the columns shop and amount (index 0, 1, 2), not a Series with the labels A, B, C. The numbers are the same (A 210, B 240, C 350), the shape is different."
    },
    {
     "etykieta": "apply without group_keys=False",
     "uwaga": "<code>apply(lambda s: s.nlargest(1))</code>: by default (<code>group_keys=True</code>) the result index has two levels — the shop and the row number. With <code>group_keys=False</code> only the row numbers from the original remain."
    }
   ]
  },
  "dalej": [
   [
    null,
    ".agg (several statistics)"
   ],
   null,
   null,
   [
    null,
    "GROUP BY in SQL"
   ],
   [
    null,
    "grouping"
   ]
  ]
 },
 "metoda-grupowanie-wielopoziomowe-groupby-3": {
  "_nazwy": {
   "sprzedaz": "sales",
   "sklep": "shop",
   "kwota": "amount",
   "Kwota": "Amount",
   "obrot": "turnover",
   "srednio": "avg",
   "paragony": "receipts",
   "srednia": "average",
   "wynik": "result"
  },
  "nazwa": ".agg(functions)",
  "regula": ".agg computes several statistics in groups at once (e.g. the sum, the mean and the count) — one, a list, or a different one for each column.",
  "na_tabeli": "df.groupby(\"city\")[\"amount\"].agg([\"sum\", \"mean\", \"count\"])",
  "opis": "<p><code>.agg(\"sum\")</code> — one; <code>.agg([\"sum\", \"mean\"])</code> — a list; <code>.agg({\"kwota\": \"sum\", \"qty\": \"mean\"})</code> — a different one per column; named: <code>obrot=(\"kwota\", \"sum\")</code>; your own: <code>lambda s: s.max() - s.min()</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "named"
      ],
      [
       "[\"amount\"] + list"
      ],
      [
       "dict with a list"
      ],
      [
       "a made-up function name"
      ],
      [
       "typo in a column"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _t = 'function names are pandas names: \"mean\", \"sum\", \"count\"…' if 'attribute' in _blad else ('there is no Kwota column — in named agg a typo shows up as a KeyError.' if 'Kwota' in _blad else _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _k = [('/'.join(map(str, c)) if isinstance(c, tuple) else str(c)) for c in wynik.columns]\n    _o = 'Report columns: ' + ', '.join(_k) + '.'\n    if any(isinstance(c, tuple) for c in wynik.columns): _o = '<span class=\"zle\">Two-level headers</span> (' + ', '.join(_k) + ') — a dictionary with a LIST of functions. Flat, readable names: named agg <code>obrot=(\"kwota\", \"sum\")</code>.'\n    elif 'obrot=' in '''{A}''': _o = 'Named agg: readable column names straight away — a ready table for a report.'\n    _rys = {'tabele': [_tab(sprzedaz, 'sprzedaz')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "two levels of headers",
     "uwaga": "<code>agg({\"kwota\": [\"sum\", \"mean\"]})</code> → columns (\"amount\", \"sum\"), (\"amount\", \"mean\") — awkward for further work."
    },
    {
     "etykieta": "a made-up function name",
     "uwaga": "<code>agg(\"srednia\")</code> → AttributeError: 'SeriesGroupBy' object has no attribute 'average'. Use the pandas names: \"mean\"."
    },
    {
     "etykieta": "typo",
     "uwaga": "<code>(\"Kwota\", \"sum\")</code> → KeyError: Column(s) ['Amount'] do not exist."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "droplevel (flattening)"
   ],
   null,
   [
    null,
    "aggregation"
   ]
  ]
 },
 "metoda-grupowanie-wielopoziomowe-groupby-10": {
  "_nazwy": {
   "oceny": "grades",
   "klasa": "form",
   "wynik": "score"
  },
  "regula": "size() counts all the rows of a group (gaps included), and count() — only the filled values in a column.",
  "na_tabeli": "df.groupby(\"city\").size()",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "counting"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Result: ' + str(wynik.to_dict() if hasattr(wynik, 'to_dict') else wynik) + '. '\n    if 'size' in '''{W}''': _o += 'size() counts ALL the rows of a group, gaps included — \"how many students in the class\".'\n    else: _o += '<span class=\"zle\">count() counts only FILLED values</span> — \"how many took the test\". The difference from size() = the number of gaps.'\n    _rys = {'tabele': [_tab(oceny, 'oceny')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "count skips gaps",
     "uwaga": "<code>[\"wynik\"].count()</code>: 1a → 2, 1b → 1, though there are 3 and 2 students."
    },
    {
     "etykieta": "size on a column",
     "uwaga": "<code>[\"wynik\"].size()</code> → 3 and 2: size does not look at the values, even after picking a column."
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
    "cumcount (number in a group)"
   ]
  ],
  "sens": "Take <code>size</code> when you ask how many records a group has, and <code>count</code> when you ask how many of them have a value. The difference is the number of missing values."
 },
 "metoda-pd-cumcount": {
  "_nazwy": {
   "wizyty": "visits",
   "klient": "customer",
   "data": "date",
   "nr_wizyty": "visit_no"
  },
  "nazwa": "groupby(col).cumcount()",
  "regula": "groupby(…).cumcount() numbers the rows inside each group: 0, 1, 2… — e.g. which visit of a customer or which purchase in a row it is.",
  "na_tabeli": "df[\"purchase_no\"] = df.sort_values(\"date\").groupby(\"customer\").cumcount() + 1",
  "opis": "<p>Counts from 0 (add <code>+ 1</code> for \"first, second…\"); <code>ascending=False</code> — from the end (0 = the last row of the group). The order = the order of rows, so <code>sort_values</code> first. The number of the group itself (0, 1, 2 for A, B, C): <code>ngroup()</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "sorting",
     "opcje": [
      null,
      [
       "(none)"
      ]
     ]
    },
    {
     "opcje": [
      null,
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "_T = {}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _a = wizyty[wizyty['klient'] == 'A']\n    _pierw = _a.loc[_a['data'].idxmin(), 'nr_wizyty']\n    _o = 'The first visit of A (1 March) has number ' + str(_pierw) + '.'\n    if _pierw > _a['nr_wizyty'].min(): _o = '<span class=\"zle\">The visit of 1 March is not first in the numbering</span> — cumcount follows the order of rows.'\n    elif _pierw == 0: _o = '<span class=\"zle\">First visit = 0</span> — cumcount counts from zero.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without sorting",
     "uwaga": "The numbering follows the order of rows in the frame, not the dates: the visit of A on 1 March got no. 2, though it was the first. Before cumcount — <code>sort_values(\"data\")</code>."
    },
    {
     "etykieta": "from zero",
     "uwaga": "Without <code>+ 1</code> the first visit has number 0 — \"visit 0\" in a report is confusing. cumcount counts from 0."
    }
   ]
  }
 },
 "metoda-grupowanie-wielopoziomowe-groupby-5": {
  "_nazwy": {
   "sprzedaz": "sales",
   "sklep": "shop",
   "kwota": "amount",
   "wynik": "result"
  },
  "nazwa": ".transform(function)",
  "regula": ".transform computes a group statistic (e.g. the shop mean) and writes it next to EVERY row of that group — the result has as many rows as the table.",
  "sens": "Why: to compare each row with its group, e.g. whether a receipt is bigger than the mean in its shop (<code>amount - shop_mean</code>).",
  "na_tabeli": "df[\"city_mean\"] = df.groupby(\"city\")[\"price\"].transform(\"mean\")",
  "opis": "<p><code>transform(\"mean\")</code> / \"sum\" / \"median\" / \"count\"; your own: <code>lambda s: (s - s.mean()) / s.std()</code> (z-score within a group).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "column",
     "opcje": [
      null,
      [
       ".mean() (no transform)"
      ],
      [
       "share in the shop"
      ]
     ]
    }
   ],
   "dane": "_gr = {s: i for i, s in enumerate(sorted(sprzedaz['sklep'].dropna().unique()))}\n_g = [(_gr[s] if s in _gr else -1) for s in sprzedaz['sklep']]\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'The group value next to EVERY row: ' + str(sprzedaz['wynik'].round(2).tolist()) + '.'\n    if sprzedaz['wynik'].isna().all(): _o = '<span class=\"zle\">Only NaN</span> — <code>.mean()</code> gives 3 numbers labelled A, B, C, but the frame has labels 0–5. Nothing matches. For every row: <code>.transform(\"mean\")</code>.'\n    elif '/' in '''{W}''': _o = 'The share of a receipt in its shop turnover (adds up to 1 in every shop).'\n    _rys = {'tabele': [_tab(sprzedaz.round(2), 'sprzedaz', grupy=_g, wyroznij=['wynik'])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "an aggregate as a column",
     "uwaga": "<code>sprzedaz[\"wynik\"] = …mean()</code> → only NaN: 3 results labelled A, B, C do not match rows 0–5. No error!"
    },
    {
     "etykieta": "share in a group",
     "uwaga": "<code>kwota / transform(\"sum\")</code>: the receipt of 300 is 100% of shop C, and 120 is 57% of shop A."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "percentage share"
   ],
   [
    null,
    "filter (whole groups)"
   ],
   [
    null,
    "fillna with the group median"
   ]
  ]
 },
 "metoda-grupowanie-wielopoziomowe-groupby-8": {
  "_nazwy": {
   "sprzedaz": "sales",
   "sklep": "shop",
   "kwota": "amount",
   "wynik": "result"
  },
  "nazwa": ".filter(condition) — filtering GROUPS",
  "regula": ".filter on groups keeps or removes WHOLE groups by a condition computed on the group (e.g. only shops with at least 2 receipts).",
  "na_tabeli": "df.groupby(\"city\").filter(lambda g: len(g) >= 10)",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "condition"
    }
   ],
   "dane": "_gr = {s: i for i, s in enumerate(sorted(sprzedaz['sklep'].dropna().unique()))}\n_g = [(_gr[s] if s in _gr else -1) for s in sprzedaz['sklep']]\nif _blad:\n    _t = 'the function for a group must return ONE True/False, but <code>g[\"kwota\"] &gt; 100</code> is a series. What helps: <code>.any()</code> / <code>.all()</code>.' if 'scalar bool' in _blad else _blad.split(': ', 1)[-1]\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _sk = [p for p, e in enumerate(sprzedaz.index) if e not in wynik.index]\n    _o = 'WHOLE groups stay: ' + ', '.join(sorted(wynik['sklep'].unique())) + '; labels unchanged: ' + str(list(wynik.index)) + '.'\n    _rys = {'tabele': [_tab(sprzedaz, 'sprzedaz (crossed out = the group dropped out)', grupy=_g, skresl=_sk)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a condition on rows",
     "uwaga": "<code>lambda g: g[\"kwota\"] &gt; 100</code> → TypeError: filter function returned a Series, but expected a scalar bool."
    },
    {
     "etykieta": "any = the whole group",
     "uwaga": "<code>(g[\"kwota\"] &gt; 100).any()</code> keeps every shop that has at least one big receipt — together with its small receipts."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "df[mask] (rows)"
   ],
   [
    null,
    "HAVING in SQL"
   ],
   [
    null,
    "df.filter (columns — a different thing)"
   ]
  ],
  "sens": "Use it to drop groups too small for conclusions, e.g. cities with only a few orders. You get ordinary rows back, not a summary."
 },
 "metoda-grupowanie-wielopoziomowe-groupby-9": {
  "_nazwy": {
   "koszyk": "basket",
   "sklep": "shop",
   "cena": "price",
   "szt": "qty",
   "wynik": "result"
  },
  "nazwa": ".apply(function) — a flexible operation on a group",
  "regula": ".apply on groups calls your function for each group separately — the function gets the whole group and may return a number, a series or a table.",
  "na_tabeli": "df.groupby(\"city\").apply(lambda g: g.nlargest(1, \"amount\"))",
  "opis": "<p>Pick the columns BEFORE apply (<code>groupby(\"sklep\")[[\"cena\", \"szt\"]].apply(f)</code>) — without it pandas 2.2 warns (DeprecationWarning), because the function also gets the grouping column. apply is slower than agg/transform.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function",
     "opcje": [
      [
       "weighted mean"
      ],
      [
       "price range"
      ],
      [
       "most expensive in the shop"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _W = '''{W}'''\n    if 'szt' in _W and '* ' in _W: _o = f'Mean weighted by quantity: A {wynik[\"A\"]:.2f}, B {wynik[\"B\"]:.2f} — while the plain mean of prices is 15 and 6.5. The function gets the WHOLE group (two columns at once).'\n    elif 'nlargest' in _W: _o = 'The most expensive product in each shop — the result has labels (shop, row number).'\n    else: _o = 'The price range in a shop (max − min) — your own function on a group.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a plain mean lies",
     "uwaga": "The mean price in A is 15, but 3 of 4 items were bought at 20 — weighted by quantity: 17.50. apply lets you compute this on two columns at once."
    },
    {
     "etykieta": "top 1 in a group",
     "uwaga": "For \"the most in each group\" apply is not needed: <code>groupby(…)[\"cena\"].nlargest(1)</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "apply on values"
   ],
   [
    null,
    "np.average (weighted)"
   ]
  ]
 },
 "wczytywanie-plikow-csv-z-optymalizacja": {
  "title": "CSV files",
  "intro": "<p>Data input and output — a text file with values separated by a comma (or another separator).</p>"
 },
 "metoda-wczytywanie-plikow-csv-z-optymalizacja-1": {
  "_nazwy": {
   "plik": "text",
   "produkt": "product",
   "cena": "price",
   "brak": "missing"
  },
  "nazwa": "pd.read_csv(file)",
  "regula": "pd.read_csv loads a CSV file into a DataFrame — the first row becomes the column names, and numbers turn into numbers on their own.",
  "sens": "After loading, the first reflex is <code>head()</code> and <code>dtypes</code>: a column of numbers with the object type means that the file holds something that is not a number.",
  "na_tabeli": "df = pd.read_csv(\"your_file.csv\", sep=\";\", decimal=\",\")",
  "opis": "<ul><li><code>sep</code> — the separator (\";\" from a European-locale Excel)</li><li><code>decimal=\",\"</code> — a decimal comma</li><li><code>header=None, names=[…]</code> — a file without a header</li><li><code>usecols</code>, <code>nrows</code>, <code>dtype={…}</code>, <code>parse_dates=[…]</code>, <code>encoding</code></li><li><code>index_col=0</code> — the first column as the index</li><li><code>na_values=[\"-\", \"missing\"]</code> — these strings are gaps (NaN)</li><li><code>skiprows=[1]</code> — skip a row (e.g. a comment under the header)</li><li><code>thousands=\" \"</code> — a thousands space (\"1 059,99\")</li></ul>",
  "inne_kody": [
   {
    "opis": "another example — adds: with, encoding=, open, write"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "file",
     "opcje": [
      [
       "with a header"
      ],
      [
       "without a header"
      ],
      [
       "\"missing\" instead of a price"
      ],
      [
       "space in thousands"
      ],
      [
       "a description line on top"
      ]
     ]
    },
    null,
    null,
    {
     "etykieta": "header"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _t = [str(df[k].dtype) for k in df.columns]\n    _k = [str(k) for k in df.columns]\n    if any('eksport' in k for k in _k):\n        _o = '<span class=\"zle\">The description line <code>eksport z kasy 2024</code> (till export) became the header</span> — the real column names fell into the data. <code>skiprows=1</code> helps (skip the first line of the file).'\n    elif len(_k) == 1 and ';' in _k[0]:\n        _o = '<span class=\"zle\">The whole row went into ONE column</span> (\"' + _k[0] + '\") — the file has semicolons, and read_csv splits on commas. <code>sep=\";\"</code> helps.'\n    elif 'cena' not in _k and 'produkt' not in _k and df.index.name != 'produkt':\n        _o = '<span class=\"zle\">The first data row became the header</span>: the columns are called \"' + '\" and \"'.join(_k) + '\", and one receipt disappeared. <code>header=None, names=[…]</code> helps.'\n    elif 'produkt' in _k and str(df['produkt'].iloc[0]) == 'produkt':\n        _o = '<span class=\"zle\">The file HAS a header, and header=None turns it into an ordinary row</span> — \"produkt / cena\" is now data, and cena is text.'\n    elif 'cena' in _k and str(df['cena'].dtype) == 'object':\n        _c = [str(v) for v in df['cena']]\n        if 'brak' in _c: _o = '<span class=\"zle\">The word \"brak\" in a column of numbers</span> — because of one word the whole cena column stays text (object). <code>na_values=[\"brak\"]</code> helps: \"brak\" → NaN, the rest are numbers.'\n        elif any(' ' in v for v in _c): _o = '<span class=\"zle\">A space in \"1 299,00\"</span> — Excel separates thousands with a space, and for pandas that is text (object). <code>thousands=\" \"</code> helps.'\n        else: _o = '<span class=\"zle\">The cena column is text (object)</span> — \"59,99\" with a comma is not a number for pandas. <code>decimal=\",\"</code> helps.'\n    else:\n        _o = 'Columns: ' + ', '.join(_k) + ('; cena as float64 — you can compute: sum = ' + str(round(df['cena'].sum(), 2)) + '.' if 'cena' in _k else '.')\n        if '{H}': _o += ' Names from <code>names=[…]</code>.'\n        if '{NA}' and 'cena' in _k and df['cena'].isna().any(): _o += ' <b>na_values</b>: \"brak\" turned into NaN — the sum skips it.'\n        if '{TH}' and 'cena' in _k and df['cena'].max() > 1000: _o += ' <b>thousands</b>: \"1 299,00\" loaded as 1299.0.'\n        if '{UC}': _o += ' <b>usecols</b>: only the cena column was loaded — with large files this saves memory and time.'\n        if '{IX}' and df.index.name: _o += ' <b>index_col=0</b>: \"' + str(df.index.name) + '\" is the index (row labels), not a column.'\n    _rys = {'tabele': [_tab(df, 'loaded DataFrame', indeks=bool(df.index.name)), _tab(pd.DataFrame({'column': df.columns, 'type': _t}), 'types', indeks=False)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without sep",
     "uwaga": "Without <code>sep=\";\"</code> the whole row \"product;price\" is one column — <code>df[\"cena\"]</code> would give a KeyError."
    },
    {
     "etykieta": "decimal comma",
     "uwaga": "Without <code>decimal=\",\"</code> the price \"59,99\" stays text — <code>.sum()</code> glues the strings: '59,9912,50'."
    },
    {
     "etykieta": "a file without a header",
     "uwaga": "The first data row (\"mysz;59,99\") becomes the column names — one receipt disappears. <code>header=None, names=[…]</code> helps."
    },
    {
     "etykieta": "\"missing\" among numbers",
     "uwaga": "One word \"missing\" in the price column and the whole column stays text (object) — you cannot compute a mean. <code>na_values=[\"brak\"]</code> turns it into NaN, the rest are numbers."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   null,
   null
  ]
 },
 "metoda-wczytywanie-plikow-csv-z-optymalizacja-6": {
  "_nazwy": {
   "plik": "text",
   "kwota": "amount",
   "suma": "total",
   "ile": "count",
   "srednie": "means",
   "wynik": "result"
  },
  "regula": "read_csv(chunksize=n) loads a file in portions of n rows — in a loop you compute each piece and add it to a shared result.",
  "sens": "Why: a file larger than the computer's memory — you compute piece by piece. In the example the mean 5.5 comes out right, although no piece contained all 10 numbers.",
  "na_tabeli": "for ch in pd.read_csv(\"your_file.csv\", chunksize=100_000): total += ch[\"amount\"].sum()",
  "opis": "<p><code>chunksize=n</code> — rows per portion; the result is an iterator of DataFrames (for a <code>for</code> loop), not a DataFrame.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "mean",
     "opcje": [
      [
       "total / count"
      ],
      [
       "mean of means"
      ]
     ]
    }
   ],
   "dane": "_dl = [len(_k) for _k in pd.read_csv(StringIO(plik), chunksize={C})]\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    if 'srednie' in '''{SP}''':\n        _o = f'Pieces: {_dl}. <span class=\"zle\">Mean of means = {wynik:.2f}</span>, while the true mean of 1…10 is 5.5 — the short last piece weighs as much as the full ones.' if len(set(_dl)) > 1 else f'Pieces: {_dl} — equal, so the mean of means happens to come out right ({wynik:.2f}). With unequal pieces it will drift.'\n    else:\n        _o = f'Pieces: {_dl}. The sum and the row count collected separately → mean {wynik:.2f} — right for any chunksize.'\n    _rys = {'slupki': [[f'piece {i + 1}', v] for i, v in enumerate(_dl)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "mean of means",
     "uwaga": "Pieces 4, 4, 2: means 2.5, 6.5, 9.5 → their mean 6.17 instead of 5.5. Collect the sum and the count separately, divide at the end."
    },
    {
     "etykieta": "equal pieces mislead",
     "uwaga": "With chunksize=5 the pieces are equal and the wrong method gives 5.5 — a test on \"nice\" data will not catch the error."
    }
   ]
  }
 },
 "metoda-wczytywanie-plikow-csv-z-optymalizacja-7": {
  "_nazwy": {
   "wyniki": "results",
   "sklep": "shop",
   "obrot": "turnover",
   "tekst": "text",
   "z_powrotem": "back"
  },
  "regula": "to_csv saves a DataFrame to a CSV file (without a path it returns the ready CSV text).",
  "sens": "Why: you save the result of an analysis (a cleaned table, a summary) to open it in Excel, send it or load it in the next notebook.",
  "na_tabeli": "df.to_csv(\"result.csv\", index=False)",
  "opis": "<p><code>index=False</code> — without row numbers; <code>sep=\";\"</code>, <code>decimal=\",\"</code> — a file for a European-locale Excel; <code>encoding</code> — the encoding (e.g. \"utf-8-sig\" for Excel); <code>float_format=\"%.2f\"</code> — numbers with 2 decimal places.</p>",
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
     "opcje": [
      [
       "plain"
      ]
     ]
    }
   ],
   "dane": "if not _blad: z_powrotem = pd.read_csv(StringIO(tekst), sep=';' if ';' in tekst else ',')\nif _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _k = list(z_powrotem.columns)\n    if 'Unnamed: 0' in _k: _o = '<span class=\"zle\">After loading again there is an \"Unnamed: 0\" column</span> — these are the saved row numbers. This helps: <code>index=False</code>.'\n    elif '\"' in tekst: _o = '<span class=\"zle\">A decimal comma with the \",\" separator</span> — pandas has to put the numbers in quotes (\"1250,5\"). For a European-locale Excel: <code>sep=\";\", decimal=\",\"</code>.'\n    else: _o = 'The file has the columns ' + ', '.join(_k) + ' — after loading the same table comes back.'\n    _rys = {'tabele': [_tab(z_powrotem, 'read_csv back', indeks=False)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without index=False",
     "uwaga": "The row numbers 0, 1 land in the file as the first column, and after <code>read_csv</code> they come back as \"Unnamed: 0\"."
    },
    {
     "etykieta": "decimal without sep",
     "uwaga": "<code>decimal=\",\"</code> with a comma separator → numbers in quotes: <code>A,\"1250,5\"</code>. For Excel also give <code>sep=\";\"</code>."
    }
   ]
  }
 },
 "metoda-pd-read-excel": {
  "_nazwy": {
   "styczen": "january",
   "luty": "february",
   "marzec": "march",
   "produkt": "product",
   "cena": "price",
   "mysz": "mouse",
   "kabel": "cable",
   "plik": "file",
   "zapis": "writer"
  },
  "nazwa": "pd.read_excel(file, sheet_name)  /  df.to_excel(file)",
  "regula": "pd.read_excel loads a sheet from an Excel file (.xlsx) into a DataFrame, and df.to_excel saves a DataFrame to such a file.",
  "sens": "An Excel file remembers types and has separate sheets, so you do not set a separator or a decimal comma as in CSV. The most common problem is rows above the table (a report title) — skip them with <code>skiprows</code>.",
  "na_tabeli": "df = pd.read_excel(\"your_file.xlsx\", sheet_name=\"your_sheet\")",
  "opis": "<ul><li><code>sheet_name</code> — the sheet name or its number from 0; the first one by default; <code>None</code> = all sheets at once (a dictionary: name → DataFrame)</li><li><code>skiprows=2</code> — skip the rows above the table</li><li><code>usecols=\"A:C\"</code> — only the columns with these letters (or a list of names)</li><li><code>df.to_excel(\"result.xlsx\", index=False)</code> — save without row numbers</li><li><code>pd.ExcelWriter</code> — several sheets in one file</li><li>On your computer you need the openpyxl library: <code>pip install openpyxl</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "(none)"
      ]
     ]
    },
    {
     "etykieta": "empty rows above the table"
    },
    null,
    {
     "etykieta": "saving: index",
     "opcje": [
      null,
      [
       "(default True)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _t = 'the file has no such sheet. <code>pd.ExcelFile(file).sheet_names</code> shows the sheet names: january, february.' if 'Worksheet' in _blad else _blad.split(': ', 1)[-1]\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelif isinstance(df, dict):\n    _rys = {'bez_rysunku': True, 'opis': 'sheet_name=None: a dictionary of DataFrames — the sheets ' + ', '.join(df) + '. Take one table with <code>df[\"february\"]</code>, or join them with <code>pd.concat(df)</code>.'}\nelse:\n    _k = [str(k) for k in df.columns]\n    if {TR} and not \"\"\"{SK}\"\"\": _o = '<span class=\"zle\">The header is not in its place</span> — there are 2 empty rows above the table, so the columns are called \"Unnamed\". This helps: <code>skiprows=2</code>.'\n    elif \"\"\"{SK}\"\"\" and not {TR}: _o = '<span class=\"zle\">skiprows=2 skipped the header and the first product</span> — there are no empty rows above the table, so <code>read_excel(file)</code> alone is enough.'\n    elif 'Unnamed: 0' in _k: _o = '<span class=\"zle\">An \"Unnamed: 0\" column has appeared</span> — these are the row numbers saved by to_excel. This helps: <code>index=False</code> when saving.'\n    else: _o = ('The second sheet is loaded' if \"\"\"{SH}\"\"\" else 'The first sheet is loaded') + '. The prices are numbers right away (' + str(df.iloc[:, -1].dtype) + ').'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "rows above the table",
     "uwaga": "Excel reports often have a title or empty rows above the table. pandas then takes the wrong row as the header and calls the columns \"Unnamed\". This helps: <code>skiprows</code>."
    },
    {
     "etykieta": "wrong sheet name",
     "uwaga": "There is no such sheet in the file → <code>ValueError</code>. Upper and lower case matter too."
    },
    {
     "etykieta": "saving without index=False",
     "uwaga": "The row numbers 0, 1 go into the file, and after loading they come back as the \"Unnamed: 0\" column."
    }
   ]
  }
 },
 "lex-pd-k-konwersja": {
  "title": "To Python and NumPy structures",
  "intro": "<p>When the next library does not accept a DataFrame.</p>"
 },
 "metoda-pandas-leksykon-dodatkowe-22": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "chleb": "bread",
   "ser": "cheese",
   "wynik": "result"
  },
  "regula": "to_dict turns a DataFrame into a Python dictionary or a list of dictionaries — e.g. to send the data as JSON.",
  "na_tabeli": "df.to_dict(orient=\"records\")",
  "opis": "<p><code>orient</code> — \"dict\" (default: column → {index: value}), \"list\" (column → list), \"records\" (a list of row dictionaries), \"index\" (row → dictionary).</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "labels"
    }
   ],
   "dane": "if _blad:\n    _t = 'unknown <code>orient</code> — allowed are e.g. \"dict\", \"list\", \"records\", \"index\".' if 'orient' in _blad else _blad\n    if 'unique' in _blad: _t = '<code>orient=\"index\"</code> requires unique row labels — here \"x\" appears twice.'\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = {'dict': 'By default: column → {row label: value} — nested by the index.', 'list': 'column → a list of values.', 'records': 'A list of dictionaries, one per row — this is how data is sent as JSON.', 'index': 'row label → a dictionary of its values.'}['{O}']\n    if '{IX}' and '{O}' in ('dict', 'list'):\n        _o = '<span class=\"zle\">The repeated label \"x\" — one row silently disappears</span> (the last one stays). A dictionary cannot have two identical keys.' if '{O}' == 'dict' else 'orient=\"list\" ignores the labels, so the repeated \"x\" does no harm: ' + str(wynik)\n    elif '{IX}': _o = 'records ignores the row labels — both rows are there.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "the default is nested",
     "uwaga": "<code>orient=\"dict\"</code> (the default) gives <code>{'produkt': {0: 'chleb', 1: 'ser'}, …}</code> — not rows. Row = dictionary: <code>\"records\"</code>."
    },
    {
     "etykieta": "repeated labels",
     "uwaga": "Two rows with the label \"x\": the default <code>to_dict()</code> keeps only one — the bread disappears without a warning."
    },
    {
     "etykieta": "orient=index",
     "uwaga": "<code>orient=\"index\"</code> with repeated labels → ValueError: DataFrame index must be unique."
    }
   ]
  },
  "dalej": [
   [
    null,
    "from a list of dicts"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-2": {
  "_nazwy": {
   "szt": "qty",
   "cena": "price",
   "produkt": "product",
   "chleb": "bread",
   "ser": "cheese"
  },
  "regula": "to_numpy turns a DataFrame or a Series into a plain NumPy array — only the values remain, without column names and labels.",
  "sens": "This is how data is passed to NumPy functions. sklearn accepts DataFrames directly, but inside it does the same thing.",
  "na_tabeli": "X = df[[\"price\", \"amount\"]].to_numpy()",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "what",
     "opcje": [
      null,
      null,
      null,
      [
       "df (whole)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the array has the object type (numbers + text) — NumPy tries to add a number to a string. First pick the numeric columns.'}\nelse:\n    _o = f'Array {t.shape}, type <b>{t.dtype}</b>.'\n    if t.dtype == object: _o = '<span class=\"zle\">Text in the DataFrame → the whole array has the object type</span> — numbers and strings together; NumPy calculations stop working.'\n    elif t.dtype.kind == 'f': _o += ' szt 2 → 2.0: int and float columns share one type — float64.'\n    elif t.ndim == 1: _o += ' One column (Series) → a 1D array.'\n    else: _o = '<span class=\"zle\">Double brackets → a 2D array (2, 1)</span>, not 1D — it is a \"column\", not a list of numbers.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "text in the DataFrame",
     "uwaga": "The whole DataFrame with the \"product\" column → dtype object; <code>t.sum()</code> → TypeError (number + string)."
    },
    {
     "etykieta": "[[ ]] gives 2D",
     "uwaga": "<code>df[[\"szt\"]]</code> (double brackets) → a 2D array with the shape (2, 1), not 1D (2,) — sklearn and NumPy treat them differently."
    }
   ]
  }
 },
 "eksploracja-struktury-danych": {
  "title": "A first look",
  "intro": "<p>The first thing you do after loading: how much there is, what columns and types, what the rows look like.</p>"
 },
 "metoda-eksploracja-struktury-danych-1": {
  "_nazwy": {
   "sprzedaz": "sales",
   "paragon": "receipt",
   "sklep": "shop",
   "kwota": "amount"
  },
  "regula": "head(n) shows the first n rows of a table, and tail(n) — the last ones; the first reflex after loading data.",
  "na_tabeli": "df.head(10)",
  "opis": "<p><code>n</code> — how many rows (5 by default); negative — everything except |n| from the other end.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _w = sprzedaz.{F}({N})\n    _zost = list(_w.index)\n    _sk = [i for i in sprzedaz.index if i not in _zost]\n    _n = {N}\n    if _n < 0: _o = f'<span class=\"zle\">Negative n</span>: <code>{F}({_n})</code> is everything EXCEPT the {-_n} ' + ('last' if '{F}' == 'head' else 'first') + ' rows — ' + str(len(_w)) + ' remain.'\n    elif _n > len(sprzedaz): _o = f'n = {_n} &gt; 6 rows — no error, you get the whole DataFrame.'\n    elif _n == 0: _o = 'n = 0 → an empty DataFrame with only the headers.'\n    else: _o = f'<code>{F}({_n})</code> — ' + ('the first' if '{F}' == 'head' else 'the last') + f' {_n} rows of 6 (crossed out — not shown).'\n    _rys = {'tabele': [_tab(sprzedaz, 'sprzedaz (crossed out = skipped)', skresl=[sprzedaz.index.get_loc(i) for i in _sk])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "negative n",
     "uwaga": "<code>head(-2)</code> does not take 2 from the end — it shows everything EXCEPT the last 2 rows (4 of 6)."
    },
    {
     "etykieta": "n larger than the DataFrame",
     "uwaga": "<code>head(8)</code> with 6 rows raises no error — it returns everything. <code>len</code> / <code>.shape</code> tell you how many rows there are."
    }
   ]
  },
  "dalej": [
   [
    null,
    "sample (random)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-eksploracja-struktury-danych-2": {
  "_nazwy": {
   "sprzedaz": "sales",
   "paragon": "receipt",
   "sklep": "shop",
   "kwota": "amount"
  },
  "regula": "sample(n) draws n random rows from the whole table — a fair cross-section of the data instead of just the beginning.",
  "sens": "The beginning of a file is often untypical (e.g. sorted by date), so random rows show better what the data really look like.",
  "na_tabeli": "df.sample(5, random_state=1)",
  "opis": "<p><code>n</code> — how many rows (or <code>frac=0.1</code> — a fraction); <code>random_state</code> — the seed (the same rows every time); <code>replace=True</code> — with replacement.</p>",
  "sterowanie": {
   "dane": "if _blad:\n    _t = 'you want more rows than the DataFrame has, and without <code>replace=True</code> each row can be drawn only once.' if 'larger sample' in _blad or 'upsampling' in _blad else _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _w = sprzedaz.sample({N}{R}{RS})\n    _l = _w['paragon'].tolist()\n    _o = 'Drawn: ' + ', '.join(_l) + '.'\n    if not '''{RS}''': _o += ' <span class=\"zle\">Without random_state</span> — different rows on every run (click the switch again).'\n    else: _o += ' With <code>random_state</code> — always the same.'\n    if len(set(_l)) < len(_l): _o += ' <code>replace=True</code>: the same receipt can come up several times.'\n    _gr = [(_l.count(p) - 1 if p in _l else -1) for p in sprzedaz['paragon']]\n    _rys = {'tabele': [_tab(sprzedaz, 'sprzedaz (coloured = drawn)', grupy=[0 if g >= 0 else -1 for g in _gr])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "more than there is",
     "uwaga": "<code>sample(10)</code> from 6 rows → ValueError: Cannot take a larger sample than population when 'replace=False'."
    },
    {
     "etykieta": "without random_state",
     "uwaga": "Without <code>random_state</code> every run gives different rows — the results in a report stop matching what you see."
    },
    {
     "etykieta": "frac=1 = shuffling",
     "uwaga": "<code>frac=1</code> draws 100% of the rows without repeats — this shuffles the whole DataFrame (P3, P2, P5, P1, P4, P6). You must not give <code>n</code> and <code>frac</code> at the same time."
    }
   ]
  }
 },
 "metoda-eksploracja-struktury-danych-3": {
  "_nazwy": {
   "sprzedaz": "sales",
   "paragon": "receipt",
   "sklep": "shop",
   "kwota": "amount"
  },
  "regula": ".shape tells you how many rows and columns a table has — as a pair (rows, columns).",
  "na_tabeli": "df.shape",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "what"
    }
   ],
   "dane": "if _blad:\n    _t = '<code>.shape</code> is an attribute, not a function — no parentheses. <code>shape()</code> tries to \"call\" a tuple.' if 'callable' in _blad else _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = {'sprzedaz.shape': '(rows, columns) = (6, 3).', 'sprzedaz.shape[0]': '[0] — the number of rows.', 'sprzedaz.size': '<span class=\"zle\">.size is the number of CELLS</span> (6 × 3 = 18), not rows. Rows: <code>len(df)</code> or <code>shape[0]</code>.', 'len(sprzedaz)': 'len — the number of rows (like shape[0]).', 'sprzedaz[sprzedaz[\"kwota\"] > 45].shape': 'After the filter (kwota &gt; 45): how many rows are left.'}['''{W}''']\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "shape()",
     "uwaga": "<code>sprzedaz.shape()</code> → TypeError: 'tuple' object is not callable. It is an attribute — no parentheses."
    },
    {
     "etykieta": ".size counts cells",
     "uwaga": "<code>.size</code> = 18 (6 rows × 3 columns), not the number of rows."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "df[mask]"
   ],
   [
    null,
    "shape in NumPy"
   ]
  ],
  "sens": "It is the first thing to check after loading a file and after every filter or join. A sudden change in the number of rows usually means a mistake."
 },
 "metoda-eksploracja-struktury-danych-5": {
  "_nazwy": {
   "szt": "qty",
   "kwota_txt": "amount_txt",
   "brak": "missing",
   "wynik": "result",
   "liczby": "numbers",
   "zapisane": "written",
   "jako": "like",
   "tekst": "text"
  },
  "regula": ".dtypes shows the type of each column — an integer (int64), a fraction (float64), text (object), a date…",
  "sens": "This is the first test after loading: numbers should have int64 / float64, and dates — datetime64. The object type on a column of numbers or dates means it has to be converted.",
  "na_tabeli": "df.dtypes",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "column"
    }
   ],
   "dane": "if _blad:\n    _t = 'the column has numbers and text (\"brak\") — pandas cannot add a number to a string.' if 'unsupported operand' in _blad else _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _ty = str(df['{K}'].dtype)\n    if '{K}' == 'kwota_txt': _o = f'<span class=\"zle\">The object type (text)</span> — \"9\" + \"3\" = {wynik!r}: the sum GLUES the strings. Fix: <code>pd.to_numeric</code> / <code>astype(int)</code>.'\n    else: _o = f'Type {_ty} — numbers, sum = {wynik}.'\n    _rys = {'tabele': [_tab(pd.DataFrame({'type': df.dtypes.astype(str)}), '.dtypes')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "numbers as text",
     "uwaga": "The \"amount_txt\" column has the object type (str in pandas 3): <code>.sum()</code> gives '93' (glued), not 12."
    },
    {
     "etykieta": "one \"missing\" spoils a column",
     "uwaga": "A single \"missing\" among numbers is enough and the column is object → <code>.sum()</code> ends with a TypeError."
    }
   ]
  }
 },
 "metoda-eksploracja-struktury-danych-4": {
  "_nazwy": {
   "sklep": "shop",
   "kwota": "amount",
   "sprzedaz": "sales"
  },
  "regula": ".info() prints a short report: how many rows, which columns, their types, how many non-empty values and how much memory.",
  "sens": "The most important part of the report is the number of non-empty values (Non-Null Count): if it is smaller than the number of rows, that column has gaps.",
  "na_tabeli": "df.info()",
  "opis": "<p><code>memory_usage=\"deep\"</code> — the exact memory including text; <code>show_counts=False</code> — without counting non-empty values.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "amount",
     "opcje": [
      [
       "complete"
      ],
      [
       "with a gap"
      ]
     ]
    },
    {
     "etykieta": "call"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _nn = int(sprzedaz['kwota'].notna().sum())\n    _o = f'Non-Null Count: kwota {_nn} of {len(sprzedaz)} → ' + (f'<b>{len(sprzedaz) - _nn} gap(s)</b>.' if _nn < len(sprzedaz) else 'no gaps.')\n    if 'x = ' in '''{W}''': _o = '<span class=\"zle\">x = None</span> — info() only PRINTS the report and returns None. <code>isna().sum()</code> gives the gap counts as a Series.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\n# p2: memory_usage\nif not _blad and 'deep' in '''{W}''':\n    _p, _g = int(sprzedaz.memory_usage().sum()), int(sprzedaz.memory_usage(deep=True).sum())\n    _rys['opis'] += f' <code>memory_usage=\"deep\"</code> — memory counted for real, including the text in the sklep column: {_g} B instead of {_p} B (by default info() counts only pointers to the strings and adds \"+\").'",
   "pulapki": [
    {
     "etykieta": "x = info()",
     "uwaga": "<code>x = sprzedaz.info()</code> → x is None. info() is for reading on screen, not for further calculations."
    },
    {
     "etykieta": "complete data",
     "uwaga": "Without gaps every column has \"4 non-null\" — as many as there are rows. Compare this number with RangeIndex."
    }
   ]
  }
 },
 "metoda-pd-transpozycja": {
  "_nazwy": {
   "wyniki": "results",
   "obr": "flipped",
   "Drzewo": "Tree",
   "typ": "kind",
   "liniowy": "linear",
   "drzewo": "tree"
  },
  "regula": ".T swaps rows with columns — it turns a wide table \"on its side\" to make it easier to read.",
  "na_tabeli": "df.describe().T",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "columns",
     "opcje": [
      [
       "numbers only"
      ],
      [
       "+ text column \"kind\""
      ]
     ]
    },
    {
     "etykieta": "notation"
    }
   ],
   "dane": "if _blad:\n    _t = '<code>.T</code> is an attribute — no parentheses (like <code>.shape</code>).' if 'callable' in _blad else _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _ty = sorted(set(str(t) for t in obr.dtypes))\n    _o = 'Rows ↔ columns: models in the headers, metrics in the rows. Types after flipping: ' + ', '.join(_ty) + '.'\n    if 'object' in _ty: _o = '<span class=\"zle\">After flipping everything has the object type</span> — the text column typ got mixed with the numbers. Flip for viewing, compute on the original.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "mixed types",
     "uwaga": "With a text column, after <code>.T</code> every new column has the object type — <code>obr.mean()</code> no longer works sensibly."
    },
    {
     "etykieta": ".T()",
     "uwaga": "<code>wyniki.T()</code> → TypeError: 'DataFrame' object is not callable."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "transposition"
   ],
   null
  ],
  "sens": "You use it most often after <code>describe()</code> when there are many columns: each feature then gets its own row and the table fits on the screen."
 },
 "lex-pd-k-opis": {
  "title": "Whole-table summary and display",
  "intro": "<p>Statistics of all columns at once, memory, picking columns by type and display settings.</p>"
 },
 "metoda-podstawowe-statystyki-i-opisy-1": {
  "_nazwy": {
   "sprzedaz": "sales",
   "paragon": "receipt",
   "sklep": "shop",
   "kwota": "amount"
  },
  "regula": "describe() computes the basic statistics of a column in one command — count, mean, spread, min, quartiles, max.",
  "sens": "Read in pairs: mean next to 50% (the median) and max next to 75% — a big difference reveals outliers. A count smaller than the number of rows means the column has gaps.",
  "na_tabeli": "df[\"price\"].describe()",
  "opis": "<p><code>percentiles=[0.1, 0.9]</code> — your own percentiles; <code>include=\"all\"</code> — text columns too (count, unique, top, freq).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "last receipt"
    },
    {
     "etykieta": "what",
     "opcje": [
      [
       "whole DataFrame"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _k = sprzedaz['kwota']\n    _m, _me = _k.mean(), _k.median()\n    _o = f'Mean {_m:.1f}, median (50%) {_me:.1f}. '\n    _o += (f'<span class=\"zle\">The mean is far from the median</span> — one large receipt ({_k.max():g}) pulls it up.' if _m > 1.3 * _me else 'They are close — no outliers.')\n    if '''{A}{I}''' == '': _o += ' Without picking a column describe() takes only NUMERIC columns — paragon and sklep disappeared.'\n    if 'all' in '''{A}{I}''': _o = '<code>include=\"all\"</code>: count/unique/top/freq for text, mean/std/quartiles for numbers; empty fields are NaN.'\n    if '\"sklep\"' in '''{A}{I}''': _o = 'A text column: count, unique (how many different), top (the most frequent), freq (how many times) — no mean.'\n    _rys = {'min': 0, 'max': 400, 'punkty': [{'x': float(v), 'et': ''} for v in _k] + [{'x': float(_m), 'et': 'mean', 'kolor': '#2d6a8f'}, {'x': float(_me), 'et': 'median', 'kolor': '#4f7a3a'}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "one large receipt",
     "uwaga": "A receipt of 380: the mean is 99, while the median (50%) is 45. A big difference = an outlier or a skewed distribution."
    },
    {
     "etykieta": "text disappears",
     "uwaga": "<code>sprzedaz.describe()</code> without picking a column skips text — receipt and shop have no statistics. Everything: <code>include=\"all\"</code>."
    },
    {
     "etykieta": "a text column",
     "uwaga": "<code>sprzedaz[\"sklep\"].describe()</code> does not compute a mean — it gives count 6, unique 3, top \"A\", freq 3."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "quantile (quartiles)"
   ],
   null,
   [
    null,
    "outlier"
   ]
  ]
 },
 "metoda-optymalizacja-pamieci-ramki-2": {
  "_nazwy": {
   "wartosci": "values",
   "ramka": "frame",
   "wynik": "result",
   "kategorie": "categories",
   "kody": "codes"
  },
  "regula": "memory_usage(deep=True) measures how much memory (in bytes) each column of a DataFrame takes.",
  "na_tabeli": "df.memory_usage(deep=True)",
  "opis": "<p><code>deep=True</code> — the real size of the text; <code>index=False</code> — without the index; the result is in bytes per column, <code>.sum()</code> — in total.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "texts",
     "opcje": [
      [
       "2 cities × 50"
      ],
      [
       "100 different"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _a = ramka.memory_usage(deep=True).sum()\n    _p = ramka.memory_usage().sum()\n    _o = f'Total {wynik} B.'\n    if not '''{D}''': _o = f'<span class=\"zle\">Without deep=True: {_p} B</span>, really: {_a} B — without deep text is counted only as \"pointers\", not the strings themselves.'\n    elif '''{C}''' and 'klient' in '''{TW}''': _o = f'<span class=\"zle\">category increased the memory</span> to {wynik} B — when almost every value is different, the category dictionary is large. category pays off with REPEATS.'\n    elif '''{C}''': _o = f'category: {wynik} B instead of ' + str(pd.DataFrame({'s': ramka['s'].astype(str)}).memory_usage(deep=True).sum()) + ' B — 2 cities stored once, the column holds only small codes.'\n    _rys = {'slupki': [[str(k), int(v)] for k, v in ramka.memory_usage(deep=bool('''{D}''')).items()], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without deep=True",
     "uwaga": "Without <code>deep=True</code> pandas counts only a \"pointer\" per row for text, not the strings themselves — the result is several times too small."
    },
    {
     "etykieta": "category on unique values",
     "uwaga": "100 different strings as category take MORE than as plain text — categories pay off only with repeats."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "categorical type"
   ]
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-6": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "szt": "qty",
   "promocja": "promo",
   "chleb": "bread",
   "ser": "cheese",
   "wynik": "result"
  },
  "regula": "select_dtypes picks only the columns of a given type — e.g. only numeric ones for a correlation or only text ones for encoding.",
  "na_tabeli": "df.select_dtypes(include=\"number\")",
  "opis": "<p><code>include</code> — what to keep: \"number\", \"object\", \"bool\", \"category\", \"datetime\" (or a list); <code>exclude</code> — what to skip.</p>",
  "sterowanie": {
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _k = wynik.columns.tolist()\n    _o = 'Left: ' + (', '.join(_k) if _k else '(nothing)') + '.'\n    if '''{I}''' == '\"number\"': _o += ' <span class=\"zle\">promocja (True/False) dropped out</span> — \"number\" does not include bool. With it: <code>[\"number\", \"bool\"]</code>.'\n    if '''{I}''' == '\"string\"': _o = '<span class=\"zle\">Empty</span> — plain text in pandas has the <b>object</b> type, not \"string\". Text: <code>include=\"object\"</code>.'\n    _rys = {'tabele': [_tab(df, 'df (framed = selected)', wyroznij=_k, indeks=False)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "bool is not number",
     "uwaga": "<code>include=\"number\"</code> keeps price and qty, but loses the True/False column \"promo\"."
    },
    {
     "etykieta": "text is object",
     "uwaga": "<code>include=\"string\"</code> → an empty DataFrame: plain strings have the object type (in pandas 2; in pandas 3 they have the str type and the column is found)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    ".filter (by name)"
   ],
   null
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-27": {
  "_nazwy": {
   "pierwsza": "first",
   "wartość": "value",
   "precyzja": "precission"
  },
  "regula": "pd.set_option changes pandas display settings (e.g. how many decimal places to show); reset_option restores the defaults.",
  "na_tabeli": "pd.set_option(\"display.precision\", 2)",
  "opis": "<p><code>\"display.precision\"</code> — decimal places; <code>\"display.max_rows\"</code> / <code>\"display.max_columns\"</code> — how many to show before \"…\".</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "option"
    },
    {
     "etykieta": "digits"
    }
   ],
   "dane": "if _blad:\n    _t = 'there is no such option — check the spelling, e.g. <code>\"display.precision\"</code>.' if 'No such key' in _blad else _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'The printout is rounded, but <b>the data in memory is unchanged</b>: s[0] = ' + repr(float(s.iloc[0])) + '.'\n    if '{R}' == '': _o += ' <span class=\"zle\">Without reset_option the setting stays</span> for ALL following printouts.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\npd.reset_option('display.precision')",
   "pulapki": [
    {
     "etykieta": "only the look",
     "uwaga": "The printout shows 3.1, while <code>s.iloc[0]</code> is still 3.14159 — set_option does not round the data (<code>.round()</code> does that)."
    },
    {
     "etykieta": "typo in the option",
     "uwaga": "<code>pd.set_option(\"display.precyzja\", 2)</code> → OptionError: No such keys(s)."
    },
    {
     "etykieta": "without a reset",
     "uwaga": "The setting works globally until <code>reset_option</code>. For a moment: <code>with pd.option_context(\"display.precision\", 1):</code>."
    }
   ]
  }
 },
 "metoda-pd-display": {
  "_nazwy": {
   "sty": "jan",
   "lut": "feb",
   "produkt": "product",
   "szt": "qty",
   "mysz": "mouse",
   "kabel": "cable"
  },
  "nazwa": "display(object)",
  "regula": "display(df) shows a table as a formatted HTML table — also several tables in one notebook cell.",
  "na_tabeli": "display(df.head())",
  "opis": "<p>In a notebook <code>display</code> works right away; in a plain .py script: <code>from IPython.display import display</code> — or <code>print</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "way",
     "opcje": [
      null,
      [
       "names only"
      ],
      [
       "display without an import"
      ]
     ]
    }
   ],
   "dane": "_W = '''{W}'''\nif _blad:\n    _t = '<code>display</code> exists only in notebooks (Jupyter, Colab, this page). In a plain .py script: <code>from IPython.display import display</code> or <code>print</code>.' if 'display' in _blad else _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelif 'print' in _W:\n    _rys = {'bez_rysunku': True, 'opis': 'print() shows both tables as plain text — it works everywhere, also in a .py script.'}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">Only February is visible</span> — only the LAST line of a cell shows on its own; January is lost. Several tables in one cell: <code>display(sty)</code>, <code>display(lut)</code>.'}",
   "pulapki": [
    {
     "etykieta": "two names at the end",
     "uwaga": "The cell ends with the lines <code>sty</code> and <code>lut</code> — only the last one shows (February). That is why <code>display()</code> is used for several tables."
    },
    {
     "etykieta": "a script without an import",
     "uwaga": "This panel works like a plain script: <code>display(sty)</code> without an import → NameError: name 'display' is not defined. In a notebook display is there right away."
    }
   ]
  }
 },
 "metoda-pd-style": {
  "_nazwy": {
   "wyniki": "results",
   "Drzewo": "Tree",
   "Las": "Forest",
   "styl": "styled"
  },
  "regula": "df.style dresses a table up for presentation — colours, highlights, percentages — without changing the data itself.",
  "na_tabeli": "df.style.highlight_max(subset=[\"amount\"])",
  "opis": "<p><code>.format(\"{:.1%}\")</code> — number format; <code>.highlight_max()</code> / <code>.highlight_min()</code> — highlighting; <code>.background_gradient(cmap=…)</code> — background colour by value.</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: loc"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "style"
    },
    {
     "etykieta": "then"
    }
   ],
   "dane": "if _blad:\n    _t = 'A Styler is a \"wrapper for display\", not a DataFrame — it has no <code>.mean()</code>. Compute on <code>wyniki</code> (or <code>styl.data</code>).' if 'Styler' in _blad else _blad\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'The look changed, the data did not: <code>styl.data</code> holds the same numbers (' + repr(float(styl.data.iloc[0, 0])) + ').'\n    if 'round' in '''{W}''': _o = '<code>wyniki.round(1)</code> changes the NUMBERS (0.912 → 0.9) — that is no longer just the look.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a Styler is not a DataFrame",
     "uwaga": "<code>styl.mean()</code> → AttributeError: 'Styler' object has no attribute 'mean'. Do calculations on <code>wyniki</code>."
    },
    {
     "etykieta": "round changes the data",
     "uwaga": "For presentation <code>.format</code> is enough; <code>round(1)</code> really rounds the numbers (0.912 → 0.9)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "heat map"
   ]
  ]
 },
 "laczenie-i-tabele-przestawne": {
  "title": "Joining and reshaping tables",
  "intro": "<p>Combining DataFrames, joining on a key and turning a long table into a wide one (and back).</p>"
 },
 "metoda-pandas-indeks-nazwy-laczenie-4": {
  "_nazwy": {
   "sty": "jan",
   "lut": "feb",
   "produkt": "product",
   "szt": "qty",
   "sztuki": "units",
   "razem": "combined",
   "mysz": "mouse",
   "kabel": "cable"
  },
  "regula": "pd.concat glues several tables together: axis=0 — one below the other (more rows), axis=1 — side by side (more columns).",
  "sens": "Why: you glue data from several files or months into one table to compute on the whole.",
  "na_tabeli": "pd.concat([df_jan, df_feb], ignore_index=True)",
  "opis": "<ul><li><code>[df1, df2, …]</code> — a list</li><li><code>axis=0</code> — rows, <code>axis=1</code> — columns (matched by the index)</li><li><code>ignore_index=True</code> — numbering from scratch</li><li><code>keys=[…]</code> — where a row came from</li><li><code>join=\"inner\"</code> — only the shared columns (default \"outer\": missing fields → NaN)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "column in February",
     "opcje": [
      [
       "\"qty\""
      ],
      [
       "\"units\""
      ]
     ]
    },
    null,
    {
     "opcje": [
      [
       "0 (below)"
      ],
      [
       "1 (side by side)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = f'Result {razem.shape[0]} × {razem.shape[1]}; row labels: {list(razem.index)}.'\n    if razem.isna().any().any() and '{AX}' == '': _o = '<span class=\"zle\">The columns \"szt\" and \"sztuki\" did not join</span> — concat matches columns by NAME; each has NaN holes. First <code>rename</code>.'\n    elif '{AX}': _o = '<span class=\"zle\">axis=1 adds COLUMNS alongside</span> — \"produkt\" and \"szt\" appear twice, and rows are paired by number (mysz with mysz, kabel with monitor!).'\n    elif len(set(razem.index)) < len(razem): _o += ' <span class=\"zle\">The labels repeat</span> (0, 1, 0, 1) — <code>razem.loc[0]</code> will return 2 rows. <code>ignore_index=True</code> helps.'\n    _rys = {'tabele': [_tab(sty, 'sty'), _tab(lut, 'lut')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a different column name",
     "uwaga": "February has \"units\" instead of \"qty\" → two half-empty columns (NaN). concat does not guess that they are the same."
    },
    {
     "etykieta": "repeated labels",
     "uwaga": "Without <code>ignore_index=True</code> the labels are 0, 1, 0, 1."
    },
    {
     "etykieta": "axis=1",
     "uwaga": "<code>axis=1</code> puts the tables side by side: the product and qty columns twice, rows paired by number."
    },
    {
     "etykieta": "join=\"inner\" loses columns",
     "uwaga": "The columns \"qty\" and \"units\" do not match, and <code>join=\"inner\"</code> keeps only the columns shared by both DataFrames — only the product column is left (4 × 1). The quantities disappeared without any error."
    }
   ]
  },
  "dalej": [
   [
    null,
    "merge (on a key)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-laczenie-i-tabele-przestawne-2": {
  "_nazwy": {
   "Poznań": "Boston",
   "Kraków": "Denver",
   "Gdańsk": "Austin",
   "Luboń": "Salem",
   "zam": "orders",
   "kl": "clients",
   "klient_id": "client_id",
   "kwota": "amount",
   "kwota_x": "amount_x",
   "kwota_y": "amount_y",
   "kwota_zam": "amount_order",
   "kwota_klient": "amount_client",
   "_zam": "_order",
   "_klient": "_client",
   "miasto": "city",
   "wynik": "result"
  },
  "nazwa": "pd.merge(left, right, on=, how=)",
  "regula": "pd.merge joins two tables on a shared key (e.g. a client id) — it adds the client data to each order; the pandas equivalent of SQL JOIN.",
  "na_tabeli": "df.merge(customers, on=\"customer_id\", how=\"left\")",
  "opis": "<ul><li><code>on</code> — the shared column (<code>left_on</code> / <code>right_on</code> — when the names differ)</li><li><code>how</code> — \"inner\" (default), \"left\", \"right\", \"outer\"</li><li><code>indicator=True</code> — a _merge column</li><li><code>validate=\"many_to_one\"</code> — guards a unique key</li><li><code>suffixes=(\"_ord\", \"_cl\")</code> — endings for columns with the same name in both tables (_x and _y by default)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "join type"
    },
    {
     "etykieta": "key",
     "opcje": [
      null,
      [
       "(no on — shared columns)"
      ]
     ]
    },
    {
     "etykieta": "clients",
     "opcje": [
      null,
      null,
      null,
      [
       "with an amount column (limit)"
      ]
     ]
    },
    {
     "etykieta": "name endings"
    },
    {
     "etykieta": "row origin"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('the key is numbers in one table and text in the other — 1 ≠ \"1\". Make them the same: <code>astype(int)</code>.' if 'int64 and object' in _blad else _blad.split(': ', 1)[-1])}\nelse:\n    _kw = [c for c in wynik.columns if c.startswith('kwota')][0]\n    _s = wynik[_kw].sum()\n    _dk = ([c for c in wynik.columns if c not in ('klient_id', '_merge', _kw)] or ['?'])[-1]\n    _o = f'Rows: {len(wynik)} (there were 4 orders), sum of amounts: {_s:g} (really 380). '\n    _o += {'inner': 'inner: only pairs present on BOTH sides — the order of client 4 disappeared.', 'left': 'left: all orders; client 4 without a pair → ' + _dk + ' NaN.', 'right': 'right: all clients; client 3 without orders → ' + _kw + ' NaN.', 'outer': 'outer: everything from both sides.'}['{H}']\n    if len(wynik) > 4 and '{H}' in ('inner', 'left'): _o = f'<span class=\"zle\">{len(wynik)} rows from 4 orders, sum {_s:g} instead of 380</span> — client 1 is in the clients table TWICE, so each of their orders doubled. <code>validate=\"many_to_one\"</code> guards against this.'\n    _rys = {'tabele': [_tab(zam, 'zam', indeks=False), _tab(kl, 'kl', indeks=False)], 'opis': _o}\nif not _blad and 'kwota_x' in wynik.columns:\n    _rys['opis'] = '<span class=\"zle\">Both tables have an amount column</span> — merge kept both and added endings: <code>kwota_x</code> (orders) and <code>kwota_y</code> (client limit). Code that goes on to compute <code>wynik[\"kwota\"]</code> will crash (KeyError). With <code>suffixes=(\"_zam\", \"_klient\")</code> the names say where a column came from.'\nelif not _blad and '{SUF}' and 'kwota_zam' in wynik.columns:\n    _rys['opis'] += ' Columns with the same name got the endings from <b>suffixes</b>: kwota_zam and kwota_klient.'\nif not _blad and '{IND}':\n    _rys['tabele'].append(_tab(wynik[['klient_id', '_merge']], 'wynik — the _merge column', indeks=False))\n    _rys['opis'] += ' <b>indicator=True</b> added the _merge column: ' + ', '.join(f'{k}: {v}' for k, v in wynik['_merge'].value_counts().items() if v) + ' — you see right away what was not paired.'\nif not _blad:\n    _rys['porownaj'] = {'rows': len(wynik), 'sum of order amounts': float(_s)}\n# p2: on\nif not _blad and not '''{ON}''':\n    _wsp = [k for k in zam.columns if k in kl.columns]\n    if len(_wsp) > 1: _rys['opis'] = f'<span class=\"zle\">Without on= merge joins on ALL shared columns: {\", \".join(_wsp)}</span> — an order matches only a client with the same id and the same amount, so ' + ('nothing was paired (' + str(len(wynik)) + ' rows).' if len(wynik) == 0 else 'the client limit did not arrive anywhere.') + ' Always give <code>on=\"klient_id\"</code>.'\n    else: _rys['opis'] += ' Without <code>on=</code> merge took the shared column klient_id by itself — here the result is the same, but when the tables share more names, it joins on all of them. It is safer to write <code>on=</code>.'",
   "pulapki": [
    {
     "etykieta": "a repeated key",
     "uwaga": "Client 1 twice in the clients table → their orders double: 6 rows instead of 4, sum 530 instead of 380."
    },
    {
     "etykieta": "inner loses rows",
     "uwaga": "<code>how=\"inner\"</code> (the default!) throws out the order of client 4, who is not in the clients table — sum 350 instead of 380."
    },
    {
     "etykieta": "different key types",
     "uwaga": "A numeric key on one side, the text \"1\" on the other → ValueError: You are trying to merge on int64 and object columns."
    },
    {
     "etykieta": "the same column name",
     "uwaga": "The clients have their own amount column (limit) — after merge there are two: <code>kwota_x</code> and <code>kwota_y</code>, and plain <code>kwota</code> is gone (<code>wynik[\"kwota\"]</code> → KeyError). With <code>suffixes=(\"_zam\", \"_klient\")</code> the names say where a column came from."
    },
    {
     "etykieta": "merge without on",
     "uwaga": "Without <code>on=</code>, when both tables have the columns client_id and amount: merge joins on both at once — an order of 100 looks for a client with a limit of 100 and finds no pair."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "duplicated (check the key)"
   ],
   [
    null,
    "foreign key"
   ]
  ]
 },
 "metoda-pd-pivot": {
  "_nazwy": {
   "dlugi": "long",
   "sklep": "shop",
   "miesiac": "month",
   "sprzedaz": "sales",
   "sty": "jan",
   "lut": "feb",
   "wynik": "result"
  },
  "regula": ".pivot reshapes a \"long\" table into a \"wide\" one: the values of one column (e.g. months) become headers — nothing is computed.",
  "sens": "Why: a wide table (shops in rows, months in columns) is convenient for reading and for a heat map.",
  "na_tabeli": "df.pivot(index=\"city\", columns=\"month\", values=\"amount\")",
  "opis": "<p><code>index</code> — what goes in rows, <code>columns</code> — what goes in columns, <code>values</code> — what goes in cells; a missing combination → NaN; each pair may appear at most once.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "4th shop"
    },
    {
     "etykieta": "4th month"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('the pair (A, sty) appears twice — pivot does not know which number to put in.' if 'duplicate' in _blad else _blad.split(': ', 1)[-1])}\nelse:\n    _o = 'Long table → wide: shops in rows, months in columns. Columns: ' + ', '.join(map(str, wynik.columns)) + '.'\n    if list(wynik.columns) == ['lut', 'sty']: _o += ' <span class=\"zle\">\"lut\" before \"sty\"</span> — the month names were ordered alphabetically.'\n    if wynik.isna().any().any(): _o += ' Empty shop × month combinations → NaN.'\n    _rys = {'tabele': [_tab(dlugi, 'long', indeks=False)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a repeated pair",
     "uwaga": "Two rows \"A, jan\" → ValueError: Index contains duplicate entries, cannot reshape. pivot cannot compute — then use <code>pivot_table</code> with aggfunc."
    },
    {
     "etykieta": "a missing pair",
     "uwaga": "Shop C has only February, and B — only January: empty combinations are NaN."
    },
    {
     "etykieta": "without values",
     "uwaga": "Without <code>values</code> pivot takes all the remaining columns — the headers become two-level: (sales, feb), (sales, jan). With one column of numbers give <code>values</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "pivot_table (with computing)"
   ],
   [
    null,
    "melt (the inverse)"
   ],
   null,
   null
  ]
 },
 "metoda-laczenie-i-tabele-przestawne-1": {
  "_nazwy": {
   "sprzedaz": "sales",
   "sklep": "shop",
   "miesiac": "month",
   "kwota": "amount",
   "wynik": "result"
  },
  "regula": "pivot_table is a pivot table like in Excel: rows by one column, columns by another, and a computed value inside.",
  "na_tabeli": "df.pivot_table(index=\"city\", columns=\"month\", values=\"amount\", aggfunc=\"sum\")",
  "opis": "<p><code>index</code> / <code>columns</code> / <code>values</code>; <code>aggfunc</code> — \"mean\" by default (also \"sum\", \"count\", a list); <code>fill_value=0</code> — empty combinations; <code>margins=True</code> — an \"All\" row and column.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "mean (default)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = {'mean': '<span class=\"zle\">The default function is the MEAN</span>: A–Jan = (100 + 60) / 2 = 80, not the sum 160. Give <code>aggfunc</code> explicitly.', 'sum': 'aggfunc=\"sum\": A–Jan = 100 + 60 = 160.', 'count': 'aggfunc=\"count\": how many receipts in a cell.'}['{AG}']\n    if wynik.isna().any().any(): _o += ' The empty combination (B, Feb) → NaN.'\n    elif '{FV}' and '{AG}' == 'mean': _o += ' <span class=\"zle\">fill_value=0 with the mean</span> — \"no sales\" pretends to be a mean of 0.'\n    _rys = {'tabele': [_tab(sprzedaz, 'sprzedaz (long)', indeks=False)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "mean by default",
     "uwaga": "Without aggfunc (= \"mean\") two receipts of A in January (100 and 60) give 80 — not 160."
    },
    {
     "etykieta": "0 with the mean",
     "uwaga": "<code>fill_value=0</code> with the mean: \"B sold nothing in February\" looks like \"an average receipt of 0\". The All margin is computed from the real receipts, without that zero (February: 120, not 60)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "pivot (no computing)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-grupowanie-wielopoziomowe-groupby-7": {
  "_nazwy": {
   "dane": "df",
   "klasa": "pclass",
   "plec": "sex",
   "przezyl": "survived",
   "srednie": "means",
   "wynik": "result"
  },
  "nazwa": ".unstack() — MultiIndex → pivot table",
  "regula": ".unstack() moves the inner level of the index to the columns — it turns the result of a groupby on two columns into a readable table.",
  "na_tabeli": "df.groupby([\"city\", \"month\"])[\"amount\"].sum().unstack(fill_value=0)",
  "opis": "<p><code>level=0</code> — move the FIRST level instead of the last; <code>fill_value=0</code> — fill in missing combinations; <code>stack()</code> — the reverse.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "opcje": [
      [
       "(last)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _t = 'unstack needs an index with at least TWO levels — a groupby on one column gives one.' if 'MultiIndex' in _blad else _blad.split(': ', 1)[-1]\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = ('level=0: the CLASS went to the columns, and sex stayed in the rows. ' if '{LV}' else '') + 'An index level moved to the columns: ' + ', '.join(map(str, wynik.columns)) + '.'\n    if wynik.isna().any().any(): _o += ' Class 2 has no women → NaN.'\n    if '{FV}' and '{LV}' == '': _o += ' <span class=\"zle\">fill_value=0 wrote \"survival rate 0\"</span> in place of \"no data\" — the mean of column k (women) drops from 1.0 to 0.5.'\n    _rys = {'tabele': [_tab(srednie.to_frame(), 'groupby (two levels)')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a missing combination",
     "uwaga": "Class 2 has no women → NaN. <code>fill_value=0</code> writes 0 — for a mean this means something other than \"no data\"."
    },
    {
     "etykieta": "one level",
     "uwaga": "After <code>groupby(\"klasa\")</code> there is one index level → ValueError: index must be a MultiIndex to unstack."
    }
   ]
  }
 },
 "metoda-pd-melt": {
  "_nazwy": {
   "szeroki": "wide",
   "dlugi": "long",
   "sklep": "shop",
   "sty": "jan",
   "lut": "feb",
   "miesiac": "month",
   "sprzedaz": "sales"
  },
  "regula": "melt reshapes a \"wide\" table into a \"long\" one: the column headers (e.g. months) become values in one column.",
  "sens": "seaborn and groupby like the long format: one column says which month it is, the other — what the value was.",
  "na_tabeli": "df.melt(id_vars=\"city\", var_name=\"month\", value_name=\"amount\")",
  "opis": "<p><code>id_vars</code> — the columns that stay (who/what); <code>value_vars</code> — which to melt (the rest by default); <code>var_name</code> / <code>value_name</code> — the names of the new columns.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "arguments",
     "opcje": [
      [
       "id_vars + names"
      ],
      [
       "id_vars only"
      ],
      [
       "nothing"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = f'Wide 2 × 3 → long {dlugi.shape[0]} × {dlugi.shape[1]}: columns ' + ', '.join(dlugi.columns) + '.'\n    if '{ID}' == '': _o = '<span class=\"zle\">Without id_vars \"sklep\" melted too</span> — it is no longer known whose the numbers 100, 80… are. Give the identifying columns in <code>id_vars</code>.'\n    elif 'variable' in dlugi.columns: _o += ' The default names \"variable\" and \"value\" — more readable with <code>var_name</code> / <code>value_name</code>.'\n    _rys = {'tabele': [_tab(szeroki, 'wide', indeks=False)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without id_vars",
     "uwaga": "<code>szeroki.melt()</code> melts the shop column too — you get pairs (shop, A), (jan, 100)… and it is unknown whom the sales belong to."
    },
    {
     "etykieta": "default names",
     "uwaga": "Without <code>var_name</code> / <code>value_name</code> the columns are called \"variable\" and \"value\"."
    }
   ]
  },
  "dalej": [
   [
    null,
    "pivot (the inverse)"
   ],
   [
    null,
    "groupby by month"
   ],
   [
    null,
    "sns.lineplot (long data)"
   ],
   null
  ]
 },
 "metoda-pd-explode": {
  "_nazwy": {
   "zam": "orders",
   "klient": "client",
   "produkty": "products",
   "wiersze": "rows",
   "mysz": "mouse",
   "kabel": "cable"
  },
  "nazwa": "df.explode(\"column\")",
  "regula": "explode breaks a list in a cell into separate rows — each element gets its own row, the other columns repeat.",
  "na_tabeli": "df.assign(tag=df[\"tags\"].str.split(\", \")).explode(\"tag\")",
  "opis": "<p><code>ignore_index=True</code> — a new index 0, 1, 2…; a typical chain: <code>str.split(\", \")</code> → <code>explode</code> → <code>value_counts()</code>; an empty list gives a row with NaN.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "split",
     "opcje": [
      null,
      null,
      [
       "— (a string)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _l = wiersze['produkty'].tolist()\n    _o = f'Orders: {len(zam)}, rows after explode: {len(wiersze)}; labels: {list(wiersze.index)}.'\n    if any(isinstance(v, str) and v.startswith(' ') for v in _l): _o += ' <span class=\"zle\">\" kabel\" with a space</span> — after split(\",\") a space remains; value_counts will count it separately. Split on \", \" or use <code>.str.strip()</code>.'\n    if len(set(wiersze.index)) < len(wiersze): _o += ' <span class=\"zle\">The labels repeat</span> (0, 0, 1) — <code>ignore_index=True</code>.'\n    if '{SP}' == '': _o = '<span class=\"zle\">Nothing was broken up</span> — explode works on LISTS, and \"mysz, kabel\" is one string. First <code>.str.split(\", \")</code>.'\n    _rys = {'tabele': [_tab(zam, 'zam (before explode)')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a space after the comma",
     "uwaga": "<code>split(\",\")</code> leaves \" cable\" with a leading space — later it is a different product than \"cable\"."
    },
    {
     "etykieta": "no list",
     "uwaga": "explode on the string \"mouse, cable\" does nothing — first you have to make a list of it (<code>.str.split</code>)."
    },
    {
     "etykieta": "repeated labels",
     "uwaga": "Without <code>ignore_index=True</code> both of Ala's products have the label 0 — <code>loc[0]</code> returns 2 rows."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "melt (columns → rows)"
   ],
   null,
   null
  ]
 },
 "pandas-indeks-nazwy-laczenie": {
  "title": "Index and names",
  "intro": "<p>Row labels (the index) and column names.</p>"
 },
 "metoda-pandas-indeks-nazwy-laczenie-1": {
  "_nazwy": {
   "ceny": "prices",
   "dzielnica": "district",
   "Dzielnica": "District",
   "cena": "price",
   "Centrum": "Downtown",
   "Podgórze": "Hillside",
   "Leśne": "Woodside",
   "Nowe": "New",
   "Miasto": "Town",
   "wynik": "result"
  },
  "nazwa": "df.set_index(column)",
  "regula": "set_index turns the chosen column into row labels (the index) — instead of the numbers 0, 1, 2 the rows have names, e.g. districts or dates.",
  "sens": "With an index you pick a row by name (<code>loc['Leśne']</code>), and with dates in the index handy time functions work.",
  "na_tabeli": "df = df.set_index(\"date\")",
  "opis": "<p>a column or a list of columns → the index; <code>drop=False</code> — the column also stays in the data; it returns a NEW DataFrame — assign the result.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "4th district",
     "opcje": [
      null,
      [
       "\"Downtown\" (a repeat)"
      ]
     ]
    },
    {
     "etykieta": "notation"
    }
   ],
   "dane": "if _blad:\n    _t = 'there is no column \"Dzielnica\" — the name is lowercase.' if 'Dzielnica' in _blad else _blad.split(': ', 1)[-1]\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'One cell: cena in Centrum = ' + str(wynik) + '.'\n    if isinstance(wynik, pd.Series): _o = f'<span class=\"zle\">loc[\"Centrum\", \"cena\"] returned {len(wynik)} values</span> ({wynik.tolist()}) instead of one — the label \"Centrum\" repeats. Check <code>df.index.is_unique</code>.'\n    elif 'nie przypisano' in '''{W}''': _o = '<span class=\"zle\">ceny has no district index</span> — set_index returns a NEW DataFrame; without assignment the result is lost.'\n    _rys = {'tabele': [_tab(d, 'd')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a repeated label",
     "uwaga": "Two \"Downtown\" rows → <code>loc[\"Centrum\", \"cena\"]</code> gives a series [579, 610] instead of one number. pandas does not require unique labels."
    },
    {
     "etykieta": "capital letter",
     "uwaga": "<code>set_index(\"Dzielnica\")</code> → KeyError: None of ['District'] are in the columns."
    }
   ]
  },
  "dalej": [
   [
    null,
    "reset_index (the inverse)"
   ],
   null,
   null,
   [
    null,
    "index"
   ]
  ]
 },
 "metoda-pandas-indeks-nazwy-laczenie-2": {
  "_nazwy": {
   "sprzedaz": "sales",
   "sklep": "shop",
   "kwota": "amount",
   "suma": "total",
   "duze": "big",
   "obrot": "turnover",
   "wynik": "result",
   "etykiety": "labels",
   "i": "plus"
  },
  "regula": "reset_index restores the row numbering 0, 1, 2…; the previous labels come back as an ordinary column (with drop=True — they are thrown away).",
  "sens": "Most often after groupby: the result has the groups in the index, and reset_index turns them into an ordinary column for joining, a chart or saving.",
  "na_tabeli": "df.groupby(\"city\")[\"amount\"].sum().reset_index()",
  "opis": "<p><code>drop=True</code> — the old index is thrown away instead of coming back as a column; <code>name=</code> (for a Series) — the name of the column with the values.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "what"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Columns: ' + ', '.join(map(str, wynik.columns)) + '; row labels: ' + str(list(wynik.index)) + '.'\n    if 'index' in wynik.columns: _o = '<span class=\"zle\">An \"index\" column was added</span> with the old numbers (0, 2) — just for renumbering: <code>reset_index(drop=True)</code>.'\n    elif 'sklep' in wynik.columns and 'suma' in '''{W}''': _o = 'After groupby the shop names came back from the index into an ordinary column — a flat table.'\n    _rys = {'tabele': [_tab(suma.to_frame() if 'suma' in '''{W}''' else duze, 'before')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "an unneeded column",
     "uwaga": "After a filter <code>duze.reset_index()</code> adds an \"index\" column with the old numbers 0, 2."
    },
    {
     "etykieta": "drop=True",
     "uwaga": "<code>duze.reset_index(drop=True)</code> — numbering 0, 1 with no trace of the old one."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "dropna (holes in the numbering)"
   ],
   null,
   null
  ]
 },
 "metoda-pd-to-frame": {
  "_nazwy": {
   "paragony": "receipts",
   "sklep": "shop",
   "kwota": "amount",
   "suma": "total",
   "obrot": "turnover",
   "wynik": "result"
  },
  "nazwa": "series.to_frame(name)",
  "regula": "to_frame() turns a Series (one column with labels) into a DataFrame with one column — handy when you want to show the result of groupby or value_counts as a table, add a column to it or join it with merge.",
  "na_tabeli": "df.groupby(\"city\")[\"amount\"].sum().to_frame(name=\"turnover\")",
  "opis": "<p><code>name=</code> — the column name (the series name by default; a series without a name → column <code>0</code>). The labels stay in the index; to make an ordinary column of them — <code>reset_index()</code> (with a name right away: <code>reset_index(name=\"turnover\")</code>).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "series",
     "opcje": [
      [
       "from groupby (has a name)"
      ],
      [
       "from a list (no name)"
      ]
     ]
    },
    {
     "etykieta": "method"
    }
   ],
   "dane": "_T = {}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _k = list(wynik.columns)\n    if 0 in _k: _o = '<span class=\"zle\">The column is called 0 (a number)</span> — the series had no name. <code>to_frame(name=\"obrot\")</code> gives a name.'\n    elif 'sklep' not in _k: _o = 'A DataFrame with the column ' + repr(_k[0]) + '. <span class=\"zle\">The shops are in the index, not in a column</span> — for <code>merge(on=\"sklep\")</code> add <code>reset_index()</code>.'\n    else: _o = 'Columns: ' + ', '.join(map(str, _k)) + ' — sklep is an ordinary column, ready for merge and saving.'\n    _rys = {'tabele': [_tab(suma, 'series (input)')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a series without a name",
     "uwaga": "A series made from a list has no name, so the column gets the name 0 (a number). <code>wynik[\"0\"]</code> gives a KeyError — you need <code>wynik[0]</code>. Better <code>to_frame(name=\"obrot\")</code> right away."
    },
    {
     "etykieta": "shop in the index",
     "uwaga": "After <code>to_frame()</code> alone the shops sit in the INDEX, not in a column — <code>merge(…, on=\"sklep\")</code> will not find them. <code>reset_index()</code> makes a column from the index."
    }
   ]
  }
 },
 "metoda-pandas-indeks-nazwy-laczenie-3": {
  "_nazwy": {
   "sklep_id": "shop_id",
   "wynik": "result"
  },
  "regula": "rename(columns={old: new}) changes the names of the chosen columns according to a dictionary; the others stay unchanged.",
  "na_tabeli": "df = df.rename(columns={\"Gross price\": \"price\"})",
  "opis": "<p><code>columns={\"old\": \"new\"}</code>; <code>index={…}</code> — row labels; a function, e.g. <code>columns=str.lower</code>; <code>errors=\"raise\"</code> — a missing old name is an error.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      null,
      [
       "{\"col1\": \"x\"} (no columns=)"
      ],
      null,
      null,
      [
       "name already taken"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _k = wynik.columns.tolist()\n    _o = 'Columns: ' + ', '.join(_k) + '.'\n    if _k == df.columns.tolist(): _o = '<span class=\"zle\">Nothing changed and there is no error</span> — ' + ('a dictionary without <code>columns=</code> changes the ROW labels.' if 'columns' not in '''{W}''' else 'the old name in the dictionary must match exactly (letter case!).')\n    elif len(set(_k)) < len(_k): _o = '<span class=\"zle\">Two columns with the same name</span> — rename allows it; then <code>df[\"…\"]</code> returns both.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a silent typo",
     "uwaga": "<code>{\"COL1\": \"x\"}</code> with the column \"col1\" — nothing changes, no error. With <code>errors=\"raise\"</code> → KeyError."
    },
    {
     "etykieta": "without columns=",
     "uwaga": "<code>df.rename({\"col1\": \"x\"})</code> changes the ROW labels — the columns stay unchanged."
    },
    {
     "etykieta": "a duplicated name",
     "uwaga": "Renaming to a name that already exists → two \"Total Sales (PLN)\" columns."
    }
   ]
  },
  "dalej": [
   [
    null,
    "replace (values, not names)"
   ],
   [
    null,
    "named agg"
   ],
   [
    null,
    "concat (names must match)"
   ],
   null
  ]
 },
 "metoda-pd-rename-axis": {
  "_nazwy": {
   "zamowienia": "orders",
   "kawa": "coffee",
   "herbata": "tea",
   "sok": "juice",
   "napoj": "drink",
   "napój": "drinks",
   "licznik": "counter",
   "tabela": "table",
   "ile": "number"
  },
  "nazwa": "df.rename_axis(name)",
  "regula": "rename_axis gives a name to the INDEX itself (the row labels), not to the values or the columns.",
  "sens": "Most often after value_counts or groupby: the index name becomes a column name after reset_index, so you get a tidy table right away.",
  "na_tabeli": "df[\"city\"].value_counts().rename_axis(\"city\").reset_index(name=\"count\")",
  "opis": "<p>the first argument, e.g. <code>rename_axis(\"drink\")</code> — the new name of the row index (<code>None</code> — remove the name); <code>columns=\"features\"</code> — a name \"above\" the column headers; <code>index=</code> — the same as the first argument. Its pair: <code>reset_index(name=\"number\")</code> on a Series — the name of the column with the values.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "index name"
    }
   ],
   "dane": "_k = list(tabela.columns)\nif '''{R}''' == '.rename(\"napój\")': _o = 'Columns: <b>' + ', '.join(_k) + '</b> — <span class=\"zle\">the counts got the name, not the drinks</span>. rename on a Series changes the name of the values; rename_axis changes the index name.'\nelif not '''{R}''' and not '''{RI}''': _o = 'Columns: <b>' + ', '.join(_k) + '</b> — <span class=\"zle\">names made up by pandas</span> (they depend on the library version).'\nelse: _o = 'Columns: <b>' + ', '.join(_k) + '</b> — the index got its name through rename_axis, the counts through name= in reset_index.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "rename instead of rename_axis",
     "uwaga": "On a Series <code>rename(\"napój\")</code> changes the name of the VALUES (the counts), not the index — after reset_index the drink names are still in the \"drink\" column, and the numbers land in the \"drinks\" column. Two almost identical names, opposite meanings."
    },
    {
     "etykieta": "without names",
     "uwaga": "Without rename_axis and without <code>name=</code> pandas makes the names up itself: \"drink\" and \"count\" (in older pandas versions it was \"index\" and \"drink\"). Code that relies on them breaks after a library update."
    }
   ]
  }
 },
 "metoda-pandas-leksykon-dodatkowe-7": {
  "_nazwy": {
   "sprzedaz": "sales",
   "dni": "days",
   "wynik": "result"
  },
  "nazwa": "df.reindex(new_labels)",
  "regula": "reindex arranges rows according to the given list of labels; labels that are not in the data get a row with NaN (or fill_value).",
  "sens": "Why: aligning data to a full calendar or a full list of categories — days without sales do not vanish from the chart or from the mean.",
  "na_tabeli": "df.set_index(\"date\").reindex(pd.date_range(\"2024-01-01\", \"2024-12-31\"), fill_value=0)",
  "opis": "<p>the argument — a list of labels in the wanted order (e.g. from <code>pd.date_range</code>); <code>fill_value=0</code> — what to fill new rows with.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "data",
     "opcje": [
      [
       "2 days"
      ],
      [
       "1 March twice"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _t = 'the index has repeated labels — reindex does not know which row to take.' if 'duplicate' in _blad else _blad.split(': ', 1)[-1]\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = f'Full calendar: {len(wynik)} days, mean sales {wynik.mean():.1f}.'\n    if wynik.isna().any(): _o += ' Days without sales → NaN, and the numbers turned into float (120 → 120.0). <span class=\"zle\">The mean ' + f'{wynik.mean():.1f}' + ' is computed from 2 days only</span> — NaN is skipped.'\n    else: _o += ' With <code>fill_value=0</code> empty days count as 0 — the mean drops to the real daily one.'\n    _rys = {'slupki': [[f'{d:%d.%m}', (float(v) if v == v else 0)] for d, v in wynik.items()], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "NaN inflates the mean",
     "uwaga": "Without <code>fill_value</code> empty days are NaN: a mean of 105 (from 2 days). With <code>fill_value=0</code> — 52.5 per day."
    },
    {
     "etykieta": "a repeated date",
     "uwaga": "Two entries for 1 March → ValueError: cannot reindex on an axis with duplicate labels. First sum the days (groupby)."
    }
   ]
  }
 },
 "metoda-pandas-leksykon-dodatkowe-9": {
  "_nazwy": {
   "sprzedaz": "sales",
   "sklep": "shop",
   "kwota": "amount",
   "raport": "report",
   "wynik": "result"
  },
  "nazwa": "df.droplevel(level)",
  "regula": "droplevel removes one level from a multi-level index (MultiIndex) — e.g. it removes the top level of the column headers after agg.",
  "na_tabeli": "df.columns = df.columns.droplevel(0)  # after agg with a list",
  "opis": "<p>level — a number (0 = outer) or a name; <code>axis=1</code> — a level in the column HEADERS.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "arguments",
     "opcje": [
      null,
      null,
      [
       "0 (no axis)"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _t = 'the rows have only ONE level (sklep) — there is nothing to take off. The two floors are in the HEADERS: <code>axis=1</code>.' if 'at least one level' in _blad else _blad.split(': ', 1)[-1]\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _t}\nelse:\n    _k = [str(c) for c in wynik.columns]\n    _o = 'Headers: ' + ', '.join(_k) + '.'\n    if len(set(_k)) < len(_k): _o = '<span class=\"zle\">Two \"kwota\" columns</span> — the level with the function names (sum, max) was taken off, and what repeats was left.'\n    _rys = {'tabele': [_tab(raport, 'raport (two floors of headers)')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "the wrong level",
     "uwaga": "<code>droplevel(1, axis=1)</code> takes off sum/max — two \"amount\" columns are left."
    },
    {
     "etykieta": "without axis=1",
     "uwaga": "<code>droplevel(0)</code> works on the ROWS, where there is one level → ValueError: Cannot remove 1 levels…."
    }
   ]
  },
  "dalej": [
   [
    null,
    "named agg (flat right away)"
   ],
   null,
   null
  ]
 },
 "lex-pd-k-czas": {
  "title": "Consecutive rows",
  "intro": "<p>The value from the previous row, running totals, percentage changes and moving averages.</p>"
 },
 "metoda-pd-shift": {
  "_nazwy": {
   "dane": "data",
   "sklep": "shop",
   "wczoraj": "yesterday"
  },
  "regula": ".shift(n) moves a column by n rows — each row gets the value from the previous one (n=1), so you can compare \"today\" with \"yesterday\".",
  "na_tabeli": "df[\"previous\"] = df[\"price\"].shift(1)",
  "opis": "<ul><li><code>shift(1)</code> (the parameter is called <code>periods</code>) — the value from the previous row (the first → NaN)</li><li><code>shift(-1)</code> — from the next one</li><li><code>fill_value=0</code> — what to fill the empty spot with instead of NaN</li><li>in groups: <code>groupby(\"shop\")[\"col\"].shift(1)</code></li><li><code>diff()</code> = x − x.shift(1)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "shops",
     "opcje": [
      null,
      [
       "A only"
      ]
     ]
    },
    {
     "etykieta": "shift"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Column wczoraj: ' + str(dane['wczoraj'].tolist()) + '.'\n    if '-1' in '''{W}''': _o = 'shift(−1) takes the value from the NEXT row (\"tomorrow\") — in forecasting features this is peeking into the future.'\n    elif 'groupby' not in '''{W}''' and dane['sklep'].nunique() > 1: _o = '<span class=\"zle\">The first day of shop B got \"yesterday\" from shop A</span> (' + str(dane['wczoraj'].iloc[2]) + ') — shift does not know about groups. In groups: <code>dane.groupby(\"sklep\")[\"temp\"].shift(1)</code>.'\n    _rys = {'tabele': [_tab(dane, 'dane', wyroznij=['wczoraj'])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "jump between shops",
     "uwaga": "A plain <code>shift(1)</code>: the first day of shop B gets 12 — the value from shop A."
    },
    {
     "etykieta": "shift(−1) = tomorrow",
     "uwaga": "<code>shift(-1)</code> puts in the value from the NEXT row. In model features this is a leak from the future."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "LAG() in SQL"
   ],
   [
    null,
    "sort_values (by time first)"
   ]
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-23": {
  "_nazwy": {
   "wplaty": "deposits",
   "wynik": "result"
  },
  "nazwa": "series.cumsum()",
  "regula": ".cumsum() computes a running total: each element is the sum of all earlier ones together with itself (e.g. sales since the start of the month).",
  "na_tabeli": "df[\"running_total\"] = df[\"amount\"].cumsum()",
  "opis": "<p>the family: <code>cumprod</code> (product), <code>cummax</code> / <code>cummin</code> (the record up to a given day); in groups — <code>groupby(…).cumsum()</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "day 3",
     "opcje": [
      null,
      [
       "missing"
      ]
     ]
    },
    {
     "etykieta": "gaps"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = 'Total after each day: ' + str(wynik.tolist()) + '.'\n    if wynik.isna().any() and '{F}' == 'cumsum()': _o = '<span class=\"zle\">There is NaN in place of the gap</span>, but the summing goes on and skips it — the chart has a hole. The gap as 0: <code>fillna(0).cumsum()</code>.'\n    elif 'max' in '''{F}''': _o = 'cummax — the record up to a given day (the largest value so far).'\n    _rys = {'punkty': [[i, float(v)] for i, v in enumerate(wynik) if v == v], 'linie': [{'xy': [[i, float(v)] for i, v in enumerate(wynik) if v == v], 'kolor': '#2d6a8f', 'etykieta': '{F}'}], 'osie': {'x': 'day', 'y': 'total'}, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a gap in the middle",
     "uwaga": "<code>[20, 50, NaN, 30, 10]</code>.cumsum() → [20, 70, NaN, 100, 110] — NaN stays in its place, and the sum goes on."
    },
    {
     "etykieta": "fillna(0)",
     "uwaga": "<code>fillna(0).cumsum()</code> → [20, 70, 70, 100, 110] — a continuous line, the gap = 0."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "rolling (window)"
   ],
   [
    null,
    "cumsum in groups"
   ],
   [
    null,
    "cummax / cummin — the record up to a day"
   ]
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-24": {
  "_nazwy": {
   "sprzedaz": "sales",
   "wynik": "result"
  },
  "nazwa": "series.pct_change()",
  "regula": ".pct_change() computes the percentage change from the previous value — as a fraction: 0.1 = a 10% rise, −0.1 = a 10% fall.",
  "sens": "In the example sales rise by 10%, then fall by 10% and rise by 21.2% — this is how you compare the pace of change regardless of the size of the numbers.",
  "na_tabeli": "df[\"change\"] = df[\"price\"].pct_change()",
  "opis": "<p><code>periods=1</code> — relative to the previous row (12 for monthly data — year on year); <code>fill_method=None</code> — do not fill gaps (pandas 2.1+).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "sales",
     "opcje": [
      null,
      null,
      null,
      [
       "100, missing, 120"
      ]
     ]
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _l = [None if v != v else round(v * 100, 1) for v in wynik]\n    _o = 'Change in %: ' + ', '.join('NaN' if v is None else str(v) for v in _l) + '.'\n    if any(v in (float('inf'),) for v in wynik): _o = '<span class=\"zle\">Growth from 0 gives inf</span> — a percentage of zero does not exist.'\n    elif len(_l) == 3 and _l[1] == -50.0: _o = '<span class=\"zle\">−50%, then +100% — and we are back where we started</span>. Percentages must not be added (−50 + 100 ≠ 0).'\n    elif any(v is None for v in _l[1:]): _o += ' A gap in the data → NaN in the neighbouring changes (with <code>fill_method=None</code> nothing is made up).'\n    _rys = {'slupki': [[str(k), (v if v is not None and abs(v) != float('inf') else 0) / 100, '#a35a3c' if (v or 0) < 0 else '#4f7a3a'] for k, v in zip(sprzedaz.index, _l)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "percentages do not add up",
     "uwaga": "100 → 50 → 100: changes of −50% and +100%. The mean \"+25%\" means nothing — the turnover is the same."
    },
    {
     "etykieta": "starting from zero",
     "uwaga": "0 → 50 → inf (infinity), with no error."
    },
    {
     "etykieta": "a gap in the middle",
     "uwaga": "With <code>fill_method=None</code> a gap gives NaN in both neighbouring changes. Without this argument pandas 2.2 fills the gap with the previous value and warns (FutureWarning)."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "percentage share"
   ],
   null,
   null
  ]
 },
 "metoda-pandas-leksykon-dodatkowe-20": {
  "_nazwy": {
   "sprzedaz": "sales",
   "wynik": "result"
  },
  "nazwa": "series.rolling(window)",
  "regula": ".rolling(window) is a moving window: for each day it computes a statistic (most often the mean) from the last few values — it smooths the chart.",
  "sens": "Why: on a smoothed line it is easier to see the trend when daily values jump a lot.<p>Match the window to the cycle in the data: 7 days absorbs weekends, a shorter one leaves noise, a longer one flattens changes and reacts to them later.</p>",
  "na_tabeli": "df[\"mean_7d\"] = df[\"amount\"].rolling(7).mean()",
  "opis": "<p><code>window</code> — how many values in the window; then an aggregate: <code>.mean()</code>, <code>.median()</code>, <code>.sum()</code>, <code>.std()</code>; <code>min_periods=1</code> — compute with an incomplete window; <code>center=True</code> — a centred window.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "parameter"
    },
    {
     "etykieta": "statistic"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _x = list(range(len(sprzedaz)))\n    _o = {'mean': 'The mean', 'median': 'The median', 'sum': 'The sum'}['{AG}'] + ' of a window of {W} consecutive days' + (' smooths out the jumps.' if '{AG}' != 'sum' else ' — a weekly total etc.')\n    _n = int(wynik.isna().sum())\n    if _n: _o += (f' The edges ({_n} values) are NaN.' if 'center' in '''{P}''' else f' <span class=\"zle\">The first {_n} values are NaN</span> — the window is not full yet. <code>min_periods=1</code> computes from what there is.')\n    if 'center' in '''{P}''': _o += ' center=True: a window around the day (FUTURE days too) — good for smoothing history, not for forecasts.'\n    if '{AG}' == 'median': _o += ' The median in a window ignores single jumps (30, 40) better than the mean.'\n    _rys = {'punkty': [[i, float(v)] for i, v in zip(_x, sprzedaz)], 'linie': [{'xy': [[i, float(v)] for i, v in zip(_x, wynik) if v == v], 'kolor': '#2d6a8f', 'etykieta': '{AG}'}], 'osie': {'x': 'day', 'y': 'sales'}, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "NaN at the start",
     "uwaga": "A 3-day window → the first 2 values are NaN. A longer window = more NaN and a delayed reaction to changes."
    },
    {
     "etykieta": "center=True",
     "uwaga": "A centred window also uses the days AFTER a given day — in a forecast this is peeking into the future."
    },
    {
     "etykieta": "median for jumps",
     "uwaga": "<code>rolling(3).median()</code> — the jumps 30 and 40 almost disappear; the mean smears them."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "moving average"
   ],
   null,
   null,
   [
    null,
    "expanding (growing window)"
   ],
   [
    null,
    "ewm (exponential mean)"
   ]
  ]
 },
 "metoda-pd-expanding": {
  "_nazwy": {
   "sprzedaz": "sales",
   "wynik": "result"
  },
  "nazwa": "series.expanding()",
  "regula": ".expanding() is a growing window: for each row it computes a statistic from ALL values from the start up to that point — a running mean, the best result so far, the year-to-date total.",
  "na_tabeli": "df[\"mean_so_far\"] = df[\"amount\"].expanding().mean()",
  "opis": "<ul><li><b>Then an aggregate:</b> <code>.mean()</code>, <code>.max()</code>, <code>.sum()</code>, <code>.std()</code></li><li><code>min_periods=1</code> — from how many values to compute (NaN before that)</li><li><code>expanding().sum()</code> = <code>cumsum()</code>, <code>expanding().max()</code> = <code>cummax()</code></li><li>The difference from <code>rolling</code>: rolling forgets old values, expanding remembers them all</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "window"
    },
    null,
    {
     "etykieta": "aggregate"
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'The last value: ' + str(round(float(wynik.iloc[-1]), 1)) + '.'\n    if wynik.isna().any(): _o = '<span class=\"zle\">' + str(int(wynik.isna().sum())) + ' × NaN at the start</span> — too few values for min_periods.'\n    elif 'rolling' in '''{O}''': _o = 'rolling(2): remembers only the last 2 — right after the jump ' + str(round(float(wynik.iloc[-1]), 1)) + '.'\n    _rys = {'linie': [{'xy': [[i, float(v)] for i, v in sprzedaz.items()], 'kolor': SZ, 'etykieta': 'data'}, {'xy': [[i, float(v)] for i, v in wynik.items() if v == v], 'kolor': NB, 'etykieta': '{A}'}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "min_periods=3",
     "uwaga": "The first two values are NaN — with <code>min_periods=3</code> the statistic is computed only from the third row."
    },
    {
     "etykieta": "rolling instead of expanding",
     "uwaga": "<code>rolling(2)</code> remembers only the last 2 values — after the jump to 30 it is 30.5 right away. The running mean (expanding) at the end is only 17.3: it chases the change slowly, because it remembers everything."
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
    "cummax() — shorter than expanding().max()"
   ]
  ]
 },
 "metoda-pd-ewm": {
  "_nazwy": {
   "sprzedaz": "sales",
   "wynik": "result"
  },
  "nazwa": "series.ewm(span).mean()",
  "regula": ".ewm(span=n).mean() is an exponential mean: the newest value weighs the most, older ones less and less (but they never drop out completely).",
  "sens": "It reacts to a change faster than rolling with the same window — typical for sales trends and exchange rates.",
  "na_tabeli": "df[\"ewm\"] = df[\"amount\"].ewm(span=7).mean()",
  "opis": "<p>You set the smoothing strength with ONE of the parameters:</p><ul><li><code>span</code> (≈ the window length; alpha = 2 / (span + 1));</li><li><code>alpha</code> (0–1: the weight of the newest value);</li><li><code>halflife</code> (after how many steps the weight halves);</li><li><code>com</code>.</li></ul><p><code>adjust=True</code> (default) — a correction at the start of the series. Then an aggregate: <code>.mean()</code>, <code>.std()</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "method"
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _po3 = wynik.iloc[7]\n    _o = 'The third day after the jump: ' + str(round(float(_po3), 1)) + ' (data: 30).'\n    if wynik.isna().any(): _o = '<span class=\"zle\">' + str(int(wynik.isna().sum())) + ' × NaN at the start</span>; ' + _o\n    _rys = {'linie': [{'xy': [[i, float(v)] for i, v in sprzedaz.items()], 'kolor': SZ, 'etykieta': 'data'}, {'xy': [[i, float(v)] for i, v in wynik.items() if v == v], 'kolor': NB, 'etykieta': 'smoothed'}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a large span",
     "uwaga": "span=10: on the third day after sales jump from 10 to 30 the mean is only 21.5 (with span=3: 27.8) — the larger the span, the smoother, and the later you see the change."
    },
    {
     "etykieta": "rolling with the same window",
     "uwaga": "The rolling(5) window gives NaN for the first 4 days, and on the third day after the jump it shows only 22 — it \"drags\" old values equally. The ewm(span=5) mean computes from the first day and reaches 30 faster."
    }
   ]
  }
 },
 "metoda-pd-to-string": {
  "nazwa": "df.to_string() — the whole table as text, without \"...\"",
  "regula": "print(df) with more than 60 rows shows the beginning, \"...\" and the end; df.to_string() turns the WHOLE table into one string — for printing, a .txt file or a report.",
  "sens": "<p><code>df.to_string()</code> returns a string with the whole table — just as the printout looks, but without shortening. Useful when you want to see all rows, save the table to a text file or paste it into a report or a prompt for a language model.</p><p>An ordinary <code>print(df)</code> with a big table shows the beginning and the end, and replaces the middle with \"...\". The limit is 60 rows (a pandas setting).</p><p>The example has 65 words with their frequency. <code>index=False</code> removes the column of row numbers on the left, <code>float_format</code> shortens the decimal numbers.</p>",
  "na_tabeli": "print(df.to_string())",
  "opis": "<p>Important:</p><ul><li>saving to a file: <code>open(\"table.txt\", \"w\").write(df.to_string())</code></li><li>only a part: <code>df.head(20).to_string()</code> or <code>df.to_string(max_rows=10)</code></li><li>more rows in every printout for good: <code>pd.set_option(\"display.max_rows\", 200)</code></li><li>other text formats: <code>df.to_markdown()</code> (a Markdown table, needs the tabulate package), <code>df.to_csv()</code>, <code>df.to_html()</code></li><li>a Series has the same: <code>s.to_string()</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "what you print"
    },
    null,
    null
   ],
   "pulapki": [
    {
     "etykieta": "print(df) — where are the other rows?",
     "uwaga": "You see the first 5 and the last 5 rows, \"...\" and the note [65 rows x 3 columns]. pandas shortens tables over 60 rows (<code>pd.options.display.max_rows</code>). The data is complete — only the printout is shortened. All rows: <code>print(df.to_string())</code>."
    },
    {
     "etykieta": "float_format as the string \"%.1f\"",
     "uwaga": "Percentages with one decimal place: 2.968820 → 3.0. The string changes only the TEXT — in <code>df</code> the numbers stay exact. A function gives the same result: <code>float_format=\"{:.1f}\".format</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "pd.set_option — how many rows print shows"
   ],
   [
    null,
    "df.to_dict — a table as a dictionary"
   ],
   [
    null,
    "to_csv — saving to a CSV file"
   ]
  ],
  "_nazwy": {
   "slowo": "word",
   "ile": "count",
   "procent": "percent",
   "tekst": "text",
   "los": "rng",
   "słów": "words",
   "z": "from",
   "recenzji": "reviews"
  }
 },
 "metoda-pd-timestamp": {
  "_nazwy": {
   "rok": "year",
   "dziennej": "daily",
   "sprzedaży": "sales",
   "podział": "split",
   "w": "over",
   "czasie": "time",
   "walidacja": "validation",
   "dni": "all_days",
   "sprzedaz": "sales",
   "koniec_treningu": "train_end",
   "start_testu": "test_start",
   "trening": "train",
   "koniec treningu": "training_end",
   "start testu": "testing_start",
   "dni treningu": "training_days",
   "dni testu": "test_days"
  },
  "nazwa": "pd.Timestamp(\"2024-06-30\") + pd.Timedelta(days=1) — one date and a time gap",
  "regula": "pd.Timestamp is one moment in time (a date with a time) — it can be compared with a date index, a pd.Timedelta can be added to it and the day of the week read from it.",
  "sens": "<p><code>pd.Timestamp</code> is the pandas version of one date with a time. It has everything <code>datetime</code> from Python has, and on top of that it works with a date index: <code>sales[sales.index &lt;= limit]</code> keeps the days up to the limit inclusive.</p><p>A time gap is <code>pd.Timedelta(days=1)</code> — Timestamp + Timedelta gives a new date. In the example training ends on 2024-06-30 (a Sunday), and the test starts a day later: 182 training days and 184 test days.</p><p>With time series the limits are written as constants (TRAIN_END, TEST_START) and the data is split only by date — never at random.</p>",
  "na_tabeli": "df[df[\"date\"] > pd.Timestamp(\"2024-06-30\")]",
  "opis": "<p>Important:</p><ul><li>reading parts: <code>.year</code>, <code>.month</code>, <code>.day</code>, <code>.dayofweek</code> (0 = Monday), <code>.day_name()</code>, <code>.date()</code></li><li>now: <code>pd.Timestamp.now()</code>; rounding to the day: <code>.normalize()</code></li><li>a gap in months (a different number of days): <code>pd.DateOffset(months=1)</code> — Timedelta knows only fixed units (days, hours, seconds)</li><li>the difference of two dates is a Timedelta: <code>(b - a).days</code></li></ul><p>Every change in the code is computed by ▶ Run — pandas works in the browser.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "limit"
    },
    null,
    {
     "etykieta": "compare with what"
    }
   ],
   "pulapki": [
    {
     "etykieta": "\"01/06/2024\" — it was meant to be 1 June",
     "uwaga": "Training end: 2024-01-06 Saturday — 6 JANUARY. pandas reads dates with slashes the American way (month/day/year), so training has 6 days. Safe: always \"YYYY-MM-DD\"."
    },
    {
     "etykieta": "dates as text",
     "uwaga": "TypeError: '&lt;=' not supported between instances of 'str' and 'Timestamp'. The text “2024-03-01” is not a date — comparing it with a Timestamp does not work. Convert the date column first: <code>pd.to_datetime(…)</code> or <code>parse_dates=</code> in read_csv."
    },
    {
     "etykieta": "Timedelta(days=14) — a gap between training and test",
     "uwaga": "The test starts on 2024-07-14, so 13 days fall out of both parts (182 training days and 171 test days). Such a gap is deliberate when features reach 14 days back — then the test does not see the training days."
    }
   ]
  },
  "dalej": [
   [
    null,
    "DatetimeIndex — an index of dates"
   ],
   [
    null,
    "pd.to_datetime"
   ],
   [
    null,
    "TimeSeriesSplit — a split in time"
   ],
   [
    null,
    "datetime in Python"
   ]
  ]
 },
 "metoda-pd-datetimeindex": {
  "_nazwy": {
   "plik": "file",
   "data": "date",
   "sprzedaz": "sales",
   "typ indeksu": "index_type",
   "czy": "whether"
  },
  "nazwa": "pd.DatetimeIndex — an index of dates: df.index.dayofyear, resample, isinstance",
  "regula": "When the index of a frame is a DatetimeIndex, date features (df.index.dayofyear, .dayofweek, .month) and resample work; text dates must be converted first (parse_dates).",
  "sens": "<p><code>DatetimeIndex</code> is an index built from dates (from Timestamps). You get it after <code>set_index</code> on a date column or from <code>pd.date_range</code>. Only then do date features work straight from the index, and so does <code>resample</code>.</p><p>Date features are typical model columns: <code>dayofyear</code> (day of the year 1–366), <code>dayofweek</code> (0 = Monday), <code>quarter</code>, <code>is_month_end</code>. In the example 29 March 2024 is day of the year 89 (a leap year).</p><p>Before computing it is worth checking the type: <code>isinstance(df.index, pd.DatetimeIndex)</code> — a time-series function may refuse to work on an ordinary index. You turn a list of dates into an index directly: <code>pd.DatetimeIndex([\"2024-01-01\", \"2024-01-02\"])</code>.</p>",
  "na_tabeli": "df.set_index(\"date\").resample(\"MS\")[\"amount\"].sum()",
  "opis": "<p>Important:</p><ul><li>for a column (not the index) the same features are under <code>.dt</code>: <code>df[\"date\"].dt.dayofyear</code></li><li>selecting by date from the index: <code>df.loc[\"2024-03\"]</code> (the whole of March), <code>df.loc[\"2024-03-30\":\"2024-04-01\"]</code></li><li>missing days in the calendar: <code>df.asfreq(\"D\")</code> inserts NaN; the frequency of the index: <code>df.index.freq</code></li><li>date features are usually followed by features from the past: <a class=\"analiza-xlink\" data-id=\"metoda-pd-shift\">shift</a> and <a class=\"analiza-xlink\" data-id=\"metoda-pandas-leksykon-dodatkowe-20\">rolling</a></li></ul><p>Every change in the code is computed by ▶ Run — pandas works in the browser.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "parse_dates=[\"date\"]",
       null
      ],
      [
       "without parse_dates",
       null
      ]
     ]
    },
    {
     "etykieta": "date feature"
    },
    {
     "opcje": [
      [
       "\"MS\" (month)",
       null
      ],
      [
       "\"W\" (week)",
       null
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "without parse_dates — dates as text",
     "uwaga": "The index is an ordinary <code>Index</code> of text, so <code>df.index.dayofyear</code> gives AttributeError (resample would not work either). read_csv does not guess dates — you have to give <code>parse_dates=[\"date\"]</code> or later <code>df.index = pd.to_datetime(df.index)</code>."
    },
    {
     "etykieta": "resample(\"W\") — the week ends on Sunday",
     "uwaga": "Sales from 29–31 March go into the week “2024-03-31”, and 1 April into “2024-04-07”. The label is the LAST day of the week (Sunday). A week from Monday with a start label: <code>resample(\"W-MON\", label=\"left\", closed=\"left\")</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    ".dt — the same features for a column"
   ],
   [
    null,
    "shift — a feature from yesterday"
   ],
   [
    null,
    "seasonal_decompose — trend and seasonality"
   ],
   [
    null,
    "pd.Timestamp — one date"
   ]
  ]
 },
 "metoda-pd-cummax": {
  "_nazwy": {
   "ceny": "prices",
   "rekord": "record",
   "spadek": "drop",
   "cena": "price"
  },
  "regula": ".cummax() gives the record up to a given row: the largest value from the start up to that place; .cummin() — the smallest.",
  "sens": "The most common use is the drop from the peak: <code>ceny / ceny.cummax() - 1</code> tells you how many percent are missing to the record so far. In the example the price 90 after the record 120 is −25%. In groups: <code>df.groupby(\"shop\")[\"sales\"].cummax()</code>. The same as <code>expanding().max()</code>, only shorter.",
  "na_tabeli": "df[\"record\"] = df[\"amount\"].cummax()",
  "opis": "<p><code>skipna</code> — True (default): a gap (NaN) stays in its row and the record goes on; False: from the gap on only NaN, as in NumPy.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    },
    {
     "etykieta": "4th row",
     "opcje": [
      null,
      [
       "gap"
      ]
     ]
    },
    null
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _F, _SK = '{F}', '''{SK}'''\n    _v = lambda v: None if v != v else (int(v) if float(v).is_integer() else round(float(v), 2))\n    _c, _r, _sp = [_v(v) for v in ceny], [_v(v) for v in rekord], [_v(v) for v in spadek]\n    _pk = [[i, v, '#2d6a8f'] for i, v in enumerate(_c) if v is not None]\n    _ln = [{'xy': [[i, v] for i, v in enumerate(_r) if v is not None], 'kolor': '#a8442f', 'etykieta': _F + '()'}]\n    _naj = min(v for v in _sp if v is not None)\n    _rs = ['NaN' if v is None else v for v in _r]\n    _o = f'Record up to each row: {_r}. The largest drop from the peak: {round(_naj * 100)}% (row {_sp.index(_naj)}).'\n    if _F == 'cummin':\n        _o = '<span class=\"zle\">cummin is the low so far, not the peak</span> — ceny / cummin - 1 is always ≥ 0, it is the rise from the low. The drop from the peak uses cummax.'\n    if ceny.isna().any() and not _SK and _F == 'cummax':\n        _o = f'The row with the gap is NaN, but the record goes on: {_rs}. pandas skips gaps by default (skipna=True).'\n    if _SK and ceny.isna().any():\n        _o = '<span class=\"zle\">skipna=False: from the gap on, only NaN</span> — this is how NumPy computes it (np.maximum.accumulate). By default pandas skips the gap.'\n    elif _SK:\n        _o = 'Without gaps skipna=False changes nothing — it works only with NaN. ' + _o\n    _rys = {'punkty': _pk, 'linie': _ln, 'osie': {'x': 'row', 'y': 'cena'}, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "gap in the middle",
     "uwaga": "The row with NaN stays NaN, but the record goes on: 120 → 130. NumPy <code>np.maximum.accumulate</code> would give only nan from the gap on."
    },
    {
     "uwaga": "From the gap on only NaN — the record and the drop are \"lost\" until the end of the series. The default <code>skipna=True</code> skips the gap."
    },
    {
     "etykieta": "cummin instead of cummax",
     "uwaga": "<code>ceny / ceny.cummin() - 1</code> is the rise from the low (always ≥ 0), not the drop from the peak."
    }
   ]
  },
  "dalej": [
   [
    null,
    "series.cumsum()"
   ],
   [
    null,
    "expanding().max() — the same, longer"
   ],
   [
    null,
    "np.maximum.accumulate (NumPy)"
   ],
   [
    null,
    "drop from the peak (drawdown)"
   ]
  ],
  "nazwa": "series.cummax() / series.cummin()"
 }
});
