// EN — nakładka na data/kompendium/dzial-00-fundamenty-pythona/07-czesc-VII-wizualizacja-danych-i-analiza-trendow.js
// Tylko pola po angielsku; null = zostaw polskie (np. kod na przycisku). Kontrola: _dev/narzedzia/en/spojnosc.py
Object.assign(window.EN_NAKLADKI = window.EN_NAKLADKI || {}, {
 "czesc-vii-wizualizacja-danych-i-analiza-trendow": {
  "title": "Visualisation"
 },
 "lex-viz-pierwszy": {
  "title": "First chart (plt — the simplest way)"
 },
 "lex-viz-dobor": {
  "title": "Which chart for which question"
 },
 "lex-viz-figura": {
  "title": "Figure and axes"
 },
 "lex-viz-opis": {
  "title": "Labels and readability"
 },
 "lex-viz-mpl": {
  "title": "matplotlib charts"
 },
 "lex-viz-rozklad": {
  "title": "seaborn: distribution of one variable"
 },
 "lex-viz-grupy": {
  "title": "seaborn: comparing groups"
 },
 "lex-viz-zaleznosc": {
  "title": "seaborn: relationships and time"
 },
 "lex-viz-wiele": {
  "title": "seaborn: multiple charts and style"
 },
 "lex-viz-k-mpl": {
  "title": "Basic types (ax.…)",
  "intro": "<p>Full control, data as lists / arrays. The quickest preview straight from a frame — <code>df.plot</code>.</p>"
 },
 "metoda-wizualizacja-matplotlib-oo-viz-2": {
  "_nazwy": {
   "dni": "days",
   "sprzedaz": "sales"
  },
  "regula": "ax.plot joins consecutive points (x, y) with a line on the given plot ax — most often values over time.",
  "opis": "<p><code>x, y</code> — of the same length; <code>marker=\"o\"</code>, <code>color=</code>, <code>lw=</code> (width), <code>ls=\"--\"</code> (style), <code>label=</code> (for the legend); several lines — call <code>ax.plot</code> several times.</p><p>Point marker: <code>markersize=</code> (<code>ms</code>, size), <code>markerfacecolor=</code> (<code>mfc</code>, fill, e.g. \"white\" — a circle empty inside), <code>markeredgewidth=</code> / <code>markeredgecolor=</code> (outline); <code>drawstyle=\"steps-post\"</code> — steps instead of a slope.</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: label=, legend"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "order",
     "opcje": [
      null,
      [
       "no sorting"
      ]
     ]
    },
    {
     "etykieta": "y values"
    },
    {
     "etykieta": "marker",
     "opcje": [
      [
       "default"
      ]
     ]
    }
   ],
   "dane": "_T = {'same first dimension': 'x has 5 days, but y only 4 numbers — each point needs a pair (x, y), so both lists must have the same length.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'Days in order — the line goes from left to right and the trend is visible.'\n    if not sprzedaz.index.is_monotonic_increasing: _o = '<span class=\"zle\">The line goes back to the left</span> — the dates were typed out of order, and ax.plot joins points in the list order. Before drawing: <code>sort_index()</code> / <code>sort_values</code>.'\n    _rys = {'opis': _o}\n# p2: znacznik\n_mk = '''{MK}'''\nif not _blad:\n    if 'white' in _mk: _o += ' Empty circles: <code>markerfacecolor=\"white\"</code> fills the middle with white, <code>markeredgewidth=2</code> makes the outline thicker (without it the circle is barely visible). This is often how a forecast is drawn next to measurements (full dots).'\n    elif 'markersize=12' in _mk: _o += ' <code>markersize=12</code> — dots 2× bigger than the default 6.'\n    elif 'markeredgewidth=0' in _mk: _o += ' <code>markeredgewidth=0</code> — no outline: the dot is a bit smaller and more \"flat\".'\n    _rys = {'opis': _o, 'porownaj': {'dot size [pt]': 12 if 'markersize=12' in _mk else 6, 'outline [pt]': 2 if 'white' in _mk else (0 if 'markeredgewidth=0' in _mk else 1)}}",
   "pulapki": [
    {
     "etykieta": "dates out of order",
     "uwaga": "Without <code>sort_index()</code> the line jumps between days in the typing order."
    },
    {
     "etykieta": "different lengths",
     "uwaga": "y is one number shorter than x → <code>ValueError: x and y must have same first dimension</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "sns.lineplot (sorts by itself)"
   ],
   null,
   null,
   [
    null,
    "ax.step — steps"
   ]
  ]
 },
 "metoda-wizualizacja-matplotlib-oo-viz-5": {
  "_nazwy": {
   "sklepy": "shops",
   "srednia": "mean",
   "odchylenie": "deviation"
  },
  "nazwa": "ax.bar(categories, values)",
  "regula": "ax.bar puts a bar on plot ax for each category — height = the given number. yerr adds spread lines.",
  "opis": "<p>1st — categories (positions), 2nd — heights; <code>width=</code> — width (1 = they touch); <code>yerr=</code> — error bars (e.g. deviation), <code>capsize=</code> — caps; <code>ax.barh</code> — horizontally; sum a repeated category first.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "opcje": [
      null,
      null,
      [
       "[15, 30] (too short)"
      ]
     ]
    },
    null
   ],
   "dane": "_T = {\"'yerr'\": 'there are 3 bars but 2 deviations — <code>yerr</code> needs a value for each bar.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = f'Bars {W} wide (1 = they touch); error bars show the spread ± deviation.'\n    if {W} > 1: _o = f'<span class=\"zle\">The bars overlap</span> — width={W} is more than the gap between categories (1).'\n    elif '{Y}' == 'None': _o = 'Means only, no spread — shop B (95 ± 30) looks just as certain as C (140 ± 10).'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "<code>width=1.4</code> — the bars overlap."
    },
    {
     "etykieta": "yerr too short",
     "uwaga": "<code>yerr=[15, 30]</code> for 3 bars → <code>ValueError</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "sns.barplot (mean + line)"
   ],
   [
    null,
    "groupby (sum first)"
   ]
  ]
 },
 "metoda-wizualizacja-matplotlib-oo-viz-6": {
  "_nazwy": {
   "kwoty": "amounts",
   "licz": "counts",
   "brzegi": "edges"
  },
  "nazwa": "ax.hist(data, bins)",
  "regula": "ax.hist draws a histogram on plot ax: it cuts the numbers into intervals and puts a bar over each one — \"how many values fell here\".",
  "opis": "<p>1st — numbers; <code>bins=</code> — number of intervals; <code>range=(from, to)</code> — range; <code>alpha=</code> — transparency (two distributions on top of each other); <code>density=True</code> — density; returns <code>(counts, edges, bars)</code>.</p>",
  "sens": "<p>It also returns these numbers.</p><p><b>How to read it:</b> peak → width → tail → humps → lonely bars far away (outliers or an error). Change the number of bins 2–3 times before you announce \"two humps\" or \"no tail\"; compare groups of different sizes on density, not on counts. Full list: <code>plt.hist</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "missing",
     "opcje": [
      [
       "(none)"
      ],
      [
       "50 amounts = NaN"
      ]
     ]
    }
   ],
   "dane": "_o = f'{int(licz.sum())} amounts in {B} intervals; the highest bar: {int(licz.max())} (from {brzegi[licz.argmax()]:.0f} to {brzegi[licz.argmax() + 1]:.0f}). A long tail to the right.'\nif '''{NA}''': _o = f'<span class=\"zle\">Only {int(licz.sum())} of {len(kwoty)} amounts on the plot</span> — ax.hist silently skips NaN. Always check <code>isna().sum()</code> before the plot.'\nelif {B} <= 3: _o = f'<span class=\"zle\">With {B} intervals the shape disappears</span> — neither the tail nor the peak is visible.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "NaN disappear",
     "uwaga": "50 missing values: the histogram shows 150 amounts instead of 200 — with no warning."
    },
    {
     "uwaga": "Two intervals: the tail to the right and the peak are invisible."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "isna (missing values)"
   ],
   null
  ]
 },
 "metoda-wizualizacja-matplotlib-oo-viz-7": {
  "regula": "ax.scatter puts a dot on plot ax for each pair (x, y), without joining them with a line — you see whether two numbers go together.",
  "opis": "<p><code>x, y</code> — of the same length; <code>s=</code> — size; <code>alpha=</code> — transparency (with many points 0.1–0.3); <code>c=</code> + <code>cmap=</code> — colour by a number; <code>marker=</code> — shape.</p>",
  "sens": "<p><b>How to read it:</b> direction of the band (up / down / flat) → thickness (strength) → shape (straight or curved) → single points far away and clusters. Compute the number r only after looking: a U curve gives r = 0, one distant point can knock r down from 0.99 to 0.07. Full list: <code>plt.scatter</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "s (size)"
    },
    null,
    null
   ],
   "dane": "_T = {'same size': 'x has 3000 numbers, but y 2999 — each dot needs a pair (x, y).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = f'3000 points with transparency alpha={A}: dense places are darker — you can see where most points are.'\n    if {A} >= 0.8 and {SZ} >= 10: _o = '<span class=\"zle\">One blob</span> — 3000 full dots cover each other; you cannot see where most of them are. Lower alpha (0.1–0.3) or s, or use hexbin.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "blob",
     "uwaga": "<code>alpha=1</code> with 3000 points — the dots merge into one solid blob."
    },
    {
     "etykieta": "different lengths",
     "uwaga": "<code>y[:-1]</code> has one point less → <code>ValueError: x and y must be the same size</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "hexbin (thousands of points)"
   ],
   null,
   null
  ]
 },
 "metoda-viz-pie": {
  "_nazwy": {
   "podpisy": "texts",
   "procenty": "autotexts",
   "sklep": "shop",
   "telefon": "phone"
  },
  "nazwa": "ax.pie(values, labels)",
  "regula": "ax.pie draws a circle split into wedges — the share of each part in the whole.",
  "sens": "It computes the percentages by itself from the sum of the given numbers.",
  "opis": "<p><code>labels=</code>; <code>autopct=\"%1.0f%%\"</code> — percentage on the wedge (double %); <code>startangle=90</code>; <code>explode=</code>; only 2–5 parts that make up a whole — with many categories bars are better.</p><p>Ring chart (donut): <code>wedgeprops={\"width\": 0.4}</code> — wedges as a ring; <code>wedgeprops={\"edgecolor\": \"white\"}</code> — white gaps between wedges.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    },
    null
   ],
   "dane": "_T = {'incomplete format': 'in autopct the % sign must be doubled: <code>\"%1.0f%%\"</code> — a single % starts a number format.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _t = [p.get_text() for p in procenty]\n    _o = 'On the wedges: ' + ', '.join(_t) + '.'\n    _s = sum(float(t.rstrip('%')) for t in _t)\n    if abs(_s - 100) > 0.5: _o = '<span class=\"zle\">' + ' + '.join(_t) + f' = {_s:g}%, not 100%</span> — each percentage rounded separately. With rounding the sum can be 99 or 101%; show one decimal place or add a note.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "sum 99%",
     "uwaga": "Three equal parts: 33% + 33% + 33% = 99% — each wedge rounded separately."
    },
    {
     "etykieta": "single %",
     "uwaga": "<code>autopct=\"%1.0f%\"</code> → <code>ValueError: incomplete format</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "ax.bar (instead of a circle)"
   ],
   [
    null,
    "percentages in an f-string"
   ],
   null
  ]
 },
 "metoda-wizualizacja-matplotlib-oo-viz-8": {
  "_nazwy": {
   "dni": "days",
   "srednia": "mean",
   "odch": "dev"
  },
  "regula": "ax.fill_between paints the band between two lines (or between a line and zero) — e.g. a min–max range or a forecast margin.",
  "opis": "<ul><li><code>x</code>, <code>y1</code>, <code>y2</code> — of the same length (<code>y2</code> is 0 by default)</li><li><code>alpha=</code> — transparency; <code>color=</code></li><li><code>where=condition</code> — paint only where it is true</li><li><code>step=\"post\"</code> — painting in steps, to pair with a line with <code>drawstyle=\"steps-post\"</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "upper bound"
    }
   ],
   "dane": "_T = {'broadcast': 'the days, the lower and the upper bound must have the same number of values (here 5, 5 and 4).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = f'Band from {list(srednia - odch)} to {list(srednia + odch)} — the range \"mean ± deviation\"; transparency {A} leaves the line visible.'\n    if {A} >= 0.9: _o = '<span class=\"zle\">The band covers the line and the points</span> — without transparency (alpha close to 1) the fill covers everything under it.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no transparency",
     "uwaga": "<code>alpha=1</code> — the band covers the mean line."
    },
    {
     "etykieta": "different lengths",
     "uwaga": "The upper bound is one number shorter → <code>ValueError</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "fill_between in plt.plot"
   ],
   [
    null,
    "uncertainty band in sns.lineplot"
   ],
   [
    null,
    "deviation (np.std)"
   ],
   [
    null,
    "ax.step — steps"
   ]
  ]
 },
 "metoda-viz-step": {
  "_nazwy": {
   "godzina": "hour",
   "cena": "price",
   "prądu": "electricity"
  },
  "regula": "ax.step(x, y, where=\"post\") draws steps instead of a sloped line: the value stays flat until the next change.",
  "sens": "<p>It fits quantities that change in jumps — a price, stock level, tariff, distribution function. The <code>where</code> parameter says where the jump is:</p><ul><li><code>\"post\"</code> — the value holds from its x to the next one (a price change, an account balance);</li><li><code>\"pre\"</code> — from the previous x to its own;</li><li><code>\"mid\"</code> — the jump is halfway.</li></ul><p> The same in a plain <code>ax.plot(x, y, drawstyle=\"steps-post\")</code>, and the fill under the steps: <code>ax.fill_between(x, y, step=\"post\")</code>. Ready steps from a histogram: <code>ax.stairs(counts, edges)</code>.</p>",
  "opis": "<p><code>ax.step(x, y, where=\"post\" / \"pre\" (default) / \"mid\")</code>; <code>ax.plot(..., drawstyle=\"steps-post\" / \"steps-pre\" / \"steps-mid\")</code>; <code>ax.fill_between(x, y, step=\"post\")</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "I draw",
     "opcje": [
      null,
      [
       "ax.plot (line)"
      ]
     ]
    },
    {
     "etykieta": "moment of the jump"
    },
    {
     "etykieta": "steps in ax.plot",
     "opcje": [
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "import numpy as _np\nif '{F}' == 'plot': _c3 = 0.5 if 'post' in '''{DS}''' else (0.8 if 'pre' in '''{DS}''' else round(float(_np.interp(3, godzina, cena)), 2))\nelif '{W}' == 'post': _c3 = 0.5\nelif '{W}' == 'pre': _c3 = 0.8\nelse: _c3 = 0.5\n_o = f'At 3:00 the plot shows {_c3:.2f} — the real night price: 0.50 (change at 6:00).'\nif '{F}' == 'plot' and 'post' in '''{DS}''': _o = 'Steps from <code>ax.plot(…, drawstyle=\"steps-post\")</code> — the same as <code>ax.step(…, where=\"post\")</code>: at 3:00 the price is 0.50, the jump only at 6:00. Useful when the line also has other ax.plot settings.'\nelif '{F}' == 'plot' and 'pre' in '''{DS}''': _o = '<span class=\"zle\">Price 0.80 from midnight</span> — <code>drawstyle=\"steps-pre\"</code> works like <code>where=\"pre\"</code>: the value holds before its hour.'\nelif '{F}' == 'plot' and 'post' in '''{DS}''': _o = 'Steps from <code>ax.plot(…, drawstyle=\"steps-post\")</code> — the same as <code>ax.step(…, where=\"post\")</code>: at 3:00 the price is 0.50, the jump only at 6:00. Useful when the line also has other ax.plot settings.'\nelif '{F}' == 'plot' and 'pre' in '''{DS}''': _o = '<span class=\"zle\">Price 0.80 from midnight</span> — <code>drawstyle=\"steps-pre\"</code> works like <code>where=\"pre\"</code>: the value holds before its hour.'\nelif '{F}' == 'plot' and 'post' in '''{DS}''': _o = 'Steps from <code>ax.plot(…, drawstyle=\"steps-post\")</code> — the same as <code>ax.step(…, where=\"post\")</code>: at 3:00 the price is 0.50, the jump only at 6:00. Useful when the line also has other ax.plot settings.'\nelif '{F}' == 'plot' and 'pre' in '''{DS}''': _o = '<span class=\"zle\">Price 0.80 from midnight</span> — <code>drawstyle=\"steps-pre\"</code> works like <code>where=\"pre\"</code>: the value holds before its hour.'\nelif '{F}' == 'plot': _o = f'<span class=\"zle\">A slope instead of a jump</span> — at 3:00 the line shows {_c3:.2f}, while the price was 0.50 the whole night.'\nelif '{W}' == 'pre': _o = '<span class=\"zle\">Price 0.80 from midnight</span> — with where=\"pre\" the value holds before its hour.'\nelif '{W}' == 'mid': _o = 'Jumps halfway between points (3:00, 9:00…) — at 3:00 it is still 0.50, but the change is drawn 3 hours too early.'\n_rys = {'opis': _o, 'porownaj': {'price at 3:00 on the plot': _c3}}\n# p2: drawstyle przy ax.step\nif '{F}' == 'step' and '''{DS}''': _o += ' (The drawstyle switch works only with ax.plot — ax.step has its own where=.)'\n_rys['opis'] = _o",
   "pulapki": [
    {
     "etykieta": "plain line",
     "uwaga": "ax.plot joins points with a slope: at 3:00 the \"price\" is 0.65, although it was 0.50 the whole night and jumped only at 6:00. The line suggests a smooth change that never happened."
    },
    {
     "uwaga": "With <code>pre</code> the new value holds already BEFORE its moment: the price 0.80 is drawn from midnight to 6:00, although it started at 6:00. For \"holds from now on\" — <code>post</code>."
    },
    {
     "uwaga": "The jump halfway between points (at 3:00) — fits measurements \"around\" a point (histogram), not price changes at a specific moment."
    }
   ]
  },
  "dalej": [
   [
    null,
    "ax.plot — a plain line"
   ],
   null,
   [
    null,
    "stats.ecdf — distribution function as steps"
   ],
   [
    null,
    "ax.vlines — segments"
   ]
  ]
 },
 "metoda-wizualizacja-hexbin-viz-1": {
  "_nazwy": {
   "liczba": "points",
   "punktów": "count"
  },
  "regula": "Hexbin splits the plot into a honeycomb and colours each hexagon by how many points fell into it — a density map instead of thousands of dots.",
  "opis": "<p><code>x, y</code>; <code>gridsize=</code> — how many hexagons horizontally (more → finer); <code>mincnt=1</code> — empty cells stay white; <code>cmap=</code>; returns an object for <code>fig.colorbar</code>.</p>",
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
    }
   ],
   "dane": "_l = hb.get_array()\n_o = f'{len(_l)} hexagons with points; the densest has {int(_l.max())} of 20,000 points — colour = how many points fell into the cell.'\nif not '''{MC}''': _o = f'<span class=\"zle\">Empty cells also have a colour (the darkest)</span> — {int((_l == 0).sum())} cells with zero look like \"a little data\". <code>mincnt=1</code> leaves them white.'\nelif {G} <= 10: _o = f'<span class=\"zle\">Only {len(_l)} coarse cells</span> — with gridsize={G} everything is averaged and the shape of the cloud is lost.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "empty cells coloured",
     "uwaga": "Without <code>mincnt=1</code> cells with no points get the colour of zero — the background looks like data."
    },
    {
     "uwaga": "Too coarse cells average everything — the shape of the cloud disappears."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "kdeplot (density)"
   ]
  ]
 },
 "metoda-mpl-api-dopracowanie-6": {
  "_nazwy": {
   "macierz": "matrix",
   "obraz": "img",
   "tablica": "rgb_array",
   "pikseli": "pixels",
   "maly": "small"
  },
  "nazwa": "ax.imshow(matrix)",
  "regula": "ax.imshow(matrix) draws a 2D table of numbers as a picture — each cell is a small square in the colour of its value.",
  "sens": "Row 0 is at the top, like in a table.",
  "opis": "<p>1st — a 2D array; <code>cmap=</code> — palette; <code>vmin=</code> / <code>vmax=</code> — colour range; <code>origin=\"lower\"</code> — row 0 at the bottom; <code>interpolation=\"nearest\"</code> — sharp squares; returns an object for <code>colorbar</code>.</p><p><code>origin=\"lower\"</code> — row 0 at the bottom (like the Y axis of a plot; default \"upper\" — like a picture); <code>aspect=\"auto\"</code> — rectangular cells, the matrix fills the whole area (default \"equal\" — square ones).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    },
    {
     "opcje": [
      [
       "(none)"
      ]
     ]
    },
    {
     "opcje": [
      [
       "\"upper\" (default)"
      ]
     ]
    }
   ],
   "dane": "_T = {'Invalid shape': 'imshow needs a 2D table (rows × columns). Convert a single list: <code>macierz.reshape(1, -1)</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'Row 0 (1, 2, 3) at the top — like in a table; the darkest cell is 9 (bottom right corner).'\n    if '''{OR}''': _o = 'origin=\"lower\": row 0 at the BOTTOM — like on a normal plot with the Y axis growing upwards. For a matrix (e.g. a confusion matrix) keep the default.'\n    if '''{IP}''': _o = '<span class=\"zle\">Blurred transitions between cells</span> — interpolation=\"bilinear\" adds colours \"in between\" that are not in the data (9 numbers look like a smooth image).'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "blur",
     "uwaga": "<code>interpolation=\"bilinear\"</code> smooths 9 cells into a gradient — it suggests values that do not exist."
    },
    {
     "etykieta": "1D data",
     "uwaga": "A 1D list → <code>TypeError: Invalid shape (3,) for image data</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "sns.heatmap (with numbers)"
   ],
   null,
   null,
   null
  ],
  "inne_kody": [
   {
    "nazwa": "📷 plt.imread",
    "opis": "another example — adds: saving an image (plt.imsave) and reading it into an array (plt.imread)"
   }
  ]
 },
 "metoda-viz-contour": {
  "_nazwy": {
   "funkcja": "function",
   "Rosenbrocka": "Rosenbrock",
   "wąska": "narrow",
   "zakrzywiona": "curved",
   "dolina": "valley",
   "w": "at"
  },
  "regula": "plt.contour and plt.contourf draw a \"contour map\" of a function of two variables — like a hiking map with lines of equal height.",
  "sens": "<p>In ML: the loss surface (where the valley and the minimum are), decision boundaries, point density. contour = lines only, contourf = filled colour bands.</p><p>Recipe: <code>X, Y = np.meshgrid(x, y)</code> → <code>Z = f(X, Y)</code> (e.g. the loss for each pair of weights) → <code>plt.contourf(X, Y, Z, levels=20, cmap=\"viridis\")</code> → <code>plt.colorbar()</code>. The optimiser path is often drawn on the map: <code>plt.plot(path[:, 0], path[:, 1], \"o-\")</code>.</p>",
  "opis": "<ul><li><code>X, Y</code> — a grid from <code>np.meshgrid</code> (or just vectors x, y)</li><li><code>Z</code> — values, shape <code>(len(y), len(x))</code></li><li><code>levels</code> — number of levels or a list of boundaries (e.g. <code>np.logspace(-2, 4, 13)</code>)</li><li><code>cmap</code> — colours</li><li><code>norm=LogNorm()</code> (<code>from matplotlib.colors import LogNorm</code>) — logarithmic scale for values from hundredths to thousands; <code>alpha</code></li><li><code>colors=\"k\"</code> — black lines in <code>contour</code></li><li><b>Labels on the lines:</b> <code>cs = plt.contour(…)</code> → <code>plt.clabel(cs, fontsize=8)</code></li><li><b>ax style:</b> <code>ax.contour</code>, <code>ax.contourf</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "levels",
     "opcje": [
      null,
      null,
      null,
      [
       "logarithmic (LogNorm)"
      ]
     ]
    },
    {
     "etykieta": "Z data",
     "opcje": [
      null,
      [
       "Z.T (transposed)"
      ]
     ]
    },
    {
     "etykieta": "colour scale"
    }
   ],
   "dane": "_T = {'must match number of columns in z': 'Z has the shape (rows = y, columns = x) — do not transpose it.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _u = float((Z < cs.levels[1]).mean())\n    _o = 'Levels: <b>' + str(len(cs.levels) - 1) + '</b>; the lowest band (where the minimum ★ is) holds <b>' + format(100 * _u, '.1f') + '%</b> of the map. '\n    if _u > 0.3: _o += '<span class=\"zle\">The valley merges into one colour</span> — with values from hundredths to thousands use logarithmic levels.'\n    else: _o += 'You can see the shape of the valley and how narrowly it goes down to the minimum.'\n    _rys = {'opis': _o}\n# p2: norm\nif not _blad and '''{NM}''' and '{LV}' != 'log': _rys['opis'] += ' <code>norm=LogNorm()</code> alone was enough: with levels = a number matplotlib then picks the levels logarithmically (0.01, 0.1, 1, 10…), so the valley gets its own colours.'\nelif not _blad and '''{NM}''': _rys['opis'] += ' (The norm switch works in the branch with a number of levels — with \"logarithmic\" norm=LogNorm() is already in the code.)'",
   "pulapki": [
    {
     "etykieta": "linear levels on a valley",
     "uwaga": "The Rosenbrock function has values from 0.008 to 2509. With 10 equal levels (every 250) as much as 62% of the map falls into the lowest band — the whole valley with the minimum is one colour. Logarithmic levels (levels=np.logspace(…), norm=LogNorm()) show it precisely: only 0.1% of the map stays in the lowest band."
    },
    {
     "etykieta": "Z transposed (Z.T)",
     "uwaga": "Z has the shape (rows = y, columns = x) — the way np.meshgrid returns it. With Z.T: TypeError: Length of x (80) must match number of columns in z (60). Compute Z from the meshgrid arrays and pass it without transposing."
    },
    {
     "etykieta": "LogNorm instead of logspace",
     "uwaga": "<code>levels=10, norm=LogNorm()</code>: without a manual <code>np.logspace</code> — with LogNorm matplotlib spreads the levels logarithmically by itself and the valley is no longer one colour."
    }
   ]
  },
  "dalej": [
   [
    null,
    "np.meshgrid (grid of points)"
   ],
   [
    null,
    "colorbar (colour legend)"
   ],
   [
    null,
    "imshow (matrix as an image)"
   ],
   null,
   [
    null,
    "optimisers on the loss surface"
   ]
  ]
 },
 "metoda-viz-df-plot": {
  "_nazwy": {
   "sprzedaz": "sales",
   "sklep": "shop",
   "sty": "Jan",
   "lut": "Feb",
   "mar": "Mar",
   "kwi": "Apr"
  },
  "nazwa": "df.plot(kind=…)  /  series.hist()",
  "regula": "df.plot draws a plot straight from a pandas table: the X axis is the index, and each column is a separate line or bar with a legend.",
  "sens": "A quick preview during analysis.",
  "opis": "<ul><li><code>kind=</code>: <code>\"line\"</code> (default), <code>\"bar\"</code>, <code>\"barh\"</code>, <code>\"hist\"</code>, <code>\"box\"</code>, <code>\"scatter\"</code> (with <code>x=</code>, <code>y=</code>), <code>\"pie\"</code> (with <code>y=</code>)</li><li><code>rot=</code> — rotation of the X axis labels; <code>figsize=</code></li><li><code>ax=</code> — draw on an existing plot; returns ax</li></ul>",
  "inne_kody": [
   {
    "nazwa": "📈 Plot",
    "opis": "another example — adds: set_ylabel"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "opcje": [
      null,
      [
       "(default 90)"
      ]
     ]
    },
    {
     "etykieta": "index",
     "opcje": [
      [
       "months"
      ]
     ]
    },
    null,
    null
   ],
   "dane": "_T = {'pie requires': 'a pie chart draws ONE column — point to it: <code>sprzedaz.plot(kind=\"pie\", y=\"sklep A\")</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'X axis = the index (months), each column = a separate series with a legend.'\n    if '''{IX}''': _o = '<span class=\"zle\">0, 1, 2, 3 on the X axis instead of months</span> — df.plot takes the X axis from the INDEX. First set the column with names as the index: <code>set_index(\"month\")</code>.'\n    elif '{K}' == 'bar' and not '''{R}''': _o = '<span class=\"zle\">Month names rotated vertically</span> — in kind=\"bar\" the default is <code>rot=90</code>; short names read better horizontally: <code>rot=0</code>.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "numeric index",
     "uwaga": "After <code>reset_index(drop=True)</code> the axis shows numbers 0–3, not months."
    },
    {
     "etykieta": "pie on a frame",
     "uwaga": "<code>kind=\"pie\"</code> for two columns → <code>ValueError: pie requires either y column…</code>."
    },
    {
     "etykieta": "vertical labels",
     "uwaga": "Without <code>rot=0</code> a bar df.plot rotates the labels by 90°."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "a polished plot: plt.subplots"
   ]
  ]
 },
 "lex-viz-k-rozklad": {
  "title": "How the values are distributed",
  "intro": "<p>seaborn takes a frame (<code>data=</code>) and column names (<code>x=</code>, <code>y=</code>, <code>hue=</code>).</p>"
 },
 "metoda-wizualizacja-histogram-viz-1": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "napiwek": "tip",
   "pt": "Fri",
   "sob": "Sat",
   "ndz": "Sun",
   "Rozkład": "Bill",
   "kwot": "amounts",
   "zł": "PLN",
   "liczba": "number",
   "procent": "Percent",
   "gęstość": "Density",
   "średnia": "mean",
   "mediana": "median"
  },
  "regula": "sns.histplot cuts a column of numbers into equal intervals and puts a bar over each one — \"how many values fell here\" — you see the SHAPE of the data: where most of it is and whether it has a long tail.",
  "sens": "It is the first plot for every numeric column: before you compute the mean, you check whether it makes sense. One hump and equal sides — the mean is fine; a long tail to the right — report the median; two humps — there are two groups in the data.<p><b>How to read it:</b> peak → width → tail → humps → lonely bars far away (outliers or an error). Change the number of bins 2–3 times before you announce \"two humps\" or \"no tail\"; compare groups of different sizes with <code>stat=\"density\", common_norm=False</code>, not on counts. Full list: <code>plt.hist</code>.</p>",
  "opis": "<ul><li><code>data</code>, <code>x</code> — the frame and a column of numbers</li><li><code>bins=</code> — how many intervals</li><li><code>binrange=(from, to)</code> — range of the intervals (values outside disappear)</li><li><code>hue=</code> — split by colour</li><li><code>multiple=</code> — <code>\"layer\"</code>, <code>\"stack\"</code>, <code>\"dodge\"</code>, <code>\"fill\"</code></li><li><code>stat=</code> — <code>\"count\"</code>, <code>\"percent\"</code>, <code>\"density\"</code></li><li><code>kde=True</code> — a smooth curve</li><li><code>ax=</code> — which plot to draw on (e.g. from <code>plt.subplots</code>)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "split",
     "opcje": [
      [
       "(no hue)"
      ]
     ]
    },
    null,
    null,
    {
     "opcje": [
      [
       "(automatic)"
      ]
     ]
    },
    {
     "etykieta": "KDE curve"
    },
    {
     "etykieta": "mean line"
    },
    {
     "etykieta": "median line"
    }
   ],
   "dane": "_k = rachunki['kwota']\n_o = f'{len(_k)} bills; most between 10 and 25, and single ones reach {_k.max():.0f} — a long tail to the right.'\nif '''{BR}''': _o = f'<span class=\"zle\">{int((_k > 30).sum())} bills above 30 disappeared from the plot</span> — binrange is the range of the intervals; values outside it are silently not counted.'\nelif 'fill' in '''{H}''': _o = '<span class=\"zle\">Every bar has height 1 (100%)</span> — multiple=\"fill\" shows only the PROPORTIONS of lunches and dinners in the interval; how many bills there were is no longer visible.'\nelif '''{SR}''' and '''{MD}''': _o = f'The mean ({_k.mean():.1f}) lies to the right of the median ({_k.median():.1f}) — the tail to the right pulls the mean up. A \"typical\" bill is better described by the median.'\nelif {B} <= 6: _o = f'With {B} intervals only the general shape is visible; check 20–30 too before you announce anything.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "binrange cuts data",
     "uwaga": "<code>binrange=(0, 30)</code>: bills more expensive than 30 silently disappear from the plot."
    },
    {
     "uwaga": "<code>hue + fill</code>: all bars have height 100% — you see only proportions, not numbers."
    },
    {
     "etykieta": "mean ≠ typical",
     "uwaga": "Mean and median lines: with a tail to the right the mean is higher than the median (here 19.2 vs 17.6)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "median"
   ],
   null
  ]
 },
 "metoda-33-seaborn-wykresy-statystyczne-viz-1": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day"
  },
  "regula": "sns.kdeplot draws a smooth curve instead of histogram bars — the shape of the distribution without \"steps\".",
  "sens": "It is easy to put several groups on one plot.",
  "opis": "<ul><li><code>data</code>, <code>x</code></li><li><code>hue=</code> — a separate curve per group</li><li><code>fill=True</code> — fill</li><li><code>bw_adjust=</code> — smoothing (less than 1 → more detail and noise)</li><li><code>cut=0</code> — no going beyond the data; the Y axis is density (area under the curve = 1), not the number of bills</li><li><code>ax=</code> — which plot to draw on (e.g. from <code>plt.subplots</code>)</li></ul>",
  "inne_kody": [
   {
    "opis": "another example — adds: hue="
   }
  ],
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "opcje": [
      null,
      [
       "(default 3)"
      ]
     ]
    },
    null
   ],
   "dane": "_xs = np.concatenate([p.vertices[:, 0] for p in ax.collections[0].get_paths()])\n_lo = _xs.min()\n_o = f'The curve starts at {_lo:.1f} — exactly at the smallest bill ({rachunki[\"kwota\"].min():.1f}), because cut=0. A hump at 15–20, a tail to the right.'\nif _lo < 0: _o = f'<span class=\"zle\">The curve goes down to {_lo:.0f}</span> — there are no bills below zero, but KDE smooths the data and \"spills\" beyond it. <code>cut=0</code> cuts the curve at the min and max of the data.'\nelif {B} <= 0.3: _o = f'<span class=\"zle\">Lots of small humps</span> — with bw_adjust={B} the curve sticks to single bills (the ticks at the bottom). Humps by chance, not from the data.'\nelif {B} >= 2: _o = f'<span class=\"zle\">One smooth hill</span> — with bw_adjust={B} the smoothing blurs the tail to the right.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "curve below zero",
     "uwaga": "Without <code>cut=0</code> (default cut=3) the KDE reaches below 0 — values that are not in the data."
    },
    {
     "etykieta": "too little smoothing",
     "uwaga": "<code>bw_adjust=0.2</code>: the curve is full of little humps from single bills."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "violinplot (KDE in groups)"
   ],
   null,
   [
    null,
    "normal distribution"
   ]
  ]
 },
 "metoda-wizualizacja-countplot-viz-1": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "napiwek": "tip",
   "pt": "Fri",
   "sob": "Sat",
   "ndz": "Sun",
   "kontener": "container",
   "Liczba": "Bills",
   "rachunków": "count",
   "według": "by",
   "dnia": "day"
  },
  "regula": "sns.countplot counts by itself how many rows each category has and draws a bar of that height — it is the plot for value_counts().",
  "opis": "<ul><li><code>data</code>, <code>x</code> — the category column (<code>y</code> — horizontal bars; not both at once)</li><li><code>hue=</code> — a second category</li><li><code>order=</code> — order of the bars</li><li><code>stat=\"percent\"</code> — a percentage instead of a count</li><li><code>ax=</code> — which plot to draw on (e.g. from <code>plt.subplots</code>)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "split by colour (meal)"
    },
    {
     "etykieta": "sort from the most frequent"
    },
    {
     "etykieta": "percentages instead of counts"
    },
    {
     "etykieta": "numbers on bars"
    },
    {
     "opcje": [
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "_T = {'both': 'countplot only COUNTS the rows in each category — it does not take a second column. The mean amount per day is drawn by <code>sns.barplot</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _vc = rachunki['dzien'].value_counts()\n    _kol = [t.get_text() for t in ax.get_xticklabels()]\n    _o = 'Bars from the left: ' + ', '.join(f'{d} {_vc[d]}' for d in _kol) + '.'\n    if '''{ST}''': _o = 'Bars from the left (percent of all bills): ' + ', '.join(f'{d} {100 * _vc[d] / _vc.sum():.0f}%' for d in _kol) + '.'\n    if not '''{ORD}''': _o += ' The order is the order of appearance in the data, not alphabetical nor by size — it is sorted by <code>order=…value_counts().index</code>.'\n    if '''{ST}''' and '''{HUE}''': _o = '<span class=\"zle\">Percentages computed from ALL bills</span> — the lunch/dinner bars in one day do not sum to 100%. Compute the share of meals in each day separately: <code>pd.crosstab(rachunki[\"dzien\"], rachunki[\"pora\"], normalize=\"index\")</code>.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "x and y at once",
     "uwaga": "<code>countplot(x=\"dzien\", y=\"kwota\")</code> → <code>TypeError: Cannot pass values for both x and y</code>."
    },
    {
     "etykieta": "% of the whole",
     "uwaga": "<code>hue + stat=\"percent\"</code>: the percentage is computed from all 120 bills, not within the day."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "barplot (mean)"
   ],
   [
    null,
    "histplot (numbers)"
   ],
   null
  ]
 },
 "lex-viz-k-grupy": {
  "title": "A number split by categories",
  "intro": "<p>From the most condensed (a bar with the mean) to one that shows every point (strip / swarm).</p>"
 },
 "metoda-wizualizacja-boxplot-viz-1": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "napiwek": "tip",
   "pt": "Fri",
   "sob": "Sat",
   "ndz": "Sun",
   "według": "by",
   "dnia": "day",
   "Kwota": "Bill",
   "rachunku": "amount"
  },
  "regula": "sns.boxplot summarises the distribution of numbers in each group as a box: line = median, box = the middle 50% of values, whiskers = typical reach, dots = outliers.",
  "sens": "You compare groups at a glance: which has a higher median, which a bigger spread, where the unusual values are. In the example Friday has a bill of 42 and Sunday one of 60, far from the rest — these are the dots.<p><b>How to read it:</b> the line close to one edge of the box and a longer whisker on the other side = a tail (skewed data) — compare medians, not means. A dot is a candidate for an outlier, not a verdict — look at that row (an error? a separate group? true?). Boxes of two groups that do not overlap = the groups clearly differ (confirm with a test). A box does not show humps nor the number of people in the group — with small groups put the points on top.</p>",
  "opis": "<ul><li><code>data</code>, <code>x</code> — groups, <code>y</code> — numbers; <code>hue=</code>; <code>order=</code></li><li><code>showfliers=False</code> — no dots</li><li><code>whis=</code> — whisker reach (1.5 × IQR by default)</li><li><code>showmeans=True</code> — a mean marker</li><li><code>ax=</code> — which plot to draw on (e.g. from <code>plt.subplots</code>)</li><li><b>in plain matplotlib:</b> <code>ax.boxplot(lists, vert=False, widths=0.5)</code> — <code>vert=False</code> horizontally, <code>widths</code> — box width</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "outlier dots"
    },
    {
     "etykieta": "whisker length"
    },
    {
     "etykieta": "split by colour (meal)"
    },
    {
     "etykieta": "legend",
     "opcje": [
      [
       "auto (default)"
      ]
     ]
    },
    {
     "etykieta": "sort by median"
    },
    {
     "etykieta": "show the mean (▲)"
    },
    {
     "etykieta": "put points on top"
    },
    {
     "etykieta": "log scale"
    }
   ],
   "dane": "_k = rachunki['kwota']\n_q1, _q3 = _k.quantile([0.25, 0.75])\n_gr = _q3 + 1.5 * (_q3 - _q1)\n_od = int((rachunki.groupby('dzien')['kwota'].transform(lambda s: s > s.quantile(0.75) + 1.5 * (s.quantile(0.75) - s.quantile(0.25)))).sum())\n_o = f'Line = median, box = the middle 50% of bills, whiskers up to 1.5 × IQR; the dots ({_od}) are outlier bills.'\nif '{F}' == 'False': _o = f'<span class=\"zle\">The outlier bills ({_od}) disappeared</span> — showfliers=False hides the dots; the data is there, you just cannot see it.'\nelif '{W}' == '(0, 100)': _o = '<span class=\"zle\">No dots</span> — whis=(0, 100) pulls the whiskers to the min and max; \"outliers\" are no longer visible.'\nelif '''{PKT}''': _o = 'The dots on the boxes show how much data there is — a box from 5 and from 500 bills looks the same, only the points give it away.'\n_rys = {'opis': _o}\n# p2: legend\nif '''{LEG}''' and '''{HUE}''' and '{F}' != 'False' and '{W}' != '(0, 100)': _o = '<span class=\"zle\">Two box colours, and you cannot tell which one is lunch</span> — <code>legend=False</code> hides the legend, although <code>hue=\"pora\"</code> splits the data by colour. legend=False makes sense when the colour only repeats the x axis.'\nelif '''{LEG}''' and not '''{HUE}''': _o += ' <code>legend=False</code> changes nothing here — without <code>hue</code> there is no legend anyway.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "hidden outliers",
     "uwaga": "<code>showfliers=False</code>: outlier bills disappear from the plot."
    },
    {
     "etykieta": "whiskers to min–max",
     "uwaga": "<code>whis=(0, 100)</code>: the whiskers reach the extreme values, there are no outlier dots."
    },
    {
     "etykieta": "how much data?",
     "uwaga": "The box does not show the count — put points on top (stripplot) to see it."
    },
    {
     "etykieta": "colours without a legend",
     "uwaga": "<code>hue=\"pora\"</code> + <code>legend=False</code>: boxes in two colours, but without a legend you do not know which colour is lunch and which is dinner."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "stripplot (points)"
   ],
   null,
   [
    null,
    "quartile"
   ],
   [
    null,
    "outlier"
   ],
   [
    null,
    "plt.boxplot — whiskers and limits"
   ],
   [
    null,
    "IQR rule in pandas"
   ]
  ]
 },
 "metoda-33-seaborn-wykresy-statystyczne-viz-2": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "napiwek": "tip",
   "pt": "Fri",
   "sob": "Sat",
   "ndz": "Sun",
   "według": "by",
   "dnia": "day",
   "Rozkład": "Bill",
   "kwot": "amounts"
  },
  "regula": "sns.violinplot is a box and a smooth distribution shape in one: the width of the \"violin\" says how many values are at a given height — you see humps that a boxplot will not show.",
  "opis": "<ul><li><code>data</code>, <code>x</code>, <code>y</code></li><li><code>inner=</code> — what goes inside: <code>\"box\"</code>, <code>\"quartile\"</code>, <code>\"point\"</code>, <code>\"stick\"</code></li><li><code>hue=</code> + <code>split=True</code> — two halves</li><li><code>cut=0</code> — no going beyond the data; the width does not tell the group size</li><li><code>ax=</code> — which plot to draw on (e.g. from <code>plt.subplots</code>)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "split",
     "opcje": [
      [
       "(no hue)"
      ],
      [
       "hue (side by side)"
      ]
     ]
    },
    {
     "etykieta": "cut at min/max"
    }
   ],
   "dane": "from matplotlib.collections import PolyCollection\n_ys = np.concatenate([p.vertices[:, 1] for c in ax.collections if isinstance(c, PolyCollection) for p in c.get_paths()])\n_lo = _ys.min()\n_o = f'Violin width = how many bills have a given amount; the smallest bill is {rachunki[\"kwota\"].min():.1f}.'\nif 'split' in '''{HUE}''' and _lo >= 0: _o = 'split=True: the left half is lunch, the right one dinner — two distributions side by side in one violin.'\nelif _lo < 0: _o = f'<span class=\"zle\">The violin goes down to {_lo:.0f}</span> — the smoothed curve spills beyond the data. <code>cut=0</code> cuts it at the min and max.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "below zero",
     "uwaga": "Without <code>cut=0</code> the violins reach below 0, although there are no such bills."
    },
    {
     "uwaga": "<code>hue + split=True</code>: two halves in one violin — a comparison of meals on each day."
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
 "metoda-33-seaborn-wykresy-statystyczne-viz-5": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "napiwek": "tip",
   "pt": "Fri",
   "sob": "Sat",
   "ndz": "Sun",
   "według": "by",
   "dnia": "day",
   "kontener": "container",
   "średnia": "overall",
   "ogółem": "avg",
   "Kwota": "Amount"
  },
  "regula": "sns.barplot computes the MEAN of y in each group and puts a bar of that height, with an uncertainty line on top — for comparing group means.",
  "opis": "<ul><li><code>data</code>, <code>x</code>, <code>y</code></li><li><code>estimator=</code> — what to compute (mean by default; <code>\"sum\"</code>, <code>\"median\"</code>)</li><li><code>errorbar=</code> — <code>\"sd\"</code> (spread of the data), <code>(\"ci\", 95)</code> (default — uncertainty of the mean), <code>None</code></li><li><code>hue=</code>, <code>order=</code></li><li><code>ax=</code> — which plot to draw on (e.g. from <code>plt.subplots</code>)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "sort from the largest"
    },
    null,
    null,
    {
     "etykieta": "split by colour (meal)"
    },
    {
     "etykieta": "numbers on bars"
    },
    {
     "etykieta": "overall mean line"
    }
   ],
   "dane": "_g = rachunki.groupby('dzien')['kwota']\n_kr = {'\"sd\"': ' The \"sd\" line shows the spread of bills.', 'None': ' No lines (errorbar=None) — you see only the bar height.'}.get('''{E}''', '')\n_o = 'Bar = the MEAN amount per day: ' + ', '.join(f'{d} {v:.1f}' for d, v in _g.mean().items()) + '.' + _kr\nif 'sum' in '''{EST}''':\n    _o = 'estimator=\"sum\": bar = the SUM of amounts per day (' + ', '.join(f'{d} {v:.0f}' for d, v in _g.sum().items()) + '). Without it barplot always computes the mean — easy to confuse with the sum.'\n    if '''{SR}''': _o += ' <span class=\"zle\">The red line is the mean of ONE bill</span> (' + format(rachunki['kwota'].mean(), '.1f') + ') — next to bars that are sums it lies at the very bottom and there is nothing to compare it with.'\nelif 'ci' in '''{E}''': _o = '<span class=\"zle\">Lines much shorter than with \"sd\"</span> — (\"ci\", 95) is the uncertainty of the MEAN, not the spread of bills. Two different questions: \"how sure is the mean?\" and \"how different are the bills?\".'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "mean, not sum",
     "uwaga": "Without <code>estimator=</code> barplot computes the mean; the sum comes only with <code>estimator=\"sum\"</code>."
    },
    {
     "uwaga": "<code>errorbar=(\"ci\", 95)</code> gives much shorter lines than <code>\"sd\"</code> — it is a different measure."
    }
   ]
  },
  "dalej": [
   [
    null,
    "countplot (count)"
   ],
   [
    null,
    "boxplot (distribution)"
   ],
   null,
   null
  ]
 },
 "metoda-33-seaborn-wykresy-statystyczne-viz-6": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pt": "Fri",
   "sob": "Sat",
   "ndz": "Sun"
  },
  "regula": "sns.stripplot draws EVERY value as a dot in the column of its category, slightly spread sideways — you see all the data, not just a summary.",
  "opis": "<ul><li><code>data</code>, <code>x</code> — category, <code>y</code> — value</li><li><code>jitter=</code> — sideways spread (<code>False</code>, <code>0.1</code>–<code>0.3</code>)</li><li><code>alpha=</code>, <code>size=</code></li><li><code>hue=</code> + <code>dodge=True</code> — groups side by side</li><li><code>ax=</code> — which plot to draw on (e.g. from <code>plt.subplots</code>)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    null
   ],
   "dane": "_j = {J}\n_o = f'Each dot is one bill; jitter={_j} spreads them sideways so they do not cover each other.'\nif _j is False: _o = '<span class=\"zle\">Dots in one vertical line</span> — without jitter bills with a similar amount lie on top of each other; you cannot see where most of them are.'\nelif _j >= 0.4: _o = '<span class=\"zle\">Dots of neighbouring days almost touch</span> — jitter=0.4 spreads by ±0.4, and the days stand 1 apart. Hard to tell which dot belongs to which day.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no jitter",
     "uwaga": "<code>jitter=False</code>: the dots line up in one stroke and cover each other."
    },
    {
     "etykieta": "too much jitter",
     "uwaga": "<code>jitter=0.4</code>: the clouds of neighbouring days merge."
    }
   ]
  },
  "dalej": [
   [
    null,
    "swarmplot (no overlapping)"
   ],
   [
    null,
    "boxplot + points"
   ],
   null,
   null
  ]
 },
 "metoda-seaborn-wiecej-wykresow-2": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "pt": "Fri",
   "sob": "Sat"
  },
  "regula": "sns.swarmplot draws each value as a dot and places the dots side by side so that none overlap — the width of the \"swarm\" shows where most values are.",
  "opis": "<ul><li><code>data</code>, <code>x</code>, <code>y</code></li><li><code>hue=</code> + <code>dodge=True</code> — groups side by side</li><li><code>size=</code> — dot size</li><li>slow and cramped with big data — then stripplot / violinplot</li><li><code>ax=</code> — which plot to draw on (e.g. from <code>plt.subplots</code>)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "bills"
    },
    {
     "etykieta": "split",
     "opcje": [
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "_o = f'{N} bills, each as a dot; the swarm is widest where most amounts are.'\nif '''{HUE}''' == ', hue=\"pora\"': _o = '<span class=\"zle\">Lunch and dinner colours mixed in one swarm</span> — hard to compare the meals. <code>dodge=True</code> puts them side by side.'\nelif 'dodge' in '''{HUE}''': _o = 'dodge=True: lunch and dinner in separate swarms side by side — an easy comparison on each day.'\nelif {N} >= 100: _o = f'With {N} bills the swarm gets wide. With thousands the dots do not fit (seaborn warns that some land on top of each other) — then use stripplot or violinplot.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "hue without dodge",
     "uwaga": "<code>hue=\"pora\"</code> without <code>dodge=True</code> mixes the colours in one swarm."
    },
    {
     "etykieta": "many points",
     "uwaga": "100 bills — the swarm spreads out quickly; with thousands seaborn will not fit the dots."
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
 "lex-viz-k-zaleznosc": {
  "title": "Two variables at once",
  "intro": "<p>Do they go together, how do they change over time, which pairs are related.</p>"
 },
 "metoda-wizualizacja-scatter-i-hue-viz-1": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "napiwek": "tip",
   "pt": "Fri",
   "sob": "Sat",
   "ndz": "Sun",
   "Napiwek": "Tip",
   "a": "vs",
   "rachunku": "paid",
   "napiwku": "tip"
  },
  "regula": "sns.scatterplot puts a dot for each row (x = one number, y = another) — you see whether two features grow together; hue colours the dots by group.",
  "opis": "<ul><li><code>data</code>, <code>x</code>, <code>y</code> — numeric columns</li><li><code>hue=</code> — colour by a column</li><li><code>style=</code> — shape</li><li><code>size=</code> — size by a third number</li><li><code>alpha=</code> — with many points</li><li><code>ax=</code> — which plot to draw on</li></ul>",
  "sens": "<p><b>How to read it:</b> direction of the band (up / down / flat) → thickness (strength) → shape (straight or curved) → single points far away and clusters. Compute the number r only after looking: a U curve gives r = 0, one distant point can knock r down from 0.99 to 0.07. Full list: <code>plt.scatter</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "colour by meal"
    },
    {
     "etykieta": "shape by day"
    },
    {
     "etykieta": "size by amount"
    },
    {
     "etykieta": "trend line"
    },
    {
     "etykieta": "\"15%\" line"
    }
   ],
   "dane": "_r = rachunki['kwota'].corr(rachunki['napiwek'])\n_o = f'Each dot is one bill; the band goes up — the tip grows with the amount (correlation {_r:.2f}).'\n_ile = sum(bool(x) for x in ['''{HUE}''', '''{STY}''', '''{SIZE}'''])\nif _ile == 3: _o = '<span class=\"zle\">Colour, shape and size at once</span> — three encodings on 120 dots: the legend grows and the plot cannot be read. Pick one (usually hue).'\nelif '''{TR}''': _o = f'The trend line confirms the band (correlation {_r:.2f}). <span class=\"zle\">It is an association, not the cause</span> — here the tip is simply computed as percentage of the amount; in other data both numbers may be driven by third one (weather, day).'\nelif '''{SIZE}''': _o = '<span class=\"zle\">The dot size repeats the X axis</span> — size=\"kwota\" shows the same thing as the horizontal position for the second time. Size makes sense for THIRD number.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "everything at once",
     "uwaga": "hue + style + size: too many encodings — the plot is unreadable."
    },
    {
     "etykieta": "size = X axis",
     "uwaga": "<code>size=\"kwota\"</code> with x=\"kwota\" duplicates the information."
    },
    {
     "etykieta": "association ≠ cause",
     "uwaga": "The trend line shows an association; it does not say what the cause is."
    }
   ]
  },
  "dalej": [
   [
    null,
    "regplot (trend)"
   ],
   null,
   [
    null,
    "hexbin (thousands of points)"
   ],
   null,
   [
    null,
    "correlation"
   ],
   [
    null,
    "too many points (overplotting)"
   ]
  ]
 },
 "metoda-33-seaborn-wykresy-statystyczne-viz-3": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "napiwek": "tip",
   "pt": "Fri",
   "sob": "Sat",
   "ndz": "Sun",
   "losowe": "noise",
   "Napiwek": "Tip",
   "a": "vs",
   "linia": "trend",
   "trendu": "line"
  },
  "regula": "sns.regplot draws the dots and fits a trend line to them by itself, with an uncertainty band — you see the mean growth of y when x grows by 1.",
  "opis": "<ul><li><code>data</code>, <code>x</code>, <code>y</code></li><li><code>ci=</code> — uncertainty band (95, <code>None</code> — none)</li><li><code>order=2</code> — a curve</li><li><code>scatter_kws=</code>, <code>line_kws=</code> — style of the dots and the line</li><li>no <code>hue</code> (groups: <code>sns.lmplot</code>)</li><li><code>ax=</code> — which plot to draw on</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "noise (unrelated)"
      ]
     ]
    },
    {
     "opcje": [
      [
       "(none)"
      ]
     ]
    },
    {
     "etykieta": "ci (band)"
    },
    {
     "etykieta": "order (degree)"
    },
    {
     "etykieta": "style of points and line"
    }
   ],
   "dane": "_T = {'hue': 'regplot has no <code>hue</code> — separate lines for groups are drawn by <code>sns.lmplot(…, hue=\"pora\")</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _a, _b = np.polyfit(rachunki['kwota'], rachunki['{Y}'], 1)\n    _r = rachunki['kwota'].corr(rachunki['{Y}'])\n    _o = f'The line: tip ≈ {_a:.3f} · amount + {_b:.2f} — every 10 of the bill adds {10 * _a:.2f} of tip (mean effect). Band = uncertainty of the line.'\n    if '{Y}' == 'losowe': _o = f'<span class=\"zle\">The line was drawn anyway</span> — through an unrelated cloud (correlation {_r:.2f}); regplot always fits the line. The line alone does not prove any relation.'\n    elif '{O}' == '2': _o = 'order=2: the curve instead of the straight line. With almost linear data it hardly differs — do not add degrees without need.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "line through the cloud",
     "uwaga": "For a column unrelated to the amount regplot draws a line anyway."
    },
    {
     "etykieta": "hue in regplot",
     "uwaga": "<code>regplot(…, hue=\"pora\")</code> → <code>TypeError</code>; for groups there is <code>lmplot</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "np.polyfit (numbers of the line)"
   ],
   null,
   [
    null,
    "regression"
   ]
  ]
 },
 "metoda-wizualizacja-lineplot-viz-1": {
  "_nazwy": {
   "dni": "days",
   "sprzedaz": "sales",
   "dzien": "day",
   "sklep": "shop",
   "kwota": "amount",
   "srednia7": "mean7",
   "średnia": "mean",
   "Sprzedaż": "Daily",
   "dzienna": "sales"
  },
  "regula": "sns.lineplot joins points with a line in the order of the X axis (usually time) — you see the trend: rising, falling or repeating seasonally.",
  "opis": "<ul><li><code>data</code>, <code>x</code> (time), <code>y</code></li><li><code>hue=</code> — a separate line per group; <code>marker=\"o\"</code></li><li><code>errorbar=None</code> — no band (when there are several rows for the same x); it sorts by x by itself (<code>sort=True</code>)</li><li><code>ax=</code> — which plot to draw on</li></ul>",
  "sens": "<p><b>How to read it:</b> a day-by-day line always jumps — that is noise and seasonality (weekends). Read the trend from a smoothed line: a moving average with a window equal to the cycle (7 days for a week, 12 months for a year) eats the seasonal jumps (sales: 117.9 → 132.6 → 143.4 per day). A moving average lags by about half a window.</p><p>Watch the last period: the sum for a week that has only 3 days so far (445 versus about 1000 in full weeks) looks like a drop, although daily sales are the highest (148.3). Before you announce a drop, check the number of days — <code>resample(\"W\").agg([\"sum\", \"count\"])</code> — or compute the mean per day.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "a separate line per shop"
    },
    {
     "etykieta": "points"
    },
    {
     "etykieta": "7-day moving average"
    },
    {
     "etykieta": "rotate dates"
    }
   ],
   "dane": "_o = 'A separate line for each shop — both grow, A faster.'\nif not '''{HUE}''': _o = '<span class=\"zle\">One line with a light band</span> — each day has 2 rows (shop A and B), so seaborn draws their MEAN and an uncertainty band. It is not an error, but it is easy to think it is one shop. Separate lines: <code>hue=\"sklep\"</code>.'\nelif '''{ROL}''': _o = '<span class=\"zle\">The moving average starts only from the 7th day</span> — rolling(7) needs 7 values; the first 6 values are NaN and there is no line there.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "mean instead of shops",
     "uwaga": "Without <code>hue</code> two shops from the same day are averaged into one line with a band."
    },
    {
     "etykieta": "rolling(7) from day 7",
     "uwaga": "A 7-day moving average has no value for the first 6 days."
    }
   ]
  },
  "dalej": [
   [
    null,
    "ax.plot (does not sort)"
   ],
   null,
   [
    null,
    "LAG (change)"
   ],
   [
    null,
    "line plot"
   ],
   [
    null,
    "moving average"
   ],
   [
    null,
    "pct_change (growth rate)"
   ]
  ]
 },
 "metoda-33-seaborn-wykresy-statystyczne-viz-4": {
  "_nazwy": {
   "kwota": "amount",
   "osoby": "people",
   "napiwek": "tip",
   "czas": "time",
   "korelacja": "correlation",
   "dzien": "day",
   "pt": "Fri"
  },
  "nazwa": "sns.heatmap(matrix, annot=True)",
  "regula": "sns.heatmap turns a table of numbers into coloured cells — most often a correlation matrix: you see at once which columns go together (strong colour) and which do not (pale).",
  "opis": "<ul><li><b>1st argument</b> — a 2D table (e.g. <code>df.corr()</code>, <code>pivot_table</code>)</li><li><code>annot=True</code>, <code>fmt=\".2f\"</code> — numbers in the cells; <code>cmap=</code></li><li><code>center=0, vmin=-1, vmax=1</code> — a fixed scale for correlation</li><li><code>mask=</code> — hiding one half</li><li><code>square=True</code>, <code>linewidths=</code></li><li><code>ax=</code> — which plot to draw on</li><li><code>xticklabels=</code> / <code>yticklabels=</code> — your own column and row labels (or <code>False</code> — no labels)</li><li><code>cbar_kws={\"label\": \"correlation\"}</code> — label and settings of the colour bar (<code>cbar=False</code> — no bar)</li></ul>",
  "sens": "<p><b>How to read</b> a correlation heatmap: the diagonal is always 1 (a column with itself) — skip it; the table is a mirror, so read one triangle. In the target row (e.g. price) you look for features that go together with it (area–price 0.96). A pair of features with |r| &gt; 0.9 is almost a copy (area and area from the listing ≈ 1.00) — keep one or check VIF. Read the numbers (<code>annot=True</code>), not just the colour; a cell close to white does not mean \"no relation\", because r sees only straight-line relations — look at a scatter.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "numbers in cells"
    },
    {
     "etykieta": "palette"
    },
    {
     "etykieta": "scale",
     "opcje": [
      null,
      [
       "(none)"
      ]
     ]
    },
    {
     "etykieta": "hide the upper triangle"
    },
    {
     "etykieta": "square cells"
    },
    {
     "etykieta": "lines between cells"
    },
    {
     "etykieta": "text column in r",
     "opcje": [
      [
       "(none)"
      ]
     ]
    },
    {
     "etykieta": "axis labels"
    },
    {
     "etykieta": "colour bar"
    }
   ],
   "dane": "_T = {'could not convert string': 'the frame has a text column, and correlation is computed only from numbers. <code>r.corr(numeric_only=True)</code> or choosing the columns helps.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _k = korelacja.where(~np.eye(len(korelacja), dtype=bool)).abs().stack()\n    _p = _k.idxmax()\n    _o = f'The strongest pair: {_p[0]} – {_p[1]} ({korelacja.loc[_p]:.2f}). The diagonal is always 1.00 (a column with itself) — skip it.'\n    if not '''{CE}''': _o = '<span class=\"zle\">Colours fitted to the data, not to the −1…1 scale</span> — a weak correlation can look strong. A fixed scale: <code>center=0, vmin=-1, vmax=1</code>.'\n    elif '{C}' == 'viridis': _o = '<span class=\"zle\">viridis has no \"middle\"</span> — negative and positive correlations get colours from one scale. For correlation use a two-colour palette: <code>RdBu_r</code>, <code>coolwarm</code>.'\n    _rys = {'opis': _o}\n# p2: cbar_kws\n_cb = '''{CB}'''\nif not _blad:\n    if 'label' in _cb: _rys['opis'] += ' <code>cbar_kws={\"label\": \"korelacja r\"}</code> — a label by the colour bar: you know what the colours mean.'\n    elif 'shrink' in _cb: _rys['opis'] += ' <code>cbar_kws={\"shrink\": 0.6}</code> — the colour bar at 60% of the height (nicer with <code>square=True</code>).'\n    elif 'cbar=False' in _cb: _rys['opis'] += ' <code>cbar=False</code> — no colour bar: ' + ('the numbers in the cells (annot) are enough.' if '{A}' == 'True' else '<span class=\"zle\">without numbers and without the bar the values cannot be read</span>.')",
   "pulapki": [
    {
     "etykieta": "no fixed scale",
     "uwaga": "Without <code>center=0, vmin=-1, vmax=1</code> the colours scale to the data — 0.3 can look \"strong\"."
    },
    {
     "etykieta": "text in the frame",
     "uwaga": "A text column → <code>ValueError: could not convert string to float</code> in <code>.corr()</code>."
    },
    {
     "etykieta": "palette without a middle",
     "uwaga": "<code>cmap=\"viridis\"</code> for correlation — no distinction between pluses and minuses."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "pivot_table → heatmap"
   ],
   [
    null,
    "correlation"
   ],
   [
    null,
    "removing copy features"
   ],
   [
    null,
    "scatter — how to read it"
   ],
   [
    null,
    "which palette to choose"
   ]
  ]
 },
 "lex-viz-k-wiele": {
  "title": "Grids of plots with one function",
  "intro": "<p><code>col=</code> / <code>row=</code> spreads the same plot over subgroups with a shared scale.</p>"
 },
 "metoda-33-seaborn-wykresy-statystyczne-viz-7": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "napiwek": "tip",
   "pt": "Fri",
   "sob": "Sat",
   "ndz": "Sun",
   "Kwota": "Amount",
   "wg": "by",
   "dnia": "day",
   "i": "and",
   "pory": "meal"
  },
  "regula": "sns.catplot draws a category × number plot (box, bar, violin, strip…) in several panels at once — a separate panel for each value of the col / row column.",
  "opis": "<ul><li><code>data</code>, <code>x</code>, <code>y</code></li><li><code>kind=</code> — <code>\"strip\"</code> (default), <code>\"box\"</code>, <code>\"violin\"</code>, <code>\"bar\"</code>, <code>\"point\"</code>, <code>\"count\"</code></li><li><code>col=</code> / <code>row=</code> — panels</li><li><code>height=</code>, <code>aspect=</code> — panel size; no <code>ax=</code> (it creates its own figure); returns a grid <code>g</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "title"
    }
   ],
   "dane": "_T = {'set_title': 'catplot returns a grid (FacetGrid), not one plot — the title of the whole: <code>g.figure.suptitle(…)</code>, panel titles: <code>g.set_titles(…)</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _t = [a.get_title() for a in g.axes.flat]\n    _o = 'Panels: ' + ' | '.join(_t) + f' — kind=\"{K}\" in each, a shared Y axis.'\n    if '''{T}'''.startswith('plt.title'): _o = '<span class=\"zle\">The label of the right panel (\"' + 'pora = kolacja' + '\") disappeared</span> — plt.title writes on the LAST panel and replaces its title. The title of the whole: <code>g.figure.suptitle</code>.'\n    elif '{K}' == 'bar': _o = 'kind=\"bar\": the bars are MEAN amounts (like barplot), not sums nor numbers of bills.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "plt.title on a grid",
     "uwaga": "<code>plt.title</code> replaces the title of the last panel instead of giving a title to the whole."
    },
    {
     "uwaga": "<code>g.set_title</code> → <code>AttributeError</code>: the grid has <code>set_titles</code> and <code>figure.suptitle</code>."
    },
    {
     "etykieta": "bar = mean",
     "uwaga": "<code>kind=\"bar\"</code> shows means, not sums."
    }
   ]
  },
  "dalej": [
   [
    null,
    "boxplot (one plot)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-seaborn-wiecej-wykresow-5": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "napiwek": "tip",
   "napiwki": "tips",
   "dwa": "twice",
   "razy": "the",
   "wyższe": "size"
  },
  "regula": "sns.relplot draws the relation of two numbers (dots or a line) in several panels at once — one for each value of col / row.",
  "opis": "<ul><li><code>data</code>, <code>x</code>, <code>y</code></li><li><code>kind=\"scatter\"</code> (default) / <code>\"line\"</code></li><li><code>col=</code>, <code>row=</code>, <code>hue=</code></li><li><code>height=</code>, <code>aspect=</code></li><li><code>facet_kws={\"sharey\": False}</code> — separate scales; no <code>ax=</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "Y axis",
     "opcje": [
      [
       "shared (default)"
      ]
     ]
    },
    null
   ],
   "dane": "_T = {'not recognized': 'relplot knows only <code>kind=\"scatter\"</code> and <code>\"line\"</code>. Bars for categories are drawn by <code>sns.catplot(kind=\"bar\")</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'A shared Y axis: you see at once that at dinner the tips are 2× higher (the line of dots is steep).'\n    if '''{SH}''': _o = '<span class=\"zle\">Both panels look the same</span> — with sharey=False each has its own Y scale, so the 2× higher tips at dinner \"disappear\". For comparisons keep the shared axis.'\n    elif '{K}' == 'line': _o = '<span class=\"zle\">A jagged line</span> — kind=\"line\" joins the points in order of the amount; here each bill is a separate customer, not time. A line makes sense for data over time.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "own scales",
     "uwaga": "<code>facet_kws={\"sharey\": False}</code> — the panels look the same, although at dinner the tips are twice as high."
    },
    {
     "uwaga": "relplot has no bars → <code>ValueError: Plot kind bar not recognized</code>."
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
 "metoda-seaborn-wiecej-wykresow-4": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "napiwek": "tip",
   "pt": "Fri",
   "sob": "Sat",
   "ndz": "Sun"
  },
  "regula": "sns.FacetGrid splits the data into subgroups (col / row) and in each panel of the grid draws the same plot you give in .map().",
  "opis": "<ul><li><code>col=</code>, <code>row=</code> — columns that split into panels; <code>hue=</code></li><li><code>height=</code>, <code>aspect=</code></li><li><code>sharex</code> / <code>sharey</code> (shared by default)</li><li><code>.map(function, \"column\", **options)</code> — what to draw in each panel; for ready types <code>relplot</code> / <code>catplot</code> are handier</li><li><code>.map_dataframe(function, x=\"column\", …)</code> — like <code>.map</code>, but the function gets a piece of the FRAME and column names, so seaborn functions fit it: <code>g.map_dataframe(sns.histplot, x=\"kwota\")</code></li></ul><ul><li>After <code>map</code>: <code>g.set_axis_labels(\"x\", \"y\")</code> — axis labels in all panels</li><li><code>g.set_titles(col_template=\"{col_name}\")</code> — panel titles (<code>row_template</code> for rows, <code>margin_titles=True</code> in FacetGrid — row titles on the side)</li><li><code>g.map_dataframe(function, x=\"col\", y=\"col\")</code> — when the function wants column names and <code>data=</code> (e.g. sns.scatterplot with hue); <code>g.add_legend()</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "intervals",
     "opcje": [
      null,
      [
       "(separate in each panel)"
      ]
     ]
    },
    {
     "etykieta": "panels in columns"
    },
    {
     "etykieta": "panels in rows"
    },
    {
     "etykieta": "X axis",
     "opcje": [
      [
       "shared (default)"
      ]
     ]
    },
    {
     "etykieta": "panel height"
    },
    {
     "etykieta": "panel proportions",
     "opcje": [
      [
       "1 (default)"
      ]
     ]
    },
    {
     "etykieta": "panel titles"
    }
   ],
   "dane": "_sz = [round(a.patches[0].get_width(), 1) for a in g.axes.flat]\n_ls = [len(a.patches) for a in g.axes.flat]\n_o = f'The same intervals in both panels ({_ls[0]} bars each, {_sz[0]} wide) — the bars can be compared.'\nif not '''{BR}''': _o = f'<span class=\"zle\">The panels have different intervals: {_ls[0]} bars of {_sz[0]} and {_ls[1]} of {_sz[1]}</span> — histplot computes the intervals separately in each panel, so the heights are not comparable. Shared ones: <code>binrange=…</code> and <code>bins=…</code>.'\nif '''{SX}''': _o = '<span class=\"zle\">Each panel has its own X axis</span> — the same amounts stand in different places; comparing the panels by eye is misleading.'\n_rys = {'opis': _o}\n# p2: row / aspect / szablony tytułów\n_rw, _tt = '''{RW}''', '''{TT}'''\n_tyt = [a.get_title() for a in g.axes.flat]\n_dop = ''\nif _rw and '{COL}' == '\"dzien\"': _dop = ' <span class=\"zle\">row and col are the same column</span> — a 3 × 3 grid, with empty panels off the diagonal (Friday is never Saturday).'\nelif _rw:\n    _o = _o.replace('in both panels', 'in all panels')\n    _dop = f' <code>row=\"dzien\"</code> — a {g.axes.shape[0]} × {g.axes.shape[1]} grid: rows are days, columns are meals.' + (' <code>margin_titles=True</code> — the row name stands on the right, at the side of the grid, and only the column name stays above the panel (shorter titles).' if 'margin' in _rw else ' Without margin_titles each panel has a long title \"dzien = … | pora = …\".')\nif _tt: _dop += ' <code>set_titles(col_template=\"{col_name}\")</code> — just the value in the title (\"' + _tyt[0] + '\") instead of \"pora = …\"; seaborn fills in <code>{col_name}</code>, <code>{row_name}</code> by itself.'\nif '''{AS}''': _dop += f' <code>aspect=1.6</code> — the panel is 1.6 times wider than high (width = height × aspect = {float({H}) * 1.6:g} inches).'\n_rys = {'opis': _o + _dop, 'porownaj': {'panels': len(_tyt)}}",
   "pulapki": [
    {
     "etykieta": "different intervals",
     "uwaga": "Without a shared <code>binrange</code> and <code>bins</code> the panels have bars of different widths."
    },
    {
     "etykieta": "separate X axes",
     "uwaga": "<code>sharex=False</code> — the same amounts in different places of the panels."
    },
    {
     "uwaga": "<code>row=\"dzien\"</code> with <code>col=\"dzien\"</code>: a 3 × 3 grid, 6 panels of which are empty — the same column in rows and columns does not split the data into new groups."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "plt.subplots (grid by hand)"
   ],
   null,
   [
    null,
    "sns.PairGrid — a column × column grid"
   ]
  ]
 },
 "metoda-seaborn-wiecej-wykresow-3": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "dzien": "day",
   "pora": "meal",
   "obiad": "lunch",
   "kolacja": "dinner",
   "napiwek": "tip",
   "pt": "Fri",
   "sob": "Sat",
   "ndz": "Sun",
   "osoby": "people"
  },
  "regula": "sns.pairplot draws a grid: each numeric column against each other (dots), and on the diagonal the distribution of each — an overview of relations with one command.",
  "opis": "<ul><li>1st — a frame (it takes the numeric columns)</li><li><code>hue=</code> — colour by category</li><li><code>vars=[…]</code> — chosen columns</li><li><code>corner=True</code> — only the lower triangle</li><li><code>kind=\"reg\"</code> — with a trend line</li><li><code>height=</code></li><li>it creates its own figure</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "columns"
    },
    {
     "opcje": [
      null,
      [
       "(none)"
      ]
     ]
    },
    {
     "opcje": [
      [
       "(full)"
      ]
     ]
    }
   ],
   "dane": "_n = g.axes.shape[0]\n_o = f'A {_n} × {_n} grid (cells: {_n * _n}); above and below the diagonal the same pairs (a mirror).'\nif not '''{H}''': _o = f'<span class=\"zle\">The column <code>pora</code> disappeared</span> — pairplot takes only numeric columns; it silently skips text. You can show a category only as <code>hue=</code>.'\nelif '''{C}''': _o = f'corner=True: only the lower triangle stays — no mirror repeats ({_n * (_n + 1) // 2} cells instead of {_n * _n}).'\nelif _n >= 3: _o = f'<span class=\"zle\">{_n} numeric columns = {_n * _n} cells</span> — the number of plots grows like a square (10 columns = 100). Choose columns or <code>vars=[…]</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "text without hue",
     "uwaga": "Without <code>hue=\"pora\"</code> the text column silently disappears from the grid."
    },
    {
     "etykieta": "square of cells",
     "uwaga": "3 numeric columns = 9 cells; 10 columns = 100."
    }
   ]
  },
  "dalej": [
   [
    null,
    "correlation heatmap"
   ],
   null,
   [
    null,
    "histplot (diagonal)"
   ],
   null,
   null,
   [
    null,
    "sns.PairGrid — each part separately"
   ]
  ]
 },
 "metoda-viz-pairgrid": {
  "_nazwy": {
   "dziob": "beak",
   "masa": "mass",
   "gatunek": "species",
   "hue_kol": "hue_col"
  },
  "regula": "sns.PairGrid(df) is an empty \"every column with every column\" grid that you fill separately: map_diag — the diagonal (distribution of one column), map_lower — below it, map_upper — above it. pairplot does the same in one go, but with less control.",
  "sens": "Each cell is a pair of numeric columns (text columns are skipped, unless they go to <code>hue</code>). A typical layout: diagonal — a histogram or KDE (distribution), bottom — points (relation), top — a 2D KDE or the correlation number. The setting <code>vars=[\"a\", \"b\"]</code> narrows the grid to the chosen columns. The setting <code>corner=True</code> keeps only the lower triangle (the top repeats the bottom). After the grid: <code>g.set(xlim=…)</code>, <code>g.add_legend()</code>, <code>g.figure.suptitle(…)</code>.",
  "opis": "<p><code>g = sns.PairGrid(df, hue=, vars=, corner=)</code>; <code>g.map_diag(function)</code>, <code>g.map_lower(function)</code>, <code>g.map_upper(function)</code>, <code>g.map_offdiag(function)</code> (bottom and top at once), <code>g.map(function)</code> (everywhere); <code>g.add_legend()</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "colour by group"
    },
    {
     "etykieta": "columns in the grid",
     "opcje": [
      [
       "(all numeric)"
      ]
     ]
    },
    {
     "etykieta": "diagonal",
     "opcje": [
      null,
      [
       "scatter everywhere (g.map)"
      ]
     ]
    },
    {
     "etykieta": "legend",
     "opcje": [
      null,
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "_leg = g.legend is not None\n_o = 'A 2 × 2 grid: diagonal — distribution of beak length and mass, off it — the relation. Two species clearly apart.' if '{D}' == 'hist' else 'A 2 × 2 grid of points only.'\nif hue_kol is None: _o = '<span class=\"zle\">Groups merged</span> — without hue two species form one two-humped histogram.'\nif '{D}' == 'scatter': _o += ' <span class=\"zle\">Lines on the diagonal</span> — a column against itself is a straight line, with no information about the distribution.'\nif hue_kol is not None and not _leg: _o += ' <span class=\"zle\">No legend</span> — colours without a description.'\n_rys = {'opis': _o, 'porownaj': {'legend': 'yes' if _leg else 'no', 'colour groups': 2 if hue_kol is not None else 1}}\n# p2: vars\n_v = '''{V}'''\nif '\"masa\", \"dziob\"' in _v: _o += ' <code>vars=[\"masa\", \"dziob\"]</code> — the order from the list: <code>masa</code> in the first row and column (by default the order of the frame columns).'\nelif _v: _o += ' <code>vars=[\"dziob\"]</code> — one column = a 1 × 1 grid: only the diagonal is left.'\n_rys['opis'] = _o\n_rys['porownaj']['panels'] = int(g.axes.size)",
   "pulapki": [
    {
     "etykieta": "no add_legend",
     "uwaga": "The species colours are there, but you do not know which is which. PairGrid (unlike pairplot) does not add a legend by itself — g.add_legend()."
    },
    {
     "etykieta": "no hue",
     "uwaga": "Without splitting into species the diagonal shows two humps merged into one histogram, and the point clouds mix — the groups disappear from the picture."
    },
    {
     "etykieta": "scatter on the diagonal too",
     "uwaga": "g.map(sns.scatterplot) draws the same thing everywhere — on the diagonal a column against itself gives a straight line that says nothing about the distribution."
    }
   ]
  },
  "dalej": [
   [
    null,
    "sns.pairplot — the ready version"
   ],
   [
    null,
    "sns.FacetGrid — a grid by categories"
   ],
   null,
   [
    null,
    "sns.kdeplot (for the top of the grid)"
   ],
   [
    null,
    "correlation"
   ]
  ]
 },
 "metoda-viz-scatter-matrix": {
  "_nazwy": {
   "rachunki": "bills",
   "kwota": "amount",
   "osoby": "people",
   "dzien": "day",
   "napiwek": "tip",
   "pt": "Fri",
   "sob": "Sat",
   "osie": "axs"
  },
  "regula": "pd.plotting.scatter_matrix(df) draws a grid of scatter plots: each numeric column against each other, with histograms on the diagonal — a first look at the relations between features, straight from pandas.",
  "opis": "<p>1st — a frame (it takes only numeric columns); <code>figsize=</code> — size of the whole grid; <code>diagonal=\"hist\"</code> (default) or <code>\"kde\"</code> — what goes on the diagonal; <code>alpha=</code> — transparency of the points. There is no colour by category — for that use <code>sns.pairplot(hue=…)</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "columns"
    },
    {
     "etykieta": "diagonal"
    }
   ],
   "dane": "_n = osie.shape[0]\nif 'dzien' in '''{K}''': _o = f'<span class=\"zle\">The column <code>dzien</code> disappeared</span> — a {_n} × {_n} grid of numbers only; text skipped without a word.'\nelif _n >= 3: _o = f'{_n} columns = <span class=\"zle\">{_n * _n} cells</span> — the number of plots grows like a square.'\nelse: _o = f'A {_n} × {_n} grid: the tip grows together with the amount (a band of points going up); on the diagonal the distribution of each column ({\"histogram\" if \"{D}\" == \"hist\" else \"smooth kde curve\"}).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "text disappears",
     "uwaga": "The column <code>dzien</code> (text) does not appear in the grid — scatter_matrix takes only numbers and skips the rest WITHOUT a warning. Colour by category comes only with <code>sns.pairplot(hue=…)</code>."
    },
    {
     "etykieta": "square of cells",
     "uwaga": "3 numeric columns = 9 cells; 10 columns = 100 tiny plots. Choose the columns you really compare."
    }
   ]
  },
  "dalej": [
   [
    null,
    "sns.pairplot (with hue colour)"
   ],
   [
    null,
    ".corr() (as numbers)"
   ],
   [
    null,
    "correlation heatmap"
   ],
   null
  ]
 },
 "metoda-seaborn-wiecej-wykresow-1": {
  "_nazwy": {
   "wraca": "returns",
   "do": "to",
   "stylu": "the",
   "strony": "page_style",
   "dzien": "day",
   "ile": "count",
   "pon": "Mon",
   "wt": "Tue",
   "śr": "Wed",
   "Sprzedaż": "Sales",
   "każdy": "each",
   "słupek": "bar",
   "bierze": "takes",
   "kolejny": "next",
   "kolor": "colour",
   "z": "from",
   "palety": "cycle"
  },
  "regula": "sns.set_theme sets one look (background, grid, colours, text size) for ALL the following plots — also those from plain matplotlib.",
  "sens": "You call it once, at the start of the notebook. Watch out: it also changes plots that were meant to look different — everything after it gets this style.",
  "opis": "<ul><li><code>style=</code> — <code>\"whitegrid\"</code>, <code>\"darkgrid\"</code>, <code>\"white\"</code>, <code>\"ticks\"</code></li><li><code>context=</code> — <code>\"paper\"</code>, <code>\"notebook\"</code>, <code>\"talk\"</code>, <code>\"poster\"</code> (text size)</li><li><code>palette=</code> — colours</li><li>it works until the end of the session — going back: <code>sns.set_theme()</code> or <code>plt.rcdefaults()</code>; in this compendium the page starts with <code>style=\"whitegrid\"</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    null
   ],
   "dane": "_o = f'style=\"{S}\" (background and grid), context=\"{C}\" (text size). It works on a plot from plain matplotlib (ax.bar) — set_theme changes the settings globally.'\nif '{C}' in ('talk', 'poster'): _o = f'<span class=\"zle\">The labels overlap</span> — context=\"{C}\" enlarges the fonts for slides, and the page is small. With a big context increase figsize.'\nelif '{S}' in ('white', 'ticks'): _o = f'style=\"{S}\": no grid — cleaner, but the values are harder to read.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "uwaga": "The \"poster\" context enlarges the labels — on a small page the axis labels overlap."
    },
    {
     "etykieta": "no grid",
     "uwaga": "<code>style=\"white\"</code> — without a grid the bar heights are harder to read."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "palettes (cmap)"
   ],
   null,
   null,
   [
    null,
    "colour maps: get_cmap, to_hex"
   ]
  ]
 },
 "metoda-viz-colormap": {
  "_nazwy": {
   "zmiana": "change",
   "granica": "limit",
   "obraz": "image",
   "symetryczne": "symmetric",
   "z": "from",
   "danych": "data"
  },
  "nazwa": "plt.get_cmap(name)  /  to_hex — colour maps",
  "regula": "plt.get_cmap(\"name\") gives a colour map — a function that turns a number from 0 to 1 into a colour.",
  "sens": "<p>Choosing a map is a decision about content: sequential (viridis) for \"little → a lot\", diverging (RdYlGn, coolwarm) for \"below / above zero\", categorical (tab10) for groups with no order. Map names are shared by seaborn and matplotlib (<code>cmap=\"RdYlGn\"</code>, <code>palette=\"viridis\"</code>); the suffix <code>_r</code> reverses the direction (<code>\"RdYlGn_r\"</code> — red for large).</p><p>The colour for a specific value: <code>cmap(0.75)</code> (a number from 0 to 1), and as a code for HTML / a report: <code>matplotlib.colors.to_hex(cmap(0.75))</code>.</p><p>Categorical seaborn palettes: <code>\"deep\"</code> (default), <code>\"muted\"</code>, <code>\"pastel\"</code>, <code>\"dark\"</code>, <code>\"Set1\"</code>, <code>\"husl\"</code> (any number of equally different hues); a list of colours: <code>sns.color_palette(\"Set1\", 5)</code>.</p>",
  "opis": "<ul><li><code>cmap = plt.get_cmap(\"RdYlGn\")</code> (in newer matplotlib also <code>matplotlib.colormaps[\"RdYlGn\"]</code>)</li><li><code>cmap(x)</code> — the RGBA colour for x from 0–1 (a WHOLE number is the number of a colour from the list, not a fraction!)</li><li><code>to_hex(colour)</code> → \"#a50026\"</li><li><b>with a plot:</b> <code>cmap=</code>, <code>vmin=</code>, <code>vmax=</code> (or <code>center=0</code> in sns.heatmap)</li></ul>",
  "inne_kody": [
   {
    "opis": "another example — adds: cmap, get_cmap, to_hex"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "RdYlGn (diverging)"
      ],
      [
       "viridis (sequential)"
      ],
      [
       "tab10 (categorical)"
      ]
     ]
    },
    {
     "etykieta": "limits",
     "opcje": [
      [
       "symmetric (−40, +40)"
      ],
      [
       "from the data (−30, +40)"
      ]
     ]
    }
   ],
   "dane": "_srodek = (vmin + vmax) / 2\n_o = f'The middle of the map at {_srodek:+.0f}% — zero has a neutral colour, drops are red, rises are green.'\nif '{C}' == 'viridis': _o = '<span class=\"zle\">Zero does not stand out</span> — a sequential map only says \"darker = less\", with no split into drop and rise.'\nif '{C}' == 'tab10': _o = '<span class=\"zle\">Colours with no order</span> — a categorical map gives neighbouring numbers unrelated hues.'\nif '{C}' == 'RdYlGn' and _srodek != 0: _o = f'<span class=\"zle\">The middle shifted to {_srodek:+.0f}%</span> — \"no change\" falls at +5%, and 0 is slightly red.'\n_rys = {'opis': _o, 'porownaj': {'middle of the map [%]': round(float(_srodek), 1)}}",
   "pulapki": [
    {
     "etykieta": "sequential on ± data",
     "uwaga": "viridis goes from dark to light — a drop of −30% and a rise of +10% differ only in lightness, and zero does not stand out at all. For ± changes you need a diverging map."
    },
    {
     "etykieta": "categorical on numbers",
     "uwaga": "tab10 is 10 unrelated colours — neighbouring values get completely different hues, and the order \"less → more\" cannot be read."
    },
    {
     "etykieta": "limits from the data (−30, +40)",
     "uwaga": "The middle of the map (yellow) falls at +5%, not at 0 — a slight rise looks like \"no change\", and 0 becomes reddish. With a diverging map use symmetric limits: vmin = −vmax."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "plt.colorbar — colour legend"
   ],
   null,
   [
    null,
    "kinds of palettes"
   ]
  ]
 },
 "metoda-viz-style-use": {
  "_nazwy": {
   "wraca": "returns",
   "do": "to",
   "stylu": "the",
   "strony": "page_style",
   "rysuj": "draw",
   "pon": "Mon",
   "wt": "Tue",
   "śr": "Wed",
   "Sprzedaż": "Sales",
   "tło": "next",
   "następnego": "plot",
   "wykresu": "background"
  },
  "nazwa": "plt.style.use(style)  /  plt.style.context",
  "regula": "plt.style.use(\"name\") changes the look of ALL the following matplotlib plots at once: background, grid, colours and fonts.",
  "sens": "These are ready \"skins\" — you do not have to set every element separately. <code>plt.style.available</code> gives the list of available names. The names of seaborn styles depend on the matplotlib version (old \"seaborn-darkgrid\", new \"seaborn-v0_8-darkgrid\") — when the name does not exist, you get an OSError. Going back to the normal look: <code>plt.style.use(\"default\")</code>.",
  "opis": "<ul><li><b>names:</b> <code>\"ggplot\"</code>, <code>\"bmh\"</code>, <code>\"fivethirtyeight\"</code>, <code>\"grayscale\"</code>, <code>\"dark_background\"</code>, <code>\"default\"</code></li><li><code>plt.style.context(name)</code> — the style only in a <code>with</code> block</li><li><code>plt.rcParams[\"key\"]</code> — a single setting</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "how"
    },
    {
     "etykieta": "style"
    }
   ],
   "dane": "_o = 'The \"{S}\" style only in the with block — the next plot goes back to the normal look (white background).'\nif 'style.use' in \"\"\"{U}\"\"\": _o = '<span class=\"zle\">plt.style.use stays</span> — every next plot in the notebook has the \"{S}\" style (background in the printout below).'\nif '{S}' == 'dark_background': _o += ' Dark background and light labels — in a printout the labels may disappear.'\n_rys = {'opis': _o, 'porownaj': {'style': '{S}', 'stays for next plots': 'yes' if 'style.use' in \"\"\"{U}\"\"\" else 'no'}}",
   "pulapki": [
    {
     "etykieta": "the style stays forever",
     "uwaga": "After <code>plt.style.use</code> EVERY next plot in the notebook has this style. Only for one plot: <code>with plt.style.context(\"ggplot\"):</code>."
    },
    {
     "etykieta": "dark background",
     "uwaga": "dark_background also changes the text colour to white — after <code>savefig</code> on a white page in a report the labels will disappear."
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
 "metoda-sns-load-dataset": {
  "nazwa": "sns.load_dataset(name)",
  "regula": "sns.load_dataset(name) loads a ready, small practice dataset as a normal pandas frame — e.g. \"tips\" (bills and tips) or \"penguins\".",
  "sens": "Handy for learning plots and for quick tests, without looking for a CSV file.",
  "opis": "<ul><li><code>name</code> (first argument) — the dataset name (text); on this page <code>\"tips\"</code>, <code>\"penguins\"</code>, <code>\"flights\"</code>, <code>\"diamonds\"</code> work without the internet</li><li><code>sns.get_dataset_names()</code> — the full list of names (needs the internet)</li><li>It returns a normal DataFrame — then <code>head()</code>, <code>info()</code>, <code>isna().sum()</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "dataset",
     "opcje": [
      null,
      null,
      null,
      [
       "tip (typo)"
      ]
     ]
    },
    {
     "etykieta": "first step"
    }
   ],
   "dane": "_T = {'No such file': 'There is no such dataset — check the name (tips, penguins, flights, diamonds).', 'not one of': 'There is no such dataset — check the name (tips, penguins, flights, diamonds).', 'urlopen': 'There is no such dataset in memory — check the name (tips, penguins, flights, diamonds).', 'URLError': 'There is no such dataset in memory — check the name (tips, penguins, flights, diamonds).', 'HTTP': 'There is no such dataset — check the name (tips, penguins, flights, diamonds).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _b = int(df.isna().sum().sum())\n    if 'isna' in '''{M}''' and _b: _o = f'<span class=\"zle\">{_b} missing values</span> in the \"{Z}\" dataset — they must be handled before calculations (dropna / fillna).'\n    elif 'isna' in '''{M}''': _o = f'The \"{Z}\" dataset has no missing values.'\n    else: _o = f'\"{Z}\": {df.shape[0]} rows, {df.shape[1]} columns: ' + ', '.join(df.columns) + '.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "missing data",
     "uwaga": "penguins has missing values (empty masses, sex). Before you compute a mean or build a model, check <code>isna().sum()</code> — a ready dataset does not mean \"clean\"."
    },
    {
     "etykieta": "typo in the name",
     "uwaga": "The name must be exact: <code>\"tip\"</code> instead of <code>\"tips\"</code> gives an error. Datasets that work on this page without the internet: tips, penguins, flights, diamonds."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "pairplot (first plot)"
   ]
  ]
 },
 "lex-viz-k-pierwszy": {
  "title": "Line, title, axes, grid — 6 lines",
  "intro": "<p>The simplest way, as in the first exercises. The next groups show the same in the <code>ax</code> style (needed with several charts) and more advanced charts.</p>"
 },
 "metoda-viz-plt-plot": {
  "_nazwy": {
   "miesiace": "months",
   "wykonanie": "actual",
   "kolejnosc": "order"
  },
  "nazwa": "plt.plot(x, y) — the simplest chart",
  "regula": "plt.plot draws a line through the points (x, y) — the quickest chart of how something changes over time.",
  "sens": "You add the title, axis labels and grid with further plt.… lines.",
  "opis": "<ul><li><code>x, y</code> — lists of equal length</li><li><code>marker=\"o\"</code> — dots at the points</li><li><code>color=</code>, <code>ls=\"--\"</code>, <code>lw=</code> — colour, style and width of the line</li><li><code>label=</code> + <code>plt.legend()</code> — a description of the line</li><li><code>plt.title</code>, <code>plt.xlabel</code>, <code>plt.ylabel</code>, <code>plt.grid(True)</code></li><li><b>extras in the panel:</b> a second line, <code>plt.fill_between</code>, <code>plt.annotate</code>, <code>plt.xticks(…, rotation=45)</code></li><li><code>linewidth=</code> is the full name of <code>lw</code></li><li><code>drawstyle=\"steps-post\"</code> — a step line (a cumulative distribution, stock that changes in jumps)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data order",
     "opcje": [
      [
       "in order"
      ],
      [
       "shuffled"
      ]
     ]
    },
    {
     "etykieta": "second line (plan)"
    },
    {
     "etykieta": "shade \"above plan\""
    },
    {
     "etykieta": "label the maximum"
    },
    {
     "etykieta": "month names"
    },
    {
     "etykieta": "legend"
    },
    {
     "etykieta": "width (linewidth, markersize)",
     "opcje": [
      [
       "default"
      ]
     ]
    },
    {
     "etykieta": "joining the points",
     "opcje": [
      [
       "diagonally (default)"
      ]
     ]
    }
   ],
   "dane": "_pom = list(miesiace) != sorted(miesiace)\n_o = f'The line joins the points in the order of the list. Best month: {miesiace[wykonanie.argmax()]} ({wykonanie.max()} thousand PLN).'\nif _pom: _o = '<span class=\"zle\">A zigzag going back to the left</span> — plt.plot joins the points in the order of the list and does NOT sort x. Sort the data before drawing (or use <code>sns.lineplot</code>, which sorts by itself).'\nelif '''{PLAN}''' and not '''{LEG}''': _o = '<span class=\"zle\">Two lines, and you cannot tell which is which</span> — <code>label=</code> in plt.plot is only half of it; <code>plt.legend()</code> displays them.'\n_rys = {'opis': _o}\n# p2: linewidth / markersize / drawstyle\n_lw = 3 if 'linewidth=3' in '''{LW}''' else (0.5 if 'linewidth=0.5' in '''{LW}''' else 1.5)\n_ms = 12 if 'markersize=12' in '''{LW}''' else (3 if 'markersize=3' in '''{LW}''' else 6)\nif not _pom:\n    if _lw < 1.5 and '''{PLAN}''': _o = '<span class=\"zle\">The main series is thinner than the background</span> — the actual line has <code>linewidth=0.5</code>, and the grey plan the default 1.5, so the eye goes to the plan first. Highlight what the chart is about: <code>linewidth=2–3</code> for the main series.'\n    elif _lw == 3: _o += ' <code>linewidth=3</code> — a line 2× thicker than the default (1.5), clearly in the foreground.'\n    elif _lw < 1.5: _o += ' <code>linewidth=0.5, markersize=3</code> — a thin line and small dots: good with hundreds of points, with 12 hardly visible.'\n    if _ms == 12: _o += ' <code>markersize=12</code> — big dots (default 6): readable with 12 points, with hundreds they would merge into a blob.'\n    if 'steps' in '''{DS}''': _o += ' <code>drawstyle=\"steps-post\"</code> — steps: the value holds until the next point (the same as <code>plt.step(…, where=\"post\")</code>); for monthly totals it suggests a jump on day 1 of the month.'\n_rys = {'opis': _o, 'porownaj': {'line width actual [pt]': _lw, 'dot size [pt]': _ms}}",
   "pulapki": [
    {
     "etykieta": "shuffled x",
     "uwaga": "Data not in order: the line jumps back and forth — plt.plot does not sort x."
    },
    {
     "etykieta": "two lines without a legend",
     "uwaga": "The second line (plan) without <code>plt.legend()</code> — you cannot tell which line is which."
    },
    {
     "etykieta": "main series thinner than the plan",
     "uwaga": "The actual line with <code>linewidth=0.5</code> next to the grey plan of default width 1.5 — the eye goes to the plan first, although the chart is about the actual values."
    }
   ]
  },
  "dalej": [
   [
    null,
    "plt.scatter (no line)"
   ],
   [
    null,
    "legend"
   ],
   null,
   null,
   [
    null,
    "line chart"
   ]
  ]
 },
 "metoda-viz-plt-figure": {
  "nazwa": "plt.figure(figsize=(width, height))",
  "regula": "plt.figure(figsize=…) takes a new \"sheet\" of a given size — in the plt style you call it BEFORE drawing.",
  "opis": "<p><code>figsize=(width, height)</code> — in inches (1 inch ≈ 2.5 cm); <code>dpi=</code> — pixel density; in the ax style the same is done by <code>fig, ax = plt.subplots(figsize=(8, 3))</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "before drawing"
      ],
      [
       "after drawing"
      ]
     ]
    },
    {
     "etykieta": "width (inches)"
    },
    {
     "etykieta": "height (inches)"
    }
   ],
   "dane": "_o = f'A sheet of {W} × {H} inches; width to height = {round({W} / {H}, 2)} — a wide sheet suits data over time.'\nif '''{P}'''.startswith('plt.plot'): _o = '<span class=\"zle\">An empty picture</span> — plt.figure AFTER drawing does not change the chart size, it only opens a second, empty sheet; the last one is shown. You set the size BEFORE plt.plot.'\nelif {W} >= 20: _o = '<span class=\"zle\">A huge picture</span> — figsize is in INCHES, not centimetres: (20, 3) is about 51 × 8 cm. Typically (6–10, 3–5).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "figure after plot",
     "uwaga": "plt.figure after plt.plot opens a new, empty sheet — the drawn chart stays on the old one."
    },
    {
     "etykieta": "inches, not cm",
     "uwaga": "<code>figsize=(20, 3)</code> meant \"in centimetres\" gives a sheet 20 inches (about 51 cm) wide."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "savefig (dpi)"
   ],
   null,
   null
  ]
 },
 "metoda-viz-plt-bar": {
  "_nazwy": {
   "sklepy": "shops",
   "sprzedaz": "sales",
   "kolory": "colours",
   "slupki": "bars",
   "Leśne": "Forest",
   "Centrum": "Centre",
   "Podgórze": "Foothill",
   "Wzgórza": "Hills",
   "średnia": "mean"
  },
  "nazwa": "plt.bar(categories, values)",
  "regula": "plt.bar draws a bar chart: one bar per category, height = value.",
  "sens": "Best for comparing a few groups (shops, months).",
  "opis": "<ul><li><code>color=</code>, <code>width=</code> (1 = the bars touch), <code>edgecolor=</code></li><li>sort before drawing: <code>sorted(zip(…), key=lambda p: -p[1])</code></li><li>numbers above the bars: <code>plt.bar_label(slupki)</code></li><li>in pandas: <code>df.plot.bar(rot=0)</code> — <code>rot</code> rotates the X axis labels (0 = horizontal)</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "shops"
      ],
      [
       "shop repeated"
      ],
      [
       "years as numbers"
      ]
     ]
    },
    {
     "etykieta": "sort"
    },
    {
     "etykieta": "colour",
     "opcje": [
      [
       "one colour"
      ],
      [
       "highlight the best"
      ]
     ]
    },
    {
     "etykieta": "numbers on bars"
    },
    {
     "etykieta": "mean line"
    },
    {
     "etykieta": "grid"
    }
   ],
   "dane": "_x = [r.get_x() + r.get_width() / 2 for r in slupki.patches]\n_o = ('The bars are sorted from the largest: ' if '''{SORT}''' else 'The bars stand in the order of the list: ') + ', '.join(f'{s} {v}' for s, v in zip(sklepy, sprzedaz)) + '. The Y axis starts at 0 — you compare the heights fairly.'\nif isinstance(sklepy[0], str) and len(set(sklepy)) < len(sklepy): _o = '<span class=\"zle\">Forest: two bars in the same place</span> — 140 covers 120, and nobody added up 260. Sum a repeated category first (groupby().sum()).'\nelif not isinstance(sklepy[0], str): _o = '<span class=\"zle\">An empty gap for 2021 and labels of years that are not in the data</span> — numbers on the X axis are POSITIONS on a number axis, not categories. Give the years as text: <code>[str(r) for r in lata]</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "repeated category",
     "uwaga": "\"Forest\" twice: the bars overlap in one place, the taller covers the shorter — nothing is added up."
    },
    {
     "etykieta": "years as numbers",
     "uwaga": "Years as numbers: an empty gap on the axis for the missing 2021 — it is a number axis, not a list of categories."
    }
   ]
  },
  "dalej": [
   [
    null,
    "plt.barh (horizontal)"
   ],
   null,
   null,
   null,
   null
  ]
 },
 "metoda-viz-plt-barh": {
  "_nazwy": {
   "produkty": "products",
   "sztuki": "units",
   "odch": "spread",
   "slupki": "bars",
   "Słuchawki": "Wireless",
   "bezprzewodowe": "headphones",
   "Mysz": "Ergonomic",
   "ergonomiczna": "mouse",
   "cali": "inch",
   "Kabel": "Cable",
   "Sprzedane": "Sold",
   "Sztuki": "Units"
  },
  "nazwa": "plt.barh(categories, values)",
  "regula": "plt.barh draws the bars horizontally — handy when category names are long or there are many categories.",
  "opis": "<p>the bar length is <code>width</code>, the thickness — <code>height=</code>; a ranking from the top: sort ascending or <code>plt.gca().invert_yaxis()</code>; numbers next to the bars: <code>plt.bar_label(slupki)</code>.</p><p><code>xerr=std</code> — an error bar on each horizontal bar (e.g. permutation importance ± standard deviation: <code>plt.barh(cechy, r.importances_mean, xerr=r.importances_std)</code>); in vertical <code>bar</code> — <code>yerr</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "sort",
     "opcje": [
      null,
      [
       "descending"
      ],
      [
       "ascending"
      ]
     ]
    },
    {
     "etykieta": "flip the axis (from the top)"
    },
    {
     "etykieta": "numbers on bars"
    },
    {
     "etykieta": "error bar"
    }
   ],
   "dane": "_odw = bool('''{INV}''')\n_gora = produkty[0] if _odw else produkty[-1]\n_lider = produkty[sztuki.index(max(sztuki))]\n_o = f'At the top: {_gora}. barh draws the first element of the list AT THE BOTTOM.'\nif _gora == _lider: _o = f'The leader ({_lider}, {max(sztuki)} units) is at the top — a ranking is read from the top.'\nelif '-p[1]' in '''{SORT}''' or '''{SORT}''': _o = f'<span class=\"zle\">The leader ({_lider}) is at the bottom</span> — barh draws from the bottom, so sorting and flipping the axis must be chosen together: ascending + no flip, or descending + <code>invert_yaxis()</code>.'\n_rys = {'opis': _o}\n# p2: xerr\nif '''{ERR}''': _o += ' The line at a bar (<code>xerr=</code>) = ± deviation: Monitor 95 ± 60 units is an uncertain result, Cable 520 ± 35 — a certain one. The xerr list follows the products in order, so we build it by name (<code>odch[p] for p in produkty</code>) — after sorting the lines stay with their bars.' + (' <code>capsize=4</code> adds caps at the ends of the line.' if 'capsize' in '''{ERR}''' else '')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "descending = leader at the bottom",
     "uwaga": "Sorted descending: the biggest bar lands at the BOTTOM, because barh draws the first element at the bottom."
    },
    {
     "etykieta": "double flip",
     "uwaga": "Ascending + <code>invert_yaxis()</code> puts the leader at the bottom again — two flips cancel out."
    }
   ]
  },
  "dalej": [
   [
    null,
    "plt.bar (vertical)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-viz-plt-hist": {
  "_nazwy": {
   "wyniki": "scores"
  },
  "nazwa": "plt.hist(data, bins=…)",
  "regula": "plt.hist cuts the numbers into equal intervals and puts a bar over each one: \"how many values fell here\" — the quickest way to see the shape of the data.",
  "sens": "<p><b>How to read it</b> (in order):</p><ol><li>The tallest bar — the most frequent values.</li><li>The width — the spread.</li><li>The tail — a long one to the right means a few very large values (mean &gt; median). Then report the median.</li><li>Humps — two humps are two groups in one column. Example: deliveries in town about 20 min, out of town about 40 min. The mean of 25 describes nobody.</li><li>A lonely bar far away — an outlier or a mistake.</li><li>A wall at 0 or at the maximum — a limit (there are no negative times, a rating is at most 5).</li></ol><p>The shape depends on the number of bins: change <code>bins</code> 2–3 times before you announce \"two humps\" or \"no tail\". Too many bins with whole numbers give a \"comb\" of empty bars that are not in the data. Compare groups of different sizes on density, not on counts.</p>",
  "opis": "<p><code>bins=</code> — the number of intervals (or <code>\"auto\"</code>); <code>edgecolor=\"white\"</code> — visible bar borders; <code>alpha=</code> — transparency (two histograms on top of each other); <code>density=True</code> — density instead of counts; <code>range=(from, to)</code> — the range.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "Y axis",
     "opcje": [
      [
       "counts"
      ],
      [
       "density"
      ]
     ]
    },
    {
     "etykieta": "mean line"
    },
    {
     "etykieta": "median line"
    },
    {
     "etykieta": "range 60–80"
    },
    null
   ],
   "dane": "_licz, _br = np.histogram(wyniki, bins={B})\n_o = f'{len(wyniki)} scores in {B} intervals; the tallest bar: {int(_licz.max())} people ({_br[_licz.argmax()]:.0f}–{_br[_licz.argmax() + 1]:.0f} pts). You can see two humps — two groups.'\n_dol = _licz[1:-1]\nif {B} <= 3: _o = f'<span class=\"zle\">One wide hump</span> — with {B} intervals two groups (60 and 85 pts) merge into one. Try several values of bins.'\nelif '''{SR}''' and not '''{D}''': _o = f'<span class=\"zle\">The mean ({wyniki.mean():.1f}) falls into the valley between the humps</span> — where there are the fewest scores. With two groups the mean does not describe a \"typical\" score.'\nelif '''{D}''': _o = '<span class=\"zle\">The Y axis is density (fractions), not the number of people</span> — with <code>density=True</code> the area of all bars = 1. You cannot read the number of people from this axis.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "too few intervals",
     "uwaga": "<code>bins=3</code>: the two groups of scores merge into one hump."
    },
    {
     "etykieta": "mean in the valley",
     "uwaga": "The mean line falls between the humps — where there is almost nobody."
    },
    {
     "etykieta": "density=True",
     "uwaga": "The Y axis changes from the number of people to density (e.g. 0.03)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "axvline (mean)"
   ],
   null,
   null,
   [
    null,
    "plt.boxplot (quartiles)"
   ]
  ]
 },
 "metoda-viz-plt-boxplot": {
  "_nazwy": {
   "dojazd": "commute",
   "dol": "low",
   "gor": "high"
  },
  "regula": "A boxplot sums up the data in a few numbers: the line in the middle is the median, the box is the middle half of the data (from Q1 to Q3), the whiskers reach the last \"ordinary\" point, and the dots beyond them are outliers.",
  "sens": "<p><b>How to read it:</b> the line close to one edge of the box and a longer whisker on the other side = a tail (skewed data) — report the median, not the mean. A dot is a candidate for an outlier, not a verdict: look at that row (a mistake? a separate group? true?). Two boxes side by side that do not overlap = the groups clearly differ.</p><p>The whisker does NOT end at the 1.5·IQR limit, but at the last real point before it. So print the quartiles and limits next to the chart (<code>np.percentile</code>) — by eye alone it is easy to get it wrong.</p>",
  "opis": "<ul><li><code>whis=1.5</code> — how far (in box lengths) the whisker limits reach</li><li>larger → fewer dots</li><li><code>showfliers=False</code> — hides the dots (remember they are still in the data)</li><li><code>vert=False</code> — a horizontal box. <code>patch_artist=True</code> — the box as a filled shape</li><li>only then can you change the fill colour with <code>boxprops={\"facecolor\": \"lightblue\"}</code></li></ul><p><code>patch_artist=True</code> — boxes as filled shapes (they can be coloured); group labels: <code>labels=[…]</code> (in matplotlib 3.9+ the same thing is called <code>tick_labels=</code>).</p><p>Horizontal boxes: <code>orientation=\"horizontal\"</code> (matplotlib 3.10+; it works in the Kompendium browser too), in older matplotlib <code>vert=False</code> (deprecated in 3.11).</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: boxplot, plt, show, orientation=, xlabel"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "commute of person 10 [min]"
    },
    {
     "etykieta": "whisker length (× IQR)"
    },
    {
     "etykieta": "direction",
     "opcje": [
      [
       "vertical (default)"
      ],
      null,
      [
       "vert=False (old form)"
      ]
     ]
    },
    {
     "etykieta": "fill",
     "opcje": [
      [
       "outlines only (default)"
      ],
      null,
      [
       "boxprops={…} without patch_artist"
      ]
     ]
    },
    {
     "etykieta": "label / width",
     "opcje": [
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "_d, _g = float(dol), float(gor)\n_ins = dojazd[(dojazd >= dol) & (dojazd <= gor)]\n_wd, _wg = int(_ins.min()), int(_ins.max())\n_od = [int(v) for v in dojazd if v < _d or v > _g]\n_pk = [{'x': float(v), 'et': (str(int(v)) + ' dot' if (v < _d or v > _g) else ''), 'kolor': '#a8442f' if (v < _d or v > _g) else '#4a7a96'} for v in dojazd]\n_pk += [{'x': float(med), 'et': 'median ' + format(med, 'g'), 'kolor': '#2a2a26'}]\nif 0 <= _g <= 80: _pk.append({'x': _g, 'et': 'limit ' + format(_g, 'g'), 'kolor': '#8a6d2f'})\nif 0 <= _d <= 80: _pk.append({'x': _d, 'et': 'limit ' + format(_d, 'g'), 'kolor': '#8a6d2f'})\n_oc = ('⚠ Beyond the limit: ' + ', '.join(str(v) for v in _od) + ' min — a dot on the boxplot. Look at that row: a mistake, a separate group or true?') if _od else '✓ All points fit within the limits — no dots, the whiskers reach the extreme values.'\n_rys = {'min': 0, 'max': 80, 'punkty': _pk, 'przedzial': [float(q1), float(q3)],\n        'opis': '<p>Box (Q1–Q3): ' + format(q1, 'g') + '–' + format(q3, 'g') + ' min, median ' + format(med, 'g') + '. Whisker limits (' + format({W}, 'g') + '·IQR): ' + format(_d, 'g') + ' and ' + format(_g, 'g') + ', but the whiskers end at the last real points: <b>' + str(_wd) + '</b> and <b>' + str(_wg) + '</b>.</p><p>' + _oc + '</p>'}\n# p2: orientation / patch_artist / tick_labels / widths\n_dop = ''\nif _blad and 'facecolor' in _blad: _dop = '<p><span class=\"zle\">Error: fill colour without patch_artist</span> — by default the box is only an outline (a line), and a line has no fill. <code>boxprops={\"facecolor\": …}</code> works only with <code>patch_artist=True</code>.</p>'\nelif _blad and 'widths' in '''{TL}''': _dop = '<p><span class=\"zle\">Error: 2 widths, 1 box</span> — the <code>widths</code> list must have as many numbers as there are boxes (here 1). One number (<code>widths=0.2</code>) works for all.</p>'\nelif _blad: _dop = '<p><span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1] + '</p>'\nelse:\n    if 'orientation' in '''{O}''': _dop += '<p>The matplotlib chart lies like the axis above: <code>orientation=\"horizontal\"</code> (matplotlib 3.10+) — values on the X axis, you add the label with <code>plt.xlabel</code>.</p>'\n    elif not '''{O}''': _dop += '<p>Without orientation the box stands vertically (default) — values on the Y axis.</p>'\n    elif 'vert' in '''{O}''': _dop += '<p><code>vert=False</code> — the same horizontal box in the older form; in matplotlib 3.11 a warning (deprecated), in 3.13 the parameter is gone. Write <code>orientation=\"horizontal\"</code>.</p>'\n    if 'patch_artist' in '''{PA}''': _dop += '<p><code>patch_artist=True</code> — the box is a filled shape, so <code>boxprops={\"facecolor\": \"lightblue\"}</code> colours it.</p>'\n    if 'tick_labels' in '''{TL}''': _dop += '<p><code>tick_labels=[\"dojazd\"]</code> — a label under the box instead of the number 1 (up to matplotlib 3.8: <code>labels=</code>).</p>'\n    elif 'widths=0.2' in '''{TL}''': _dop += '<p><code>widths=0.2</code> — a narrower box (default 0.5).</p>'\n_rys['opis'] = _rys['opis'] + _dop",
   "pulapki": [
    {
     "etykieta": "28 min — no dot",
     "uwaga": "28 min fits within the limit of 28.75, so there is no dot, and the upper whisker reaches all the way to 28. At 29 min the same person would already be a dot: the limit is a convention (1.5·IQR), not a law of nature."
    },
    {
     "etykieta": "whis=3",
     "uwaga": "35 min: with whis=1.5 it is a dot (limit 28.75), with whis=3 the limit grows to 37 and 35 min is \"ordinary\". Dots depend on the setting — when comparing two charts, check whis."
    },
    {
     "etykieta": "short commute of 5 min",
     "uwaga": "5 min lands beyond the LOWER limit (7.5) — a dot on the left. The box moved too: Q1 14.25, median 15.5. One value moves the quartiles only a little."
    },
    {
     "etykieta": "colour without patch_artist",
     "uwaga": "<code>boxprops={\"facecolor\": \"lightblue\"}</code> without <code>patch_artist=True</code> → an error: the default box is just an outline, and a line has no fill."
    }
   ]
  },
  "dalej": [
   [
    null,
    "sns.boxplot (groups)"
   ],
   null,
   [
    null,
    "plt.hist (shape)"
   ],
   [
    null,
    "outlier"
   ],
   [
    null,
    "the IQR rule in pandas"
   ]
  ]
 },
 "metoda-viz-plt-scatter": {
  "_nazwy": {
   "godziny": "hours",
   "wynik": "score",
   "Godziny": "Hours",
   "Wynik": "Score",
   "pkt": "points",
   "najlepszy": "best"
  },
  "regula": "plt.scatter puts a dot for every pair (x, y).",
  "sens": "<p>You look whether the dots line up in a band — that is, whether two numbers go together.</p><p><b>How to read it:</b></p><ol><li>Direction — a band going up = a positive relationship, down = negative, a flat cloud = no linear one.</li><li>Strength — a narrow band = strong (|r| close to 1), a thick cloud = weak.</li><li>Shape — straight or curved (U, saturation).</li><li>Single points far away.</li><li>Clusters — maybe two groups.</li></ol><p>Shape first, then the number: with a perfect U curve the Pearson correlation comes out 0. One point far from the band turns r = 0.99 into 0.07 (hours of study → test score, one person \"overslept\"). A relationship on a chart is not yet a cause — both features may depend on a third one.</p>",
  "opis": "<ul><li><code>s=</code> — dot size</li><li><code>alpha=</code> — transparency</li><li><code>c=</code> + <code>cmap=</code> — colour by a third number (plus <code>plt.colorbar()</code>)</li><li>trend line: <code>a, b = np.polyfit(x, y, 1)</code> → <code>plt.plot(x, a * x + b)</code></li></ul><p><code>c=wartosci</code> (with <code>cmap=</code>) — the colour of each point from a number, e.g. <code>plt.scatter(x, y, c=y_pred, cmap=\"coolwarm\")</code>, then <code>plt.colorbar()</code>. The setting <code>c=\"red\"</code> — one colour for all (like <code>color=</code>). The setting <code>zorder=5</code> — points ABOVE lines and the grid (a larger zorder = drawn higher).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function",
     "opcje": [
      [
       "plt.scatter(hours, score, alpha=0.7)"
      ],
      null
     ]
    },
    {
     "etykieta": "colour",
     "opcje": [
      [
       "one colour"
      ],
      [
       "colour by score"
      ]
     ]
    },
    {
     "etykieta": "trend line"
    },
    {
     "etykieta": "point label"
    },
    {
     "etykieta": "colour bar"
    },
    null
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]}\nelse:\n    _o = f'Each dot is one student. The dots line up in a band: correlation {np.corrcoef(godziny, wynik)[0, 1]:.2f} — more study, a better score.'\n    if '''{F}'''.startswith('plt.plot'): _o = '<span class=\"zle\">A tangle of lines</span> — plt.plot joins the points in the order of the list. Pairs (x, y) with no order are drawn by plt.scatter.'\n    elif '''{KOL}''' and not '''{CB}''': _o = '<span class=\"zle\">Coloured dots without a colour bar</span> — you cannot tell what yellow means and what purple means. Add <code>plt.colorbar(label=…)</code>.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "plot instead of scatter",
     "uwaga": "<code>plt.plot</code> instead of <code>plt.scatter</code> joins random pairs with a line — you get a tangle."
    },
    {
     "etykieta": "colour without a bar",
     "uwaga": "<code>c=wynik</code> colours the dots, but without <code>plt.colorbar()</code> the colour says nothing."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "sns.regplot (trend)"
   ],
   null,
   [
    null,
    "hexbin (thousands of points)"
   ],
   [
    null,
    "scatter plot"
   ],
   null,
   [
    null,
    "Spearman (monotonic curve)"
   ]
  ]
 },
 "metoda-viz-plt-pie": {
  "_nazwy": {
   "kanaly": "channels",
   "udzial": "share",
   "sklep": "shop",
   "telefon": "phone"
  },
  "nazwa": "plt.pie(values, labels=…)",
  "regula": "plt.pie draws a circle divided into slices — the share of each part in the whole.",
  "sens": "Good only for 2–5 parts; with many categories bars are more readable.",
  "opis": "<p><code>labels=</code> — labels; <code>autopct=\"%1.0f%%\"</code> — the percentage on a slice; <code>startangle=90</code> — the first slice from the top; <code>explode=[0, 0.1, 0]</code> — pulls a slice out; <code>wedgeprops=dict(width=0.4)</code> — a donut.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "3 channels"
      ],
      [
       "without phone"
      ],
      [
       "negative value"
      ]
     ]
    },
    null,
    {
     "etykieta": "pull out \"online\""
    },
    {
     "etykieta": "donut"
    }
   ],
   "dane": "if _blad:\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('shares cannot be negative — the circle divides the whole into parts, and a part cannot be less than zero.' if 'negative' in _blad else _blad.split(': ', 1)[-1])}\nelse:\n    _p = [round(u / sum(udzial) * 100) for u in udzial]\n    _o = 'Percentages computed from the SUM of the given numbers: ' + ', '.join(f'{k} {p}%' for k, p in zip(kanaly, _p)) + '.'\n    if len(udzial) == 2: _o = f'<span class=\"zle\">online = {_p[1]}%, but really 35%</span> — the circle is always full: without the phone the other shares \"grow\". Give all the parts or \"other\".'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "missing part",
     "uwaga": "Without the \"phone\" channel online shows up as 39% instead of 35% — pie computes percentages from what it got."
    },
    {
     "etykieta": "negative number",
     "uwaga": "A negative share → <code>ValueError: Wedge sizes 'x' must be non negative values</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "plt.bar (instead of a circle)"
   ],
   null,
   null
  ]
 },
 "metoda-viz-plt-vs-ax": {
  "_nazwy": {
   "Sprzedaż": "Sales",
   "tydzień": "week"
  },
  "nazwa": "plt.* or ax.* — two styles of the same thing",
  "regula": "The same chart can be labelled in two ways: plt.title / plt.xlabel work on the \"current\" chart, and ax.set_title / ax.set_xlabel on the given ax.",
  "sens": "The names differ (in the ax style with the set_ prefix).",
  "opis": "<ul><li><b>plt style:</b> <code>plt.title</code>, <code>plt.xlabel</code>, <code>plt.ylabel</code>, <code>plt.xlim</code></li><li><b>ax style:</b> <code>ax.set_title</code>, <code>ax.set_xlabel</code>, <code>ax.set_ylabel</code>, <code>ax.set_xlim</code>; you choose the ax style with several charts on one sheet</li></ul>",
  "inne_kody": [
   {
    "opis": "another example — adds: set_xlabel"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "label"
    }
   ],
   "dane": "if _blad:\n    _t = {'TypeError': '<code>ax.title</code> is already a ready text (a Text object), not a function. In the ax style: <code>ax.set_title(…)</code>.', 'AttributeError': ('<code>plt</code> has no <code>set_title</code> — in the plt style it is <code>plt.title(…)</code>.' if 'module' in _blad else 'ax has no <code>xlabel</code> method — in the ax style: <code>ax.set_xlabel(…)</code>.')}.get(_blad.split(':')[0], _blad)\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'opis': f'Chart title: \"{ax.get_title()}\". plt.title and ax.set_title give the same — plt.title writes on the current chart, here on ax.'}",
   "pulapki": [
    {
     "etykieta": "ax.title()",
     "uwaga": "<code>ax.title(\"…\")</code> → <code>TypeError: 'Text' object is not callable</code>."
    },
    {
     "etykieta": "ax.xlabel()",
     "uwaga": "<code>ax.xlabel(\"…\")</code> → <code>AttributeError</code>; in the ax style: <code>ax.set_xlabel</code>."
    },
    {
     "etykieta": "plt.set_title()",
     "uwaga": "<code>plt.set_title</code> does not exist — in the plt style there is <code>plt.title</code>."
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
 "lex-viz-k-dobor": {
  "title": "Question → data → chart",
  "intro": "<p>A chart is an answer to a <b>question</b> — first the question, then the kind of data, and only at the end the function.</p><div class=\"mc-wrap\"><table class=\"mc-tab\"><tr><th>question</th><th>data</th><th>chart</th><th>note</th></tr><tr><td>how are the values distributed?</td><td>1 numeric</td><td><a class=\"analiza-xlink\" data-id=\"metoda-wizualizacja-histogram-viz-1\"><code>histplot</code></a> / <a class=\"analiza-xlink\" data-id=\"metoda-33-seaborn-wykresy-statystyczne-viz-1\"><code>kdeplot</code></a></td><td>the number of bars (bins) changes the picture</td></tr><tr><td>how many are in each category?</td><td>1 categorical</td><td><a class=\"analiza-xlink\" data-id=\"metoda-wizualizacja-countplot-viz-1\"><code>countplot</code></a> / <a class=\"analiza-xlink\" data-id=\"metoda-wizualizacja-matplotlib-oo-viz-5\"><code>bar</code></a></td><td>sort the bars from the largest</td></tr><tr><td>do the groups differ?</td><td>categorical + numeric</td><td><a class=\"analiza-xlink\" data-id=\"metoda-wizualizacja-boxplot-viz-1\"><code>boxplot</code></a> / <a class=\"analiza-xlink\" data-id=\"metoda-33-seaborn-wykresy-statystyczne-viz-2\"><code>violinplot</code></a> / <a class=\"analiza-xlink\" data-id=\"metoda-33-seaborn-wykresy-statystyczne-viz-6\"><code>stripplot</code></a></td><td>a bar with the mean hides the spread</td></tr><tr><td>do two numbers go together?</td><td>2 numeric (+ group)</td><td><a class=\"analiza-xlink\" data-id=\"metoda-wizualizacja-scatter-i-hue-viz-1\"><code>scatterplot</code></a> (hue) / <a class=\"analiza-xlink\" data-id=\"metoda-33-seaborn-wykresy-statystyczne-viz-3\"><code>regplot</code></a></td><td>with thousands of points — <a class=\"analiza-xlink\" data-id=\"metoda-wizualizacja-hexbin-viz-1\"><code>hexbin</code></a> or alpha</td></tr><tr><td>how does it change over time?</td><td>time + numeric</td><td><a class=\"analiza-xlink\" data-id=\"metoda-wizualizacja-lineplot-viz-1\"><code>lineplot</code></a> / <a class=\"analiza-xlink\" data-id=\"metoda-wizualizacja-matplotlib-oo-viz-2\"><code>plot</code></a></td><td>the time axis must be sorted</td></tr><tr><td>what share of the whole?</td><td>a few parts of a whole</td><td><a class=\"analiza-xlink\" data-id=\"metoda-viz-pie\"><code>pie</code></a> (2–5 parts) / bars</td><td>with many parts — bars</td></tr><tr><td>which pairs of features are related?</td><td>many numeric</td><td>correlation <a class=\"analiza-xlink\" data-id=\"metoda-33-seaborn-wykresy-statystyczne-viz-4\"><code>heatmap</code></a> / <a class=\"analiza-xlink\" data-id=\"metoda-seaborn-wiecej-wykresow-3\"><code>pairplot</code></a></td><td>center=0, so that 0 is neutral</td></tr><tr><td>the same in several subgroups</td><td>+ a category to split by</td><td><a class=\"analiza-xlink\" data-id=\"metoda-33-seaborn-wykresy-statystyczne-viz-7\"><code>catplot</code></a> / <a class=\"analiza-xlink\" data-id=\"metoda-seaborn-wiecej-wykresow-5\"><code>relplot</code></a> (col=)</td><td>a shared axis scale makes comparing easier</td></tr></table></div><p>Every chart has the same \"standard\": a title saying what you see, labelled axes with units, a legend only when there are colours.</p>"
 },
 "lex-viz-k-figura": {
  "title": "Canvas and drawing areas",
  "intro": "<p><code>fig</code> is the whole sheet, <code>ax</code> — one chart on it. You always draw on <code>ax</code>.</p>"
 },
 "metoda-wizualizacja-standard-wykresu-viz-1": {
  "_nazwy": {
   "sty": "Jan",
   "lut": "Feb",
   "mar": "Mar",
   "kwi": "Apr",
   "maj": "May",
   "cze": "Jun",
   "lip": "Jul",
   "sie": "Aug",
   "wrz": "Sep",
   "paź": "Oct",
   "lis": "Nov",
   "gru": "Dec",
   "miesiace": "months"
  },
  "regula": "fig, ax = plt.subplots() creates a sheet (fig) and one chart on it (ax) — then you draw and label through ax.…",
  "opis": "<p><code>figsize=(width, height)</code> — in inches; without arguments — the default size; it returns <code>fig</code> (the whole sheet — for saving, the overall title) and <code>ax</code> (the chart — you draw on it).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "form"
    },
    {
     "etykieta": "width (inches)"
    },
    {
     "etykieta": "height (inches)"
    }
   ],
   "dane": "_T = {\"'tuple'\": 'plt.subplots returns a PAIR (fig, ax). Assigned to one name, \"ax\" is a tuple — you need <code>fig, ax = plt.subplots(…)</code>.', \"'numpy.ndarray'\": 'without <code>figsize=</code> two numbers are the number of ROWS and COLUMNS of a grid — you got an array of charts, not one ax.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'opis': f'fig = the whole sheet of {W} × {H} inches, ax = one chart on it; then you draw through ax.…'}",
   "pulapki": [
    {
     "etykieta": "without fig,",
     "uwaga": "<code>ax = plt.subplots()</code> → <code>AttributeError: 'tuple' object has no attribute 'plot'</code>."
    },
    {
     "etykieta": "numbers without figsize=",
     "uwaga": "<code>plt.subplots(6, 3)</code> is a grid of 6 × 3 charts, not a size — <code>ax.plot</code> ends with an error."
    }
   ]
  },
  "dalej": [
   [
    null,
    "grid of charts"
   ],
   [
    null,
    "plt.* or ax.*"
   ],
   null,
   null
  ]
 },
 "metoda-wizualizacja-matplotlib-oo-viz-1": {
  "_nazwy": {
   "pon": "Mon",
   "wt": "Tue",
   "śr": "Wed",
   "sklep": "shop"
  },
  "nazwa": "plt.subplots(nrows, ncols) — a grid",
  "regula": "plt.subplots(nrows, ncols) makes a grid of several charts on one sheet and returns them as an array of axes — for side-by-side comparisons.",
  "opis": "<ul><li><code>nrows</code>, <code>ncols</code> — rows and columns of the grid</li><li><code>axes[0, 1]</code> — a chart in a 2D grid</li><li><code>axes.flatten()</code> — all of them in order</li><li><code>sharex=True</code> / <code>sharey=True</code> — a shared axis scale</li><li><code>squeeze=False</code> — always a 2D array</li><li><b>In the plt style:</b> <code>plt.subplot(2, 2, 1)</code> (no \"s\") selects ONE cell of a 2×2 grid — the number counts from 1, by rows — and the following <code>plt.plot</code> draws right there</li></ul><p><code>sharey=True</code> — one Y scale for all (comparing heights between panels makes sense); <code>sharex=True</code> — a shared X axis; <code>subplot_kw={\"projection\": \"polar\"}</code> — every area round (radar).</p><p>An older style seen in notebooks: <code>plt.subplot(1, 2, 1)</code> (rows, columns, number from 1) sets the \"current\" area, and the following <code>plt.plot</code> calls draw in it. The function <code>plt.gca()</code> (\"get current axes\") returns that area as <code>ax</code>. A loop over all areas of the grid: <code>for ax in axes.flat:</code>.</p><p><code>plt.subplots(2, 2, constrained_layout=True)</code> (newer form: <code>layout=\"constrained\"</code>) — matplotlib spreads the charts by itself so that titles and axis labels do not overlap (instead of <code>plt.tight_layout()</code> at the end); it works with a colour bar too.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "number of rows"
    },
    {
     "etykieta": "number of columns"
    },
    {
     "etykieta": "shared Y axis"
    },
    {
     "etykieta": "shape of axes",
     "opcje": [
      [
       "default"
      ]
     ]
    },
    {
     "etykieta": "settings of each chart"
    },
    {
     "etykieta": "loop",
     "opcje": [
      null,
      [
       "axes (without flatten)"
      ]
     ]
    }
   ],
   "dane": "_T = {\"no attribute 'copy'\": '<code>subplot_kw</code> is a DICTIONARY of settings for each chart, not a text: <code>subplot_kw={\"projection\": \"polar\"}</code>.', \"no attribute 'copy'\": '<code>subplot_kw</code> is a DICTIONARY of settings for each chart, not a text: <code>subplot_kw={\"projection\": \"polar\"}</code>.', \"no attribute 'copy'\": '<code>subplot_kw</code> is a DICTIONARY of settings for each chart, not a text: <code>subplot_kw={\"projection\": \"polar\"}</code>.', \"no attribute 'copy'\": '<code>subplot_kw</code> is a DICTIONARY of settings for each chart, not a text: <code>subplot_kw={\"projection\": \"polar\"}</code>.', \"'numpy.ndarray'\": 'in a 2D grid a loop over <code>axes</code> gives whole ROWS (arrays), not single charts. Flatten it: <code>axes.flatten()</code>.', 'flatten': 'with a 1 × 1 grid plt.subplots returns a single ax, not an array — there is nothing to flatten. <code>squeeze=False</code> always gives the grid as an array.', 'not iterable': 'with 1 × 1 plt.subplots returns one ax, not an array.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _n = {R} * {K}\n    _o = f'{_n} charts in a {R} × {K} grid; shop {_n} sells {_n ** 2} times more than shop 1 — with a shared Y axis (sharey=True) you can see it.'\n    if '{SH}' == 'False' and _n > 1: _o = f'<span class=\"zle\">All shops look the same</span>, although the last one sells {_n ** 2} times more — each chart has its own Y scale. For comparisons: <code>sharey=True</code>.'\n    _rys = {'opis': _o}\n# p2: squeeze / subplot_kw\nif not _blad:\n    if '''{SQ}''' and {R} * {K} == 1: _o += ' <code>squeeze=False</code> — even a 1 × 1 grid returns a 2D array (<code>axes[0, 0]</code>), so the same loop with <code>flatten()</code> works for every grid.'\n    elif '''{SQ}''': _o += f' <code>squeeze=False</code> — axes is always a 2D array of shape {axes.shape}.'\n    if 'facecolor' in '''{SK}''': _o += ' <code>subplot_kw={\"facecolor\": \"whitesmoke\"}</code> — one setting goes to EVERY chart in the grid (grey background).'\n    _rys = {'opis': _o, 'porownaj': {'shape of axes': str(getattr(axes, 'shape', '(one ax)'))}}",
   "pulapki": [
    {
     "etykieta": "own Y scales",
     "uwaga": "<code>sharey=False</code>: the bars of all shops have a similar height — each chart scales separately."
    },
    {
     "etykieta": "loop without flatten",
     "uwaga": "A 2 × 2 grid and <code>for ax in axes</code> → ax is a row (an array) → <code>AttributeError</code>."
    },
    {
     "etykieta": "1 × 1 grid",
     "uwaga": "With 1 × 1 <code>axes</code> is one chart, not an array — <code>axes.flatten()</code> → an error."
    },
    {
     "etykieta": "1 × 1 with squeeze=False",
     "uwaga": "The same 1 × 1 grid, but with <code>squeeze=False</code>: <code>axes</code> is a 2D array, so <code>axes.flatten()</code> works — no separate code for one chart."
    }
   ]
  },
  "dalej": [
   [
    null,
    "plt.subplots (one)"
   ],
   null,
   null,
   [
    null,
    "sns.catplot (panels)"
   ],
   [
    null,
    "fig.add_subplot — areas one by one (e.g. one polar)"
   ],
   [
    null,
    "ax.inset_axes — a chart in a chart"
   ]
  ]
 },
 "metoda-viz-add-subplot": {
  "_nazwy": {
   "nazwy": "names",
   "wyniki": "scores",
   "katy": "angles",
   "tak": "yes",
   "nie": "no"
  },
  "nazwa": "fig.add_subplot(rows, columns, number, projection=…)",
  "regula": "fig.add_subplot(rows, columns, number) adds ONE drawing area to the figure in the chosen place of a grid.",
  "sens": "<p>It is useful when the areas should differ — e.g. one ordinary, and the other round (projection=\"polar\") for a radar chart. The number counts from 1, by rows: with (2, 2) the places are 1 2 / 3 4. Short form: <code>fig.add_subplot(122)</code> = (1, 2, 2). <code>projection</code> changes the kind of axes: <code>\"polar\"</code> — angle and radius (radar, wind rose), <code>\"3d\"</code> — a 3D chart.</p><p>A radar chart (e.g. Precision, Recall, F1, Accuracy of several models): angles <code>np.linspace(0, 2 * np.pi, n_metrics, endpoint=False)</code>, then close the list, <code>ax.plot</code> + <code>ax.fill(..., alpha=0.2)</code> and labels <code>ax.set_xticks(katy)</code>, <code>ax.set_xticklabels(nazwy)</code>. The same in one call: <code>plt.subplots(subplot_kw={\"projection\": \"polar\"})</code>.</p>",
  "opis": "<p><code>fig.add_subplot(nrows, ncols, index)</code>; <code>projection=\"polar\"</code> / <code>\"3d\"</code>; it returns <code>ax</code> — then the usual <code>ax.plot</code>, <code>ax.set_title</code>.</p><p>On 3D axes (<code>projection=\"3d\"</code>) a third axis comes in: <code>ax.set_zlabel(\"loss\")</code>, <code>ax.set_zlim(…)</code>, the viewing angle <code>ax.view_init(elev=30, azim=45)</code>; a surface <code>ax.plot_surface(X, Y, Z, cmap=\"viridis\")</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "kind of axes",
     "opcje": [
      null,
      null,
      [
       "(none — ordinary axes)"
      ]
     ]
    },
    {
     "etykieta": "close the polygon"
    },
    {
     "etykieta": "place number"
    }
   ],
   "dane": "_T = {'num must be': 'a 1 × 2 grid has only places 1 and 2 (numbering from 1).', 'must be an integer': 'a 1 × 2 grid has only places 1 and 2 (numbering from 1).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _pol = ax2.name == 'polar'\n    _o = 'The left area is ordinary (bars), the right one round — a radar of 4 metrics.' if _pol else '<span class=\"zle\">Ordinary axes instead of a circle</span> — the angles (0–4.7) lie on the X axis, the shape says nothing about the metrics.'\n    if '{Z}' == 'nie': _o += ' <span class=\"zle\">An open polygon</span> — the side from Accuracy back to Precision is missing.'\n    _rys = {'opis': _o, 'porownaj': {'line points': len(katy), 'polar axes': 'tak' if _pol else 'nie'}}\n# p2: polar\nif not _blad and 'polar=True' in '''{R}''': _rys['opis'] += ' <code>polar=True</code> is a shorter form of the same as <code>projection=\"polar\"</code>.'",
   "pulapki": [
    {
     "etykieta": "without projection=\"polar\"",
     "uwaga": "The angles land on an ordinary X axis as numbers 0–4.7 — you get a random shape that says nothing about the metrics. A radar needs polar axes."
    },
    {
     "etykieta": "without closing",
     "uwaga": "The polygon does not come back to the first metric — the side between the last and the first point is missing. At the end of the lists you add the first element once more."
    },
    {
     "etykieta": "number outside the grid",
     "uwaga": "A 1 × 2 grid has places 1 and 2 (numbering from 1, not 0) → number 3 is a ValueError."
    }
   ]
  },
  "dalej": [
   [
    null,
    "plt.subplots(nrows, ncols) — all at once"
   ],
   [
    null,
    "plt.figure — an empty figure"
   ],
   [
    null,
    "ax.inset_axes — a small chart inside"
   ],
   [
    null,
    "fill_between (radar fill: ax.fill)"
   ]
  ]
 },
 "metoda-viz-inset-axes": {
  "_nazwy": {
   "dni": "days",
   "ruch": "traffic",
   "tak": "yes",
   "nie": "no"
  },
  "nazwa": "ax.inset_axes([x, y, width, height]) — a chart in a chart",
  "regula": "ax.inset_axes([x, y, width, height]) pastes a small chart INSIDE a big one — usually a zoom of a fragment or a mini preview of the whole.",
  "sens": "The position and size are fractions of the big chart: [0.55, 0.55, 0.4, 0.4] = the top right corner. Most often: a big chart of the whole year, and in the corner a zoom of one week; or a histogram with a long tail and an inset showing just the tail. You draw into the inset the same way as into an ordinary <code>ax</code>, and then narrow it with <code>set_xlim</code> / <code>set_ylim</code>. <code>ax.indicate_inset_zoom(inset)</code> adds a frame with lines showing where the zoom comes from.",
  "opis": "<p><code>ax.inset_axes([x0, y0, width, height])</code> — axis fractions (0–1) from the bottom left corner; it returns a new <code>ax</code>; <code>ax.indicate_inset_zoom(inset, edgecolor=\"gray\")</code> — the zoom frame.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "position"
    },
    null
   ],
   "dane": "_p = {POZ}\n_o = f'The inset takes {_p[2]:.0%} of the chart width' + (' and zooms in on days 10–20 (the jump on day 14).' if '{Z}' == 'tak' else '.')\nif _p[2] >= 1: _o = '<span class=\"zle\">The inset covers the whole chart</span> — the big line underneath is invisible.'\nif _p[0] > 1: _o = '<span class=\"zle\">You cannot see the inset</span> — 50 is 50 chart widths to the right, far outside the figure. The position is in fractions 0–1.'\nif '{Z}' == 'nie' and _p[2] < 1 and _p[0] <= 1: _o = '<span class=\"zle\">The inset zooms in on nothing</span> — the same range as the big chart, only smaller.'\n_rys = {'opis': _o, 'porownaj': {'inset width': _p[2], 'inset X range': round(zoom.get_xlim()[1] - zoom.get_xlim()[0], 1)}}",
   "pulapki": [
    {
     "etykieta": "a frame over the whole chart",
     "uwaga": "[0, 0, 1, 1] is the whole area — the small chart covers the big one and the data disappear. A typical inset size: 0.3–0.45 of the width."
    },
    {
     "etykieta": "no set_xlim in the inset",
     "uwaga": "The inset shows the same as the big chart, only smaller — it zooms in on nothing. Zoom = the same drawing + a narrower axis range."
    },
    {
     "etykieta": "data coordinates instead of fractions",
     "uwaga": "[50, 50, 20, 20] means 50 chart WIDTHS to the right — the inset lands far outside the figure and you cannot see it. The position is in fractions 0–1 (or transform=ax.transData)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "fig.add_subplot — an area in a grid"
   ],
   [
    null,
    "set_xlim — the zoom range"
   ],
   [
    null,
    "plt.subplots — charts side by side"
   ],
   [
    null,
    "twinx — a second Y axis"
   ]
  ]
 },
 "metoda-viz-suptitle": {
  "_nazwy": {
   "sklep": "shop",
   "tak": "yes",
   "nie": "no"
  },
  "nazwa": "fig.suptitle(text)",
  "regula": "fig.suptitle(\"…\") writes a shared title for the whole sheet — above all charts of the grid.",
  "opis": "<p><code>fig.suptitle(text, fontsize=…)</code>; so that the title does not overlap the charts: <code>plt.subplots(…, constrained_layout=True)</code> or <code>fig.tight_layout(rect=[0, 0, 1, 0.95])</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "title of the whole"
    },
    {
     "etykieta": "automatic layout"
    },
    {
     "etykieta": "fitting the spacing"
    }
   ],
   "dane": "_o = f'Above the sheet: the shared title; the charts kept their titles \"{ax1.get_title()}\" and \"{ax2.get_title()}\".'\nif '''{T}'''.startswith('plt.title'): _o = '<span class=\"zle\">\"sklep B\" is gone</span> — plt.title writes on the CURRENT chart (the last one, ax2) and replaces its title. The title of the whole sheet: <code>fig.suptitle</code>.'\nelif '''{T}'''.startswith('ax1'): _o = '<span class=\"zle\">\"sklep A\" is gone</span> — set_title replaces the title of ONE chart. A shared title above all: <code>fig.suptitle</code>.'\n_rys = {'opis': _o}\n# p2: rect / pad\nfig.canvas.draw()\n_st = fig._suptitle\n_nach = bool(_st and _st.get_text() and any(_st.get_window_extent().overlaps(a.title.get_window_extent()) for a in (ax1, ax2)))\n_tl = '''{TL}'''\nif _blad or ('{CL}' == 'True' and _tl): _rys = {'opis': '<span class=\"zle\">constrained_layout=True and tight_layout at once</span> — these are two different layouts; matplotlib warns and switches to tight_layout. Pick one: either constrained_layout=True or plt.tight_layout().'}\nelif _nach: _rys['opis'] = '<span class=\"zle\">The sheet title runs into the chart titles</span> — ' + ('tight_layout() in this matplotlib version makes no room for suptitle. ' if _tl else 'without a layout the spacing is fixed. ') + 'Leave a strip at the top: <code>plt.tight_layout(rect=(0, 0, 1, 0.9))</code> (charts in the bottom 90% of the sheet) or <code>constrained_layout=True</code>.'\nelif 'rect' in _tl: _rys['opis'] += ' <code>rect=(0, 0, 1, 0.9)</code> — tight_layout lays out the charts in a rectangle (left, bottom, right, top) in fractions of the sheet; the top 10% stays free. For suptitle alone it is not needed (tight_layout makes room for it), but the same way you leave a strip for <code>fig.legend</code> or your own text.'\nelif 'pad=3' in _tl: _rys['opis'] += ' <code>pad=3</code> — a wider margin around the whole sheet (in multiples of the font size; default 1.08).'\n_rys['porownaj'] = {'suptitle overlaps the titles': 'tak' if _nach else 'nie'}",
   "pulapki": [
    {
     "etykieta": "plt.title instead of suptitle",
     "uwaga": "<code>plt.title(\"…\")</code> overwrites the title of the last chart (<code>\"sklep B\"</code>), and there is nothing above the sheet."
    },
    {
     "etykieta": "set_title instead of suptitle",
     "uwaga": "<code>ax1.set_title(\"…\")</code> replaces the title <code>\"sklep A\"</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "grid of charts"
   ],
   null,
   null
  ]
 },
 "metoda-wizualizacja-standard-wykresu-viz-5": {
  "regula": "plt.tight_layout() picks the margins and spacing by itself, so that titles and axis labels do not overlap or get cut off.",
  "sens": "You call it at the end, after all the labels.",
  "opis": "<p>without arguments it is usually enough; <code>pad=</code> — extra space around the sheet; <code>rect=[0, 0, 1, 0.95]</code> — leave room for suptitle; an alternative: <code>plt.subplots(…, constrained_layout=True)</code>.</p><p><code>plt.tight_layout(rect=[0, 0, 1, 0.95])</code> — lays out the charts only in this part of the figure (fractions: left, bottom, right, top) — room for <code>fig.suptitle</code> at the top.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "at the end"
      ],
      [
       "at the start"
      ],
      [
       "none"
      ]
     ]
    }
   ],
   "dane": "fig.canvas.draw()\n_a = axes[0].xaxis.label.get_window_extent()\n_b = axes[1].title.get_window_extent()\n_o = f'Spacing between the charts: hspace = {fig.subplotpars.hspace:.2f}; the axis label of the top chart and the title of the bottom one do not touch.'\nif _a.y0 < _b.y1: _o = '<span class=\"zle\">The label <code>\"dzień tygodnia\"</code> and the title <code>\"drugi wykres\"</code> overlap</span>' + (' — tight_layout called at the start fixed only what was already drawn; labels added later overlap again.' if '''{B}'''.startswith('plt.tight') else ' — without tight_layout the spacing is fixed and makes no room for texts.')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without tight_layout",
     "uwaga": "Without <code>plt.tight_layout()</code> the axis label of the top chart runs into the title of the bottom one."
    },
    {
     "etykieta": "too early",
     "uwaga": "<code>plt.tight_layout()</code> before the labels are added does nothing — the texts still overlap."
    }
   ]
  },
  "dalej": [
   [
    null,
    "grid of charts"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-wizualizacja-standard-wykresu-viz-8": {
  "regula": "plt.show() shows the finished chart — you put it at the very end of drawing.",
  "sens": "In a .py script it opens a window; in a notebook and in this compendium the chart shows up without it too, but it is good to write it.",
  "opis": "<p>without arguments — shows all open figures; in a Jupyter notebook the chart appears at the end of the cell anyway, and <code>plt.show()</code> only \"closes\" the drawing.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "at the end",
     "opcje": [
      null,
      [
       "plt.show (no brackets)"
      ]
     ]
    }
   ],
   "dane": "_T = {\"has no attribute 'show'\": '<code>show</code> belongs to <code>plt</code>, not to the ax chart — it shows all open figures at once.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'plt.show() displays all open figures.'\n    if '''{S}''' == 'plt.show': _o = '<span class=\"zle\">It printed only \"&lt;function show …&gt;\"</span> — without brackets it is just the function name; nothing was called. In a .py script the chart window would not open.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no brackets",
     "uwaga": "<code>plt.show</code> without <code>()</code> calls nothing — it is just the function name."
    },
    {
     "etykieta": "ax.show()",
     "uwaga": "<code>ax.show()</code> → <code>AttributeError</code>: show is in plt."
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
 "metoda-wizualizacja-matplotlib-oo-viz-4": {
  "_nazwy": {
   "wykres": "chart",
   "Wzrost": "Growth",
   "plik": "file"
  },
  "nazwa": "fig.savefig(name, dpi=...)",
  "regula": "fig.savefig(\"file.png\") saves the chart to a file — for a report, a presentation, an email.",
  "sens": "The file name extension decides the format.",
  "opis": "<p>1. — the file name (extension = format: <code>.png</code>, <code>.svg</code>, <code>.pdf</code>, <code>.jpg</code>); <code>dpi=</code> — resolution (dots per inch); <code>bbox_inches=\"tight\"</code> — trims empty margins; <code>transparent=True</code> — a transparent background.</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: exists"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "file"
    },
    null,
    {
     "opcje": [
      [
       "(default)"
      ]
     ]
    }
   ],
   "dane": "_T = {'is not supported': 'matplotlib does not know the extension <code>.xyz</code> — it takes the format from the file name: <code>.png</code>, <code>.svg</code>, <code>.pdf</code>, <code>.jpg</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = 'PNG is a picture made of pixels: a larger <code>dpi</code> = a sharper and heavier file (dpi 300 is 9 times more pixels than 100).'\n    if '{PL}'.endswith('.svg') or '{PL}'.endswith('.pdf'): _o = 'SVG / PDF is a vector drawing — sharp at any zoom, and <code>dpi</code> changes almost nothing.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "unknown format",
     "uwaga": "<code>wykres.xyz</code> → <code>ValueError: Format 'xyz' is not supported</code>."
    },
    {
     "etykieta": "dpi = 300",
     "uwaga": "A PNG at <code>dpi=300</code> has 9 times more pixels than at 100 — the file grows several times."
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
    "PNG or SVG/PDF"
   ]
  ]
 },
 "metoda-wizualizacja-matplotlib-oo-viz-10": {
  "_nazwy": {
   "sklep": "shop",
   "otwartych": "open",
   "figur": "figs"
  },
  "regula": "plt.close(fig) closes the figure and frees memory — important when you create and save many charts in a loop.",
  "opis": "<p><code>plt.close(fig)</code> — this figure; <code>plt.close(\"all\")</code> — all of them; in a loop: draw → <code>savefig</code> → <code>close</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "how many charts in the loop"
    },
    {
     "etykieta": "in the loop",
     "opcje": [
      null,
      [
       "(no closing)"
      ]
     ]
    }
   ],
   "dane": "_o = 'Each figure closed right after drawing — open: 0 (that is why the panel has no picture).'\nif '{C}' == 'pass': _o = f'<span class=\"zle\">Open figures: {N}</span> — each one stays in memory.' + (' Above 20 matplotlib warns (in the console): <i>More than 20 figures have been opened</i>.' if {N} > 20 else ' In a long loop memory grows with every chart.')\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no closing",
     "uwaga": "Without <code>plt.close(fig)</code> 3 open figures remain after the loop — each takes memory."
    },
    {
     "etykieta": "over 20 figures",
     "uwaga": "25 charts without closing: matplotlib warns in the console about more than 20 open figures."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "for loop"
   ]
  ]
 },
 "lex-viz-k-opis": {
  "title": "Titles, axes, legend, extras",
  "intro": "<p>What turns a picture into a chart that can be read without the author next to it.</p>"
 },
 "metoda-wizualizacja-standard-wykresu-viz-2": {
  "_nazwy": {
   "sprzedaz": "sales",
   "wzrost": "growth"
  },
  "nazwa": "ax.set_title(text)",
  "regula": "ax.set_title(\"…\") writes a title above the ax chart.",
  "sens": "The best title states the conclusion (\"Sales grew by 90%\"), not just the topic.",
  "opis": "<p>1. — the title text (an f-string when you insert numbers); <code>fontsize=</code> — size; <code>loc=\"left\"</code> — alignment; <code>\"\\n\"</code> in the text — a second line. Distance from the chart: <code>pad=15</code> (in points) — when the title touches texts on the chart.</p><p><code>pad=</code> — distance of the title from the chart in points (e.g. <code>pad=15</code> when the title runs into the labels).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "title",
     "opcje": [
      null,
      [
       "\"… {wzrost:.0f}%\" (no f)"
      ],
      [
       "set_title twice"
      ]
     ]
    }
   ],
   "dane": "_T = {'not callable': '<code>ax.title</code> is a ready text (a Text object), not a function — in the ax style: <code>ax.set_title(…)</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = f'Title: <code>{ax.get_title()}</code> — it says right away what the chart shows.'\n    if '{wzrost' in ax.get_title(): _o = '<span class=\"zle\">Literally <code>{wzrost:.0f}</code> in the title</span> — without the letter f before the quote it is ordinary text, the braces are not filled in.'\n    elif ax.get_title() == 'I kwarta\\u0142 2024': _o = '<span class=\"zle\">Only <code>I kwartał 2024</code> is left</span> — the second set_title replaces the first. Two lines of title: <code>ax.set_title(\"Sprzedaż\\\\nI kwartał 2024\")</code>.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no f before the text",
     "uwaga": "<code>ax.set_title(\"… {wzrost:.0f}%\")</code> without <code>f</code> shows literally <code>{wzrost:.0f}</code>."
    },
    {
     "etykieta": "two set_title",
     "uwaga": "The second <code>set_title</code> replaces the first — one title is left."
    },
    {
     "etykieta": "ax.title()",
     "uwaga": "<code>ax.title(\"…\")</code> → <code>TypeError: 'Text' object is not callable</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "fig.suptitle (the whole)"
   ],
   null,
   [
    null,
    "plt.title or ax.set_title"
   ],
   null
  ]
 },
 "metoda-wizualizacja-standard-wykresu-viz-6": {
  "nazwa": "ax.set_xlabel(text)",
  "regula": "ax.set_xlabel(\"…\") labels the horizontal X axis: what is on it and in what units (e.g. \"amount [PLN]\").",
  "opis": "<p>1. — the axis label (best with a unit, e.g. <code>\"mass [g]\"</code>); <code>fontsize=</code> — size; <code>labelpad=</code> — distance from the axis.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "label"
    }
   ],
   "dane": "_T = {'has no attribute': 'ax has no <code>xlabel</code> — in the ax style the method is called <code>set_xlabel</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _o = f'X axis label: <code>{ax.get_xlabel()}</code> — with the unit in brackets.'\n    if ax.get_xlabel() == '': _o = '<span class=\"zle\">The X axis has no label, and there is no error</span> — <code>ax.set_xlabel = \"kwota\"</code> is an assignment: it replaces the method with a text instead of calling it. A call has brackets: <code>ax.set_xlabel(\"kwota\")</code>.'\n    _rys = {'opis': _o}\n# p2: labelpad\nif not _blad and 'labelpad' in '''{X}''': _rys['opis'] += ' <code>labelpad=15</code> — the label moved 15 points away from the axis numbers (default 4); it helps when the label runs into rotated tick labels.'",
   "pulapki": [
    {
     "etykieta": "= instead of brackets",
     "uwaga": "<code>ax.set_xlabel = \"kwota\"</code> raises no error, but there is no label — it is an assignment, not a call."
    },
    {
     "etykieta": "ax.xlabel()",
     "uwaga": "<code>ax.xlabel(\"kwota\")</code> → <code>AttributeError</code>; in the ax style: <code>set_xlabel</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "plt.xlabel or ax.set_xlabel"
   ]
  ]
 },
 "metoda-wizualizacja-standard-wykresu-viz-7": {
  "nazwa": "ax.set_ylabel(text)",
  "regula": "ax.set_ylabel(\"…\") labels the vertical Y axis of the given chart.",
  "sens": "With several charts side by side you label each one separately.",
  "opis": "<p>1. — the Y axis label (with a unit); <code>fontsize=</code>; <code>color=</code> — the label colour (with two Y axes — in the line colour).</p><p><code>labelpad=10</code> — distance of the label from the axis in points (larger = further from the axis numbers; useful when the label runs into the tick labels).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "label",
     "opcje": [
      [
       "each separately"
      ]
     ]
    }
   ],
   "dane": "_T = {'numpy.ndarray': '<code>axes</code> is an array of charts, not one chart — label <code>axes[0]</code>, <code>axes[1]</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _l, _p = axes[0].get_ylabel(), axes[1].get_ylabel()\n    _o = f'Left: <code>{_l}</code>, right: <code>{_p}</code> — each chart has its own label.'\n    if not _l: _o = f'<span class=\"zle\">The left chart has no label, and the right one got <code>{_p}</code></span> — plt.ylabel labels only the CURRENT (last) chart. In a grid always <code>axes[i].set_ylabel</code>.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "plt.ylabel in a grid",
     "uwaga": "<code>plt.ylabel(\"…\")</code> labels only the last chart — and with the wrong description (the right one shows the number of bills)."
    },
    {
     "etykieta": "axes.set_ylabel",
     "uwaga": "<code>axes.set_ylabel</code> → <code>AttributeError: 'numpy.ndarray'…</code>; you label a single chart."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "grid of charts"
   ],
   [
    null,
    "twinx (a second Y axis)"
   ],
   [
    null,
    "plt.ylabel or ax.set_ylabel"
   ]
  ]
 },
 "metoda-wizualizacja-standard-wykresu-viz-4": {
  "_nazwy": {
   "wykonanie": "actual",
   "seria": "series"
  },
  "regula": "ax.legend() adds a legend: which line (colour) is which series.",
  "sens": "It takes the names from label= given when drawing.",
  "opis": "<ul><li>names from <code>label=</code> when drawing</li><li><code>loc=</code> — the place: <code>\"upper left\"</code>, <code>\"lower right\"</code>, <code>\"best\"</code></li><li><code>ncol=</code> — in several columns</li><li><code>title=</code> — the legend title; a list of names in <code>ax.legend([...])</code> follows the drawn series in order</li></ul><ul><li>A legend next to the chart: <code>ax.legend(loc=\"upper left\", bbox_to_anchor=(1.02, 1))</code> — the anchor point in axis fractions (1 = the right edge), then <code>tight_layout</code></li><li><code>frameon=False</code> — no frame</li><li><code>fancybox</code>, <code>shadow</code> — a rounded frame, a shadow</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "plan name",
     "opcje": [
      null,
      [
       "(none)"
      ]
     ]
    },
    {
     "etykieta": "names",
     "opcje": [
      [
       "from label="
      ],
      [
       "list [\"plan\", \"actual\"]"
      ]
     ]
    },
    {
     "etykieta": "place",
     "opcje": [
      null,
      null,
      null,
      [
       "next to: bbox_to_anchor + upper left"
      ],
      [
       "next to: bbox_to_anchor + upper right"
      ]
     ]
    },
    {
     "etykieta": "frame",
     "opcje": [
      [
       "frame (default)"
      ]
     ]
    },
    {
     "etykieta": "title / columns",
     "opcje": [
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "import numpy as _np\n_lg = ax.get_legend(); fig.canvas.draw()\n_tx = [t.get_text() for t in _lg.get_texts()]\n_bl, _ba = _lg.get_window_extent(), ax.get_window_extent()\n_wsrodku = _bl.x0 < _ba.x1 - 1 and _bl.x1 > _ba.x0 + 1 and _bl.y0 < _ba.y1 - 1 and _bl.y1 > _ba.y0 + 1\n_zas = 0\nfor _l in ax.get_lines():\n    _x, _y = _l.get_data(); _xs = _np.linspace(min(_x), max(_x), 41); _ys = _np.interp(_xs, _x, _y)\n    _zas += sum(_bl.contains(*ax.transData.transform((a, b))) for a, b in zip(_xs, _ys))\n_n = '''{N}'''\nif _n:\n    _o = '<span class=\"zle\">The solid line is labelled \"plan\", the dashed one \"wykonanie\"</span> — the list in ax.legend([...]) follows the drawn lines IN ORDER, and the first one drawn was \"wykonanie\". Safer: <code>label=</code> on every line.'\nelif len(_tx) < 2:\n    _o = '<span class=\"zle\">Only ' + (_tx[0] if _tx else 'nothing') + ' in the legend</span> — the legend shows only series with <code>label=</code>; a line without a name is left out.'\nelif not _wsrodku:\n    _o = 'The legend <b>next to</b> the chart — it covers nothing. <code>bbox_to_anchor=(1.02, 1)</code> is a point just past the right edge, and <code>loc=\"upper left\"</code> says by which corner the legend attaches to it.'\nelif _zas:\n    _o = f'<span class=\"zle\">The legend covers {_zas} of 82 line points</span>.' + (' With <code>bbox_to_anchor</code> the corner in <code>loc</code> is the corner of the LEGEND, not of the chart: \"upper right\" attaches it by its top right corner to the point past the edge, so it slides onto the chart.' if 'bbox' in '''{M}''' else ' Change <code>loc</code> or use <code>loc=\"best\"</code> — matplotlib picks the emptiest corner by itself.')\nelse:\n    _o = 'In the legend: ' + ', '.join(_tx) + ' — in drawing order; the legend in the corner of the chart covers no line.'\n_r = '''{R}{T}'''\nif 'frameon' in _r: _o += ' Without a frame (<code>frameon=False</code>) the legend blends into the chart.'\nif 'shadow' in _r: _o += ' <code>shadow=True</code> — a shadow under the frame.'\nif 'title' in _r: _o += ' Above the names the legend title (<code>title=</code>).'\nif 'ncol' in _r: _o += ' <code>ncol=2</code> — names side by side, a lower legend.'\n_rys = {'opis': _o, 'porownaj': {'covered line points': int(_zas), 'names in the legend': len(_tx)}}\n# p2: fancybox\nif 'fancybox' in '''{R}''': _rys['opis'] += ' <code>fancybox=False</code> — a frame with sharp corners (rounded by default).'",
   "pulapki": [
    {
     "etykieta": "list in the wrong order",
     "uwaga": "<code>ax.legend([\"plan\", \"wykonanie\"])</code> assigns names in drawing order — the lines get each other's labels."
    },
    {
     "etykieta": "label on only one",
     "uwaga": "The plan without <code>label=</code> — the legend has only \"wykonanie\"."
    },
    {
     "etykieta": "legend covers the line",
     "uwaga": "In the top right corner the legend lies on the end of the \"wykonanie\" line. <code>loc=\"best\"</code> or a legend next to the chart (<code>bbox_to_anchor</code>) covers nothing."
    },
    {
     "etykieta": "wrong corner with bbox_to_anchor",
     "uwaga": "With <code>bbox_to_anchor</code> <code>loc</code> says BY WHICH CORNER OF THE LEGEND to attach it to the point. \"upper right\" → the legend lies to the left of the point, that is on the chart. A legend next to it: <code>loc=\"upper left\"</code>. In the <code>plt.show()</code> window or in <code>savefig</code> without <code>bbox_inches=\"tight\"</code> add <code>plt.tight_layout()</code>, because a legend beyond the edge may get cut off."
    }
   ]
  },
  "dalej": [
   [
    null,
    "plt.plot (label=)"
   ],
   [
    null,
    "legend with two axes"
   ],
   [
    null,
    "legend from hue (seaborn)"
   ],
   null
  ]
 },
 "metoda-wizualizacja-standard-wykresu-viz-3": {
  "regula": "ax.grid() turns on a helper grid — it is easier to read how much a bar or a point is.",
  "sens": "A faint grid (alpha) does not cover the data.",
  "opis": "<p><code>alpha=</code> (0–1) — how faint the lines are; <code>axis=\"y\"</code> / <code>\"x\"</code> / <code>\"both\"</code> — which grid; <code>ls=</code>, <code>lw=</code> — style and width; <code>ax.set_axisbelow(True)</code> — the grid under the data.</p><p><code>which=\"major\"</code> (default) — a grid at the major ticks; <code>which=\"minor\"</code> — at the minor ones (first <code>ax.minorticks_on()</code> or <code>set_minor_locator</code>); <code>which=\"both\"</code> — both, the minor one usually fainter.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "grid",
     "opcje": [
      null,
      null,
      [
       "ax.grid() twice"
      ]
     ]
    },
    {
     "etykieta": "under the bars"
    }
   ],
   "dane": "_wid = ax.yaxis.get_gridlines()[0].get_visible()\n_o = 'A horizontal grid makes reading heights easier; a faint one (alpha=0.3) does not distract from the bars.'\nif not _wid: _o = '<span class=\"zle\">There is no grid</span> — <code>ax.grid()</code> WITHOUT arguments toggles the grid: the first turns it on, the second turns it off. Give an argument (<code>alpha=…</code> or <code>True</code>).'\nelif not '''{AB}''' and 'lw=2' in '''{G}''': _o = '<span class=\"zle\">The grid lines cut through the bars</span> — by default the grid is drawn ABOVE the bars. <code>ax.set_axisbelow(True)</code> hides it underneath.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "grid() twice",
     "uwaga": "A second <code>ax.grid()</code> without arguments turns the grid off."
    },
    {
     "etykieta": "grid over the bars",
     "uwaga": "A thick grid (<code>lw=2</code>) clearly cuts through the bars — by default it lies above them."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "axhline (one line)"
   ],
   [
    null,
    "spines (frames)"
   ],
   [
    null,
    "sns.set_theme (grid globally)"
   ]
  ]
 },
 "metoda-mpl-api-dopracowanie-1": {
  "nazwa": "ax.set_xlim(low, high)",
  "regula": "ax.set_xlim(from, to) sets which piece of the X axis you see — like zooming the window.",
  "sens": "Data outside the window are still in the chart, you just do not see them.",
  "opis": "<p><code>set_xlim(from, to)</code>; one bound: <code>set_xlim(left=0)</code>; the reverse order flips the axis; <code>ax.get_xlim()</code> — reading; it does not remove data. The call <code>ax.set_aspect(\"equal\")</code> — the same scale on both axes (a circle looks like a circle, angles and distances are true — e.g. the L1 \"diamond\" and the L2 \"circle\" in regularisation).</p><p>Everything at once: <code>ax.set(xlim=(0, 10), ylim=(0, 1), xticks=[], yticks=[])</code> (empty lists hide the ticks — e.g. for images). The call <code>ax.set_aspect(\"equal\", adjustable=\"box\")</code> — 1 unit on X = 1 on Y (circles are round). The parameter <code>adjustable</code> says what to adjust: the frame (<code>\"box\"</code>) or the range (<code>\"datalim\"</code>).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "X window",
     "opcje": [
      [
       "(automatic)"
      ]
     ]
    },
    {
     "etykieta": "axis range and ticks"
    },
    {
     "etykieta": "equal axis scale"
    }
   ],
   "dane": "_l = ax.get_xlim()\n_o = f'You see x from {_l[0]:g} to {_l[1]:g}; the point x = 4 is outside the window, but still belongs to the line (points in the line: {len(ax.lines[0].get_xdata())}).'\nif '''{L}''' == '': _o = f'The window picked by itself: from {_l[0]:.2f} to {_l[1]:.2f} — with a small margin around the data.'\nelif _l[0] > _l[1]: _o = '<span class=\"zle\">The X axis decreases to the right</span> — <code>set_xlim(3, 0)</code> flips the axis (the first number is on the left). No error.'\nelif _l[0] >= 10: _o = '<span class=\"zle\">An empty chart, no error</span> — the window 10–20 contains no point (the data have x from 1 to 4).'\n_rys = {'opis': _o}\n# p2: ax.set / adjustable\nfig.canvas.draw()\n_l, _y = ax.get_xlim(), ax.get_ylim()\n_bx = ax.get_position()\n_tk, _as = '''{TK}''', '''{AS}'''\nif 'xlim=(0, 5)' in _tk: _o = 'ax.set(xlim=(0, 5), ylim=(0, 20)) — one call instead of set_xlim + set_ylim; window 0–5 × 0–20, all points visible.' + (' (The earlier set_xlim was overwritten.)' if '''{L}''' else '')\nelif 'xticks' in _tk: _o += ' <code>xticks=[1, 2, 3, 4]</code>, <code>yticks=[0, 8, 16]</code> — ticks and labels only where you put them (the Y axis without 4 and 12).'\nif 'box' in _as: _o = f'<code>set_aspect(\"equal\")</code>: 1 on the X axis = 1 on the Y axis. <code>adjustable=\"box\"</code> changes the SHAPE of the frame — the chart became narrow ({_bx.width / _bx.height * 4.5 / 3:.2f} : 1), the x window {_l[0]:g}–{_l[1]:g} stayed.'\nelif 'datalim' in _as: _o = f'<code>adjustable=\"datalim\"</code> keeps the frame and changes the axis RANGE: x from {_l[0]:.1f} to {_l[1]:.1f}.' + (' <span class=\"zle\">Your set_xlim / xlim was lost with no error</span> — with \"datalim\" matplotlib may change the bounds so that the scale is equal. A fixed window + an equal scale → <code>adjustable=\"box\"</code>.' if ('''{L}''' or 'xlim' in _tk) else '')\n_rys = {'opis': _o, 'porownaj': {'x window from': round(_l[0], 1), 'x window to': round(_l[1], 1)}}",
   "pulapki": [
    {
     "etykieta": "reversed bounds",
     "uwaga": "<code>set_xlim(3, 0)</code> flips the axis — values decrease to the right."
    },
    {
     "etykieta": "a window without data",
     "uwaga": "<code>set_xlim(10, 20)</code> shows an empty chart — the data are there, but outside the window."
    },
    {
     "etykieta": "xlim lost with datalim",
     "uwaga": "<code>set_xlim(0, 3)</code> + <code>set_aspect(\"equal\", adjustable=\"datalim\")</code>: matplotlib silently changes the X window so that 1 on X equals 1 on Y — your bounds disappear with no error."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "log scale"
   ],
   [
    null,
    "sharex (shared scale)"
   ]
  ]
 },
 "metoda-mpl-api-dopracowanie-8": {
  "_nazwy": {
   "slupki": "bars",
   "sklep": "shop"
  },
  "nazwa": "ax.set_ylim(low, high)",
  "regula": "ax.set_ylim(from, to) sets the visible range of the Y axis.",
  "sens": "With bars the axis starts at 0 — otherwise small differences look huge.",
  "opis": "<p><code>set_ylim(from, to)</code>, e.g. <code>(0, 100)</code>; <code>set_ylim(bottom=0)</code> — only the bottom; with an outlier: zoom in, but say so in the title.</p><p><code>ax.invert_yaxis()</code> — flips the Y axis (first place of a ranking at the top in <code>barh</code>); <code>ax.invert_xaxis()</code> — the X axis.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "Y range"
    }
   ],
   "dane": "_l = ax.get_ylim()\n_o = 'Axis from 0: the bars 98 and 100 are almost equal — and so they really are (a 2% difference).'\nif _l[0] > 0: _o = '<span class=\"zle\">B looks 3 times taller than A</span>, but the difference is 2% — the Y axis starts at 97. With bars always from 0 (with lines you may zoom in, but mark it).'\nelif _l[1] < 98: _o = '<span class=\"zle\">Both bars cut at 50 and they look the same</span> — set_ylim does not remove data, it only cuts the view; the numbers above the bars also vanished out of frame.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "axis not from zero",
     "uwaga": "<code>set_ylim(97, 100.5)</code>: 98 and 100 look like \"three times more\"."
    },
    {
     "etykieta": "cut bars",
     "uwaga": "<code>set_ylim(0, 50)</code> cuts both bars — they look equal."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "log scale (very different numbers)"
   ],
   null,
   null
  ]
 },
 "metoda-viz-yscale": {
  "_nazwy": {
   "sklepy": "shops",
   "sprzedaz": "sales"
  },
  "regula": "ax.set_yscale(\"log\") changes the Y axis to logarithmic: each equal step up is a multiplication ×10 (10, 100, 1000…).",
  "sens": "Then small and huge values fit at once.",
  "opis": "<ul><li><code>\"linear\"</code> (default) / <code>\"log\"</code></li><li><b>X axis:</b> <code>set_xscale</code>; always label the axis \"log scale\"</li><li>bars on a log scale do not start at zero — do not compare their lengths like ordinary ones</li><li><b>In the plt style:</b> <code>plt.xscale(\"log\")</code> / <code>plt.yscale(\"log\")</code></li><li>the shortcuts <code>ax.semilogx(x, y)</code>, <code>ax.semilogy(x, y)</code>, <code>ax.loglog(x, y)</code> draw right away with a logarithmic axis — typically for a score against <code>alpha</code> or the learning rate (0.001, 0.01, 0.1, 1…)</li></ul><p><code>ax.set_yscale(\"symlog\", linthresh=1)</code> — a logarithm for large values on BOTH sides of zero, and a linear scale in the band (−1, 1). An ordinary <code>\"log\"</code> will not show zeros or negative numbers (e.g. profit / loss, residuals).</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: set_ylabel"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "scale"
    },
    {
     "etykieta": "data"
    }
   ],
   "dane": "_s = '''{S}'''\n_o = 'Linear scale: shop D hides the rest — A (120) and B (950) are lines at zero.'\nif _s == '\"log\"': _o = 'Log scale: each grid step up is ×10 — you see all the shops. A difference in height is a RATIO: D is 2000 times larger than A, and the bar is \"only\" a bit taller.'\nif _s == '\"log\"' and sprzedaz[0] == 0: _o = '<span class=\"zle\">Shop A (0) disappeared from the chart, no error</span> — the logarithm of zero does not exist. Zero and negative numbers will not show on a log scale.'\nif 'symlog' in _s:\n    _lt = 1000 if 'linthresh' in _s else 2\n    _o = f'Symlog scale: linear from −{_lt} to {_lt}, beyond that like log — zero (and negative numbers) fit too.' + (' Shop A (0) stands at zero, it does not vanish as on the log scale.' if sprzedaz[0] == 0 else '')\n    _o += ' <code>linthresh=1000</code> — a linear band up to 1000: you compare A (120) and B (950) the usual way, higher up each grid step is ×10.' if _lt == 1000 else ' The default <code>linthresh=2</code> is a band only up to 2 — with sales in the hundreds almost the whole axis is logarithmic.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "zero on a log scale",
     "uwaga": "Sales of 0 on a log scale simply disappear — no error."
    },
    {
     "etykieta": "grid step = ×10",
     "uwaga": "On a log scale bar D is \"only\" a bit taller than C, although it is 16 times more."
    },
    {
     "etykieta": "zero on symlog",
     "uwaga": "<code>set_yscale(\"symlog\", linthresh=1000)</code>: sales of 0 stay on the chart (in the linear band around zero), and large values still fit as on a log scale."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "histogram with a long tail"
   ],
   [
    null,
    "boxplot (log scale)"
   ]
  ]
 },
 "metoda-mpl-api-dopracowanie-2": {
  "nazwa": "ax.set_xticks(positions)",
  "regula": "ax.set_xticks(positions) decides at which places of the X axis the tick marks stand — e.g. only at whole numbers.",
  "opis": "<p>1. — a list of tick positions; <code>labels=</code> — labels right away (<code>ax.set_xticks([1, 2, 3], [\"Jan\", \"Feb\", \"Mar\"])</code>); <code>[]</code> — no ticks; the same for Y: <code>set_yticks</code>. In the plt style: <code>plt.xticks(positions, labels, rotation=45)</code> and <code>plt.yticks(positions)</code>. Ticks at an equal step (every 5) without writing out a list — <code>MultipleLocator</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "ticks",
     "opcje": [
      [
       "(automatic)"
      ]
     ]
    }
   ],
   "dane": "fig.canvas.draw()\n_t = [float(t) for t in ax.get_xticks()]\n_l = ax.get_xlim()\n_o = 'Ticks: ' + ', '.join(f'{t:g}' for t in _t) + '.'\nif '''{T}''' == '': _o = 'Automatic ticks: ' + ', '.join(f'{t:g}' for t in _t) + ' — fractions too (1.5, 2.5), although the bars stand only at 1, 2 and 3.'\nelif len(_t) > 5: _o = f'<span class=\"zle\">The bars got squeezed to the left</span> — set_xticks WIDENS the axis to fit all the ticks (now from {_l[0]:g} to {_l[1]:g}). Give positions only within the data range.'\nelif not _t: _o = 'No ticks and no labels on the X axis — used for charts where the axis means nothing.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "ticks outside the data",
     "uwaga": "<code>set_xticks(range(0, 10))</code> stretches the axis to 9 — the bars 1–3 land in the corner."
    },
    {
     "etykieta": "automatic fractions",
     "uwaga": "Without set_xticks a number axis has ticks 1.0, 1.5, 2.0… — although the data are only at 1, 2, 3."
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
    "MultipleLocator (every n)"
   ]
  ]
 },
 "metoda-viz-multiplelocator": {
  "nazwa": "MultipleLocator(step)",
  "regula": "ax.xaxis.set_major_locator(MultipleLocator(n)) puts tick marks every n units (every 5, every 0.5) — they fit the data range by themselves, without writing out a list of positions as in set_xticks.",
  "opis": "<p><code>MultipleLocator(step)</code> (from <code>matplotlib.ticker</code>) — how many units between ticks; <code>ax.yaxis.set_major_locator(…)</code> — the same for the Y axis.</p><p><code>ax.xaxis.set_minor_locator(MultipleLocator(1))</code> — small helper ticks every 1 (no labels); the grid for them is turned on by <code>ax.grid(which=\"minor\")</code>; <code>AutoMinorLocator()</code> — picks by itself.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "major ticks",
     "opcje": [
      [
       "(automatic)"
      ],
      [
       "every 5 (X)"
      ],
      [
       "every 0.5 (X)"
      ],
      [
       "every 1 (Y axis)"
      ]
     ]
    },
    {
     "etykieta": "minor ticks",
     "opcje": [
      null,
      [
       "every 1 + grid"
      ]
     ]
    }
   ],
   "dane": "_T = {'1D': 'set_xticks wants a list of positions, e.g. [0, 5, 10]. \"Every 5\" is written as MultipleLocator(5).', 'len()': 'set_xticks wants a list of positions, e.g. [0, 5, 10]. \"Every 5\" is written as MultipleLocator(5).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    fig.canvas.draw()\n    _l = ax.get_xlim(); _t = [t for t in ax.get_xticks() if _l[0] <= t <= _l[1]]\n    if '''{K}''' == '': _o = 'Automatic ticks: ' + ', '.join(f'{t:g}' for t in _t) + '.'\n    elif len(_t) > 15: _o = f'<span class=\"zle\">{len(_t)} ticks on the X axis</span> — the labels overlap. A larger step.'\n    elif 'yaxis' in '''{K}''': _o = 'Y axis ticks every 1 (' + str(len([t for t in ax.get_yticks() if ax.get_ylim()[0] <= t <= ax.get_ylim()[1]])) + ' ticks); the X axis automatic.'\n    else: _o = 'Ticks at an equal step: ' + ', '.join(f'{t:g}' for t in _t) + '.'\n    if '''{M}''': _o += ' Minor ticks every 1 with a faint grid — values are easier to read.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "too dense",
     "uwaga": "A step of 0.5 on an axis from 0 to 20 is about 40 ticks — the labels merge into one smudge. Choose the step so that there are about 5–10 ticks."
    },
    {
     "etykieta": "a number in set_xticks",
     "uwaga": "<code>ax.set_xticks(5)</code> does not mean \"every 5\" — set_xticks wants a LIST of positions, so an error pops up. \"Every 5\" is exactly MultipleLocator(5)."
    }
   ]
  },
  "dalej": [
   [
    null,
    "set_xticks (specific positions)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-mpl-api-dopracowanie-9": {
  "_nazwy": {
   "kategorie": "categories"
  },
  "nazwa": "ax.set_xticklabels(labels, rotation=...)",
  "regula": "ax.set_xticklabels(labels) writes your own labels under the X axis ticks (e.g. month names), and rotation= turns them when they are long.",
  "opis": "<p>1. — a list of labels (as many as ticks, in the same order); first <code>set_xticks</code>, then the labels; <code>rotation=</code> — rotation in degrees; <code>ha=\"right\"</code> — alignment when rotated.</p><p><code>ax.set_yticklabels</code> — the same for the Y axis; without giving labels you rotate with <code>ax.tick_params(axis=\"x\", labelrotation=45)</code> (also <code>labelsize=</code>); with dates on the X axis <code>fig.autofmt_xdate()</code> rotates and aligns the labels by itself.</p><p>Changing many texts at once: <code>plt.setp(ax.get_xticklabels(), rotation=45, ha=\"right\")</code>; a single text is an object with the methods <code>set_fontsize(9)</code>, <code>set_color(…)</code>; the colour bar label: <code>cbar.set_label(\"count\")</code>.</p><p>Changing the look of existing labels without giving the text again: <code>plt.setp(ax.get_xticklabels(), rotation=45, ha=\"right\")</code>, <code>for t in ax.get_yticklabels(): t.set_fontsize(8)</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "labels"
    },
    {
     "etykieta": "label rotation"
    },
    {
     "etykieta": "alignment"
    },
    {
     "etykieta": "rotating existing labels"
    }
   ],
   "dane": "_p = [t.get_text() for t in ax.get_xticklabels()]\n_o = f'Labels rotated by {R}°, aligned \"{HA}\" — with a 30–45° rotation ha=\"right\" is best: the end of the text stands under the bar.'\nif '{ET}' != 'kategorie': _o = '<span class=\"zle\">The labels do not match the bars</span> — <code>' + _p[0] + '</code> stands under the Electronics bar (120). set_xticklabels writes the texts in order, without checking what they belong to.'\nelif {R} in (30, 45) and '{HA}' == 'center': _o = '<span class=\"zle\">Rotated labels \"run away\" to the right</span> — with ha=\"center\" the middle of the text stands under the bar, and the end under the next one. When rotating: <code>ha=\"right\"</code>.'\nelif {R} == 0: _o = '<span class=\"zle\">Long names overlap</span> — with rotation=0 they do not fit under narrow bars. Rotate them or use barh.'\n_rys = {'opis': _o}\n# p2: labelrotation\nif '''{TP}''' and '{ET}' == 'kategorie':\n    _o = f'<code>tick_params(axis=\"x\", labelrotation=60)</code> rotates the labels that already exist — without giving the list again; it overwrote rotation={R} (now {ax.get_xticklabels()[0].get_rotation():.0f}°). ha stays from set_xticklabels (\"{HA}\").'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a different list of labels",
     "uwaga": "Labels from <code>sorted(kategorie)</code>: under the Electronics bar stands <code>\"Artykuły biurowe\"</code> — no error."
    },
    {
     "etykieta": "rotation without ha=\"right\"",
     "uwaga": "rotation=45 with ha=\"center\" — the texts shift under the neighbouring bars."
    },
    {
     "etykieta": "no rotation",
     "uwaga": "rotation=0 — long names overlap."
    }
   ]
  },
  "dalej": [
   [
    null,
    "set_xticks (first)"
   ],
   [
    null,
    "barh (long names)"
   ],
   null,
   null
  ]
 },
 "metoda-mpl-api-dopracowanie-3": {
  "_nazwy": {
   "kwoty": "amounts",
   "linia": "line"
  },
  "regula": "ax.axvline(x) draws a vertical line through the whole chart at x — e.g. the mean on a histogram or the date of an event.",
  "opis": "<p>1. — the x position (in data units); <code>color=</code>, <code>ls=\"--\"</code>, <code>label=</code>; <code>ymin</code>, <code>ymax</code> — fractions of the axis height (0–1), not y values.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "x of the line",
     "opcje": [
      null,
      null,
      [
       "100 (threshold)"
      ]
     ]
    }
   ],
   "dane": "_x = float({X})\n_o = f'The line at x = {_x:g}. The mean (4) lies to the right of the median (3) — one large amount (8) pulls the mean up.'\nif _x == 3: _o = 'Median = 3: half of the amounts are smaller, half larger. With one large amount the median describes a \"typical\" bill better than the mean (4).'\nelif _x >= 100: _o = f'<span class=\"zle\">The histogram got squeezed to the left</span> — axvline widens the X axis to fit the line (now up to {ax.get_xlim()[1]:.0f}). A line outside the data range spoils readability.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a line outside the data",
     "uwaga": "<code>axvline(100)</code> with data 2–8 stretches the axis to about 105 — the bars land in the corner."
    },
    {
     "etykieta": "median vs mean",
     "uwaga": "With one large amount the median (3) and the mean (4) stand in different places."
    }
   ]
  },
  "dalej": [
   [
    null,
    "axhline (horizontal)"
   ],
   null,
   null,
   [
    null,
    "legend"
   ]
  ]
 },
 "metoda-mpl-api-dopracowanie-10": {
  "_nazwy": {
   "sprzedaz": "sales",
   "linia": "line"
  },
  "regula": "ax.axhline(y) draws a horizontal line through the whole chart at height y — a threshold, a target or the mean.",
  "opis": "<p>1. — the height y (in data units); <code>color=</code>, <code>ls=</code>, <code>label=</code>; <code>xmin</code>, <code>xmax</code> — fractions of the axis width (0–1); a segment in x units: <code>ax.hlines(y, x_from, x_to)</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "height",
     "opcje": [
      [
       "mean (4.5)"
      ],
      [
       "target 6"
      ],
      [
       "target 50"
      ]
     ]
    },
    {
     "opcje": [
      [
       "(full width)"
      ],
      null,
      [
       "xmax=3 (like x)"
      ]
     ]
    }
   ],
   "dane": "_y = float({Y})\n_o = f'The line at height {_y:g}; above it: ' + ', '.join(str(s) for s in sprzedaz if s > _y) + '.'\nif '{XM}' == ', xmax=3': _o = '<span class=\"zle\">A line across the whole width, not up to x = 3</span> — xmin / xmax are FRACTIONS of the axis width (0–1), not x values. A line from x = 1 to 3 is drawn by <code>ax.hlines(y, 1, 3)</code>.'\nelif '{XM}' == ', xmax=0.5': _o = 'xmax=0.5 → a line to half the chart WIDTH (an axis fraction, not an x value).'\nelif _y >= 50: _o = '<span class=\"zle\">The data got flattened at the bottom</span> — axhline widens the Y axis to the target of 50, and sales reach only 8.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "xmax like an x value",
     "uwaga": "<code>xmax=3</code> does not shorten the line to x = 3 — it is a fraction of the width, so the line goes across the whole chart."
    },
    {
     "etykieta": "target far from the data",
     "uwaga": "A target of 50 with sales up to 8 — the Y axis grows to 50 and the data line becomes flat."
    }
   ]
  },
  "dalej": [
   [
    null,
    "axvline (vertical)"
   ],
   null,
   [
    null,
    "ax.text (line label)"
   ],
   [
    null,
    "legend"
   ],
   [
    null,
    "ax.vlines / hlines — many segments"
   ]
  ]
 },
 "metoda-viz-vlines": {
  "_nazwy": {
   "dni": "days",
   "sprzedaz": "sales",
   "zamienione": "swapped"
  },
  "regula": "ax.vlines(x, ymin, ymax) draws MANY vertical segments at once — each from ymin to ymax in data units.",
  "sens": "<p>ax.hlines(y, xmin, xmax) — horizontal ones. With a dot at the end you get a lollipop chart instead of bars.</p><p>The difference from <code>axvline</code>: axvline draws ONE line through the whole height, and the length is given in axis fractions (0–1); vlines draws a whole list of segments with lengths in data units.</p><p>Typical uses: a lollipop chart (lighter than bars with many categories), marking error ranges, vertical event markers only up to the height of the point. Siblings: <code>ax.stem(x, y)</code> — a lollipop with one function; <code>ax.errorbar(x, y, yerr)</code> — error segments.</p>",
  "opis": "<p><code>ax.vlines(x, ymin, ymax, colors=, linestyles=)</code> — x, ymin, ymax: numbers or lists of the same length; <code>ax.hlines(y, xmin, xmax)</code> — the same horizontally.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function",
     "opcje": [
      [
       "ax.vlines(days, ymin, sales)"
      ],
      [
       "ax.vlines(sales, ymin, days) — swapped"
      ],
      [
       "ax.hlines(days, xmin, sales)"
      ]
     ]
    },
    {
     "etykieta": "start of the segment"
    }
   ],
   "dane": "_dl = [s - {Y0} for s in sprzedaz]\n_o = f'5 segments from {Y0} to the sales values — the longest is day 2 (7), the shortest day 3 (2).'\nif {Y0} != 0: _o = f'<span class=\"zle\">Segments from {Y0}</span> — day 3 (sales 2) has no line, and day 2 looks {_dl[1] / _dl[0]:.0f}× better than day 1, although it is {7 / 3:.1f}×.'\nif '{KOL}' == 'zamienione': _o = '<span class=\"zle\">Lines in the wrong places</span> — they stand at x = 3, 7, 2, 5, 6 (sales), and their height is the day number.'\nif '{KOL}' == 'hlines': _o = 'A horizontal lollipop: days on the Y axis, length = sales. This is how a ranking of categories is shown.' + (f' <span class=\"zle\">From {Y0}</span> — shorter than in reality.' if {Y0} != 0 else '')\n_rys = {'opis': _o, 'porownaj': {'segment length of day 2': _dl[1]}}",
   "pulapki": [
    {
     "etykieta": "ymin ≠ 0",
     "uwaga": "The segments start at 2, not at 0: the day with a result of 2 has no line at all, and the differences between days look bigger. For amounts (sales, counts) a lollipop starts at 0."
    },
    {
     "etykieta": "x and y swapped",
     "uwaga": "ax.vlines(sprzedaz, 0, dni) — the first argument is the POSITIONS on the X axis. The lines stand at the sales values, and their height is the day number."
    },
    {
     "etykieta": "hlines instead of vlines",
     "uwaga": "Horizontal segments from 0 to the sales for each day — this is how a horizontal lollipop (ranking) is made, but then the Y axis must have categories, not days."
    }
   ]
  },
  "dalej": [
   [
    null,
    "axvline — one line through the whole chart"
   ],
   null,
   [
    null,
    "ax.bar — bars"
   ],
   [
    null,
    "ax.step — steps"
   ]
  ]
 },
 "metoda-mpl-api-dopracowanie-4": {
  "_nazwy": {
   "szczyt": "peak"
  },
  "nazwa": "ax.text(x, y, text)",
  "regula": "ax.text(x, y, \"…\") puts a text at a point of the chart — by default in data coordinates (where the points lie).",
  "opis": "<p><code>x, y</code> — data coordinates; <code>ha=</code> / <code>va=</code> — horizontal / vertical alignment; <code>fontsize=</code>; <code>transform=ax.transAxes</code> — coordinates as axis fractions (0–1).</p><p><code>fontfamily=\"monospace\"</code> — a font with characters of equal width (columns of numbers in the text line up); <code>bbox={\"boxstyle\": \"round\", \"facecolor\": \"white\"}</code> — a frame with a background under the text. A whole table of numbers under the chart: <code>ax.table(cellText=rows, colLabels=names, loc=\"bottom\")</code>.</p><p><code>style=\"italic\"</code> (= <code>fontstyle</code>) — italics; <code>weight=\"bold\"</code> — bold.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "position"
    },
    {
     "etykieta": "horizontal alignment"
    },
    {
     "etykieta": "coordinates",
     "opcje": [
      [
       "data (default)"
      ],
      [
       "axes: transform=ax.transAxes"
      ]
     ]
    },
    {
     "etykieta": "vertical alignment"
    },
    {
     "etykieta": "text look",
     "opcje": [
      null,
      [
       "bbox={…} (frame)"
      ]
     ]
    },
    {
     "etykieta": "table next to the text",
     "opcje": [
      null,
      null,
      null,
      [
       "cellText=[4, 8, 6] (flat list)"
      ]
     ]
    }
   ],
   "dane": "fig.canvas.draw()\n_l = ax.get_xlim()\n_x = float('{P}'.split(',')[0])\n_o = 'The text above the peak; ha= says which end of the text stands at point x (center — the middle).'\nif not '''{TR}''' and _x > _l[1]: _o = f'<span class=\"zle\">You cannot see the text, and there is no error</span> — (10, 10) lies outside the axes (x up to {_l[1]:.1f}); ax.text does NOT widen the axes, unlike lines. <code>clip_on=True</code> cuts off everything that sticks out beyond the chart frame (without it the text would hang far away, and the picture would stretch to fit it).'\nelif '''{TR}''' and _x == 0.5: _o = 'transform=ax.transAxes: (0.5, 0.9) is the middle of the width and 90% of the chart height — the text stands in the same place regardless of the data.'\nelif '''{TR}''' and _x > 1: _o = '<span class=\"zle\">The text is outside the chart</span> — with transAxes the coordinates are axis fractions (0–1), and (2, 8) goes far out of frame.'\nelif not '''{TR}''' and _x < 1: _o = '<span class=\"zle\">The text is in the wrong place</span> — (0.5, 0.9) are data coordinates, not \"the middle of the chart\". The middle of the axes is given by <code>transform=ax.transAxes</code>.'\n_rys = {'opis': _o}\n# p2: bbox / fontfamily / weight / table\n_st, _tb = '''{ST}''', '''{TB}'''\nif _blad and 'bbox=True' in _st: _o = '<span class=\"zle\">Error: bbox=True</span> — <code>bbox</code> is a DICTIONARY describing the frame, not a switch: <code>bbox={\"facecolor\": \"white\", \"edgecolor\": \"gray\"}</code>.'\nelif _blad and 'cellText=[4' in _tb: _o = '<span class=\"zle\">Error: a flat list in cellText</span> — a table is a list of ROWS, and each row is a list of cells: <code>cellText=[[4, 8, 6]]</code> (one row, three cells).'\nelif _blad: _o = '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _blad.split(': ', 1)[-1]\nelse:\n    if '{VA}' == 'top' and not '''{TR}''' and _x == 2: _o += ' <code>va=\"top\"</code> (full name: <code>verticalalignment</code>) — the point is at the TOP edge of the text, so the text hangs below the peak and runs into the line.'\n    if 'bbox' in _st: _o += ' <code>bbox={…}</code> — the text in a rounded frame with a white background: readable even on the line.'\n    elif 'monospace' in _st: _o += ' <code>fontfamily=\"monospace\"</code> — a font with a fixed character width, <code>weight=\"bold\"</code> — bold.'\n    if 'colWidths' in _tb: _o += ' A table in the corner: <code>colWidths=[0.2, 0.2, 0.2]</code> — each column 20% of the axis width, <code>cellLoc=\"center\"</code> — numbers in the middle of the cells (right-aligned by default).'\n    elif _tb: _o += ' A table in the bottom right corner: <code>cellText</code> — rows of cells, <code>colLabels</code> — column headers. <span class=\"zle\">Without colWidths the table takes the whole axis width and covers the point (1, 4)</span> — <code>colWidths=[0.2, 0.2, 0.2]</code> narrows it.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "outside the axes",
     "uwaga": "<code>ax.text(10, 10, …)</code> with x from 1 to 3 — the text is beyond the frame, cut off by <code>clip_on=True</code>: invisible, no error."
    },
    {
     "etykieta": "fractions without transAxes",
     "uwaga": "(0.5, 0.9) without <code>transform=ax.transAxes</code> is a data point, not \"the middle at the top\"."
    },
    {
     "etykieta": "cellText as a flat list",
     "uwaga": "<code>ax.table(cellText=[4, 8, 6], …)</code> → TypeError: a table needs a list of rows, that is <code>[[4, 8, 6]]</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "annotate (with an arrow)"
   ],
   null,
   null,
   [
    null,
    "f-string in the text"
   ]
  ]
 },
 "metoda-wizualizacja-matplotlib-oo-viz-3": {
  "_nazwy": {
   "szczyt": "peak"
  },
  "nazwa": "ax.annotate(text, xy, xytext, arrowprops)",
  "regula": "ax.annotate adds a text with an arrow pointing to a specific point — xy is the point, and xytext is the place of the text.",
  "opis": "<p>1. — the text; <code>xy=(x, y)</code> — the point being pointed at; <code>xytext=(x, y)</code> — the place of the text; <code>arrowprops={\"arrowstyle\": \"->\"}</code> — the arrow; <code>textcoords=\"offset points\"</code> — xytext as a shift in points.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "arrow",
     "opcje": [
      null,
      [
       "(none)"
      ]
     ]
    },
    {
     "etykieta": "coordinate system",
     "opcje": [
      [
       "data (default)"
      ]
     ]
    }
   ],
   "dane": "_xy = '''{XY}'''\n_o = 'The arrow runs from the text (1.5, 8) to the point (3, 9) — both pairs in data units.'\nif 'fraction' in _xy: _o = '<code>xycoords=\"axes fraction\"</code>: xy=(1, 1) is the top right CORNER of the frame, not a data point. xytext=(0.3, 0.8) is also in axis fractions — <code>textcoords</code> by default takes the same system as xycoords. This is how you attach a label to a fixed place of the chart, regardless of the data.'\nelif '-60' in _xy: _o = 'xytext=(-60, -20) with <code>textcoords=\"offset points\"</code> — the text 60 points to the left and 20 down from the peak: always equally close to the point, even if the axis range changes.'\nelif 'offset' in _xy: _o = '<span class=\"zle\">The text stuck to the point</span> — with <code>textcoords=\"offset points\"</code> xytext=(1.5, 8) is a shift of 1.5 and 8 POINTS (fractions of a millimetre), not data coordinates. Typically e.g. xytext=(-60, -20).'\nif not '''{AR}''': _o = '<span class=\"zle\">Just the text, no arrow</span> — the arrow is drawn only by <code>arrowprops=</code>.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without arrowprops",
     "uwaga": "Without <code>arrowprops</code> only the text is left at xytext."
    },
    {
     "etykieta": "offset points",
     "uwaga": "<code>textcoords=\"offset points\"</code> changes the meaning of xytext into a shift in points — the text lands right next to the point."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "plt.plot (label the maximum)"
   ],
   null,
   [
    null,
    "legend"
   ],
   [
    null,
    "ax.add_patch — rectangle, circle"
   ]
  ]
 },
 "metoda-viz-add-patch": {
  "_nazwy": {
   "ksztalt": "shape",
   "tak": "yes",
   "nie": "no"
  },
  "regula": "ax.add_patch(shape) adds a geometric figure to the chart: a rectangle (Rectangle), a circle (Circle), a circle slice (Wedge), a polygon (Polygon).",
  "sens": "<p>Most often to MARK an area — a promotion period, a normal range, a frame around an important point. Each shape is given in data units:</p><ul><li><code>Rectangle((x, y), width, height)</code> — (x, y) is the BOTTOM LEFT corner;</li><li><code>Circle((x, y), radius)</code>;</li><li><code>Wedge((x, y), r, angle_from, angle_to)</code> — a piece of cake (this is how <code>pie</code> slices are built).</li></ul><p> The shapes are in <code>matplotlib.patches</code>. To just mark an interval on the X axis it is shorter: <code>ax.axvspan(3, 5, alpha=0.2)</code> (a band through the whole height), on the Y axis — <code>ax.axhspan</code>.</p>",
  "opis": "<p><code>from matplotlib.patches import Rectangle, Circle, Wedge, Polygon</code>; shared: <code>color=</code> / <code>facecolor=</code>, <code>edgecolor=</code>, <code>alpha=</code>, <code>fill=False</code> (just the frame), <code>zorder=</code>.</p><p><code>FancyBboxPatch((x, y), width, height, boxstyle=\"round,pad=0.1\", fc=\"#efe7d6\", ec=\"#4a7a96\", lw=2)</code> — a rectangle with rounded corners (diagrams, e.g. network layers); shortcuts: <code>ec</code> = edgecolor, <code>fc</code> = facecolor, <code>lw</code> = linewidth.</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: alpha=, color="
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "shape"
    },
    {
     "etykieta": "transparency"
    },
    {
     "etykieta": "colour",
     "opcje": [
      null,
      [
       "(none — colours from the constructor)"
      ]
     ]
    },
    {
     "etykieta": "add to the axes",
     "opcje": [
      [
       "ax.add_patch(shape)"
      ],
      [
       "(no add_patch)"
      ]
     ]
    }
   ],
   "dane": "_jest = len(ax.patches) > 0\n_o = 'A red band marks the promotion (days 3–4) — the line underneath is still visible.' if 'Rect' in '''{K}''' else 'A circle around the jump on day 4.'\nif not _jest: _o = '<span class=\"zle\">Nothing was drawn</span> — the shape exists in memory, but it was not added to the axes.'\nelif {A} >= 1: _o = '<span class=\"zle\">Full colour covered the data</span> — the line cannot be seen in the marked place.'\nif _jest and 'Circle' in '''{K}''': _o += ' <span class=\"zle\">The circle looks like an ellipse</span> — the axes have different scales (0–9 and 0–100).'\n_rys = {'opis': _o, 'porownaj': {'shapes on the axes': len(ax.patches), 'alpha': {A}}}\n# p2: facecolor / ec / boxstyle\n_k, _kol = '''{K}''', '''{KOL}'''\nif _jest and 'gold' in _k and _kol: _o = '<span class=\"zle\">The gold rectangle with a black frame came out all red</span> — <code>set_color(\"red\")</code> sets the fill and the outline at once, so it overwrites <code>facecolor=</code> and <code>ec=</code> from the constructor. Keep one: colours in Rectangle(…) or set_color.'\nelif _jest and 'gold' in _k: _o += ' <code>facecolor=\"gold\"</code> — the fill, <code>ec=\"black\"</code> (edgecolor) — the outline; both take the same alpha.'\nelif _jest and 'Fancy' in _k: _o = 'A band with rounded corners: <code>boxstyle=\"round,pad=0.3\"</code> — the frame shape and a margin of 0.3 (in data units) around the rectangle. With axes 0–9 and 0–100 the rounding is visible only horizontally — the same scale pitfall as with the circle.'\nif _jest and not _kol and 'gold' not in _k: _o += ' Without set_color the shape has the default colour (blue).'\n_rys['opis'] = _o",
   "pulapki": [
    {
     "etykieta": "alpha=1 (full colour)",
     "uwaga": "An opaque rectangle covers the line during the promotion — exactly what it was meant to highlight disappears. Markings are made with alpha 0.15–0.3."
    },
    {
     "etykieta": "circle as an ellipse",
     "uwaga": "The X axis has the range 0–10, and Y 0–100, so a circle of radius 1 is stretched vertically. A circle stays a circle with ax.set_aspect(\"equal\") — or mark the point with ax.scatter with a large s."
    },
    {
     "etykieta": "shape without add_patch",
     "uwaga": "Rectangle(...) alone creates an object in memory, but does not draw it — it must be added to the axes."
    },
    {
     "etykieta": "set_color overwrites facecolor",
     "uwaga": "A Rectangle with <code>facecolor=\"gold\", ec=\"black\"</code>, and then <code>set_color(\"red\")</code> — the fill and the outline turn red. set_color changes both colours at once."
    }
   ]
  },
  "dalej": [
   [
    null,
    "ax.annotate — an arrow with a description"
   ],
   null,
   [
    null,
    "fill_between — a band between lines"
   ],
   null
  ]
 },
 "metoda-mpl-api-dopracowanie-5": {
  "_nazwy": {
   "slupki": "bars",
   "napisy": "labels",
   "zł": "PLN"
  },
  "nazwa": "ax.bar_label(container)",
  "regula": "ax.bar_label(slupki) writes each bar's value above it — the reader does not have to guess from the axis.",
  "opis": "<ul><li>1. — the container returned by <code>ax.bar(…)</code></li><li><code>fmt=\"%.1f PLN\"</code> — the format (in matplotlib 3.7+ also <code>\"{:.1f} PLN\"</code>; here, in the browser, only the % style)</li><li><code>padding=</code> — spacing</li><li><code>label_type=\"center\"</code> — inside the bar</li></ul><p>By hand (e.g. an older matplotlib or a label from another column): <code>for p in ax.patches: ax.text(p.get_x() + p.get_width() / 2, p.get_height(), f\"{p.get_height():.0f}\", ha=\"center\", va=\"bottom\")</code>. Each bar is a rectangle with a position and a height.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "\"%.1f PLN\""
      ]
     ]
    },
    null,
    {
     "etykieta": "argument"
    }
   ],
   "dane": "_T = {'has no attribute': 'bar_label needs the CONTAINER of bars — what <code>ax.bar(…)</code> returned (here <code>slupki</code>), not the ax axes.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _t = [t.get_text() for t in napisy]\n    _o = 'Labels: ' + ', '.join(_t) + ('.' if '{LT}' == 'edge' else ' — inside the bars.')\n    if '{F}' == '%d': _o = '<span class=\"zle\">C: 42 instead of 43</span> — \"%d\" cuts off the decimal part (42.9 → 42), and \"%.0f\" rounds (→ 43).'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "%d cuts off",
     "uwaga": "<code>fmt=\"%d\"</code> cuts off the fraction: 42.9 → 42; <code>\"%.0f\"</code> gives 43."
    },
    {
     "etykieta": "ax instead of the bars",
     "uwaga": "<code>ax.bar_label(ax)</code> → <code>AttributeError</code>; you need the result of <code>ax.bar(…)</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "numbers on a countplot"
   ],
   [
    null,
    "format {x:.2f}"
   ]
  ]
 },
 "metoda-wizualizacja-matplotlib-oo-viz-9": {
  "regula": "ax.spines are the frames around the chart (top, right, left, bottom).",
  "sens": "Hiding the top and right ones gives a lighter, cleaner chart.",
  "opis": "<ul><li><code>ax.spines[\"top\"]</code> — one frame (<code>\"top\"</code>, <code>\"right\"</code>, <code>\"left\"</code>, <code>\"bottom\"</code>)</li><li><code>ax.spines[[\"top\", \"right\"]]</code> — several at once</li><li><code>.set_visible(False)</code> — hides</li><li><code>.set_color(…)</code> — colour</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "frames"
    }
   ],
   "dane": "_T = {'gora': 'the frames have English names: <code>\"top\"</code>, <code>\"right\"</code>, <code>\"left\"</code>, <code>\"bottom\"</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _w = {n: s.get_visible() for n, s in ax.spines.items()}\n    _o = 'Visible frames: ' + ', '.join(n for n, v in _w.items() if v) + '.'\n    if not _w['left'] and not _w['bottom']: _o = '<span class=\"zle\">The axis lines disappeared, but the ticks and numbers stayed</span> — the left and bottom frames are the axes themselves; usually you hide the top and the right one.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "wrong frames",
     "uwaga": "Hiding <code>left</code> and <code>bottom</code> takes away the axis lines, and the ticks with numbers hang in the air."
    },
    {
     "etykieta": "a Polish name",
     "uwaga": "<code>ax.spines[\"gora\"]</code> → <code>KeyError: 'gora'</code> (Polish for \"top\")."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "sns.set_theme (ticks style)"
   ],
   null,
   null
  ]
 },
 "metoda-mpl-api-dopracowanie-7": {
  "_nazwy": {
   "macierz": "matrix",
   "obraz": "image",
   "wartość": "value"
  },
  "nazwa": "plt.colorbar(mappable)",
  "regula": "plt.colorbar(image) adds a bar with a colour legend — it says which colour matches which number.",
  "opis": "<p>1. — the object from <code>imshow</code> / <code>scatter(c=…)</code> / <code>hexbin</code>; <code>ax=</code> — next to which chart; <code>label=</code> — the scale label; the colour range is set by <code>vmin=</code> / <code>vmax=</code> when drawing.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "bar",
     "opcje": [
      null,
      [
       "(none)"
      ]
     ]
    },
    {
     "etykieta": "colour range",
     "opcje": [
      [
       "(data min–max)"
      ]
     ]
    }
   ],
   "dane": "_T = {'has no attribute': 'the bar gets the object returned by <code>imshow</code> / <code>scatter</code> / <code>hexbin</code> (here <code>obraz</code>), not the ax axes.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _c = obraz.get_clim()\n    _o = f'Colour scale from {_c[0]:g} to {_c[1]:g} — the brightest cell is 9.'\n    if '{CB}' == 'pass': _o = '<span class=\"zle\">Coloured cells without a legend</span> — you cannot tell whether yellow is a lot or a little. Add a bar to every colour map.'\n    elif '''{VM}''': _o = '<span class=\"zle\">All cells almost equally dark</span> — a 0–100 scale with data 1–9: the differences disappeared. Use a fixed range only to compare several maps.'\n    _rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no bar",
     "uwaga": "Without <code>plt.colorbar</code> the colours have no unit."
    },
    {
     "etykieta": "colorbar(ax)",
     "uwaga": "<code>plt.colorbar(ax)</code> → an error; you need the object returned by imshow."
    },
    {
     "etykieta": "too wide a scale",
     "uwaga": "<code>vmin=0, vmax=100</code> with data 1–9 — the map becomes uniform."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "sns.heatmap (the bar by itself)"
   ],
   [
    null,
    "scatter with colour"
   ]
  ],
  "inne_kody": [
   {
    "nazwa": "📏 ticks",
    "opis": "another example — adds: your own scale of the colour bar"
   }
  ]
 },
 "metoda-viz-twinx": {
  "_nazwy": {
   "sty": "Jan",
   "lut": "Feb",
   "mar": "Mar",
   "kwi": "Apr",
   "miesiace": "months",
   "przychód": "revenue",
   "zamówienia": "orders",
   "zł": "PLN",
   "szt": "pcs"
  },
  "regula": "ax.twinx() gives a second Y axis on the right side — two quantities with different units (money and pieces) over a shared time axis.",
  "opis": "<ul><li>it returns a new <code>ax2</code> with the same X axis</li><li>labels and lines of each axis in one colour</li><li>a shared legend: <code>fig.legend()</code></li><li>be careful — two scales are easy to \"fit\" so that something looks related</li></ul><p>One legend for both axes: <code>h1, l1 = ax.get_legend_handles_labels()</code>, <code>h2, l2 = ax2.get_legend_handles_labels()</code>, <code>ax.legend(h1 + h2, l1 + l2, loc=\"upper left\")</code>. Axis tick labels in the line colour: <code>ax2.tick_params(axis=\"y\", labelcolor=\"#a8442f\")</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "legend"
    },
    {
     "etykieta": "axis label colour",
     "opcje": [
      [
       "like the lines"
      ],
      [
       "(black)"
      ]
     ]
    },
    {
     "etykieta": "axis 2 label colour",
     "opcje": [
      [
       "like the line"
      ],
      [
       "(black)"
      ]
     ]
    },
    {
     "etykieta": "colour of numbers on the axes"
    }
   ],
   "dane": "_leg = ax.get_legend() or fig.legends[0]\n_tx = [t.get_text() for t in _leg.get_texts()]\n_o = 'Legend: ' + ', '.join(_tx) + '; the axis label colours match the line colours — you see at once which line belongs to which scale.'\nif len(_tx) < 2: _o = '<span class=\"zle\">Only \"przychód\" in the legend</span> — ax.legend() sees only the lines from ax, and \"zamówienia\" are on ax2. A shared legend comes from <code>fig.legend()</code>.'\nelif not '''{KO1}''' or not '''{KO2}''': _o = '<span class=\"zle\">Black labels on both axes</span> — it is hard to say which line belongs to which scale. Colour the axis label like its line.'\n_rys = {'opis': _o}\n# p2: labelcolor\nif '''{TC}''': _rys['opis'] += ' <code>tick_params(axis=\"y\", labelcolor=…)</code> also colours the NUMBERS on the axis — blue on the left (przychód), red on the right (zamówienia).'",
   "pulapki": [
    {
     "etykieta": "ax.legend with two axes",
     "uwaga": "<code>ax.legend()</code> shows only the lines from ax — <code>zamówienia</code> from ax2 is not in it."
    },
    {
     "etykieta": "axis labels without colours",
     "uwaga": "Both axes labelled in black — you cannot tell which line reads from which scale."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "legend"
   ],
   [
    null,
    "grid (instead of two axes)"
   ],
   null
  ]
 },
 "metoda-viz-patch-legenda": {
  "_nazwy": {
   "slowa": "words",
   "oceny": "scores",
   "kolory": "colors",
   "legenda": "legend_items",
   "świetny": "great",
   "nudny": "boring",
   "słaby": "weak",
   "pozytywne": "positive",
   "negatywne": "negative",
   "ocena": "score",
   "słowa": "word",
   "kolko": "circle_style"
  },
  "nazwa": "mpatches.Patch(color, label) — your own legend entries",
  "regula": "A Patch is a colored rectangle with a caption: a list of such patches in ax.legend(handles=…) gives a legend with any entries, e.g. color = the category of a bar.",
  "sens": "<p>An ordinary legend collects series with <code>label=</code>. When the color of a bar depends on a category (positive / negative), there is one series but several colors — the legend has to be put together by hand. <code>mpatches.Patch(color=…, label=…)</code> is a colored rectangle with a caption that exists only in the legend.</p><p>The list of patches goes to <code>ax.legend(handles=list)</code>. The legend shows exactly these entries, in this order — the gray bar \"film\" has no patch, so it is not in the legend.</p><p>For a line instead of a rectangle: <code>Line2D([0], [0], color=…, label=…)</code> from <code>matplotlib.lines</code>.</p>",
  "opis": "<p>Important:</p><ul><li>import: <code>import matplotlib.patches as mpatches</code> (the <code>patches</code> module also has <code>Rectangle</code>, <code>Circle</code> for drawing shapes on a chart)</li><li>a patch can have a pattern and an edge: <code>mpatches.Patch(facecolor=\"white\", edgecolor=\"black\", hatch=\"//\", label=\"…\")</code></li><li>patches added to an ordinary legend: <code>h, l = ax.get_legend_handles_labels()</code>, then <code>ax.legend(handles=h + list)</code></li><li>seaborn with <code>hue=</code> makes such a legend by itself — by hand it is needed with plain matplotlib</li></ul>",
  "sterowanie": {
   "dane": "from matplotlib.colors import to_hex as _hex\n_lg = ax.get_legend()\n_kol_slup = {_hex(p.get_facecolor()) for p in ax.patches}\n_wp = [(t.get_text(), _hex(h.get_facecolor())) for t, h in zip(_lg.get_texts(), _lg.legend_handles if hasattr(_lg, 'legend_handles') else _lg.legendHandles)] if _lg else []\nif not _wp:\n    _o = '<span class=\"zle\">An empty legend</span> — the bars have no <code>label=</code>, so <code>ax.legend()</code> has nothing to show (the warning \"No artists with labels found\"). Your own entries come from <code>handles=</code>.'\nelse:\n    _obce = [t for t, k in _wp if k not in _kol_slup]\n    if _obce:\n        _o = '<span class=\"zle\">The entry \"' + _obce[0] + '\" has a color that no bar has</span> — a patch (Patch) is not linked to the bars: the legend shows any color you type.'\n    else:\n        _o = 'A legend of ' + str(len(_wp)) + ' patches: ' + ', '.join(t for t, _ in _wp) + '. The colors match the bars because you typed the same color names. The gray bar \"film\" has no entry — the legend shows only the patches from the list.'\n_rys = {'opis': _o, 'porownaj': {'legend entries': len(_wp)}}\n",
   "kontrolki": [
    {
     "etykieta": "where the entries come from",
     "opcje": [
      null,
      [
       "(none)",
       null
      ]
     ]
    },
    {
     "etykieta": "color of the positive patch"
    }
   ],
   "pulapki": [
    {
     "etykieta": "ax.legend() without handles — an empty legend",
     "uwaga": "The bars have no <code>label=</code>, so <code>ax.legend()</code> has nothing to show: the warning \"No artists with labels found to put in legend\" and no legend. With one color <code>ax.bar(…, label=\"…\")</code> is enough; with colors by category — patches and <code>handles=</code>."
    },
    {
     "etykieta": "a patch in a different color than the bars",
     "uwaga": "The legend shows a blue square \"positive\", and the bars are green. A patch knows nothing about the bars — it is a separate drawing just for the legend. Safe: one dictionary <code>{\"positive\": \"tab:green\", …}</code> and from it the colors of the bars AND of the patches."
    }
   ]
  },
  "dalej": [
   [
    null,
    "ax.legend() — a legend from label="
   ],
   [
    null,
    "a legend from hue (seaborn)"
   ]
  ],
  "inne_kody": [
   {
    "nazwa": "○ Line2D in the legend",
    "opis": "another example — adds: Line2D with a circle (markerfacecolor) and get_label()"
   }
  ]
 }
});
