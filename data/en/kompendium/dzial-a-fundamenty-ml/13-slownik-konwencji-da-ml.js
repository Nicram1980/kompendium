// EN — nakładka na data/kompendium/dzial-a-fundamenty-ml/13-slownik-konwencji-da-ml.js
// Tylko pola po angielsku; null = zostaw polskie (np. kod na przycisku). Kontrola: _dev/narzedzia/en/spojnosc.py
Object.assign(window.EN_NAKLADKI = window.EN_NAKLADKI || {}, {
 "czesc-slownik-konwencji-da-ml": {
  "title": "DA/ML conventions glossary — names, metrics and idioms"
 },
 "slownik-idiomy-numpy": {
  "title": "NumPy idioms (vectorisation and memory)",
  "intro": "<p>Short performance conventions specific to NumPy — vectorisation instead of loops, broadcasting instead of copying, a deliberate choice of data type.</p>"
 },
 "metoda-slownik-idiomy-numpy-1": {
  "nazwa": "vectorisation instead of a loop",
  "regula": "Vectorisation: you write an operation once for the whole array (<code>a * 2</code>) and NumPy performs it on every element — without a loop. Shorter, clearer and usually dozens of times faster than a Python loop.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "[10, 20, 30] (list)"
      ]
     ],
     "etykieta": "prices ="
    },
    {
     "etykieta": "operation"
    }
   ],
   "pulapki": [
    {
     "etykieta": "list * 2",
     "uwaga": "A plain list times 2 is the list REPEATED twice: [10, 20, 30, 10, 20, 30], not doubled prices. Element-by-element multiplication needs a NumPy array."
    },
    {
     "etykieta": "list + 1",
     "uwaga": "<code>[10, 20, 30] + 1</code> → <code>TypeError: can only concatenate list (not \"int\") to list</code>. A list cannot add a number to every element — an array can."
    }
   ],
   "dane": "_T = {'can only concatenate': 'a list does not add a number to every element.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': ('<p class=\"zle\">prices is a list — <code>* 2</code> glued it twice instead of doubling the numbers.</p>' if isinstance(ceny, list) else '<p>NumPy array: the operation was applied to each price separately, without a loop.</p>')}"
  },
  "dalej": [
   [
    null,
    "vectorisation"
   ],
   [
    null,
    "mask > threshold"
   ],
   [
    null,
    "broadcasting"
   ],
   [
    null,
    "vectorisation in pandas"
   ]
  ],
  "_nazwy": {
   "ceny": "prices",
   "wynik": "result"
  },
  "sens": "Use it whenever you do the same thing to every number: tax, unit conversion, difference from the mean. Keep a loop for cases where a step depends on the previous result."
 },
 "metoda-slownik-idiomy-numpy-2": {
  "nazwa": "broadcasting instead of copying",
  "regula": "Broadcasting: NumPy itself \"stretches\" a smaller array (e.g. one row) to the shape of a bigger one — without physically copying the data. A row is added to every row of the matrix, a column (shape (n, 1)) — to every column.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "[10, 20, 30] (row)"
      ],
      [
       "[[100], [200]] (column)"
      ]
     ],
     "etykieta": "extra"
    }
   ],
   "pulapki": [
    {
     "etykieta": "2 numbers for 2 rows",
     "uwaga": "<code>[100, 200]</code> has 2 elements, but the matrix has 3 columns → <code>ValueError: operands could not be broadcast together with shapes (2,3) (2,)</code>. To add to ROWS, make a column: <code>.reshape(-1, 1)</code>."
    },
    {
     "etykieta": "column (2, 1)",
     "uwaga": "<code>[[100], [200]]</code> is a column: the first row gets +100, the second +200. The same numbers, a different shape — a different result."
    }
   ],
   "dane": "_T = {'could not be broadcast': 'the shapes do not match: the last dimension must be equal or 1.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': '<p>m has shape (2, 3), extra ' + str(dodatek.shape) + ' → ' + ('added to every ROW.' if dodatek.ndim == 1 else 'added to every COLUMN (each row got its own number).') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "broadcasting 1D + 2D"
   ],
   [
    null,
    "column (n, 1)"
   ],
   [
    null,
    "broadcasting (Concept glossary)"
   ],
   [
    null,
    "reshape"
   ]
  ],
  "_nazwy": {
   "dodatek": "extra"
  },
  "sens": "You use it in standardization (<code>X - X.mean(axis=0)</code>), when adding an intercept and when computing shares. When shapes do not match, print the <code>.shape</code> of both arrays."
 },
 "metoda-slownik-idiomy-numpy-3": {
  "nazwa": "choosing dtype for memory",
  "regula": "The data type (dtype) decides the memory and which numbers fit: float64 takes 8 B per number, float32 — 4 B, int8 — 1 B (but holds only −128…127). A smaller type = less memory, the risk = cut or \"wrapped\" numbers.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "numbers"
    },
    {
     "etykieta": "dtype"
    }
   ],
   "pulapki": [
    {
     "etykieta": "int8 and 200",
     "uwaga": "200 does not fit in int8 (max 127) — NumPy \"wraps\" the number and you get −56, with no error. Choose a small type only when you know the range of the data."
    },
    {
     "etykieta": "float32 and 0.1",
     "uwaga": "float32 stores about 7 digits: 0.1 is saved as 0.10000000149. Enough for ML, not for money and <code>==</code> comparisons."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['B per number', a.itemsize, ZL]], 'opis': '<p>' + str(a.dtype) + ': ' + str(a.itemsize) + ' B per number. Values after saving: ' + str([round(float(x), 11) for x in a]) + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "number types"
   ],
   [
    null,
    "astype"
   ],
   [
    null,
    "float32"
   ],
   [
    null,
    "dtype (Concept glossary)"
   ]
  ],
  "sens": "Deal with it only when memory runs out or the data has millions of rows. For small data stay with the default types; they are safer."
 },
 "slownik-idiomy-pandas": {
  "title": "pandas idioms (vectorisation and memory)",
  "intro": "<p>pandas performance conventions — vectorised columns instead of loops over rows, processing in chunks, memory-saving types.</p>"
 },
 "metoda-slownik-idiomy-pandas-1": {
  "nazwa": "vectorised columns instead of iterrows",
  "regula": "In pandas compute on whole columns at once (<code>df[\"cena\"] * df[\"ilosc\"]</code>), not in a loop over rows with iterrows(). Working on columns is one line, it is fast and has no traps with copies of rows.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "columns: df[\"price\"] * df[\"quantity\"]"
      ],
      [
       "iterrows: row[\"price\"] = 0"
      ],
      [
       "loop with df.loc"
      ]
     ],
     "etykieta": "method"
    }
   ],
   "pulapki": [
    {
     "etykieta": "change inside iterrows",
     "uwaga": "<code>row[\"cena\"] = 0</code> in an iterrows loop changes a COPY of the row — the DataFrame stays unchanged and there is no error at all. Make changes on columns (<code>df[\"cena\"] = …</code>) or through <code>df.loc</code>."
    },
    {
     "etykieta": "loop over a column",
     "uwaga": "<code>for i in range(len(df))</code> with <code>df.loc[i, …]</code> works, but it is 3 lines instead of one, and with 100,000 rows — seconds instead of milliseconds. A loop over rows is the last resort."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': ('<p>Column wartosc computed: ' + str(df['wartosc'].tolist()) + '.</p>' if 'wartosc' in df else '<p class=\"zle\">Prices still ' + str(df['cena'].tolist()) + ' — the change inside iterrows did not reach the DataFrame.</p>')}"
  },
  "dalej": [
   [
    null,
    "iterrows()"
   ],
   [
    null,
    "np.where"
   ],
   [
    null,
    "NumPy vectorisation"
   ],
   [
    null,
    "vectorisation"
   ]
  ],
  "_nazwy": {
   "cena": "price",
   "ilosc": "quantity",
   "wartosc": "value"
  },
  "sens": "When you feel like writing a loop over rows, first look for an operation on columns. Conditions go into <code>np.where</code>, text into <code>.str</code>, dates into <code>.dt</code>."
 },
 "slownik-cechy-zbiory-predykcje": {
  "title": "Features, sets and predictions",
  "intro": "Canonical names from scikit-learn examples and supervised learning. No library defines them — it is a convention that makes <code>model.fit(X, y)</code> read the same in every project. When you see <code>X</code> in code, you know it is the feature matrix; <code>y</code> is what we predict."
 },
 "metoda-slownik-cechy-1": {
  "nazwa": "X / feature matrix",
  "regula": "X (capital) is the table with the model's input data: each row is one case (a customer, a flat), each column is one feature (age, income). The capital letter reminds you it is a 2D table — the model always gets X as a table, even with one column.",
  "sens": "<p>How to read <code>X.shape</code>: (6, 2) = 6 cases, 2 features. X has no column you are predicting — that one goes separately into y.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "2 features"
      ],
      [
       "1 feature [[ ]]"
      ],
      null,
      [
       "whole table"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "df[\"age\"] — 1D",
     "uwaga": "Single brackets give a Series (shape (6,), one axis) → <code>ValueError: Expected a 2-dimensional container</code>. One feature is still a table with one COLUMN: double brackets <code>df[[\"wiek\"]]</code>."
    },
    {
     "etykieta": "X together with y",
     "uwaga": "<code>X = df</code> also contains the <code>kupil</code> column — the one the model is supposed to predict. Accuracy jumps to 1.0 because the model \"peeks\" at the answer. Always remove the target from X: <code>df.drop(columns=\"kupil\")</code>."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'2-dimensional': 'X has one axis (Series). The model wants a 2D table — use df[[\"wiek\"]] (double brackets).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _c = list(X.columns)\n    _rys = {'slupki': [['rows', X.shape[0], ZI], ['columns', X.shape[1], NB]], 'opis': '<p>X has <b>' + str(X.shape[0]) + '</b> rows (cases) and <b>' + str(X.shape[1]) + '</b> columns: ' + ', '.join(_c) + '.</p>' + ('<p class=\"zle\">X contains the kupil column — the answer the model is supposed to learn. Accuracy 1.0 is cheating, not success.</p>' if 'kupil' in _c else '<p>Training accuracy: ' + str(round(model.score(X, y), 2)) + ' — the model sees only the features.</p>')}"
  },
  "dalej": [
   null,
   null,
   [
    null,
    "feature (Concept glossary)"
   ]
  ],
  "_nazwy": {
   "wiek": "age",
   "dochod": "income",
   "kupil": "bought",
   "trafność": "accuracy"
  }
 },
 "metoda-slownik-cechy-2": {
  "nazwa": "y / target vector",
  "regula": "y (lowercase) is one column with the answers the model is supposed to learn — e.g. \"bought: 0/1\" or \"price\". The lowercase letter reminds you it is a 1D vector: one answer for each row of X.",
  "sens": "<p>The first thing you do with y: <code>y.value_counts()</code> — how many of each answer there are. When one class is e.g. 95%, accuracy alone will mislead.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      null,
      [
       "all 1s"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "y = df[[\"bought\"]]",
     "uwaga": "Double brackets give a 2D table (shape (6, 1)). The model will learn, but sklearn warns <code>DataConversionWarning</code> and flattens y for you. Take y with single brackets: <code>df[\"kupil\"]</code>."
    },
    {
     "etykieta": "all ones",
     "uwaga": "When y has only one class (all 1s), the classifier has nothing to learn: <code>LogisticRegression</code> raises the error \"needs samples of at least 2 classes\". Before you start, check <code>y.value_counts()</code>."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'at least 2 classes': 'y has only one class — the model has nothing to tell apart.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _w = [type(o.message).__name__ for o in ostrz if issubclass(o.category, UserWarning)]\n    _v = pd.Series(np.ravel(y)).value_counts().to_dict()\n    _rys = {'slupki': [['y=' + str(k), v, ZI] for k, v in sorted(_v.items())], 'opis': '<p>y has shape <b>' + str(y.shape) + '</b>; counts: ' + str(_v) + '.</p>' + ('<p class=\"zle\">' + _w[0] + ': y should be 1D — sklearn flattened it for you.</p>' if 'DataConversionWarning' in _w else '<p>1D, no warnings — just as it should be.</p>')}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "target (Concept glossary)"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: to_dict, value_counts"
   }
  ],
  "_nazwy": {
   "wiek": "age",
   "dochod": "income",
   "kupil": "bought",
   "ostrz": "caught",
   "ostrzeżenia": "alerts"
  }
 },
 "metoda-slownik-cechy-3": {
  "nazwa": "X_train / X_test / y_train / y_test / training and test sets",
  "regula": "The data is split into a part for learning (train) and a part for a fair exam (test) — hence four names: X_train, X_test, y_train, y_test. The model learns only on train, and the test score tells how it will cope with new data.",
  "sens": "<p>Typically 20–30% of the data goes to the test set. On the test set you fit nothing (neither the model nor the scaler) — you only compute the score.</p>",
  "opis": "<code>test_size</code> — what part goes to the test set (0.2 = 20%); <code>shuffle</code> — whether to shuffle before splitting (True by default); <code>random_state</code> — the same split on every run; <code>stratify=y</code> — the same class proportions in both parts.",
  "sterowanie": {
   "pulapki": [
    {
     "uwaga": "Without shuffling, the test set is simply the LAST rows: here, all ones. When the data is sorted (e.g. by class or date), the test set does not resemble the training set — the score will be misleading."
    },
    {
     "etykieta": "wrong order of names",
     "uwaga": "<code>train_test_split</code> returns X_train, X_test, y_train, y_test — exactly in this order. Mixing them up (e.g. X_train, y_train, X_test, y_test) gives no error, it just silently puts the test set in place of y. Always copy this line the same way."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['train', len(X_train), ZI], ['test', len(X_test), RD], ['ones in test', sum(y_test), ZL]], 'opis': '<p>' + str(len(X_train)) + ' examples to learn from, ' + str(len(X_test)) + ' for the exam. Ones in the test set: ' + str(sum(y_test)) + ' of ' + str(len(y_test)) + ' (5 of 10 overall).</p>' + ('<p class=\"zle\">The test set is the last rows — all ones, and the model barely saw any of them in training.</p>' if '{SH}' == 'False' else '')}"
  },
  "dalej": [
   null,
   null,
   [
    null,
    "fit only on train"
   ],
   [
    null,
    "training and test (Concept glossary)"
   ]
  ],
  "_nazwy": {
   "trening": "training"
  }
 },
 "metoda-slownik-cechy-4": {
  "nazwa": "y_pred / model predictions",
  "regula": "y_pred are the answers \"guessed\" by the model (the result of <code>model.predict(X_test)</code>). You compare them with the true y_test — every metric comes from this comparison: accuracy, MAE, R².",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "model (1 mistake)"
      ],
      [
       "on training"
      ],
      [
       "2 mistakes"
      ]
     ]
    },
    {
     "etykieta": "arguments"
    }
   ],
   "pulapki": [
    {
     "etykieta": "arguments swapped",
     "uwaga": "<code>accuracy_score(y_pred, y_true)</code> gives the same number (hits are symmetric), but precision/recall and R² do not: here recall swaps places with precision. Always the truth first, then the prediction: <code>metric(y_true, y_pred)</code>."
    },
    {
     "etykieta": "prediction on training",
     "uwaga": "When you compute y_pred on the same data the model learned on, the score is inflated — it is a \"cheat sheet\" score, not an exam. y_pred for evaluation always comes from <code>predict(X_test)</code>."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_t = [int(a == b) for a, b in zip(y_true, y_pred)]\n_rys = {'slupki': [['correct', sum(_t), ZI], ['mistakes', len(_t) - sum(_t), RD]], 'opis': '<p>The model got ' + str(sum(_t)) + ' of ' + str(len(_t)) + ' right. ' + ('All correct — this is what a score on data the model has already seen looks like.' if sum(_t) == len(_t) else 'Each metric is a different way of counting these mistakes.') + '</p>' + ('<p class=\"zle\">Order reversed: recall and precision have swapped places.</p>' if '{K}' == 'y_pred, y_true' else '')}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "prediction (Concept glossary)"
   ]
  ],
  "sens": "Keep them in a separate variable, because you need them several times: for metrics, for the confusion matrix and to look at the cases the model got wrong."
 },
 "metoda-slownik-cechy-5": {
  "nazwa": "target / label / target variable",
  "regula": "target and label are other names for y — the column the model is supposed to predict. It is handy to keep its name in a <code>target</code> variable, so that one line splits the data into X (without the target) and y.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      null,
      [
       "df (no dropping)"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "drop without columns=",
     "uwaga": "<code>df.drop(\"kupil\")</code> looks for a ROW labelled \"bought\" → <code>KeyError</code>. You remove a column with <code>drop(columns=\"kupil\")</code> (or <code>axis=1</code>)."
    },
    {
     "etykieta": "target stays in X",
     "uwaga": "When you forget to remove the target, X has a column with the answer — the model \"cheats\" and gets 100% on training. The list of features in X must not include the target."
    }
   ],
   "dane": "_T = {'not found in axis': 'drop without columns= removes rows — there is no row named \"kupil\".'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _c = X.columns.tolist()\n    _rys = {'bez_rysunku': True, 'opis': '<p>X: ' + ', '.join(_c) + ' | y: ' + target + '.</p>' + ('<p class=\"zle\">the target is also in X — the answer leaks.</p>' if target in _c else '<p>the target only in y — good.</p>')}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "target (Concept glossary)"
   ]
  ],
  "_nazwy": {
   "wiek": "age",
   "dochod": "income",
   "kupil": "bought",
   "cechy": "features"
  },
  "sens": "At the start of a project decide what the target is and whether you know it for past cases. Without this column you cannot train a model to predict."
 },
 "metoda-slownik-cechy-6": {
  "nazwa": "training_data",
  "regula": "training_data are the examples the model learns from — it draws patterns from them (and only from them). The model knows the world only from this data: what was not in it, it cannot do.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "how many examples"
    },
    {
     "etykieta": "new customer's age"
    }
   ],
   "pulapki": [
    {
     "etykieta": "customer aged 70",
     "uwaga": "In training the oldest customer is 41. The tree will predict the same for 70 as for 41 — it has no idea what happens further on. Predictions outside the range of the training data (extrapolation) are guesswork."
    },
    {
     "etykieta": "only 2 examples",
     "uwaga": "From 2 examples the model \"learns\" one threshold and nothing more. Too little training data = the model memorises cases instead of a general rule."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_lo, _hi = min(X_train)[0], max(X_train)[0]\n_rys = {'os': 1, 'min': 15, 'max': 75, 'punkty': [{'x': w, 'et': str(k), 'kolor': ZI if k else SZ} for w, k in training_data] + [{'x': {W}, 'et': '?', 'kolor': RD}], 'przedzial': [_lo, _hi], 'opis': '<p>The model knows ages from ' + str(_lo) + ' to ' + str(_hi) + ' (the shaded band). ' + ('A {W}-year-old customer is inside this range — the model has something to go on.' if _lo <= {W} <= _hi else '<span class=\"zle\">A {W}-year-old customer is OUTSIDE the training data — the answer is guesswork.</span>') + '</p>'}"
  },
  "dalej": [
   null,
   null,
   [
    null,
    "training and test"
   ],
   [
    null,
    "overfitting"
   ]
  ],
  "_nazwy": {
   "wiek": "age",
   "kupil": "bought",
   "zakres": "age",
   "wieku": "range",
   "w": "seen",
   "treningu": "in_training",
   "klient": "customer",
   "lat": "years",
   "kupi": "buys"
  },
  "sens": "Before training, check that these examples resemble the cases the model will be used on. Compute means and scaling only on them too, so nothing leaks from the test set."
 },
 "metoda-slownik-cechy-7": {
  "nazwa": "labeled_data / unlabeled_data",
  "regula": "labeled_data has answers (y), unlabeled_data has only features (X). This decides which kind of learning you choose: with answers — supervised (classification, regression), without — unsupervised (e.g. grouping customers).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "bought",
     "opcje": [
      [
       "with None"
      ],
      [
       "text \"brak\""
      ],
      [
       "all None"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "missing as \"brak\"",
     "uwaga": "When a missing answer was written as the text <code>\"brak\"</code> instead of an empty cell, <code>isna()</code> does not see it — all rows look labelled. Replace such texts with NaN (<code>replace(\"brak\", np.nan)</code>) before splitting."
    },
    {
     "etykieta": "all missing",
     "uwaga": "Without a single answer you cannot train a classifier — you are left with unsupervised learning (clustering) or labelling part of the data by hand."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_l, _u = len(labeled_data), len(unlabeled_data)\n_rys = {'slupki': [['labelled', _l, ZI], ['unlabelled', _u, SZ]], 'opis': '<p>' + str(_l) + ' rows for supervised learning, ' + str(_u) + ' with no answer.</p>' + ('<p class=\"zle\">The text \"brak\" is not a missing value for pandas — rows with no answer pretend to be labelled.</p>' if 'brak' in str(df['kupil'].tolist()) else ('<p class=\"zle\">Not a single label — a classifier cannot be trained.</p>' if _l == 0 else ''))}"
  },
  "dalej": [
   [
    null,
    "supervised and unsupervised"
   ],
   null,
   null,
   [
    null,
    "clustering"
   ]
  ],
  "_nazwy": {
   "wiek": "age",
   "kupil": "bought",
   "z": "with",
   "etykietą": "label",
   "bez": "without"
  },
  "sens": "The split is useful when answers are expensive because someone must enter them by hand. You train on the labeled part and describe the rest with predictions, or label it later."
 },
 "metoda-slownik-idiomy-pandas-2": {
  "nazwa": "chunksize for big files",
  "regula": "pd.read_csv(…, chunksize=n) reads a huge file in chunks of n rows — only one chunk is in memory at a time. You build the result from the chunks: sums and counts are added up, and the mean is computed at the end from the sums.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "chunksize"
    },
    {
     "opcje": [
      [
       "total / n_rows"
      ],
      [
       "mean of means"
      ]
     ],
     "etykieta": "mean ="
    }
   ],
   "pulapki": [
    {
     "etykieta": "mean of means",
     "uwaga": "The mean of the chunk means (30, 30, 30, 10 rows) gives 58.0 instead of 50.5 — the small last chunk counts as much as the big ones. A mean is built from sums: sum / number of rows."
    },
    {
     "etykieta": "chunksize = 1",
     "uwaga": "Chunks of 1 row mean 100 loop turns for 100 numbers — memory saved to the extreme, and the time grows. Typically 10,000–100,000 rows per chunk are used."
    }
   ],
   "dane": "_w = {W}\n_rys = {'bez_rysunku': True, 'opis': ('<p>50.5 — the correct mean of all 100 numbers, built from ' + str(len(srednie)) + ' chunks.</p>' if abs(_w - 50.5) < 1e-9 else '<p class=\"zle\">' + format(_w, '.2f') + ' ≠ 50.5 — a mean of means of unequal chunks.</p>')}"
  },
  "dalej": [
   [
    null,
    "read_csv(chunksize)"
   ],
   [
    null,
    "chunksize (Parameter glossary)"
   ],
   [
    null,
    "category / downcast"
   ],
   [
    null,
    ".sum()"
   ]
  ],
  "_nazwy": {
   "suma": "total",
   "ile": "n_rows",
   "srednie": "means",
   "kawalek": "chunk",
   "kawałków": "chunks",
   "średnia": "mean",
   "dane": "data"
  },
  "sens": "Use it when a file does not fit in memory or you need only a summary of it. First check, though, whether loading fewer columns with <code>usecols</code> is enough."
 },
 "metoda-slownik-idiomy-pandas-3": {
  "nazwa": "category/downcast for memory",
  "regula": "Turn a text column with a few repeating values into the category type, and small numbers into int8/int16 — the DataFrame will take much less memory. category keeps each text once, and only a number (code) in the rows.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "4th age"
    },
    {
     "etykieta": "age → type"
    }
   ],
   "pulapki": [
    {
     "etykieta": "int8 and age 200",
     "uwaga": "Age 200 (an error in the data) does not fit in int8 — <code>astype(\"int8\")</code> silently wraps it to −56. <code>pd.to_numeric(…, downcast=\"integer\")</code> picks a safe type by itself (here int16)."
    },
    {
     "etykieta": "int8 with no margin",
     "uwaga": "With ages up to 127, int8 is enough — 8 times less memory than the default int64. Before you shrink the type, check the column's <code>min()</code> and <code>max()</code>."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>Memory dropped from ' + str(przed) + ' to ' + str(df.memory_usage(deep=True).sum()) + ' B.</p>' + ('<p class=\"zle\">Age ' + str(df['wiek'].min()) + ' — the number did not fit and was wrapped.</p>' if df['wiek'].min() < 0 else '')}"
  },
  "dalej": [
   [
    null,
    "categorical type"
   ],
   [
    null,
    ".cat.codes"
   ],
   [
    null,
    "memory_usage(deep=True)"
   ],
   [
    null,
    "pd.to_numeric(downcast)"
   ]
  ],
  "_nazwy": {
   "plec": "sex",
   "wiek": "age",
   "przed": "before",
   "pamięć": "memory"
  },
  "sens": "It pays off for tables with hundreds of thousands of rows and columns such as gender, city or status. When almost every value is different (e.g. a surname), <code>category</code> gives nothing."
 },
 "metoda-slownik-idiomy-pandas-4": {
  "nazwa": "transform instead of apply",
  "regula": "groupby(…).transform(\"mean\") computes a group statistic and writes it into EVERY row of that group — the result has as many rows as the DataFrame, so you can add it straight away as a column (e.g. \"grade minus class mean\").",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "team_mean ="
    }
   ],
   "pulapki": [
    {
     "etykieta": "assigning mean()",
     "uwaga": "<code>groupby(…).mean()</code> has 2 rows with index A, B — and the DataFrame has index 0–3. pandas aligns on the index, nothing matches → the whole column is NaN, with no error."
    },
    {
     "etykieta": "map instead of transform",
     "uwaga": "The same as transform comes from <code>df[\"klasa\"].map(df.groupby(\"klasa\")[\"ocena\"].mean())</code> — it maps the mean by the class name. It works, but transform does it in one step."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': ('<p class=\"zle\">sr_klasy = all NaN — the result of mean() has index A, B, which the DataFrame does not have.</p>' if df['sr_klasy'].isna().all() else '<p>Each row got the mean of ITS OWN class: ' + str(df['sr_klasy'].tolist()) + '.</p>')}"
  },
  "dalej": [
   [
    null,
    ".transform()"
   ],
   [
    null,
    "groupby"
   ],
   [
    null,
    ".agg()"
   ],
   [
    null,
    "grouping"
   ]
  ],
  "_nazwy": {
   "klasa": "team",
   "ocena": "grade",
   "sr_klasy": "team_mean",
   "roznica": "diff"
  },
  "sens": "Use it when you compare a row with its group: a price against the city mean, a share of department sales. It is also useful for filling missing values with the group mean."
 },
 "metoda-slownik-idiomy-pandas-5": {
  "nazwa": "aggregate early / drop duplicates",
  "regula": "First shrink the data (drop duplicates, filter, aggregate), then compute — fewer rows means less memory and time. But be careful what counts as a duplicate: two identical purchases are not always a mistake.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "df (no dropping)"
      ],
      null,
      [
       "drop_duplicates(subset=\"customer\")"
      ]
     ],
     "etykieta": "clean ="
    }
   ],
   "pulapki": [
    {
     "etykieta": "subset=\"customer\"",
     "uwaga": "<code>drop_duplicates(subset=\"klient\")</code> keeps one row per customer — John loses the purchase of 7 and his total drops from 12 to 5. subset is for \"unique customers\", not for cleaning transactions."
    },
    {
     "etykieta": "two real purchases",
     "uwaga": "Anna bought twice for 10 — <code>drop_duplicates()</code> treats it as a duplicate and keeps 10 instead of 20. Without a transaction id or time column you cannot tell a duplicate from two purchases — check the data source."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_s = czyste.groupby('klient')['kwota'].sum().to_dict()\n_rys = {'slupki': [[k, v, ZL] for k, v in _s.items()], 'opis': '<p>Customer totals after \"slimming\": ' + str(_s) + '. Without dropping: John 12, Anna 20.</p>'}"
  },
  "dalej": [
   [
    null,
    ".drop_duplicates()"
   ],
   [
    null,
    "duplicated().sum()"
   ],
   [
    null,
    "groupby"
   ],
   [
    null,
    "aggregate in the database"
   ]
  ],
  "_nazwy": {
   "klient": "customer",
   "kwota": "amount",
   "czyste": "clean",
   "wierszy": "rows",
   "Ola": "Anna",
   "Jan": "John"
  },
  "sens": "Use it when an analysis of the full data takes too long and the question concerns only part of it. After each step print the number of rows to see how many dropped out."
 },
 "metoda-slownik-idiomy-pandas-6": {
  "nazwa": "factorize/map instead of LabelEncoder",
  "regula": "You turn text categories into numbers in pandas itself: <code>.map(dictionary)</code> when you know the order (\"no\"=0, \"yes\"=1), <code>pd.factorize()</code> when any numbers in order of appearance will do.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "4th answer"
    },
    {
     "opcje": [
      [
       "map({no: 0, yes: 1})"
      ]
     ],
     "etykieta": "codes ="
    }
   ],
   "pulapki": [
    {
     "etykieta": "value outside the dictionary",
     "uwaga": "\"maybe\" is not in the map dictionary → NaN, and the whole column turns into float (1.0, 0.0). Check <code>kody.isna().sum()</code> after mapping — zero gaps means the dictionary covered everything."
    },
    {
     "etykieta": "factorize — order",
     "uwaga": "factorize numbers in order of APPEARANCE: \"yes\" = 0, \"no\" = 1 (the opposite of usual). In a linear model such a number pretends to be an \"amount\" — for categories without order one-hot is better (<code>pd.get_dummies</code>)."
    }
   ],
   "dane": "_k = pd.Series(kody)\n_rys = {'bez_rysunku': True, 'opis': '<p>Codes: ' + str(_k.tolist()) + ', type ' + str(_k.dtype) + '.</p>' + ('<p class=\"zle\">Gaps after mapping: ' + str(int(_k.isna().sum())) + '.</p>' if _k.isna().any() else '')}"
  },
  "dalej": [
   [
    null,
    "Series.map"
   ],
   [
    null,
    "pd.factorize"
   ],
   [
    null,
    "LabelEncoder"
   ],
   [
    null,
    "label encoding"
   ]
  ],
  "_nazwy": {
   "odp": "answer",
   "kody": "codes",
   "tak": "yes",
   "nie": "no",
   "może": "maybe"
  },
  "sens": "Use them for quick feature preparation in pandas. <code>LabelEncoder</code> is meant for the y column; for features in an sklearn pipeline use <code>OrdinalEncoder</code> and <code>OneHotEncoder</code>."
 },
 "slownik-idiomy-sql": {
  "title": "SQL idioms (performance)",
  "intro": "<p>SQL performance conventions — filter and aggregate in the database (not in Python), fetch only the columns you need. Less data transfer = less memory and faster queries.</p>"
 },
 "metoda-slownik-idiomy-sql-1": {
  "nazwa": "filter in SQL (WHERE), not in Python",
  "regula": "Put the filter condition into the query (WHERE) — the database sends back only the rows you need, instead of the whole table to filter in pandas. With millions of rows that is the difference between a second and \"out of memory\".",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "WHERE category = ? (params)"
      ],
      [
       "SELECT * (no WHERE)"
      ],
      [
       "pasted text"
      ]
     ],
     "etykieta": "query"
    }
   ],
   "pulapki": [
    {
     "etykieta": "SELECT * and a filter in pandas",
     "uwaga": "Without WHERE the database sends the whole table (4 of 4 rows), and you filter only in Python. The same result, but everything landed in memory."
    },
    {
     "etykieta": "value pasted into the text",
     "uwaga": "Gluing a query together with text (<code>f\"... WHERE kat = '{kat}'\"</code>) breaks on an apostrophe and opens the door to an attack (SQL injection). Pass values through <code>params=</code> and the <code>?</code> sign."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['fetched', len(wynik), ZL], ['in table', 4, SZ]], 'opis': '<p>The database sent ' + str(len(wynik)) + ' of 4 rows' + (' — only category A.' if len(wynik) == 2 else ' — <span class=\"zle\">the whole table.</span>') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "WHERE"
   ],
   [
    null,
    "read_sql_query"
   ],
   [
    null,
    "SELECT columns + LIMIT"
   ],
   [
    null,
    "SQL query"
   ]
  ],
  "_nazwy": {
   "kat": "category",
   "wynik": "result",
   "pobrano": "fetched",
   "wierszy": "rows",
   "z": "of"
  },
  "sens": "Use it whenever you know in advance which data you need: one year, one country. Fetch the whole table only when it is small."
 },
 "metoda-slownik-idiomy-sql-2": {
  "nazwa": "SELECT only the needed columns + LIMIT",
  "regula": "Fetch only the columns you need (<code>SELECT a, b</code> instead of <code>SELECT *</code>) and add LIMIT when you only want to peek at the data. Wide text columns you do not use can weigh more than all the rest.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "SELECT"
    },
    {
     "opcje": [
      null,
      [
       "(none)"
      ]
     ],
     "etykieta": "sorting"
    }
   ],
   "pulapki": [
    {
     "etykieta": "LIMIT without ORDER BY",
     "uwaga": "LIMIT without ORDER BY returns \"some\" 2 rows — in the order the database happens to keep them (here 5 and 2, not the two largest). When you want the top N, always add ORDER BY."
    },
    {
     "etykieta": "SELECT *",
     "uwaga": "<code>SELECT *</code> also pulls the <code>opis</code> (description) column, which you do not need — shape (2, 3) instead of (2, 1). In real tables with dozens of columns that is most of the transfer."
    }
   ],
   "dane": "_a = wynik['a'].tolist()\n_rys = {'bez_rysunku': True, 'opis': '<p>Shape ' + str(wynik.shape) + ', values of a: ' + str(_a) + (' — the two largest.' if _a == [9, 5] else ' — <span class=\"zle\">these are not the two largest (no ORDER BY).</span>') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "SELECT … FROM"
   ],
   [
    null,
    "LIMIT"
   ],
   [
    null,
    "ORDER BY"
   ],
   [
    null,
    "WHERE in SQL"
   ]
  ],
  "_nazwy": {
   "wynik": "result",
   "długi": "long",
   "tekst": "text"
  },
  "sens": "Start every job with a new table this way: a few rows as a preview, then a list of the columns you need. The query itself then says what the analysis uses."
 },
 "metoda-slownik-idiomy-sql-3": {
  "nazwa": "aggregate in the database (GROUP BY), not in Python",
  "regula": "Compute group sums and means in the database (GROUP BY) — Python receives a few summary rows instead of millions of raw ones. A condition on a group result (e.g. sum &gt; 10) is HAVING, not WHERE.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "(none)"
      ]
     ],
     "etykieta": "condition"
    },
    {
     "opcje": [
      [
       "(none)"
      ]
     ],
     "etykieta": "WHERE"
    }
   ],
   "pulapki": [
    {
     "etykieta": "WHERE SUM(v)",
     "uwaga": "<code>WHERE SUM(v) &gt; 10</code> → error \"misuse of aggregate\": WHERE filters rows BEFORE grouping, when there are no sums yet. HAVING works on group results."
    },
    {
     "etykieta": "without HAVING",
     "uwaga": "Without a condition all groups come back, including C with a sum of 5. HAVING cuts groups after they are computed — here A and B remain."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'misuse of aggregate': 'WHERE works before grouping — on group sums you use HAVING.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _r = pd.read_sql_query(q, conn)\n    _rys = {'slupki': [[k, int(s), ZL] for k, s in zip(_r['kat'], _r['suma'])], 'opis': '<p>Groups in the result: ' + str(len(_r)) + ' — from 4 raw rows.</p>'}"
  },
  "dalej": [
   [
    null,
    "GROUP BY"
   ],
   [
    null,
    "HAVING"
   ],
   [
    null,
    "COUNT / SUM / AVG"
   ],
   [
    null,
    "aggregate early"
   ]
  ],
  "_nazwy": {
   "kat": "category",
   "suma": "total"
  },
  "sens": "Use it when a report or chart needs only summaries. Fetch raw rows only for a model or for checking single cases."
 },
 "metoda-slownik-idiomy-orm-3": {
  "nazwa": "to_sql for bulk writes (instead of an INSERT loop)",
  "regula": "df.to_sql(name, conn) uploads the whole DataFrame into a database table with one command — in bulk, without a loop over rows. This is how an analyst saves results from pandas into the company database.",
  "opis": "<code>if_exists</code> — what to do when the table already exists: \"fail\" (error, the default), \"append\" (add rows), \"replace\" (drop and create again); <code>index</code> — whether to save the DataFrame index as a column (default True).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "if_exists"
    },
    {
     "etykieta": "index"
    }
   ],
   "pulapki": [
    {
     "etykieta": "table already exists",
     "uwaga": "A second <code>to_sql</code> to the same table with the default <code>if_exists=\"fail\"</code> → <code>ValueError: Table 't' already exists</code>. To add rows: <code>if_exists=\"append\"</code>, to overwrite: <code>\"replace\"</code>."
    },
    {
     "etykieta": "index=True when appending",
     "uwaga": "The default <code>index=True</code> adds a column with the DataFrame index. When appending to a table that does not have it, the database reports \"no column named index\". In analysis almost always <code>index=False</code>."
    }
   ],
   "dane": "_T = {'already exists': 'the table already exists — choose if_exists=\"append\" or \"replace\".', 'no column named index': 'the table has no index column — append with index=False.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _n = pd.read_sql_query('SELECT COUNT(*) AS n FROM t', conn)['n'][0]\n    _rys = {'bez_rysunku': True, 'opis': '<p>The table has ' + str(int(_n)) + ' rows (' + ('3 + 3 appended' if '{E}' == 'append' else 'old ones dropped, 3 new') + ').</p>'}"
  },
  "dalej": [
   [
    null,
    "DataFrame.to_sql"
   ],
   [
    null,
    "sqlite3.connect"
   ],
   [
    null,
    "pd.read_sql"
   ],
   [
    null,
    "WHERE in SQL"
   ]
  ],
  "_nazwy": {
   "nazwa": "name"
  }
 },
 "slownik-idiomy-wizualizacja": {
  "title": "Idioms: visualisation",
  "intro": "<p>Conventions that save memory and make charts easier to read.</p>"
 },
 "metoda-slownik-idiomy-wizualizacja-1": {
  "nazwa": "close figures: plt.close()",
  "regula": "After saving or showing a chart, close the figure: <code>plt.close(fig)</code>. Every open figure takes memory — with charts drawn in a loop the number of open figures grows until matplotlib warns or memory runs out.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "charts"
    },
    {
     "opcje": [
      null,
      [
       "(nothing)"
      ]
     ],
     "etykieta": "at the end of the loop"
    }
   ],
   "pulapki": [
    {
     "etykieta": "loop without close",
     "uwaga": "25 charts in a loop without <code>plt.close</code> → 25 open figures. Above 20 matplotlib warns \"More than 20 figures have been opened\"; in a notebook each one is also displayed."
    },
    {
     "etykieta": "close() without an argument",
     "uwaga": "<code>plt.close()</code> without an argument closes only the CURRENT figure — it works here, because each one is current right after it is created. When you have several figures at once, say which one: <code>plt.close(fig)</code>."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_n = len(plt.get_fignums())\nplt.close('all')\n_rys = {'slupki': [['open', _n, RD if _n else ZI]], 'opis': '<p>Open figures after the loop: <b>' + str(_n) + '</b>.</p>'}"
  },
  "dalej": [
   [
    null,
    "plt.close(fig)"
   ],
   [
    null,
    "plt.subplots"
   ],
   [
    null,
    "savefig"
   ],
   [
    null,
    "aggregate, then plot"
   ]
  ],
  "_nazwy": {
   "otwartych": "open",
   "figur": "figs"
  },
  "sens": "Do it in scripts that save many charts to files. In a notebook with a few charts you do not need to worry about it."
 },
 "metoda-slownik-idiomy-wizualizacja-2": {
  "nazwa": "aggregate with vectors, then plot",
  "regula": "First compute a summary (<code>groupby().agg()</code>), then draw one chart from a few numbers — instead of plotting raw points in a loop. A chart with 3 bars reads at a glance; one with 300 points — you have to stare at it.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "agg"
    },
    {
     "etykieta": "measurements in A"
    }
   ],
   "pulapki": [
    {
     "etykieta": "mean only",
     "uwaga": "A bar with the mean hides the spread and the count: group A with 5 measurements looks as certain as B with 100. Add count and std (error bars) to the bars."
    },
    {
     "etykieta": "A has 5 measurements",
     "uwaga": "Group A has only 5 measurements — its mean is much less certain. Without a count column you cannot see that on the chart."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_m = df.groupby('grupa')['wartosc'].mean()\n_rys = {'slupki': [[g, round(float(v), 2), ZL] for g, v in _m.items()], 'opis': '<p>' + str(len(df)) + ' raw points → ' + str(len(podsumowanie)) + ' bars. Counts: ' + str(df['grupa'].value_counts().sort_index().to_dict()) + '.</p>'}"
  },
  "dalej": [
   [
    null,
    ".agg()"
   ],
   [
    null,
    "plt.bar"
   ],
   null,
   [
    null,
    "aggregation"
   ]
  ],
  "_nazwy": {
   "grupa": "group",
   "wartosc": "value",
   "podsumowanie": "summary"
  },
  "sens": "Use it when comparing groups and with large data. Draw raw points when you are interested in the spread or in outliers."
 },
 "metoda-slownik-idiomy-wizualizacja-3": {
  "nazwa": "clip the tail with a percentile",
  "regula": "When a few huge values \"flatten\" a histogram (everything in one bar near zero), clip them at the 99th percentile (<code>np.clip</code>) — but ONLY for the picture. Compute statistics on the raw data.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "percentile"
    },
    {
     "opcje": [
      [
       "data (raw)"
      ]
     ],
     "etykieta": "mean of"
    }
   ],
   "pulapki": [
    {
     "etykieta": "mean of the clipped data",
     "uwaga": "The mean of data clipped for the picture (1.08) is clearly lower than the true one (1.34) — 10 extremes vanished from the calculation. The clipped copy is only for the chart."
    },
    {
     "etykieta": "percentile 90",
     "uwaga": "A cut-off at the 90th percentile no longer clips extremes but ordinary data from the tail (cut-off about 2.4). The histogram becomes \"pretty\" but false — clip at most the extreme 1%, and mark it on the chart."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['raw max', round(float(dane.max()), 1), RD], ['cut-off', round(float(prog), 2), ZL], ['raw mean', round(float(dane.mean()), 2), ZI], ['clipped mean', round(float(do_wykresu.mean()), 2), SZ]], 'opis': '<p>Clipped ' + str(int((dane > prog).sum())) + ' values above ' + format(prog, '.2f') + '. Raw mean ' + format(dane.mean(), '.2f') + ' vs clipped ' + format(do_wykresu.mean(), '.2f') + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "np.clip"
   ],
   [
    null,
    "np.percentile"
   ],
   [
    null,
    "plt.hist"
   ],
   [
    null,
    "outlier"
   ]
  ],
  "_nazwy": {
   "dane": "data",
   "prog": "cutoff",
   "próg": "threshold",
   "do_wykresu": "for_plot",
   "surowy": "raw",
   "średnia": "mean"
  },
  "sens": "It is useful for prices, salaries and times, where a few records are many times larger than the rest. Say in the chart caption that the tail was clipped."
 },
 "slownik-idiomy-matematyka": {
  "title": "Idioms: mathematics",
  "intro": "<p>How to compute linear algebra and statistics in NumPy fast and without the usual mistakes.</p>"
 },
 "slownik-idiomy-linalg": {
  "title": "Linear algebra idioms (NumPy)",
  "intro": "<p>Linear algebra performance conventions — vectorisation instead of loops (BLAS), a distance matrix without loops, float32 to save memory.</p>"
 },
 "metoda-slownik-idiomy-linalg-1": {
  "nazwa": "vectorisation instead of loops (BLAS)",
  "regula": "Do algebra operations (dot product <code>a @ b</code>, matrix multiplication) on whole arrays — NumPy hands them to fast, ready-made libraries (BLAS). <code>a * b</code> multiplies element by element, <code>a @ b</code> also sums: 1·4 + 2·5 + 3·6 = 32.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "b"
    }
   ],
   "pulapki": [
    {
     "etykieta": "different lengths",
     "uwaga": "Vectors of length 3 and 2 → <code>ValueError</code> (already at <code>a * b</code>: shapes (3,) (2,); <code>a @ b</code> would not pass either). The dot product needs vectors of the same length — as many features as weights."
    },
    {
     "etykieta": "b = [1, 0, 0]",
     "uwaga": "The dot product with the vector [1, 0, 0] \"picks\" the first number: a @ b = 1. This is how a weight of 0 works in a model — a feature with weight 0 does not affect the result at all."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'could not be broadcast': 'the vectors have different lengths.', 'mismatch': 'the vectors have different lengths.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'slupki': [['a*b: ' + str(i), int(v), ZL] for i, v in enumerate(a * b)] + [['a @ b', int(a @ b), ZI]], 'opis': '<p><code>a @ b</code> = sum of the a*b bars = ' + str(int(a @ b)) + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "A @ B"
   ],
   [
    null,
    "np.dot"
   ],
   [
    null,
    "matrix multiplication"
   ],
   [
    null,
    "vectorisation"
   ]
  ],
  "sens": "This is how linear models and network layers compute predictions: features times weights, then a sum. When you write your own model, a single <code>X @ w</code> gives the result for all rows."
 },
 "metoda-slownik-idiomy-linalg-2": {
  "nazwa": "distance matrix without loops",
  "regula": "You compute distances between all pairs of points at once, without loops: <code>scipy.spatial.distance.cdist(A, B)</code> or broadcasting in NumPy. The result is an n × n table: in row i, column j — the distance of point i from j (zeros on the diagonal).",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "second feature in thousands"
      ]
     ],
     "etykieta": "points"
    },
    {
     "etykieta": "metric"
    }
   ],
   "pulapki": [
    {
     "etykieta": "features on different scales",
     "uwaga": "A second feature in thousands (e.g. income) completely hides the first one: the distances are almost only income differences. Standardise the features before computing distances (kNN, clustering)."
    },
    {
     "etykieta": "metric=\"cityblock\"",
     "uwaga": "The \"grid\" distance (L1, cityblock) from (0, 0) to (3, 4) is 7, and in a straight line (Euclidean) — 5. The choice of measure changes who is the \"nearest neighbour\"."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_d = cdist(A, A, metric='{M}')\n_rys = {'slupki': [['0↔1', round(float(_d[0, 1]), 2), ZL], ['1↔2', round(float(_d[1, 2]), 2), ZL], ['0↔2', round(float(_d[0, 2]), 2), RD]], 'opis': '<p>Measure ' + '{M}' + ': distance 0↔1 = ' + format(_d[0, 1], '.2f') + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "np.linalg.norm"
   ],
   [
    null,
    "vector distance"
   ],
   [
    null,
    "broadcasting"
   ],
   [
    null,
    "kNN"
   ]
  ],
  "sens": "It is useful for finding nearest neighbours, clustering and detecting similar records. Remember that the table grows with the square of n: 10 000 points give 100 million distances."
 },
 "metoda-slownik-idiomy-linalg-3": {
  "nazwa": "float32 instead of float64 (saving memory)",
  "regula": "astype(np.float32) halves an array of numbers (4 B instead of 8 B per number). In ML this precision (about 7 digits) is usually enough, and smaller data computes faster and fits in memory.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "dtype"
    }
   ],
   "pulapki": [
    {
     "etykieta": "sum of a million in float32",
     "uwaga": "A million times 0.1 in float32 does not give exactly 100,000, but e.g. 100,000.086 or 100,000.01. The ending depends on the NumPy version and the computer — with about 7 digits of precision the ends of long sums are already uncertain. Compute sums and statistics in float64 (<code>a.sum(dtype=np.float64)</code>)."
    },
    {
     "etykieta": "float16",
     "uwaga": "float16 takes 2 B, but holds only about 3 digits and numbers up to 65,504 — the sum of a million comes out as inf. It is a type for networks on a GPU, not for data analysis."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_s = float(a.sum())\n_rys = {'slupki': [['KB', a.nbytes // 1024, ZL]], 'opis': '<p>' + str(a.dtype) + ': ' + str(a.nbytes // 1024) + ' KB, sum ' + (format(_s, ',.1f').replace(',', ' ') if np.isfinite(_s) else 'inf') + ' (should be 100 000).</p>'}"
  },
  "dalej": [
   [
    null,
    "astype"
   ],
   [
    null,
    "number types"
   ],
   [
    null,
    "dtype for memory"
   ],
   [
    null,
    "float32 for networks"
   ]
  ],
  "_nazwy": {
   "suma": "total"
  },
  "sens": "Consider it for large matrices and before training a network. In an ordinary analysis on thousands of rows the gain is not noticeable."
 },
 "slownik-idiomy-statystyka": {
  "title": "Statistics idioms (NumPy)",
  "intro": "<p>Conventions: vectorised statistical calculations instead of loops, sampling the data while testing code, and reproducible random draws with a seed — key in permutation tests and the bootstrap.</p>"
 },
 "metoda-slownik-idiomy-statystyka-1": {
  "nazwa": "vectorised statistics instead of loops",
  "regula": "Compute the mean, standard deviation and other measures with NumPy/pandas functions on the whole array (np.mean, np.std, .std()), not with a hand-written loop. Watch out for a small difference: NumPy and pandas compute the standard deviation slightly differently by default.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "13 numbers"
      ],
      [
       "4 numbers"
      ],
      [
       "with 200"
      ]
     ],
     "etykieta": "data"
    }
   ],
   "pulapki": [
    {
     "etykieta": "ddof NumPy vs pandas",
     "uwaga": "The same data, two results: <code>np.std</code> divides by n (ddof=0), pandas <code>.std()</code> by n − 1 (ddof=1). With small samples the difference is clear — for a sample use ddof=1 and write it explicitly."
    },
    {
     "etykieta": "outlier",
     "uwaga": "One value of 200 raises the standard deviation from about 1.4 to about 70 — std measures the spread together with the extremes. With outliers, give the interquartile range (IQR) next to std."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_a = float(np.std(dane)); _b = float(pd.Series(dane).std())\n_rys = {'slupki': [['np.std (ddof=0)', round(_a, 2), ZL], ['pd .std() (ddof=1)', round(_b, 2), NB]], 'opis': '<p>Difference ' + format(_b - _a, '.2f') + ' — only because of the divisor n or n − 1 (n = ' + str(len(dane)) + ').</p>'}"
  },
  "dalej": [
   [
    null,
    "np.std(ddof)"
   ],
   [
    null,
    ".std()"
   ],
   [
    null,
    "np.median"
   ],
   [
    null,
    "standard deviation"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: ddof="
   }
  ],
  "_nazwy": {
   "dane": "data"
  },
  "sens": "Write your own loop only to learn the formula. In a project take ready functions, and with missing values in a NumPy array their versions <code>np.nanmean</code> and <code>np.nanstd</code>."
 },
 "metoda-slownik-idiomy-statystyka-2": {
  "nazwa": "sampling the data in tests (sample)",
  "regula": "Write and test analysis code on a small sample <code>df.sample(n, random_state=…)</code> — it runs in a second. Run it on the full data once the code works. A random sample resembles the whole, but is not identical to it.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "n"
    },
    {
     "etykieta": "random_state"
    }
   ],
   "pulapki": [
    {
     "etykieta": "sample of 10",
     "uwaga": "With 10 rows the mean drifts from the true one by a few tenths — for testing code that does not matter, but you must not draw conclusions from such a small sample."
    },
    {
     "etykieta": "without random_state",
     "uwaga": "Without a seed every run draws a different sample — the numbers \"jump\" and it is hard to compare two versions of the code. Set random_state in tests."
    }
   ],
   "dane": "_d = abs(float(probka['x'].mean()) - float(df['x'].mean()))\n_rys = {'bez_rysunku': True, 'opis': '<p>A sample of ' + str(len(probka)) + ' rows differs from the whole by ' + format(_d, '.3f') + '. The bigger the sample, the closer it usually is.</p>'}"
  },
  "dalej": [
   [
    null,
    "sample(n)"
   ],
   [
    null,
    "random_state"
   ],
   [
    null,
    "population and sample"
   ],
   [
    null,
    "law of large numbers"
   ]
  ],
  "_nazwy": {
   "probka": "subset",
   "średnia": "mean",
   "całości": "population",
   "próbki": "subsample"
  },
  "sens": "Use it when one run on the full data takes minutes. Rare cases may be missing from the sample, so errors related to them appear only on the full data."
 },
 "metoda-slownik-idiomy-statystyka-3": {
  "nazwa": "reproducible random draws (seed)",
  "regula": "In simulations, the bootstrap and permutation tests set a seed: <code>rng = np.random.default_rng(seed)</code>. The result can then be repeated to the last digit — and someone else running your code gets the same.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "seed"
    }
   ],
   "pulapki": [
    {
     "etykieta": "seed=None",
     "uwaga": "Without a seed two runs give different numbers — the interval limits \"float\" in the second decimal place. It is not an error, but a report with different numbers on every run raises doubts."
    },
    {
     "etykieta": "a different seed",
     "uwaga": "A different seed gives a different, but also repeatable result — the interval differs slightly. When the conclusion changes with the seed, there are too few draws (increase B)."
    }
   ],
   "dane": "_s = {S}\n_rys = {'bez_rysunku': True, 'opis': '<p>' + ('Seed ' + str(_s) + ': identical results on every run.' if _s is not None else '<span class=\"zle\">Without a seed two runs differ.</span>') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "default_rng(seed)"
   ],
   [
    null,
    "bootstrap"
   ],
   [
    null,
    "random_state"
   ],
   [
    null,
    "np.random.seed"
   ]
  ],
  "_nazwy": {
   "bootstrap_srednia": "bootstrap_mean",
   "dwa": "two",
   "uruchomienia": "runs",
   "identyczne": "identical",
   "przedział": "interval"
  },
  "sens": "Set it whenever the result goes into a report or someone will check it. To be sure, compute the same with several seeds: a sound conclusion does not depend on one of them."
 },
 "slownik-idiomy-uczenie-maszynowe": {
  "title": "Idioms: machine learning",
  "intro": "<p>Good habits in classic ML: from the gradient, through regression and classification, to regularisation and choosing an algorithm.</p>"
 },
 "slownik-idiomy-ml": {
  "title": "Idioms: machine learning",
  "intro": "<p>sklearn conventions that save you from silent errors in ML.</p>"
 },
 "metoda-slownik-idiomy-ml-1": {
  "nazwa": "random_state = reproducibility",
  "regula": "random_state=number \"freezes\" the random draw — on every run you get the same data split and the same model, so the result can be repeated and compared with another approach. Randomness sits in many places: in the split, in the model (forest, network), in cross-validation — each needs its own random_state.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "split random_state"
    },
    {
     "etykieta": "model random_state"
    }
   ],
   "pulapki": [
    {
     "etykieta": "only the split frozen",
     "uwaga": "The split has random_state, the model does not. Here the tree came out stable, but in a forest or a network the result can \"jump\" between runs despite the same split. Set the seed in EVERY random step."
    },
    {
     "etykieta": "nothing frozen",
     "uwaga": "Without any seed each run can give a different split and a different accuracy (click the pitfall a few times). Comparing two models, you then do not know whether the model is better or just the split was \"luckier\"."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>' + ('Split and model frozen — both runs must give the same.' if '{R1}' != 'None' and '{R2}' != 'None' else '<span class=\"zle\">Part of the random draw has no seed — the result can change from run to run (click again).</span>') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "RANDOM_STATE"
   ],
   [
    null,
    "random_state (Parameter glossary)"
   ],
   [
    null,
    "train_test_split"
   ],
   [
    null,
    "RandomForestClassifier"
   ]
  ],
  "_nazwy": {
   "proba": "trial",
   "uruchomienie": "run",
   "trafność": "accuracy"
  },
  "sens": "Set it when you compare two ideas; otherwise you do not know whether the change helped or the split was lucky. Give the final result as a mean from cross-validation, not from one seed."
 },
 "metoda-slownik-idiomy-ml-2": {
  "nazwa": "stratify keeps the class proportions",
  "regula": "stratify=y splits the data so that train and test have the same share of each class as the whole set. Without it, with a rare class the test set may have almost none of it — and the model's score on that class is a matter of chance.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "stratify"
    },
    {
     "etykieta": "class 0"
    },
    {
     "etykieta": "class 1"
    }
   ],
   "pulapki": [
    {
     "etykieta": "without stratify",
     "uwaga": "Without <code>stratify</code> this split gave 8.3% ones in the test set instead of 15% — 5 examples of the rare class instead of 9. You compute the score on that class from a handful of cases, and another draw would give another number."
    },
    {
     "etykieta": "stratify with 1 example",
     "uwaga": "When a class has only 1 example, it cannot be split between train and test → <code>ValueError: The least populated class in y has only 1 member</code>. Collect more data or merge rare classes."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'least populated class': 'class 1 has too few examples to go into both train and test.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'slupki': [['overall', round(float(y.mean()), 3), SZ], ['test', round(float(y_test.mean()), 3), ZI if '{ST}' == 'y' else RD]], 'opis': '<p>Share of class 1 in the test set: ' + format(y_test.mean(), '.1%') + ' (overall ' + format(y.mean(), '.1%') + ').</p>'}"
  },
  "dalej": [
   [
    null,
    "stratify (Parameter glossary)"
   ],
   [
    null,
    "train_test_split"
   ],
   [
    null,
    "StratifiedKFold"
   ],
   [
    null,
    "accuracy and a rare class"
   ]
  ],
  "_nazwy": {
   "udział": "share",
   "klasy": "of_class",
   "całość": "overall"
  },
  "sens": "Add it by default in classification, and always when one class is rare (fraud, disease). You do not use it in regression, because y has no classes there."
 },
 "metoda-slownik-idiomy-ml-3": {
  "nazwa": "fit on train only (data leakage)",
  "regula": "You fit the scaler (and any transformation that learns something) with fit ONLY on the training data, and only transform the test set. Otherwise the test set \"peeks\" at its own numbers (data leakage) and its score is too pretty.",
  "sens": "<p>The test mean after scaling does not have to be 0 — that is normal. The easiest way is to leave this order to a pipeline: <code>make_pipeline(StandardScaler(), model)</code> fits only on train, also in cross-validation.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "train + test"
      ]
     ],
     "etykieta": "fit on"
    }
   ],
   "pulapki": [
    {
     "etykieta": "fit on everything",
     "uwaga": "A scaler fitted on train + test has a mean of 5.0 instead of 4.0 — its numbers already contain information from the test set. With a real model this gives an inflated score that will not repeat on new data."
    },
    {
     "etykieta": "fit on the test set",
     "uwaga": "A scaler fitted separately on the test set has its own mean (6.0) — the test set is measured with a DIFFERENT ruler than train, so the same numbers mean something else. Always transform the test set with the scaler from train."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_m = float(scaler.mean_[0])\n_rys = {'os': 1, 'min': 0, 'max': 10, 'punkty': [{'x': 2, 'et': 'train', 'kolor': ZI}, {'x': 6, 'et': 'train', 'kolor': ZI}, {'x': 4, 'et': 'test', 'kolor': NB}, {'x': 8, 'et': 'test', 'kolor': NB}, {'x': _m, 'et': 'scaler mean', 'kolor': ZI if _m == 4 else RD}], 'opis': ('<p>Mean 4.0 — taken only from train. That is how it should be.</p>' if _m == 4 else '<p class=\"zle\">Mean ' + str(_m) + ' — the scaler saw the test set.</p>')}"
  },
  "dalej": [
   [
    null,
    "data leakage"
   ],
   [
    null,
    "StandardScaler"
   ],
   [
    null,
    "make_pipeline"
   ],
   [
    null,
    "X_train / X_test"
   ]
  ],
  "_nazwy": {
   "średnia": "mean",
   "scalera": "of_scaler",
   "po": "after",
   "skalowaniu": "scaling"
  }
 },
 "slownik-idiomy-gradient": {
  "title": "Idioms: gradient and learning",
  "intro": "<p>Conventions around the loss function and gradient descent.</p>"
 },
 "metoda-slownik-idiomy-gradient-1": {
  "nazwa": "w = w − η·∇L (subtract the gradient)",
  "regula": "In each learning step you change the parameter w by \"minus learning rate times gradient\": <code>w = w − η·∇L</code>. The gradient shows the direction in which the error GROWS, so by subtracting it you take a small step down the error slope — all the way to the bottom.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "steps"
    },
    {
     "etykieta": "eta"
    },
    {
     "etykieta": "w = w ? eta·grad"
    }
   ],
   "pulapki": [
    {
     "etykieta": "+ instead of −",
     "uwaga": "Adding the gradient, you go UPHILL: w runs away from 3 and the error grows with every step. The minus sign is the heart of the method."
    },
    {
     "etykieta": "too few steps",
     "uwaga": "After 3 steps w is only halfway (1.46 with a target of 3). A small learning step needs many steps — that is why networks are trained for many epochs."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_l = [0.0]\n_v = 0.0\nfor _ in range({K}):\n    _v = _v {Z} {E} * grad(_v); _l.append(_v)\n_rys = {'linie': [{'xy': [[i, float(v)] for i, v in enumerate(_l)], 'etykieta': 'w', 'kolor': ZL}, {'xy': [[0, 3], [{K}, 3]], 'etykieta': 'target 3', 'kolor': ZI}], 'opis': '<p>After ' + str({K}) + ' steps w = ' + format(w, '.3f') + ' (target: 3), loss ' + format(f(w), '.3f') + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "gradient descent"
   ],
   [
    null,
    "gradient descent step by step"
   ],
   [
    null,
    "learning rate too large"
   ],
   [
    null,
    "learning rate"
   ]
  ],
  "_nazwy": {
   "krok": "step",
   "błąd": "loss"
  },
  "sens": "This one line stands behind the training of regression, networks and boosting. In practice a library does it for you, but knowing it you understand the error chart and the choice of learning rate."
 },
 "slownik-metryki-wlasne-da": {
  "title": "Custom DA metrics and indicators",
  "intro": "Indicators you compute yourself in data analysis — <strong>they do not come from any library</strong>. The name itself tells you what is computed: <code>quality_score</code> is the sum of points for the quality of a record, <code>ctr</code> is the click-through rate. Expand to see exactly how."
 },
 "metoda-slownik-metryki-1": {
  "nazwa": "quality_score / quality indicator",
  "regula": "quality_score is your own scoring of a record: for each quality criterion met you add points, then you sort or filter by the sum. The weight of a criterion says how important it is.",
  "sens": "<p>True counts as 1 and False as 0 — that is why conditions can be multiplied by weights and added up.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "e-mail weight"
    },
    {
     "etykieta": "balance"
    }
   ],
   "pulapki": [
    {
     "etykieta": "balance >= 0",
     "uwaga": "With <code>&gt;=</code> a balance of 0 gets a point, with <code>&gt;</code> it does not. One character changes the ranking of records at the boundary; write the threshold down in the metric's description."
    },
    {
     "etykieta": "weight 10",
     "uwaga": "With weight 10 the e-mail gives 10 of the 12 possible points — age and balance almost stop counting, and \"quality\" in practice means \"has an e-mail\". Choose weights deliberately and show them next to the result."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_q = klienci['quality_score'].tolist()\n_rys = {'slupki': [['customer ' + str(i), v, ZI] for i, v in enumerate(_q)], 'opis': '<p>Points: ' + str(_q) + '. Best record: customer ' + str(int(klienci['quality_score'].idxmax())) + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "condition mask"
   ],
   null,
   [
    null,
    "config / thresholds"
   ],
   [
    null,
    "boolean mask"
   ]
  ],
  "_nazwy": {
   "klienci": "customers",
   "wiek": "age",
   "saldo": "balance"
  }
 },
 "metoda-slownik-metryki-2": {
  "nazwa": "ctr / CTR / click-through rate",
  "regula": "CTR = clicks / impressions — what percentage of the people who saw an ad or a link clicked it. 0.5% = 5 clicks per 1000 impressions.",
  "sens": "<p>Compute the CTR of many campaigns as the sum of clicks / the sum of impressions (overall), not as the mean of the CTRs — the mean gives a small campaign the same vote as a big one.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "impressions C"
    },
    {
     "etykieta": "clicks C"
    }
   ],
   "pulapki": [
    {
     "etykieta": "C: 1 impression",
     "uwaga": "Campaign C: 1 impression and 1 click → CTR 100%, and the mean of the CTRs jumps to over 33%. The overall CTR hardly changes. A CTR from a few impressions is chance — set a minimum number of impressions before you compare."
    },
    {
     "etykieta": "0 impressions",
     "uwaga": "0 impressions → 0 / 0 = NaN (and with clicks &gt; 0 — inf). Filter out campaigns with no impressions before computing."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_c = [float(x) if np.isfinite(x) else 0.0 for x in kampanie['ctr']]\n_rys = {'slupki': [[k, round(v * 100, 2), ZL] for k, v in zip(kampanie['kampania'], _c)] + [['all', round(float(laczny) * 100, 2), ZI]], 'opis': '<p>CTR in % (A, B, C, all). The total ' + format(float(laczny), '.2%') + ' weights the campaigns by impressions; the mean of the CTRs ' + format(float(kampanie['ctr'].mean()), '.2%') + ' counts each one the same.</p>' + ('<p class=\"zle\">C has 0 impressions — its CTR is NaN (0/0).</p>' if {W} == 0 else '')}"
  },
  "dalej": [
   [
    null,
    "net / gross"
   ],
   null,
   null,
   [
    null,
    "mean"
   ]
  ],
  "_nazwy": {
   "kampanie": "campaigns",
   "kampania": "campaign",
   "wyswietlenia": "impressions",
   "klikniecia": "clicks",
   "laczny": "total",
   "łączny": "overall",
   "średnia": "mean",
   "ów": "s"
  }
 },
 "metoda-slownik-metryki-3": {
  "nazwa": "net / gross — price without and with tax",
  "regula": "net = amount without VAT, gross = net × (1 + VAT rate). The other way round you DIVIDE by (1 + rate) — subtracting 23% from the gross gives too little.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "rate",
     "opcje": [
      null,
      [
       "23 (percent)"
      ]
     ]
    },
    {
     "etykieta": "net ="
    }
   ],
   "pulapki": [
    {
     "etykieta": "gross × 0.77",
     "uwaga": "147.60 × 0.77 = 113.65, but the true net is 120.00. 23% taken from the gross is more than 23% of the net — that is why you always divide the gross: 147.60 / 1.23."
    },
    {
     "etykieta": "rate 23 instead of 0.23",
     "uwaga": "<code>vat_rate = 23</code> (a percentage instead of a fraction) → net 6.15 instead of 120. Keep the rate as a fraction (0.23) and say so in the variable name: <code>vat_rate</code>, not <code>vat</code>."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_ok = abs(netto - 120) < 0.01\n_rys = {'slupki': [['brutto', 147.6, ZL], ['net (result)', round(netto, 2), ZI if _ok else RD], ['true net', 120.0, NB]], 'opis': ('<p>Correct: 147.60 / 1.23 = 120.00.</p>' if _ok else '<p class=\"zle\">Result ' + format(netto, '.2f') + ' ≠ 120.00 — this is not the net price.</p>')}"
  },
  "dalej": [
   null,
   null,
   [
    null,
    "unit suffix"
   ]
  ],
  "_nazwy": {
   "netto": "net",
   "brutto": "gross"
  },
  "sens": "Needed in every sales analysis: before you add amounts from two sources, check whether both are net or gross. Put it in the column name."
 },
 "metoda-slownik-metryki-4": {
  "nazwa": "relevance_score",
  "regula": "relevance_score is a number for \"how well it matches the query\" (here: what fraction of the query words are in the product description). You sort in descending order so that the most relevant results are on top.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "query",
     "opcje": [
      [
       "shoes running"
      ],
      [
       "shoes"
      ],
      [
       "empty"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "uwaga": "Without <code>reverse=True</code> the sort is ascending: the LEAST matching product (wellies) lands on top. Sort a relevance ranking in descending order."
    },
    {
     "etykieta": "empty query",
     "uwaga": "An empty query → division by <code>len(zapytanie)</code> = 0 → <code>ZeroDivisionError</code>. Check that the query is not empty before you compute the score."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'division by zero': 'the query is empty — there is nothing to divide by.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'slupki': [[n, round(v, 2), ZI if i == 0 else ZL] for i, (n, v) in enumerate(wyniki)], 'opis': '<p>On top: <b>' + wyniki[0][0] + '</b> (score ' + format(wyniki[0][1], '.2f') + ').' + (' <span class=\"zle\">This is the worst-matching product — ascending sort.</span>' if wyniki[0][1] < wyniki[-1][1] else '') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "intersection &"
   ],
   null,
   null,
   [
    null,
    "sorting and top-N"
   ]
  ],
  "_nazwy": {
   "zapytanie": "query",
   "produkty": "products",
   "wyniki": "results",
   "nazwa": "name",
   "slowa": "words",
   "biegówki": "trainers",
   "trampki": "sneakers",
   "kalosze": "wellies",
   "buty": "shoes",
   "bieganie": "running",
   "lekkie": "light",
   "miasto": "city",
   "deszcz": "rain"
  },
  "sens": "You meet such a score in search engines, recommendations and systems that find text passages for a language model (RAG). The number itself means little; the order matters."
 },
 "slownik-konwencje-nazewnictwa": {
  "title": "Naming conventions",
  "intro": "Name prefixes and suffixes that carry meaning in DA, even though they are not a language standard. Reading <code>valid_orders</code>, <code>sales_by_branch</code> or <code>cost_mismatch_count</code>, you know at once what the variable holds — without looking at the code that creates it."
 },
 "metoda-slownik-konwencje-1": {
  "nazwa": "is_ / has_ — boolean question prefix",
  "regula": "A name starting with is_ / has_ (czy_ in the Polish version) says: \"inside there is True or False\". Thanks to this a condition reads like a sentence: <code>if czy_zimno and czy_pada:</code>.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "temperature"
    },
    {
     "etykieta": "is_raining =",
     "opcje": [
      null,
      null,
      [
       "\"False\" (text)"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "is_raining = \"False\"",
     "uwaga": "The text \"False\" in quotes is a non-empty string, and every non-empty string is truthy — the condition passes even though \"it is not raining\". An is_ variable should hold real True/False, not text (common after loading from CSV)."
    },
    {
     "etykieta": "is_raining = 0",
     "uwaga": "0 behaves like False, but in data it often means \"no measurement\". When you see 0/1 in an is_ column, convert it to bool deliberately (<code>astype(bool)</code>) and check for missing values."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>czy_zimno = <b>' + str(czy_zimno) + '</b> (because ' + str({T}) + ' &lt; 10 is ' + str(czy_zimno) + '); czy_pada = <b>' + repr(czy_pada) + '</b> (type ' + type(czy_pada).__name__ + ').</p>' + ('<p class=\"zle\">czy_pada is a string, not a bool — Python treats it as true, so the result is wrong.</p>' if isinstance(czy_pada, str) else '')}"
  },
  "_nazwy": {
   "temperatura": "temperature",
   "czy_zimno": "is_cold",
   "czy_pada": "is_raining",
   "Zostań": "Stay",
   "w": "at",
   "domu": "home",
   "Można": "Go",
   "na": "walking",
   "spacer": "outside"
  },
  "sens": "Use it for every variable and column with a yes/no answer. In pandas such a column works as a filter right away: <code>df[df[\"is_active\"]]</code>."
 },
 "metoda-slownik-konwencje-2": {
  "nazwa": "config / thresholds — a dictionary of settings or thresholds",
  "regula": "A config / thresholds dictionary keeps all settings and decision thresholds in one place instead of scattering \"magic numbers\" around the code. Changing a threshold is then one line, not a hunt for the number 0.85 in ten places.",
  "sterowanie": {
   "pulapki": [
    {
     "etykieta": "threshold 85 instead of 0.85",
     "uwaga": "A threshold entered as a percentage (85) with data in fractions (0.90) rejects everything. Add the threshold's unit to the key name or a comment: <code>\"delivery_min\": 0.85  # a fraction, not %</code>."
    },
    {
     "etykieta": "threshold 0.80",
     "uwaga": "The lowered threshold lets B through — one change in the config changes the decision in the whole report. That is why thresholds are kept in one dictionary, with a note on where they came from."
    }
   ],
   "dane": "_ok = [n for n, (d, c) in kampanie.items() if d >= progi['delivery_min'] and c >= progi['ctr_min']]\n_rys = {'bez_rysunku': True, 'opis': '<p>With delivery_min = ' + str(progi['delivery_min']) + ' passing: <b>' + (', '.join(_ok) or 'none') + '</b>.</p>' + ('<p class=\"zle\">Threshold 85 with data of 0.80–0.90: the units do not match.</p>' if progi['delivery_min'] > 1 else '')}"
  },
  "dalej": [
   [
    null,
    "dictionary"
   ],
   [
    null,
    ".get(key, default)"
   ],
   [
    null,
    "is_"
   ]
  ],
  "_nazwy": {
   "progi": "thresholds",
   "kampanie": "campaigns",
   "nazwa": "name",
   "do": "to",
   "poprawy": "fix"
  },
  "sens": "Create one when the same number appears in the code a second time, or when someone else should be able to change a threshold without reading the whole program."
 },
 "metoda-slownik-konwencje-3": {
  "nazwa": "valid_ / invalid_ — prefix of a filtered subset",
  "regula": "valid_ / invalid_ are a pair of collections after splitting the data with a condition: the correct ones separately, the rejected ones separately. You do not throw the rejected ones away blindly — they stay under their own name, so you can check what and how much dropped out.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "condition"
    }
   ],
   "pulapki": [
    {
     "etykieta": "c > 0 with None",
     "uwaga": "<code>None &gt; 0</code> → <code>TypeError</code>: a missing value cannot be compared with a number. Check for missing first: <code>c is not None and c &gt; 0</code>."
    },
    {
     "uwaga": "With <code>&gt;=</code> the 0.0 order goes to the valid ones. The boundary of the condition decides what is \"valid\" — set it deliberately."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'not supported between': 'None (missing) cannot be compared with a number — exclude missing values first.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'slupki': [['valid_', len(valid_orders), ZI], ['invalid_', len(invalid_orders), RD]], 'opis': '<p>Valid: ' + str(len(valid_orders)) + ', rejected: ' + str(len(invalid_orders)) + ' of 6 — the rejected ones have their own list, so you know what dropped out.</p>'}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "missing data"
   ]
  ],
  "_nazwy": {
   "poprawne": "valid",
   "błędne": "invalid"
  },
  "sens": "Use this pair whenever you validate data. Give both numbers in a report, e.g. \"accepted 980, rejected 20\", so the scale of the problem is visible."
 },
 "metoda-slownik-konwencje-4": {
  "nazwa": "_ms / _kmh / _usd — unit suffix in a name",
  "regula": "A unit at the end of a name (time_ms, wind_kmh, price_usd) protects you from adding seconds to milliseconds or euros to dollars. Python does not know units — only the name keeps track of them.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "total ="
    }
   ],
   "pulapki": [
    {
     "uwaga": "1500 ms + 2 s = 1502 — a meaningless number, and Python will not raise an error. Before adding, convert to one unit: <code>czas_ms / 1000 + czas_s</code> = 3.5 s."
    },
    {
     "etykieta": "× instead of ÷",
     "uwaga": "<code>czas_ms * 1000</code> gives microseconds, not seconds: 1 500 002 instead of 3.5. When the name says \"ms\" and you want \"s\", you divide by 1000."
    }
   ],
   "dane": "_ok = abs(razem - 3.5) < 1e-9\n_rys = {'bez_rysunku': True, 'opis': ('<p>3.5 s — both numbers in seconds.</p>' if _ok else '<p class=\"zle\">' + str(razem) + ' — units mixed up; the correct value is 3.5 s.</p>')}"
  },
  "dalej": [
   null,
   [
    null,
    "net / gross"
   ]
  ],
  "_nazwy": {
   "czas_ms": "time_ms",
   "czas_s": "time_s",
   "razem": "total"
  },
  "sens": "Add it to columns with time, distance, weight and currency, especially when you combine data from different sources."
 },
 "metoda-slownik-konwencje-5": {
  "nazwa": "_clean / _raw — suffix for the data processing stage",
  "regula": "_raw = raw data, straight from the source; _clean = the same data after cleaning. Both versions stay under different names, so you can always compare \"before and after\" and check how many rows dropped out.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "dropna(subset=[\"year\"])"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "inplace on _raw",
     "uwaga": "<code>games_raw.dropna(inplace=True)</code> changes the RAW data and returns None — games_clean is None, and the original is gone. Clean into a new variable: <code>games_clean = games_raw.dropna()</code>."
    },
    {
     "etykieta": "subset=[\"year\"]",
     "uwaga": "<code>dropna(subset=[\"rok\"])</code> removes only the rows with no year — 3 stay instead of 2. Cleaning depends on the question: missing values in a column you do not use do not have to throw out a row."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'has no len': 'games_clean is None — dropna(inplace=True) returns nothing, and the raw data has been changed.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'slupki': [['_raw', len(games_raw), SZ], ['_clean', len(games_clean), ZI]], 'opis': '<p>Of ' + str(len(games_raw)) + ' raw rows, ' + str(len(games_clean)) + ' are left — removed ' + str(len(games_raw) - len(games_clean)) + '.</p>'}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "missing data"
   ]
  ],
  "_nazwy": {
   "rok": "year",
   "gatunek": "genre",
   "Akcja": "Action",
   "surowe": "raw",
   "oczyszczone": "cleaned"
  },
  "sens": "Use them when cleaning has several steps or someone may ask where the gaps came from. When something goes wrong, you go back to the raw version without loading the file again."
 },
 "metoda-slownik-konwencje-6": {
  "nazwa": "_summary — suffix for an aggregation/grouping result",
  "regula": "The _summary suffix marks a table of summary results (sums, means, counts per group), not raw records. One row = one group.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "4th sales"
    }
   ],
   "pulapki": [
    {
     "etykieta": "no count",
     "uwaga": "Without the <code>count</code> column you cannot see that \"Sport\" is the mean of ONE game. Add the group size to every _summary — a mean of 1 record is not \"typical\"."
    },
    {
     "etykieta": "missing value in the data",
     "uwaga": "A missing value (NaN) in sales: <code>sum</code> and <code>mean</code> skip it, and <code>count</code> does not count it (1 instead of 2 for Action). Compare count with <code>size</code> to see the missing values in a group."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_m = genre_summary['mean'] if 'mean' in genre_summary else genre_summary.iloc[:, 0]\n_rys = {'slupki': [[g, round(float(v), 1), ZL] for g, v in _m.items()], 'opis': '<p>' + str(len(games_df)) + ' records became ' + str(len(genre_summary)) + ' summary rows (one per genre). Bars: mean sales.</p>'}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "aggregation"
   ]
  ],
  "_nazwy": {
   "gatunek": "genre",
   "sprzedaz": "sales",
   "Akcja": "Action"
  },
  "sens": "Use it for tables that go into a report or a chart. The name warns you not to compute a mean from it as if these were single records."
 },
 "metoda-slownik-konwencje-7": {
  "nazwa": "_manual / _scipy — your own calculation compared with a library",
  "regula": "The pair of names _manual / _scipy (_recznie in the Polish version) is the same value computed twice — from the formula and from the library. When the results agree, the formula is well understood; when they do not, you look for an error in the formula before using it further.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "manual =",
     "opcje": [
      null,
      [
       "without comb"
      ]
     ]
    },
    {
     "etykieta": "compare"
    }
   ],
   "pulapki": [
    {
     "etykieta": "comparison ==",
     "uwaga": "The same result computed in two ways can differ in the 15th decimal place — <code>==</code> then says False, even though the formula is right. Compare numbers with fractions using <code>math.isclose</code>."
    },
    {
     "etykieta": "without comb",
     "uwaga": "Without <code>math.comb(n, k)</code> (the number of ways to arrange 3 successes in 10 trials) the result is 120 times too small. Comparing with the library shows it at once — that is what _manual is for."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_z = math.isclose(p_binom_recznie, p_binom_scipy)\n_rys = {'slupki': [['_manual', round(p_binom_recznie, 5), ZL], ['_scipy', round(float(p_binom_scipy), 5), ZI]], 'opis': ('<p>The formula matches the library.</p>' if _z else '<p class=\"zle\">The results differ (' + format(p_binom_scipy / p_binom_recznie, '.0f') + '×) — an error in the formula.</p>')}"
  },
  "_nazwy": {
   "p_binom_recznie": "p_binom_manual",
   "ręcznie": "manual",
   "zgodne": "match"
  },
  "sens": "Use it when you learn a new test or formula, or write your own version of a calculation. Later in the project keep only the library."
 },
 "metoda-slownik-idiomy-gradient-2": {
  "nazwa": "learning rate too large → divergence",
  "regula": "A too large learning step (η) jumps over the minimum and with each step lands FURTHER away — the error grows instead of shrinking (divergence). A too small one — learning barely moves. You choose it by trying values ×10 apart: 0.001, 0.01, 0.1.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "eta"
    }
   ],
   "pulapki": [
    {
     "etykieta": "eta = 1.1",
     "uwaga": "With η = 1.1 each step jumps over the bottom and lands further away on the other side: x grows from 5 to about 31 after 10 steps. The error \"explodes\" — a sign that the step is too large."
    },
    {
     "etykieta": "eta = 1.0",
     "uwaga": "With η = 1.0 (for this function) x jumps between 5 and −5 forever — it neither converges nor escapes. The limit beyond which learning stops working depends on the shape of the loss function."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_l = [5.0]\nfor _ in range(10):\n    _l.append(_l[-1] - {E} * grad(_l[-1]))\n_rys = {'linie': [{'xy': [[i, float(v)] for i, v in enumerate(_l)], 'etykieta': 'x', 'kolor': ZL}, {'xy': [[0, 0], [10, 0]], 'etykieta': 'bottom 0', 'kolor': ZI}], 'opis': '<p>η = {E}: ' + ('converges to the bottom.' if abs(_l[-1]) < 5 else ('circles forever.' if abs(abs(_l[-1]) - 5) < 1e-9 else '<span class=\"zle\">escapes — divergence.</span>')) + '</p>'}"
  },
  "dalej": [
   [
    null,
    "learning rate"
   ],
   [
    null,
    "learning_rate_init"
   ],
   [
    null,
    "w = w − η·∇L"
   ],
   [
    null,
    "learning rate in a network"
   ]
  ],
  "_nazwy": {
   "krok": "step",
   "po": "after",
   "krokach": "steps"
  },
  "sens": "Check this first when the error grows, jumps or turns into <code>nan</code> during training. Make the step 10 times smaller and run again."
 },
 "metoda-slownik-idiomy-gradient-3": {
  "nazwa": "standardise features before gradient descent",
  "regula": "Before learning with a gradient, bring the features to a common scale (StandardScaler: mean 0, standard deviation 1). Otherwise a feature measured in thousands has a gradient a thousand times larger than a feature in units — a step that suits one is too large or too small for the other.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "standardisation"
      ],
      [
       "no scaling"
      ],
      [
       "min-max"
      ]
     ],
     "etykieta": "X_used ="
    }
   ],
   "pulapki": [
    {
     "etykieta": "no scaling",
     "uwaga": "Standard deviations 0.82 and 816.5 — the second feature has a 1000 times larger scale. One shared learning rate does not fit both: either the first barely learns, or the second explodes."
    },
    {
     "etykieta": "min-max",
     "uwaga": "MinMaxScaler also evens out the scales (to the range 0–1), but the standard deviations come out 0.41, not 1. For gradient descent either one is usually enough; what matters is that the features are comparable."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_s = X_uzyte.std(axis=0)\n_rys = {'slupki': [['feature 1', round(float(_s[0]), 2), ZL], ['feature 2', round(float(_s[1]), 2), NB]], 'opis': '<p>Scale ratio: ' + format(_s[1] / _s[0], '.0f') + ' : 1.</p>'}"
  },
  "dalej": [
   [
    null,
    "StandardScaler"
   ],
   [
    null,
    "standardisation"
   ],
   [
    null,
    "MinMaxScaler"
   ],
   [
    null,
    "MLP needs standardisation"
   ]
  ],
  "_nazwy": {
   "X_uzyte": "X_used",
   "odchylenia": "stds",
   "kolumn": "per_column"
  },
  "sens": "Do it before <code>SGDRegressor</code>, logistic regression and networks. Compute the mean and standard deviation only on the training set, most simply in a <code>Pipeline</code>."
 },
 "slownik-idiomy-regresja": {
  "title": "Idioms: linear regression",
  "intro": "<p>Conventions around linear regression: the analytical solution, choosing features, the baseline.</p>"
 },
 "metoda-slownik-idiomy-regresja-1": {
  "nazwa": "OLS has a closed-form solution (β=(XᵀX)⁻¹Xᵀy)",
  "regula": "LinearRegression computes the coefficients with one formula (least squares, OLS): β = (XᵀX)⁻¹Xᵀy — exactly and at once, without gradient steps. The intercept comes from a column of ones added to X.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "ones + area"
      ],
      [
       "area only"
      ]
     ],
     "etykieta": "columns of X_i"
    },
    {
     "opcje": [
      [
       "different"
      ],
      [
       "all 30"
      ]
     ],
     "etykieta": "areas"
    }
   ],
   "pulapki": [
    {
     "etykieta": "no column of ones",
     "uwaga": "Without a column of ones the formula looks for a line through the point (0, 0) — intercept 0 and a slope different from sklearn's (9.11 instead of 8). sklearn adds the intercept itself (<code>fit_intercept=True</code>), the hand-written formula does not."
    },
    {
     "etykieta": "the same areas",
     "uwaga": "When all flats have the same area, the area column is only a \"copy\" of the column of ones — XᵀX has no inverse → <code>LinAlgError: Singular matrix</code>. The same happens with two columns saying the same thing (m² and cm²)."
    }
   ],
   "dane": "_T = {'Singular matrix': 'the columns of X depend on each other — the formula cannot be computed uniquely.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _b = beta.round(2).tolist()\n    _rys = {'bez_rysunku': True, 'opis': ('<p>Formula and sklearn agree: intercept ' + str(_b[0]) + ', slope ' + str(_b[1]) + '.</p>' if len(_b) == 2 else '<p class=\"zle\">Formula without ones: only the slope ' + str(_b[0]) + ' (line through 0) — different from sklearn.</p>')}"
  },
  "dalej": [
   [
    null,
    "OLS"
   ],
   [
    null,
    "LinearRegression"
   ],
   [
    null,
    "np.linalg.lstsq"
   ],
   [
    null,
    "gradient descent"
   ]
  ],
  "_nazwy": {
   "metraz": "area",
   "cena": "price",
   "wzór": "formula"
  },
  "sens": "That is why ordinary regression has no learning rate or number of epochs to set. Gradient descent becomes useful only with huge data or models without a ready formula."
 },
 "metoda-slownik-idiomy-regresja-2": {
  "nazwa": "adjusted R² penalises too many features",
  "regula": "Plain R² rises after adding ANY feature (even a random one), so compare models with different numbers of features using adjusted R² or on the test set. Adjusted R² subtracts a \"penalty\" for each feature — a random feature lowers it.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "rows"
    },
    {
     "etykieta": "random features"
    }
   ],
   "pulapki": [
    {
     "etykieta": "+20 random features",
     "uwaga": "20 columns of pure noise raise plain R² (the model \"learns\" chance matches), while adjusted R² FALLS. A rise in R² after adding a feature does not prove that the feature helps."
    },
    {
     "etykieta": "little data, many features",
     "uwaga": "With 50 rows and 40 features plain R² is close to 1 — the model memorised the data. Adjusted R² unmasks this; the rule: many times more rows than features."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_a = adj(r2, len(y), X_szum.shape[1])\n_rys = {'slupki': [['R²', round(r2, 3), ZL], ['adj. R²', round(_a, 3), ZI]], 'opis': '<p>' + str(len(y)) + ' rows, ' + str(X_szum.shape[1]) + ' features (' + str({L}) + ' random). Difference R² − adjusted: ' + format(r2 - _a, '.3f') + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "r2_score"
   ],
   [
    null,
    "summary() — adj R²"
   ],
   [
    null,
    "overfitting"
   ],
   [
    null,
    "baseline"
   ]
  ],
  "_nazwy": {
   "X_szum": "X_noise",
   "cech": "features",
   "skorygowane": "adjusted"
  },
  "sens": "Use it when you wonder whether to add another feature to a regression. To judge how the model will handle new data you still need a test set."
 },
 "metoda-slownik-idiomy-regresja-3": {
  "nazwa": "always compare with a baseline (DummyRegressor)",
  "regula": "Before you praise a model, compare it with \"dumb\" guessing of the mean (DummyRegressor). R² ≈ 0 is the level of the mean, R² &lt; 0 — the model is worse than guessing the mean. What counts is how much BETTER the model is than the baseline.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "all 10"
      ],
      [
       "age only"
      ]
     ],
     "etykieta": "features"
    },
    {
     "etykieta": "Dummy strategy"
    }
   ],
   "pulapki": [
    {
     "etykieta": "one weak feature",
     "uwaga": "With one weak feature (age) the model has R² close to 0 — hardly anything beyond guessing the mean. Without a comparison with the baseline a number like 0.05 would say nothing."
    },
    {
     "etykieta": "median as the baseline",
     "uwaga": "The baseline with the median has R² −0.003, with the mean −0.012 — both around 0 or a bit below, because they take the constant from TRAINING, while R² measures the distance from the TEST mean. R² &lt; 0 means \"worse than the test mean\" — even a baseline can land there."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_d = dummy.score(X_te, y_te); _m = model.score(X_te, y_te)\n_rys = {'slupki': [['Dummy', round(_d, 3), SZ], ['Model', round(_m, 3), ZI if _m > _d + 0.1 else RD]], 'opis': '<p>The model beats guessing by ' + format(_m - _d, '.3f') + ' R².</p>'}"
  },
  "dalej": [
   [
    null,
    "DummyRegressor"
   ],
   [
    null,
    "DummyClassifier"
   ],
   [
    null,
    "r2_score"
   ],
   [
    null,
    "adjusted R²"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: predict"
   }
  ],
  "sens": "Do it as the first step, before you tune anything. When the model barely beats the mean, look for better features, not better settings."
 },
 "slownik-idiomy-klasyfikacja": {
  "title": "Idioms: classification",
  "intro": "<p>Conventions of logistic regression and evaluating classifiers.</p>"
 },
 "metoda-slownik-idiomy-klasyfikacja-1": {
  "nazwa": "the sigmoid turns a linear result into a probability",
  "regula": "Logistic regression = a line as in linear regression (z = w·x + b) + a sigmoid, which turns any number z into a chance from 0 to 1. The result is P(y = 1), and the label appears only after cutting with a threshold (usually 0.5).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "x (feature)"
    },
    {
     "etykieta": "weight"
    }
   ],
   "pulapki": [
    {
     "etykieta": "z = 0",
     "uwaga": "When z = 0, the chance is exactly 0.5 — the model \"does not know\". The decision boundary lies where the line crosses zero."
    },
    {
     "etykieta": "large z",
     "uwaga": "With a large z the sigmoid \"saturates\": z = 10 (x = 8) gives a chance of 0.99995, and z = 22 (x = 20) — almost 1; the difference disappears. Very confident predictions differ little from each other."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_zs = np.linspace(-10, 10, 41)\n_rys = {'linie': [{'xy': [[float(a), float(1 / (1 + np.exp(-a)))] for a in _zs], 'etykieta': 'σ(z)', 'kolor': ZL}], 'znacznik': [float(np.clip(z, -10, 10)), float(p)], 'zakres_y': [0, 1], 'opis': '<p>z = ' + format(z, '.1f') + ' → chance ' + format(p, '.3f') + '. Everything above 0.5 is class 1.</p>'}"
  },
  "dalej": [
   [
    null,
    "sigmoid"
   ],
   [
    null,
    "logistic regression"
   ],
   [
    null,
    "LogisticRegression"
   ],
   [
    null,
    "decision threshold"
   ]
  ],
  "_nazwy": {
   "waga": "weight",
   "wyraz_wolny": "intercept",
   "klasa": "label"
  },
  "sens": "This gives you not only \"yes / no\" but also how sure the model is. It is useful when you need to rank customers from the most to the least risky."
 },
 "metoda-slownik-idiomy-klasyfikacja-2": {
  "nazwa": "accuracy misleads with imbalanced classes",
  "regula": "With imbalanced classes (e.g. 95% \"healthy\", 5% \"ill\") a model that ALWAYS says \"healthy\" has 95% accuracy and is useless. Look at recall, precision and F1 of the rare class (and AP / AUC), not at accuracy alone.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "class 0 (with 5 ones)"
    }
   ],
   "pulapki": [
    {
     "etykieta": "1% rare class",
     "uwaga": "With 495 healthy and 5 ill, \"always healthy\" has 99% accuracy — and does not find a single ill person (recall 0). The rarer the class, the more accuracy lies."
    },
    {
     "etykieta": "classes half and half",
     "uwaga": "With 5 and 5 the same \"model\" has accuracy 0.5 — you see at once that it is bad. With balanced classes accuracy is fair."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_a = accuracy_score(y, y_pred)\n_rys = {'slupki': [['accuracy', round(_a, 3), ZL], ['recall 1', 0.0, RD], ['F1', 0.0, RD]], 'opis': '<p>Model \"always 0\": accuracy ' + format(_a, '.1%') + ', but it did not find any of the 5 ones.</p>'}"
  },
  "dalej": [
   [
    null,
    "accuracy"
   ],
   [
    null,
    "f1_score"
   ],
   [
    null,
    "imbalanced classes"
   ],
   [
    null,
    "precision and recall"
   ]
  ],
  "_nazwy": {
   "klasy": "of_class"
  },
  "sens": "Check the class counts with <code>y.value_counts()</code> before you choose a metric. This is everyday life with fraud, failures and diseases, where the important class is rare."
 },
 "metoda-slownik-idiomy-klasyfikacja-3": {
  "nazwa": "the decision threshold can be tuned (it does not have to be 0.5)",
  "regula": "predict cuts the chance with a threshold of 0.5, but the threshold can be tuned: a lower threshold → the model catches more class 1 cases (higher recall), but is wrong more often (lower precision); a higher one — the opposite. You take <code>predict_proba</code> and apply the threshold yourself.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "threshold"
    }
   ],
   "pulapki": [
    {
     "etykieta": "threshold 0.25",
     "uwaga": "Threshold 0.25: recall 1.0 (all ill people found), but precision drops to 0.67 — every third alarm is false. This is how you set the model when a miss is expensive (illness, fraud)."
    },
    {
     "etykieta": "threshold 0.8",
     "uwaga": "Threshold 0.8: precision 1.0 (every alarm is right), but recall 0.25 — 3 of 4 cases missed. The threshold is chosen for the cost of mistakes, not fixed at 0.5."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_r = recall_score(y_true, y_pred, zero_division=0); _p = precision_score(y_true, y_pred, zero_division=0)\n_rys = {'slupki': [['recall', round(_r, 2), ZI], ['precision', round(_p, 2), NB]], 'opis': '<p>Threshold ' + str({T}) + ': the model marked ' + str(int(y_pred.sum())) + ' cases as class 1.</p>'}"
  },
  "dalej": [
   [
    null,
    "predict_proba and threshold"
   ],
   [
    null,
    "decision threshold"
   ],
   [
    null,
    "PR curve"
   ],
   [
    null,
    "precision and recall"
   ]
  ],
  "_nazwy": {
   "proba": "probs"
  },
  "sens": "Change it when one kind of mistake costs more than the other. Choose the threshold on validation data and report the result on test data."
 },
 "slownik-idiomy-regularyzacja": {
  "title": "Idioms: regularisation",
  "intro": "<p>Conventions around Ridge, Lasso and ElasticNet.</p>"
 },
 "metoda-slownik-idiomy-regularyzacja-1": {
  "nazwa": "L2 shrinks, L1 zeroes",
  "regula": "Ridge (L2 penalty) shrinks all coefficients but sets none to zero; Lasso (L1 penalty) sets some weak ones EXACTLY to 0 — so it selects features by itself. Lasso gives a simpler model to explain, Ridge copes better with features similar to each other.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "model"
    },
    {
     "etykieta": "alpha"
    }
   ],
   "pulapki": [
    {
     "etykieta": "Ridge with a huge alpha",
     "uwaga": "Even with alpha = 10,000 Ridge zeroes nothing — the coefficients are small, but none is 0. Lasso is the one for selecting features."
    },
    {
     "etykieta": "Lasso with a large alpha",
     "uwaga": "Lasso with alpha = 30 zeroes almost everything — 1–2 features remain. A too large penalty also throws out needed features; alpha is chosen by validation (LassoCV)."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_c = model.coef_\n_rys = {'slupki': [[str(i), round(float(c), 1), RD if abs(c) < 1e-6 else ZL] for i, c in enumerate(_c)], 'opis': '<p>' + '{M}' + ', alpha = ' + str({A}) + ': zeroed ' + str(int(np.sum(np.abs(_c) < 1e-6))) + ' of 10 (red bars = 0).</p>'}"
  },
  "dalej": [
   [
    null,
    "Ridge"
   ],
   [
    null,
    "Lasso"
   ],
   [
    null,
    "ElasticNet"
   ],
   [
    null,
    "regularisation"
   ]
  ],
  "_nazwy": {
   "wyzerowanych": "zeroed",
   "z": "of",
   "współczynniki": "coefficients"
  },
  "sens": "Choose Lasso when you suspect that only a few of many features matter. When you do not know what to choose, try <code>ElasticNet</code>, which combines both penalties."
 },
 "metoda-slownik-idiomy-regularyzacja-2": {
  "nazwa": "standardise features before regularisation",
  "regula": "Standardise the features before Ridge/Lasso. The penalty is computed from the SIZE of the coefficients, and these depend on the units: a feature in small numbers needs a large coefficient and gets a large penalty, although it is not more important at all.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "Ridge alone"
      ]
     ],
     "etykieta": "model"
    },
    {
     "etykieta": "features ×"
    }
   ],
   "pulapki": [
    {
     "etykieta": "without standardisation",
     "uwaga": "In load_diabetes the features are very small numbers (around 0.05) — without scaling the penalty at alpha = 10 chokes the coefficients and R² drops from about 0.46 to about 0.16. The same model, the same data, different units."
    },
    {
     "etykieta": "features ×1000",
     "uwaga": "The same features multiplied by 1000 (e.g. a different unit): without scaling the penalty hardly works and Ridge behaves like plain regression. The result of regularisation depends on the units — unless you standardise."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['R² test', round(model.score(X_te, y_te), 3), ZI]], 'opis': '<p>' + ('With standardisation the result does not depend on the units of the features.' if 'StandardScaler' in '{MOD}' else 'Without standardisation the result depends on the units of the features (multiplier ' + str({SK}) + ').') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "StandardScaler"
   ],
   [
    null,
    "make_pipeline"
   ],
   [
    null,
    "Ridge"
   ],
   [
    null,
    "who needs scaling"
   ]
  ],
  "sens": "Always do it with Ridge, Lasso and logistic regression, which in sklearn also has a penalty by default. Only after scaling can you compare the sizes of coefficients."
 },
 "metoda-slownik-idiomy-regularyzacja-3": {
  "nazwa": "larger alpha = simpler model",
  "regula": "alpha is the strength of the penalty: small alpha — the model is almost plain regression, large alpha — the coefficients are squeezed towards zero (an ever simpler model). Too small an alpha risks overfitting, too large — underfitting; the best one is chosen by validation.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "alpha"
    }
   ],
   "pulapki": [
    {
     "etykieta": "alpha = 10 000",
     "uwaga": "With a huge alpha the coefficients almost vanish and R² falls on train and on test — the model is too simple (underfitting), almost like guessing the mean."
    },
    {
     "etykieta": "alpha = 0.01",
     "uwaga": "With a very small alpha Ridge is almost plain regression: on this data the result hardly changes. Regularisation helps most when there are many features relative to rows."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['R² train', round(model.score(X_tr, y_tr), 3), ZL], ['R² test', round(model.score(X_te, y_te), 3), ZI], ['Σ|coef| / 100', round(float(np.abs(model[-1].coef_).sum()) / 100, 2), NB]], 'opis': '<p>alpha = ' + str({A}) + '. The larger it is, the smaller the coefficients.</p>'}"
  },
  "dalej": [
   [
    null,
    "alpha (Parameter glossary)"
   ],
   [
    null,
    "RidgeCV / LassoCV"
   ],
   [
    null,
    "bias–variance"
   ],
   [
    null,
    "validation_curve"
   ]
  ],
  "_nazwy": {
   "suma": "total",
   "współczynników": "coefficients"
  },
  "sens": "Increase alpha when the training score is much better than the test score. Search values in steps of ×10 or leave it to <code>RidgeCV</code> and <code>LassoCV</code>."
 },
 "slownik-idiomy-algorytmy": {
  "title": "Idioms: choosing an algorithm",
  "intro": "<p>Conventions for choosing and comparing ML algorithms.</p>"
 },
 "metoda-slownik-idiomy-algorytmy-1": {
  "nazwa": "standardisation: kNN/SVM yes, trees no",
  "regula": "kNN and SVM compute DISTANCES between points, so they need standardised features — otherwise the feature in large numbers decides everything. Trees and forests split the data with thresholds on one feature at a time (\"age &lt; 40?\"), so the scale does not bother them.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "kNN"
      ],
      [
       "tree"
      ]
     ],
     "etykieta": "model"
    },
    {
     "etykieta": "feature 0 ×"
    }
   ],
   "pulapki": [
    {
     "etykieta": "kNN and feature ×1000",
     "uwaga": "When one feature is in much larger numbers (here ×1000), kNN without scaling looks almost only at it — accuracy clearly drops, and with scaling it comes back."
    },
    {
     "etykieta": "tree",
     "uwaga": "A tree gives almost the same result with and without scaling — the threshold \"feature &lt; 14.5\" becomes \"feature &lt; 0.3\" after scaling, but it splits the same rows. Scaling before a tree breaks nothing, it just gives nothing."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['no scaling', round(bez, 3), RD if ze - bez > 0.02 else ZL], ['with scaling', round(ze, 3), ZI]], 'opis': '<p>Difference: ' + format(ze - bez, '+.3f') + '. ' + ('A distance-based model — scaling makes a difference.' if 'KNeighbors' in '''{M}''' else 'A tree splits with thresholds — the scale of the features does not matter to it.') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "StandardScaler"
   ],
   [
    null,
    "kNN"
   ],
   [
    null,
    "DecisionTreeClassifier"
   ],
   [
    null,
    "distance matrix"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: linalg, norm"
   }
  ],
  "_nazwy": {
   "bez": "raw",
   "ze": "scaled",
   "skalowania": "features",
   "skalowaniem": "features"
  },
  "sens": "The rule is simple: if the model uses distances, a penalty or a gradient, scale; if it is based on trees, you do not have to. When in doubt, scale: it does not hurt trees."
 },
 "metoda-slownik-idiomy-algorytmy-2": {
  "nazwa": "bagging (RF) vs boosting (GB)",
  "regula": "Random Forest (bagging) is many independent trees trained on random samples of the data, which vote at the end — it works well \"out of the box\". Gradient Boosting is trees built ONE AFTER ANOTHER, each fixing the errors of the previous ones — often a bit more accurate, but more sensitive to the settings (learning_rate, number of trees).",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "forest, 30 trees"
      ],
      [
       "boosting, lr 0.1"
      ],
      [
       "boosting, 3 trees"
      ],
      [
       "forest, 1 tree"
      ]
     ],
     "etykieta": "model"
    }
   ],
   "pulapki": [
    {
     "etykieta": "boosting with 3 trees",
     "uwaga": "Boosting builds trees one after another and each improves things only a little (learning_rate 0.1). After 3 steps the model is underfitted — the number of trees and learning_rate go together: a smaller step = more trees."
    },
    {
     "etykieta": "forest with 1 tree",
     "uwaga": "A forest with one tree is simply one tree on a random sample — it loses the whole advantage of voting. The strength of bagging comes from many trees."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['mean', round(wyniki.mean(), 3), ZL], ['spread (std)', round(wyniki.std(), 3), NB]], 'opis': '<p>' + type(model).__name__ + ': ' + format(wyniki.mean(), '.3f') + ' ± ' + format(wyniki.std(), '.3f') + ' (3 validation folds).</p>'}"
  },
  "dalej": [
   [
    null,
    "RandomForestClassifier"
   ],
   [
    null,
    "GradientBoosting"
   ],
   [
    null,
    "bagging vs boosting"
   ],
   [
    null,
    "ensemble"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: learning_rate, n_estimators"
   }
  ],
  "_nazwy": {
   "wyniki": "scores"
  },
  "sens": "Start with a forest, because it needs almost no tuning and gives a good reference point. Reach for boosting when you have time to tune and care about the last few percent."
 },
 "metoda-slownik-idiomy-algorytmy-3": {
  "nazwa": "there is no single best one — compare several with CV",
  "regula": "There is no single best algorithm — which one wins depends on the data. Compare several (a simple linear one, kNN, a tree/forest) with the same cross-validation on YOUR data and only then choose.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "moons (make_moons)"
      ],
      [
       "two clouds (make_blobs)"
      ]
     ],
     "etykieta": "data"
    },
    {
     "etykieta": "cv"
    }
   ],
   "pulapki": [
    {
     "etykieta": "linear data",
     "uwaga": "On data separated by a straight line (make_blobs) the linear model keeps up with the others — why use a more complex model. On the \"moons\" (make_moons) it loses to kNN and the tree. The ranking changed together with the data."
    },
    {
     "etykieta": "cv=2",
     "uwaga": "With cv=2 each model learns on half of the data, and the results depend more on the luck of the split. For comparisons use cv=5 (or more with small data)."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_w = {n: float(v) for n, v in wyniki.items()}\n_b = max(_w, key=_w.get)\n_rys = {'slupki': [[n, round(v, 3), ZI if n == _b else ZL] for n, v in _w.items()], 'opis': '<p>Best on this data: <b>' + _b + '</b>.</p>'}"
  },
  "dalej": [
   [
    null,
    "comparing algorithms"
   ],
   [
    null,
    "cross_val_score"
   ],
   [
    null,
    "baseline"
   ],
   [
    null,
    "cross-validation"
   ]
  ],
  "_nazwy": {
   "modele": "models",
   "wyniki": "scores",
   "nazwa": "name",
   "Drzewo": "Tree"
  },
  "sens": "Do this at the start of every project. When the scores are close, choose the simpler model, because it is easier to explain and maintain."
 },
 "slownik-idiomy-sieci-neuronowe": {
  "title": "Idioms: neural networks",
  "intro": "<p>Good habits when building and training networks: stable learning, transfer learning, Keras / PyTorch and CNNs.</p>"
 },
 "slownik-idiomy-sieci": {
  "title": "Idioms: neural networks",
  "intro": "<p>Conventions for working with neural networks (MLP).</p>"
 },
 "metoda-slownik-konwencje-8": {
  "nazwa": "_by_X — suffix for a result grouped by a category",
  "regula": "A name like what_by_what (sales_by_branch) says: a grouped result — \"sales by branch\". The first part is the measure, the second — what you group by.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "group by",
     "opcje": [
      [
       "branch"
      ],
      [
       "branch.str.upper()"
      ]
     ]
    },
    {
     "etykieta": "aggregation"
    }
   ],
   "pulapki": [
    {
     "etykieta": "\"b\" in lowercase",
     "uwaga": "Branch \"b\" is counted separately from \"B\" — for the computer these are two different categories. Unify before grouping: <code>transakcje[\"oddzial\"].str.upper()</code>."
    },
    {
     "etykieta": "mean instead of sum",
     "uwaga": "<code>sales_by_branch</code> with <code>mean()</code> is the mean transaction, not the branch's total sales. The name says \"by branch\", but it does not say \"sum or mean\" — add it: <code>avg_sale_by_branch</code>."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [[str(k), float(v), ZL] for k, v in sales_by_branch.items()], 'opis': '<p>Groups: ' + str(len(sales_by_branch)) + ' (' + ', '.join(map(str, sales_by_branch.index)) + ').</p>' + ('<p class=\"zle\">\"b\" and \"B\" are separate groups.</p>' if 'b' in list(sales_by_branch.index) else '')}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "grouping"
   ]
  ],
  "_nazwy": {
   "transakcje": "transactions",
   "oddzial": "branch",
   "sprzedaz": "sales"
  },
  "sens": "Use it when you compute the same measure in several cross-sections: <code>sales_by_branch</code>, <code>sales_by_month</code>. The names alone tell you which table is which."
 },
 "metoda-slownik-konwencje-9": {
  "nazwa": "total_ / average_ / min_ / max_ — prefix of a named metric",
  "regula": "The prefixes total_, average_, min_, max_ say which operation was done: sum, mean, smallest, largest. Reading <code>average_sale</code>, you do not have to look into the code to know what is inside.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "sales",
     "opcje": [
      [
       "normal"
      ],
      [
       "with one huge one"
      ],
      [
       "empty"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "empty list",
     "uwaga": "An empty list: <code>sum([])</code> = 0, but <code>0 / len([])</code> → <code>ZeroDivisionError</code>. Check that there is data before you compute average_."
    },
    {
     "etykieta": "one huge sale",
     "uwaga": "One transaction of 5000 pulls average_sale up to 1151.90, even though 4 of the 5 sales are below 400. With data like this, give the median next to average_ (<code>median_sale</code>)."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'division by zero': 'the list is empty — there is no mean of nothing.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'slupki': [['min_', min_sale, NB], ['average_', round(average_sale, 2), ZL], ['max_', max_sale, RD]], 'opis': '<p>The mean ' + format(average_sale, '.2f') + ' lies between min ' + str(min_sale) + ' and max ' + str(max_sale) + '.</p>'}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "mean"
   ]
  ],
  "_nazwy": {
   "sprzedaze": "sales",
   "suma": "total",
   "średnia": "mean"
  },
  "sens": "Use them in summaries and reports, where one column gives several numbers. Without a prefix <code>sales</code> could mean both a total and a list of transactions."
 },
 "metoda-slownik-konwencje-10": {
  "nazwa": "unique_ — prefix for a set/number of unique values",
  "regula": "unique_ marks a set of distinct values (no repeats) — the first step to learn which categories exist in the data at all. Typos and spaces usually show up right away.",
  "sterowanie": {
   "pulapki": [
    {
     "etykieta": "without cleaning",
     "uwaga": "\"a \" (a lowercase a with a space) is a different value for Python than \"A\" — you get 4 branches instead of 3. Unify before counting unique values: <code>o.strip().upper()</code>."
    },
    {
     "etykieta": "list instead of set",
     "uwaga": "<code>list(oddzialy)</code> does not remove repeats — you get 5. unique_ should be a set (<code>set</code>) or the result of <code>.unique()</code>."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>' + str(len(unique_branches)) + ' values. ' + ('That is how many branches there really are.' if len(unique_branches) == 3 else '<span class=\"zle\">The real branches are A, B, C — the result ' + str(len(unique_branches)) + ' is inflated.</span>') + '</p>'}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "unique values"
   ]
  ],
  "_nazwy": {
   "oddzialy": "branches"
  },
  "sens": "Check every category column this way right after loading data, and always before grouping and encoding."
 },
 "metoda-slownik-konwencje-11": {
  "nazwa": "_mismatch_count — suffix for detected mismatches",
  "regula": "_mismatch_count counts how many records \"do not add up\" (e.g. price × quantity ≠ the recorded cost) — a simple data quality check. 0 = consistent data; more = those records need checking.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "condition"
    }
   ],
   "pulapki": [
    {
     "etykieta": "comparison !=",
     "uwaga": "<code>0.1 * 3</code> is 0.30000000000000004 in a computer, so <code>!= 0.3</code> reports a false mismatch — you get 2 instead of 1. Compare amounts with fractions using <code>math.isclose</code> (or round to cents)."
    },
    {
     "etykieta": "only one way",
     "uwaga": "The <code>&gt;</code> condition catches only records where the computed cost is GREATER than the recorded one. Here too much was recorded (11 instead of 10), so you get 0 mismatches. A mismatch is a difference in either direction — <code>not isclose</code> or <code>abs(a − b) &gt; tolerance</code>."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>Mismatches: <b>' + str(koszt_mismatch_count) + '</b>. ' + ('There is one real one: 5.0 × 2 = 10, but 11 was recorded.' if koszt_mismatch_count == 1 else ('<span class=\"zle\">The second \"mismatch\" is a rounding error of 0.1 × 3, not an error in the data.</span>' if koszt_mismatch_count == 2 else '<span class=\"zle\">0 — and the record 5.0 × 2 ≠ 11 slipped through unnoticed.</span>')) + '</p>'}"
  },
  "_nazwy": {
   "rekordy": "records",
   "cena": "price",
   "ilosc": "quantity",
   "koszt": "cost",
   "koszt_mismatch_count": "cost_mismatch_count",
   "niezgodności": "mismatches"
  },
  "sens": "Compute it after loading data and after every join. Kept in a report, it shows whether data quality improves from month to month."
 },
 "metoda-slownik-konwencje-12": {
  "nazwa": "same_top_X — do two \"winners\" coincide",
  "regula": "same_top_… is a True/False flag: is the winner by one criterion the same as the winner by another (e.g. the best-selling category = the best-rated one?). A quick answer to the question \"do these two measures say the same thing\".",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "Sport rating"
    },
    {
     "etykieta": "rating →"
    }
   ],
   "pulapki": [
    {
     "etykieta": "max instead of idxmax",
     "uwaga": "<code>max()</code> returns the highest VALUE (4.6), not the name of the category — the comparison \"Electronics == 4.6\" always gives False. You get the winner's name with <code>idxmax()</code>."
    },
    {
     "etykieta": "a tie in ratings",
     "uwaga": "When two categories have the same rating of 4.6, <code>idxmax</code> returns the FIRST one (Home) and silently skips the other. With ties, check <code>kategorie[kategorie[\"ocena\"] == kategorie[\"ocena\"].max()]</code>."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>By sales: <b>' + str(best_by_sales) + '</b>, by rating: <b>' + str(best_by_rating) + '</b> → same_top_category = ' + str(same_top_category) + '.</p>' + ('<p class=\"zle\">best_by_rating is a number, not a name — the comparison makes no sense.</p>' if not isinstance(best_by_rating, str) else '')}"
  },
  "dalej": [
   null,
   [
    null,
    "is_"
   ],
   null,
   [
    null,
    "correlation"
   ]
  ],
  "_nazwy": {
   "kategorie": "categories",
   "sprzedaz": "sales",
   "ocena": "rating",
   "Elektronika": "Electronics",
   "Dom": "Home",
   "to": "the",
   "samo": "same"
  },
  "sens": "It is useful in a report that refreshes itself: instead of comparing two tables by eye, you see at once whether the leader is the same."
 },
 "metoda-slownik-konwencje-13": {
  "nazwa": "n / count (sample size)",
  "regula": "n is the conventional name for a count: how many elements, how many repetitions, what sample size. In statistics n appears in almost every formula — the larger n, the more certain the result (the error shrinks like 1/√n).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "results",
     "opcje": [
      [
       "6 numbers"
      ],
      [
       "24 numbers"
      ],
      [
       "1 number"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "uwaga": "With one measurement, the deviation with <code>ddof=1</code> divides by n − 1 = 0 → NaN (NumPy warns). You cannot assess the spread from one number."
    },
    {
     "etykieta": "4× more data",
     "uwaga": "The same values repeated 4 times (n = 24): the standard error drops by roughly half (from 0.477 to 0.223). To halve the error you need about 4 times more data."
    }
   ],
   "dane": "_se = float(wyniki.std(ddof=1) / np.sqrt(n)) if n > 1 else float('nan')\n_rys = {'bez_rysunku': True, 'opis': ('<p>n = ' + str(n) + ', standard error ' + format(_se, '.3f') + ' — roughly how far off the mean of this sample can be.</p>' if n > 1 else '<p class=\"zle\">n = 1 — you cannot compute the spread from one number (NaN).</p>')}"
  },
  "dalej": [
   null,
   null,
   [
    null,
    "population and sample"
   ],
   [
    null,
    "law of large numbers"
   ]
  ],
  "_nazwy": {
   "wyniki": "results",
   "błąd": "standard",
   "standardowy": "error"
  },
  "sens": "Give n next to every mean and every percentage. \"80% satisfied\" means something different with 5 people and with 5000."
 },
 "metoda-slownik-konwencje-14": {
  "nazwa": "param_grid",
  "regula": "param_grid is a dictionary \"setting name → list of values to check\". GridSearchCV tries EVERY combination, so the number of trainings is the product of the list lengths times the number of cv folds.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "4 × 5 values"
      ],
      [
       "a number without a list"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "4 parameters of 5 each",
     "uwaga": "4 parameters with 5 values each = 625 combinations, × cv=5 = 3125 trainings. The grid grows by multiplication — with many parameters use RandomizedSearchCV (it draws e.g. 20 combinations)."
    },
    {
     "etykieta": "a value instead of a list",
     "uwaga": "<code>{\"max_depth\": 3}</code> (a number without brackets) → <code>product</code> cannot iterate over a number: <code>TypeError</code>; GridSearchCV also raises an error. Even a single value must be a list: <code>[3]</code>."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_T = {'not iterable': 'one of the values is not a list — product has nothing to iterate over.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'slupki': [['combinations', len(kombinacje), ZL], ['trainings', len(kombinacje) * {CV}, RD]], 'opis': '<p>' + ' × '.join(str(len(v)) for v in param_grid.values()) + ' = ' + str(len(kombinacje)) + ' combinations; times cv = ' + str({CV}) + ' → ' + str(len(kombinacje) * {CV}) + ' model trainings.</p>'}"
  },
  "dalej": [
   null,
   null,
   [
    null,
    "hyperparameter"
   ]
  ],
  "_nazwy": {
   "kombinacje": "combinations",
   "kombinacji": "combos",
   "trenowań": "trainings",
   "przy": "with"
  },
  "sens": "Use it when you want to choose model settings properly, not by guessing. Start with 2–3 key parameters and a few clearly different values."
 },
 "metoda-slownik-idiomy-sieci-1": {
  "nazwa": "without a non-linear activation a network = a linear model",
  "regula": "Without a non-linear activation (e.g. ReLU) many layers of a network add up to one ordinary linear function: 2·(3·x) is still 6·x. Such a network, however deep, draws only a straight boundary — it will not learn a curve.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "activation"
    },
    {
     "etykieta": "layers"
    }
   ],
   "pulapki": [
    {
     "etykieta": "identity",
     "uwaga": "<code>activation=\"identity\"</code> (no non-linearity) — the network behaves like logistic regression and on the \"moons\" stays at about 0.87, although it has 50 neurons."
    },
    {
     "etykieta": "identity and 3 layers",
     "uwaga": "Even 3 layers of 50 neurons without non-linearity give the same result as one — a composition of linear functions is linear. Depth without activation gives nothing."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['accuracy', round(siec.score(X, y), 3), ZI if '{A}' != 'identity' else RD]], 'opis': '<p>' + ('A non-linear activation — the network can bend the boundary.' if '{A}' != 'identity' else '<span class=\"zle\">Without non-linearity the boundary is straight — it will not separate the \"moons\".</span>') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "activation function"
   ],
   [
    null,
    "activations and vanishing gradient"
   ],
   [
    null,
    "MLPClassifier"
   ],
   [
    null,
    "ReLU instead of sigmoid"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: maximum"
   }
  ],
  "_nazwy": {
   "siec": "net",
   "trafność": "accuracy"
  },
  "sens": "Remember it when building a network: an activation should follow every hidden <code>Dense</code> or <code>Linear</code> layer. In PyTorch it is easy to skip, because it is a separate layer."
 },
 "metoda-slownik-idiomy-sieci-2": {
  "nazwa": "MLP needs standardisation",
  "regula": "A network learns with a gradient, which is very sensitive to the scale of the features: a feature in thousands gives huge gradients, a feature in fractions — tiny ones. Before an MLP always use StandardScaler, most conveniently in a pipeline: <code>make_pipeline(StandardScaler(), MLPClassifier())</code>.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "net alone"
      ]
     ],
     "etykieta": "model"
    }
   ],
   "pulapki": [
    {
     "etykieta": "no scaling",
     "uwaga": "The same network without scaling: the breast_cancer features have scales from fractions to thousands, and accuracy clearly drops. The problem is not in the network but in the input data."
    },
    {
     "etykieta": "MinMaxScaler",
     "uwaga": "MinMaxScaler (0–1) also evens out the scales and the network works comparably. What matters is that you scale — less so with which tool."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['test accuracy', round(model.score(X_te, y_te), 3), ZI if '{M}' != 'siec' else RD]], 'opis': '<p>' + ('Features scaled — the network learns evenly on all of them.' if '{M}' != 'siec' else '<span class=\"zle\">Without scaling, features in thousands drown out the rest.</span>') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "StandardScaler"
   ],
   [
    null,
    "make_pipeline"
   ],
   [
    null,
    "MLPClassifier"
   ],
   [
    null,
    "standardisation before the gradient"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: steps"
   }
  ],
  "_nazwy": {
   "siec": "net",
   "trafność": "accuracy"
  },
  "sens": "Check this first when a network does worse than simple logistic regression. Very often scaling is what is missing, not neurons."
 },
 "metoda-slownik-idiomy-sieci-3": {
  "nazwa": "on tabular data classic ML matches an MLP",
  "regula": "On tabular data (rows × columns as in Excel) a random forest or boosting usually match a network, and they are faster, easier to set up and need no scaling. Networks win where the data has structure: images, text, sound.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "rows"
    }
   ],
   "pulapki": [
    {
     "etykieta": "little data",
     "uwaga": "With 100 rows the network has too few examples, and early_stopping sets some of them aside for validation — the forest does better. The less data, the bigger the advantage of simpler models."
    },
    {
     "etykieta": "full data",
     "uwaga": "On the full 569 rows the network gets close to the forest (0.926 vs 0.960), but does not overtake it — and it costs scaling and tuning."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_l = float(w_las); _s = float(w_siec)\n_rys = {'slupki': [['forest', round(_l, 3), ZI], ['network', round(_s, 3), NB]], 'opis': '<p>' + str(len(y)) + ' rows: forest ' + format(_l, '.3f') + ', network ' + format(_s, '.3f') + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "random forest"
   ],
   [
    null,
    "MLPClassifier"
   ],
   [
    null,
    "start with a simple model"
   ],
   [
    null,
    "neural network"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: fit, n_features_in_"
   }
  ],
  "_nazwy": {
   "las": "forest",
   "siec": "net",
   "w_las": "w_forest",
   "w_siec": "w_net",
   "sieć": "network"
  },
  "sens": "With an ordinary table start with a forest or boosting and treat a network as an extra attempt. You save time and the result is easier to explain."
 },
 "slownik-idiomy-uczenie-sieci": {
  "title": "Idioms: training networks",
  "intro": "<p>Conventions for training neural networks — the optimiser, the learning rate, early stopping.</p>"
 },
 "metoda-slownik-idiomy-uczenie-sieci-1": {
  "nazwa": "start with Adam and lr=0.001",
  "regula": "To start a network use the Adam optimiser with a learning rate of 0.001 (the default in MLPClassifier and in Keras) — it usually works without tuning, because it adapts the step for each weight by itself. Plain SGD needs the step chosen by hand: with the same 0.001 it learns much more slowly.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "solver"
    },
    {
     "etykieta": "learning_rate_init"
    }
   ],
   "pulapki": [
    {
     "etykieta": "SGD with lr 0.001",
     "uwaga": "SGD with a step of 0.001 after 40 epochs has a much higher loss than Adam with the same step — it learns, but slowly. SGD needs a larger step (e.g. 0.01–0.1) or many more epochs."
    },
    {
     "etykieta": "SGD with a step of 0.1",
     "uwaga": "The same SGD with a step of 0.1 (chosen by hand) reaches a loss of 0.022 in 40 epochs and catches up with Adam. The difference is not a \"better\" optimiser, but that SGD has to be tuned while Adam works at once."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['loss', round(float(m.loss_curve_[-1]), 3), ZL], ['accuracy', round(m.score(X_te, y_te), 3), ZI]], 'opis': '<p>' + m.solver + ', step ' + str(m.learning_rate_init) + ', 40 epochs.</p>'}"
  },
  "dalej": [
   [
    null,
    "optimiser"
   ],
   [
    null,
    "solver in MLPClassifier"
   ],
   [
    null,
    "SGD vs Adam"
   ],
   [
    null,
    "learning_rate_init"
   ]
  ],
  "_nazwy": {
   "trafność": "accuracy"
  },
  "sens": "Use it as the starting point in every new network and only then change the step and the architecture. Go back to SGD with momentum when you fight for the last fractions of a percent."
 },
 "metoda-slownik-idiomy-uczenie-sieci-2": {
  "nazwa": "the learning rate is the most important hyperparameter",
  "regula": "The learning rate matters most in a network: too small — the network hardly learns (the loss falls barely at all); too large — the loss grows and \"explodes\". You search for it by trying values ×10 apart: 0.0001, 0.001, 0.01, 0.1.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "learning_rate_init"
    }
   ],
   "pulapki": [
    {
     "etykieta": "lr = 0.0001",
     "uwaga": "Step 0.0001: after 30 epochs the loss hardly moves and accuracy is poor — the network had no time to learn. It is not a bad model, just a step too small."
    },
    {
     "etykieta": "lr = 5",
     "uwaga": "Step 5: the loss grows instead of falling (hundreds and more), and accuracy drops to the level of guessing. When the loss curve goes up, the first thing you lower is the learning rate."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_c = [float(v) for v in m.loss_curve_]\n_rys = {'linie': [{'xy': [[i + 1, min(v, 5.0) if v == v else 5.0] for i, v in enumerate(_c)], 'etykieta': 'loss (clipped at 5)', 'kolor': ZL}], 'opis': '<p>Loss: ' + format(_c[0], '.2f') + ' → ' + format(_c[-1], '.3g') + (' — falls.' if _c[-1] < _c[0] * 0.5 else (' — <span class=\"zle\">grows.</span>' if _c[-1] > _c[0] else ' — hardly moves.')) + '</p>'}"
  },
  "dalej": [
   [
    null,
    "learning rate"
   ],
   [
    null,
    "learning_rate_init"
   ],
   [
    null,
    "step too large → divergence"
   ],
   [
    null,
    "learning curve"
   ]
  ],
  "_nazwy": {
   "epoka": "epoch",
   "trafność": "accuracy"
  },
  "sens": "When you have time to tune only one thing, choose this one. A good step shows on the error chart: it falls fast at first and then more and more slowly."
 },
 "metoda-slownik-idiomy-uczenie-sieci-3": {
  "nazwa": "early_stopping saves epochs and time",
  "regula": "early_stopping=True sets aside 10% of the training data for validation and stops training when the score on it stops improving for several epochs in a row (n_iter_no_change). Fewer epochs, less time and less overfitting.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "early_stopping"
    },
    {
     "etykieta": "n_iter_no_change"
    }
   ],
   "pulapki": [
    {
     "etykieta": "patience 1",
     "uwaga": "<code>n_iter_no_change=1</code> stops training after the first epoch without improvement — and validation always \"jumps\" a bit. Too little patience = stopping too early. By default sklearn waits 10 epochs."
    },
    {
     "etykieta": "without early stopping",
     "uwaga": "Without stopping the network trains 320 epochs instead of 26, and test accuracy rises only a little (0.956 vs 0.947). With big networks and data that is hours of computing for a fraction of a percent."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['epochs', m.n_iter_, ZL]], 'opis': '<p>Training lasted ' + str(m.n_iter_) + ' epochs, test accuracy ' + format(m.score(X_te, y_te), '.3f') + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "early_stopping"
   ],
   [
    null,
    "early stopping as regularisation"
   ],
   [
    null,
    "MLPClassifier"
   ],
   [
    null,
    "overfitting"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: n_iter_no_change, validation_fraction"
   }
  ],
  "_nazwy": {
   "epok": "epochs",
   "trafność": "accuracy"
  },
  "sens": "Turn it on when you do not know how many epochs to set: you give a high limit and training ends by itself. In Keras the <code>EarlyStopping</code> callback does this."
 },
 "slownik-idiomy-stabilne-trenowanie": {
  "title": "Idioms: stable training",
  "intro": "<p>Practical rules that make a network train stably and generalise well.</p>"
 },
 "metoda-slownik-idiomy-stabilne-trenowanie-1": {
  "nazwa": "in deep networks ReLU, not sigmoid",
  "regula": "In deep networks use ReLU, not sigmoid. The derivative of the sigmoid is at most 0.25, so each layer shrinks the gradient at least 4 times — after 10 layers only a millionth part reaches the first ones (vanishing gradient) and they stop learning. The derivative of ReLU is 1 for positive inputs.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "sigmoid"
      ],
      [
       "ReLU"
      ]
     ],
     "etykieta": "activation"
    },
    {
     "etykieta": "layers"
    }
   ],
   "pulapki": [
    {
     "etykieta": "sigmoid, 10 layers",
     "uwaga": "Through 10 layers with a sigmoid about 2.5e-7 of the gradient gets through — the first layers practically stand still. The deeper, the worse (it is a product of numbers smaller than 0.25)."
    },
    {
     "etykieta": "ReLU",
     "uwaga": "The derivative of ReLU is 1 (for positive) or 0 (for negative): the gradient either passes without shrinking or not at all. Some neurons \"die\" (output 0 on everything), but the rest pass the gradient in full — that is why ReLU is the standard."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>What reaches the first layer: ' + format(sygnal, '.2e') + ' of the signal.' + (' Zero — a negative input came along the way, and ReLU \"switches it off\" (the gradient does not flow through that neuron).' if sygnal == 0 else (' That is enough for it to learn.' if sygnal > 1e-3 else ' <span class=\"zle\">That is practically zero — the first layers do not learn.</span>')) + '</p>'}"
  },
  "dalej": [
   [
    null,
    "activations and vanishing gradient"
   ],
   [
    null,
    "gradient problems"
   ],
   [
    null,
    "activation function"
   ],
   [
    null,
    "skip connections"
   ]
  ],
  "_nazwy": {
   "pochodna": "derivative",
   "sygnal": "signal",
   "warstwa": "layer",
   "po": "after",
   "warstwach": "layers",
   "dociera": "reaches",
   "gradientu": "of_gradient"
  },
  "sens": "Choose ReLU in all hidden layers. Leave sigmoid for the output in yes/no classification, because a number from 0 to 1 is needed there."
 },
 "metoda-slownik-idiomy-stabilne-trenowanie-2": {
  "nazwa": "L2 regularisation shrinks the weights",
  "regula": "alpha in MLPClassifier is the L2 penalty for large weights (the same as weight decay in Keras/PyTorch): larger alpha → smaller weights → a smoother, simpler boundary and less overfitting; too large → the network underfits, the boundary is too simple.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "alpha"
    }
   ],
   "pulapki": [
    {
     "etykieta": "alpha = 10",
     "uwaga": "With alpha = 10 the penalty chokes the weights (the largest 0.47) and the network draws a boundary that is too simple — accuracy drops to 0.84 even on the training data (underfitting)."
    },
    {
     "etykieta": "alpha = 1",
     "uwaga": "Already alpha = 1 lowers the largest weight from 1.51 to 0.50, and accuracy drops to 0.845. Between 0 and 0.1 almost nothing changes — alpha works only from a certain size, which is why you search for it ×10 apart."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['max |weight|', round(float(np.abs(wagi).max()), 2), ZL], ['accuracy', round(m.score(X, y), 3), ZI]], 'opis': '<p>alpha = ' + str(m.alpha) + '. The larger it is, the smaller the weights.</p>'}"
  },
  "dalej": [
   [
    null,
    "alpha in a network"
   ],
   [
    null,
    "alpha (Parameter glossary)"
   ],
   [
    null,
    "larger alpha = simpler model"
   ],
   [
    null,
    "regularisation"
   ]
  ],
  "_nazwy": {
   "wagi": "weights",
   "waga": "weight",
   "największa": "largest",
   "trafność": "accuracy"
  },
  "sens": "Increase it when the network does great on training and poorly on test. Try values in steps of ×10, e.g. 0.0001, 0.001, 0.01, and watch the validation score."
 },
 "metoda-slownik-konwencje-15": {
  "nazwa": "random_state / RANDOM_STATE",
  "regula": "random_state (the seed) fixes \"chance\" so that the same code gives the same split and the same model on every run. In capitals (RANDOM_STATE = 42) you write it once at the top of the notebook and use it everywhere.",
  "sterowanie": {
   "pulapki": [
    {
     "uwaga": "Without a seed, every run draws differently — the two lines above can show different test sets, and the model's score \"jumps\" without any change in the code."
    },
    {
     "etykieta": "another seed",
     "uwaga": "Seed 0 instead of 42 gives a different, but also fixed, split. The specific number does not matter — what matters is that it is the same in the whole project. Choosing the seed that makes the result look best is cheating."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': ('<p>Seed ' + str(RANDOM_STATE) + ' — the same test set on every run.</p>' if RANDOM_STATE is not None else '<p class=\"zle\">random_state=None — the test set is drawn anew on every run (click the pitfall once more: the result may change).</p>')}"
  },
  "dalej": [
   [
    null,
    "random_state (parameter glossary)"
   ],
   [
    null,
    "random_state = reproducibility"
   ]
  ],
  "_nazwy": {
   "dane": "data",
   "proba": "attempt",
   "uruchomienie": "run"
  },
  "sens": "Set it at the start of every project where you compare models. You then know that a difference in the score comes from a change in the code, not from another draw."
 },
 "metoda-slownik-konwencje-16": {
  "nazwa": "requirements.txt",
  "regula": "requirements.txt is the list of packages (with versions) a project needs. Someone else (or you in a year) installs them with one command <code>pip install -r requirements.txt</code> and gets the same environment.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "(empty)"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "no version",
     "uwaga": "A package without <code>==version</code> installs in the newest version — in a year that may be pandas 3, where part of the code works differently. For a project you want to show, pin the versions (<code>pip freeze &gt; requirements.txt</code>)."
    },
    {
     "uwaga": "A different major version (3.x instead of 2.x) can change results and parameter names — here, for example, the default text type changes. The same number before the dot is usually a safe update, a different one is not."
    }
   ],
   "dane": "_bez = [l for l in requirements.splitlines() if '==' not in l or l.endswith('==')]\n_rys = {'bez_rysunku': True, 'opis': '<p>Packages without a pinned version: <b>' + str(len(_bez)) + '</b>' + (' (' + ', '.join(_bez) + ')' if _bez else '') + '. Each such package will install in the version current on the day of installation.</p>'}"
  },
  "dalej": [
   [
    null,
    "environment (venv)"
   ],
   [
    null,
    "work environment"
   ]
  ],
  "_nazwy": {
   "linia": "line",
   "nazwa": "name",
   "wersja": "version",
   "bez": "unpinned",
   "wersji": "version"
  },
  "sens": "Create it when a project has to run on another computer: a colleague's, a server or in Docker. Update it after every library you add."
 },
 "metoda-slownik-konwencje-17": {
  "nazwa": "main / master — the main Git branch",
  "regula": "main (formerly master) is the main branch of a repository — only checked, working code. New things are done on separate branches and merged into main only when ready.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "new branch"
    }
   ],
   "pulapki": [
    {
     "etykieta": "working straight on main",
     "uwaga": "A commit straight to main means unchecked code goes straight into the \"working\" version. In team projects main is often locked — changes go in only through a pull request."
    },
    {
     "etykieta": "master or main",
     "uwaga": "Older repositories have <code>master</code>, newer ones <code>main</code>. <code>git push origin main</code> in a repo with a master branch raises the error \"src refspec main does not match any\" — check the name: <code>git branch</code>."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': ('<p class=\"zle\">You are working directly on the main branch — every change goes straight into the \"working\" version.</p>' if nowa in ('main', 'master') else '<p>Working on a separate branch ' + nowa + ' — main stays untouched until you merge.</p>')}"
  },
  "dalej": [
   [
    null,
    "branches in Git"
   ],
   null,
   null,
   [
    null,
    "Git cheat sheet"
   ]
  ],
  "_nazwy": {
   "galezie": "branches",
   "nowa": "new",
   "glowna": "primary",
   "gałąź": "main_branch",
   "główna": "found",
   "pracujesz": "working",
   "na": "on",
   "do": "into",
   "wykresy": "charts"
  },
  "sens": "In a one-person project you can work straight on main. Separate branches help when you try something risky or several people work together."
 },
 "metoda-slownik-konwencje-18": {
  "nazwa": "develop — the integration branch",
  "regula": "develop is a \"waiting room\" branch: finished features (feature-…) are merged here and tested together before they reach main. In small projects develop is often skipped — then feature-… goes straight to main.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "branch"
    }
   ],
   "pulapki": [
    {
     "uwaga": "An urgent fix (hotfix-) branches off main and goes back to main AND to develop. If you forget about develop, the fix will disappear with the next release from develop — the bug will come back."
    },
    {
     "etykieta": "unknown branch",
     "uwaga": "A branch outside the agreed flow (here \"fixes\") — nobody knows where it should go. That is why branches are named with a prefix that says so."
    }
   ],
   "dane": "_cel = przeplyw.get(skad)\n_rys = {'bez_rysunku': True, 'opis': ('<p>' + skad + ' → ' + ' and '.join(_cel) + (': the fix must go to both places.' if len(_cel) > 1 else ': as the flow says.') + '</p>' if _cel else '<p class=\"zle\">' + skad + ' has no agreed target — a branch outside the flow.</p>')}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "branches"
   ]
  ],
  "_nazwy": {
   "przeplyw": "flow",
   "skad": "source",
   "do": "into",
   "poprawki": "fixes"
  },
  "sens": "It is worth having when several people finish features at different times and releases come out now and then, not after every change."
 },
 "metoda-slownik-konwencje-19": {
  "nazwa": "feature- / release- / hotfix- — branch prefixes",
  "regula": "The prefix in a branch name says why the branch exists: feature- — a new feature, release- — preparing a release, hotfix- — an urgent bug fix on main. The list of branches alone shows what is going on in the project.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "new branch"
    }
   ],
   "pulapki": [
    {
     "etykieta": "Feature- capitalised",
     "uwaga": "Git is case-sensitive: <code>Feature-wykres</code> does not start with <code>feature-</code> and ends up \"without a prefix\". Write branch names in lowercase and join words with a hyphen."
    },
    {
     "etykieta": "slash instead of hyphen",
     "uwaga": "Many teams write <code>feature/wykres</code> (with a slash). That is a good convention too — but stick to one in the whole project, otherwise filters and automations will not catch it."
    }
   ],
   "dane": "_bez = [g for g in galezie if not g.startswith(('feature-', 'release-', 'hotfix-'))]\n_rys = {'bez_rysunku': True, 'opis': ('<p>Every branch has a known prefix.</p>' if not _bez else '<p class=\"zle\">No recognised prefix: ' + ', '.join(_bez) + '.</p>')}"
  },
  "_nazwy": {
   "galezie": "branches",
   "prefiks": "prefix",
   "bez": "unprefixed",
   "prefiksu": "names",
   "wykres": "chart"
  },
  "sens": "Use them when a repository has more than one branch. The prefix shows which branches can be deleted after merging and which need attention at once."
 },
 "metoda-slownik-konwencje-20": {
  "nazwa": "origin — the default name of the remote repository",
  "regula": "origin is the customary name (alias) of the remote repository, e.g. on GitHub. <code>git push origin main</code> reads: \"send the main branch to the origin repository\".",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "remote"
    }
   ],
   "pulapki": [
    {
     "etykieta": "typo: orgin",
     "uwaga": "<code>git push orgin main</code> → Git does not know the remote \"orgin\" and reports \"does not appear to be a git repository\". <code>git remote -v</code> shows the list of remotes."
    },
    {
     "uwaga": "With a fork of someone else's repo there are usually two remotes: origin (your copy) and upstream (the original). Without adding <code>git remote add upstream …</code> the name upstream does not exist."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': ('<p>' + zdalne + ' → ' + remotes[zdalne] + '.</p>' if zdalne in remotes else '<p class=\"zle\">The remote \"' + zdalne + '\" is not on the list (git remote -v).</p>')}"
  },
  "dalej": [
   [
    null,
    "basic commands"
   ],
   [
    null,
    "GitHub from the console"
   ]
  ],
  "_nazwy": {
   "komenda": "command",
   "zdalne": "remote_name",
   "galaz": "branch",
   "wysyłam": "sending",
   "do": "into",
   "ja": "me",
   "projekt": "project",
   "nie": "unknown",
   "ma": "alias",
   "takiego": "for",
   "zdalnego": "this"
  },
  "sens": "The name appears by itself after <code>git clone</code>. When a repository was created on your computer, you add it once: <code>git remote add origin address</code>."
 },
 "metoda-slownik-idiomy-stabilne-trenowanie-3": {
  "nazwa": "early_stopping is free regularisation",
  "regula": "Early stopping stops training when the validation score stops improving — it does not change the network's structure, it just does not let it \"memorise\" the training data (hence \"free regularisation\"). The cost: it sets aside part of the data for validation, and with small, noisy data it can stop training too early — compare the result with and without it.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "points"
    },
    {
     "etykieta": "early_stopping"
    }
   ],
   "pulapki": [
    {
     "etykieta": "little data",
     "uwaga": "With 300 points validation is about 20 examples and it \"jumps\" — training stops after 15 epochs, test 0.744. Without stopping: 195 epochs and test 0.889. With small data early stopping can be too cautious."
    },
    {
     "etykieta": "without stopping",
     "uwaga": "Without early stopping at 2000 points: 97 epochs, train 0.897, test 0.882 — there is hardly any overfitting here, and with stopping the test score is only a little lower (0.865). Early stopping does not always win; its advantage is safety with big networks and long training."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_tr = m.score(X_tr, y_tr); _te = m.score(X_te, y_te)\n_rys = {'slupki': [['train', round(_tr, 3), ZL], ['test', round(_te, 3), ZI], ['gap', round(_tr - _te, 3), RD]], 'opis': '<p>' + str(m.n_iter_) + ' epochs. Train − test gap: ' + format(_tr - _te, '.3f') + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "early_stopping"
   ],
   [
    null,
    "early_stopping saves time"
   ],
   [
    null,
    "overfitting"
   ],
   [
    null,
    "learning curve"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: n_iter_no_change, validation_fraction"
   }
  ],
  "_nazwy": {
   "epok": "epochs"
  },
  "sens": "Reach for it when the validation error first falls and then rises: that is the moment the network starts overfitting. You can combine it with an L2 penalty and dropout."
 },
 "slownik-idiomy-transfer": {
  "title": "Idioms: architectures and transfer learning",
  "intro": "<p>Practical rules for choosing an architecture and using transfer learning.</p>"
 },
 "metoda-slownik-idiomy-transfer-1": {
  "nazwa": "with little data start from transfer, not from scratch",
  "regula": "When there is little target data, start from a model trained earlier on a large, similar set and only fine-tune it. Knowledge from the large set (what strokes, edges and shapes look like) carries over to the new task.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "target examples"
    },
    {
     "opcje": [
      [
       "fit on the large set"
      ],
      [
       "(none)"
      ]
     ],
     "etykieta": "pretraining"
    }
   ],
   "pulapki": [
    {
     "etykieta": "without pretraining",
     "uwaga": "Without earlier training on a large set, \"transfer\" is simply a second network from scratch — both results are similarly weak. The gain comes only from the knowledge of the large set."
    },
    {
     "etykieta": "a lot of target data",
     "uwaga": "With 500 target examples a network from scratch does almost as well as one with transfer. Transfer helps most when there is LITTLE target data."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_z = od_zera.score(X_te, y_te); _t = transfer.score(X_te, y_te)\n_rys = {'slupki': [['from scratch', round(_z, 3), SZ], ['with transfer', round(_t, 3), ZI]], 'opis': '<p>' + str({NC}) + ' target examples. Gain from transfer: ' + format(_t - _z, '+.3f') + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "pretraining + fine-tuning"
   ],
   [
    null,
    "when transfer helps"
   ],
   [
    null,
    "warm_start"
   ],
   [
    null,
    "transfer only for similar tasks"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: warm_start"
   }
  ],
  "_nazwy": {
   "X_duze": "X_large",
   "y_duze": "y_large",
   "X_cel": "X_target",
   "y_cel": "y_target",
   "od_zera": "from_scratch",
   "od": "fresh",
   "zera": "start",
   "z": "using",
   "transferem": "transfer_learning"
  },
  "sens": "Most image and text projects start this way: you take a ready model, e.g. ResNet or BERT, and replace the final layer. You train from scratch only with very unusual data."
 },
 "metoda-slownik-idiomy-transfer-2": {
  "nazwa": "skip connections make it possible to train deep networks",
  "regula": "A skip connection computes a layer's output as F(x) + x — a \"bypass\" through which the signal skips the layer. The gradient then also flows through the bypass (its derivative is 1), so it does not vanish — this is why very deep networks (ResNet, hundreds of layers) can learn at all.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "with skip (d + 1)"
      ],
      [
       "without skip (d)"
      ]
     ],
     "etykieta": "connection"
    },
    {
     "etykieta": "layers"
    }
   ],
   "pulapki": [
    {
     "etykieta": "without skip, 20 layers",
     "uwaga": "Without a bypass, after 20 layers with a sigmoid the gradient is about 3e-14 — practically zero, the first layers stand still."
    },
    {
     "etykieta": "skip, 20 layers",
     "uwaga": "With a bypass each layer multiplies the gradient by (derivative + 1) — that is, by a number ≥ 1. The gradient does not vanish (here it even grows, which is why ResNet also adds normalisation)."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>Gradient after ' + str({W}) + ' layers: ' + format(g, '.2e') + ('.' if g > 1e-3 else ' — <span class=\"zle\">vanished.</span>') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "skip connections (ResNet)"
   ],
   [
    null,
    "vanishing gradient"
   ],
   [
    null,
    "evolution of architectures"
   ],
   [
    null,
    "neural network"
   ]
  ],
  "_nazwy": {
   "pochodna_sigmoidy": "sigmoid_derivative",
   "po": "after",
   "warstwach": "layers"
  },
  "sens": "You meet them in ready models such as ResNet and transformers. In your own network add them when the score gets worse instead of better after adding layers."
 },
 "metoda-slownik-idiomy-transfer-3": {
  "nazwa": "transfer works only for related tasks",
  "regula": "Transfer helps only when the source and target tasks are similar. Features learned on an unrelated task can give a result WORSE than the plain inputs — the source network learned to look at details the new task does not need.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "all digits"
      ],
      [
       "digits 0–4"
      ]
     ],
     "etykieta": "source network trained on"
    },
    {
     "etykieta": "target examples"
    }
   ],
   "pulapki": [
    {
     "etykieta": "source: digits 0–4",
     "uwaga": "The source network saw only digits 0–4, and the target is 5–9: its features give 0.862, plain pixels — 0.966. A different task = different features needed; transfer did harm."
    },
    {
     "etykieta": "more target data",
     "uwaga": "With 400 target examples the pixels alone reach 0.979 — the same as the transfer features. The gain from transfer is largest when there is little target data."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['raw pixels', round(surowe, 3), SZ], ['transfer features', round(z_transferu, 3), ZI if z_transferu >= surowe else RD]], 'opis': '<p>Transfer: ' + format(z_transferu - surowe, '+.3f') + ' compared with the pixels alone.</p>'}"
  },
  "dalej": [
   [
    null,
    "when transfer helps"
   ],
   [
    null,
    "transfer with little data"
   ],
   [
    null,
    "pretraining + fine-tuning"
   ],
   [
    null,
    "neural network"
   ]
  ],
  "_nazwy": {
   "X_zr": "X_src",
   "y_zr": "y_src",
   "X_cel": "X_target",
   "y_cel": "y_target",
   "maska": "mask",
   "zrodlo": "source",
   "cechy": "features",
   "surowe": "raw",
   "z_transferu": "transferred",
   "piksele": "pixels",
   "z": "via",
   "transferu": "transfer_net"
  },
  "sens": "Before you use a ready model, check what it was trained on. Always compare it with a simple model on your data to know whether transfer really gives anything."
 },
 "slownik-idiomy-keras-pytorch": {
  "title": "Idioms: network practice (Keras/PyTorch)",
  "intro": "<p>Practical rules for building and deploying neural networks.</p>"
 },
 "metoda-slownik-idiomy-keras-pytorch-1": {
  "nazwa": "on tabular data start with a simple model",
  "regula": "Before you build a network on tabular data, run a simple baseline (a random forest) — it often matches the network with much less work (no scaling, epochs, choosing layers). A network makes sense when it clearly beats the baseline.",
  "sens": "\"Baseline\" here means a strong, cheap model to compare the network with. Even before that, check a dummy model (<code>DummyClassifier</code> / <code>DummyRegressor</code>) — the simplest reference point that every real model, the forest too, has to beat.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "network layers"
    }
   ],
   "pulapki": [
    {
     "etykieta": "a huge network",
     "uwaga": "A network of 3 × 256 neurons (about 140 thousand weights) on 455 rows: much more computing, and the result (0.939) is no better than a forest of 30 trees (0.947). A bigger network does not mean a better one — with small data rather a worse one."
    },
    {
     "etykieta": "a tiny network",
     "uwaga": "A network with 2 neurons is too small to make use of the data — it loses to the forest. The size of the network is matched to the data, and the baseline is the reference point."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_l = las.score(X_te, y_te); _s = siec.score(sc.transform(X_te), y_te)\n_rys = {'slupki': [['forest (baseline)', round(_l, 3), ZL], ['network', round(_s, 3), ZI if _s > _l + 0.01 else SZ]], 'opis': '<p>Network ' + str(siec.hidden_layer_sizes) + ' vs forest: ' + format(_s - _l, '+.3f') + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "classic ML vs networks"
   ],
   [
    null,
    "baseline"
   ],
   [
    null,
    "Keras workflow"
   ],
   [
    null,
    "random forest"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: n_estimators"
   }
  ],
  "_nazwy": {
   "las": "forest",
   "siec": "net",
   "sieć": "network"
  }
 },
 "metoda-slownik-idiomy-keras-pytorch-2": {
  "nazwa": "use float32 for networks, not float64",
  "regula": "Convert data for a network to float32 instead of the default float64: it takes 2× less memory, graphics cards compute on it much faster, and the difference in precision (about 7 digits instead of 15) does not matter for training. Keras and PyTorch work in float32 anyway.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "dtype"
    },
    {
     "etykieta": "rows"
    }
   ],
   "pulapki": [
    {
     "etykieta": "float16",
     "uwaga": "float16 is another 2× less memory, but only about 3 digits of precision — the difference from float64 grows to about 1e-3. It is used carefully for training (mixed precision), not for input data in analysis."
    },
    {
     "etykieta": "a million rows",
     "uwaga": "A million rows × 30 features in float64 is 240 MB; in float32 — 120 MB. With big data that is the difference between \"fits in the graphics card's memory\" and \"does not fit\"."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['MB', round(X_siec.nbytes / 1e6, 1), ZL], ['MB float64', round(X.nbytes / 1e6, 1), SZ]], 'opis': '<p>' + str(X_siec.dtype) + ': ' + format(X_siec.nbytes / 1e6, '.1f') + ' MB instead of ' + format(X.nbytes / 1e6, '.1f') + ' MB.</p>'}"
  },
  "dalej": [
   [
    null,
    "float32 instead of float64"
   ],
   [
    null,
    "astype"
   ],
   [
    null,
    "PyTorch workflow"
   ],
   [
    null,
    "dtype"
   ]
  ],
  "_nazwy": {
   "X_siec": "X_net",
   "największa": "largest",
   "różnica": "difference",
   "od": "from"
  },
  "sens": "Do it just before training: <code>X = X.astype(\"float32\")</code>. In PyTorch it also prevents an error about mismatched types, because weights are float32 and NumPy arrays float64."
 },
 "metoda-slownik-idiomy-keras-pytorch-3": {
  "nazwa": "prototype in sklearn, build production in Keras/PyTorch",
  "regula": "Make a network prototype in sklearn (MLPClassifier, a few lines) — you will quickly check whether a network makes sense on your data at all. Move to Keras/PyTorch when you need a graphics card, convolutional layers, your own training loop or callbacks.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "hidden_layer_sizes"
    }
   ],
   "pulapki": [
    {
     "etykieta": "no hidden layers",
     "uwaga": "<code>hidden_layer_sizes=()</code> is a network without hidden layers — in practice logistic regression. On digits it still does quite well: the prototype shows how much \"being a network\" adds at all."
    },
    {
     "etykieta": "a big prototype",
     "uwaga": "A bigger prototype (2 × 128) means more computing, and the gain on this data is small. A prototype should answer \"is it worth it\", not squeeze out the last percent."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['accuracy', round(model.score(X_te, y_te), 3), ZI]], 'opis': '<p>Hidden layers: ' + str(model[-1].hidden_layer_sizes) + '.</p>'}"
  },
  "dalej": [
   [
    null,
    "MLPClassifier"
   ],
   [
    null,
    "Keras workflow"
   ],
   [
    null,
    "PyTorch workflow"
   ],
   [
    null,
    "CNN for images"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: steps"
   }
  ],
  "_nazwy": {
   "prototyp": "prototype",
   "trafność": "accuracy"
  },
  "sens": "The prototype gives a reference point: when an ordinary model does as well as the network, there is no need to build it in a larger library."
 },
 "slownik-idiomy-cnn": {
  "title": "Idioms: convolutional networks (CNN)",
  "intro": "<p>Practical rules for building convolutional networks.</p>"
 },
 "metoda-slownik-idiomy-cnn-1": {
  "nazwa": "for images a CNN, not Dense",
  "regula": "For images use a convolutional network (CNN), not Dense layers alone. Dense flattens the image and needs a separate weight for EVERY pixel (and loses the information about what is next to what), while a CNN filter has a few weights that it slides over the whole image — it recognises the same pattern (an edge, a circle) anywhere.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "size"
    },
    {
     "opcje": [
      [
       "1 (grey)"
      ],
      [
       "3 (colour)"
      ]
     ],
     "etykieta": "channels"
    }
   ],
   "pulapki": [
    {
     "etykieta": "photo 224×224 RGB",
     "uwaga": "A colour photo 224×224: Dense(256) needs about 38.5 million weights in the first layer, and Conv2D(32, 3×3) — 896. Dense on photos has a huge number of weights and overfits easily."
    },
    {
     "etykieta": "colour ×3",
     "uwaga": "Colour (3 channels) multiplies the Dense weights by 3, and the filter weights — only in the \"input\" part (3×3×3 instead of 3×3×1). The number of CNN weights hardly depends on the image size."
    }
   ],
   "dane": "_d = dense_params(piksele, 256); _c = conv_params(3, {C}, 32)\n_rys = {'bez_rysunku': True, 'opis': '<p>Dense has ' + format(_d // _c, ',').replace(',', ' ') + ' times more weights than a CNN filter.</p>'}"
  },
  "dalej": [
   [
    null,
    "CNN vs Dense"
   ],
   [
    null,
    "Dense parameters"
   ],
   [
    null,
    "Conv2D parameters"
   ],
   [
    null,
    "convolution"
   ]
  ],
  "_nazwy": {
   "piksele": "pixels",
   "na": "on",
   "obrazie": "image",
   "wag": "weights"
  },
  "sens": "Use it for photos, scans and anything where neighbouring points matter. For very small, centred pictures (e.g. 8×8 digits) even a simple model is enough."
 },
 "metoda-slownik-idiomy-cnn-2": {
  "nazwa": "sizes shrink, channels grow",
  "regula": "A typical CNN arranges Conv + Pool blocks so that the image shrinks (28 → 14 → 7) and the number of filters (channels) grows (32 → 64 → 128). At the start the network looks for many simple patterns in a large image, at the end — for complex shapes on a small, \"condensed\" map.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "same (1)"
      ],
      [
       "none (0)"
      ]
     ],
     "etykieta": "padding (P)"
    },
    {
     "opcje": [
      [
       "2×2 (÷2)"
      ],
      [
       "none (÷1)"
      ]
     ],
     "etykieta": "pooling"
    }
   ],
   "pulapki": [
    {
     "etykieta": "without padding",
     "uwaga": "Without padding (P = 0) each 3×3 convolution takes a pixel from each side: 28 → 26 → after pooling 13 → 11 → 5 … The image shrinks faster than you planned — that is why <code>padding=\"same\"</code> is usually used."
    },
    {
     "etykieta": "without pooling",
     "uwaga": "Without pooling (division by 1) the image stays 28×28, and the channels grow to 128 — the third layer computes on 28·28·128 = 100 thousand values. Pooling is the way to make the network feasible."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>At the end: ' + str(W) + '×' + str(W) + ' × ' + str(kanaly) + ' channels = ' + format(W * W * kanaly, ',').replace(',', ' ') + ' numbers.</p>'}"
  },
  "dalej": [
   [
    null,
    "CNN architecture"
   ],
   [
    null,
    "pooling"
   ],
   [
    null,
    "Conv2D output size"
   ],
   [
    null,
    "padding"
   ]
  ],
  "inne_kody": [
   {
    "opis": "another example — adds: P=, S="
   }
  ],
  "_nazwy": {
   "rozmiar_po": "size_after",
   "kanaly": "n_channels",
   "filtry": "filters",
   "po": "after",
   "bloku": "block",
   "kanałów": "channels"
  },
  "sens": "Keep to this layout when you build your first CNN. In <code>model.summary()</code> check that the size shrinks step by step while the channels grow."
 },
 "metoda-slownik-idiomy-cnn-3": {
  "nazwa": "padding 'same' keeps the size, MaxPool shrinks it",
  "regula": "padding=\"same\" adds a frame of zeros around the image so that the size does NOT change after convolution. You then shrink the image on purpose — with pooling — not by accident, through missing padding.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "padding"
    },
    {
     "opcje": [
      [
       "3×3"
      ],
      [
       "5×5"
      ]
     ],
     "etykieta": "filter"
    }
   ],
   "pulapki": [
    {
     "etykieta": "padding valid",
     "uwaga": "<code>padding=\"valid\"</code> (no frame): a 3×3 filter does not fit at the edge, so 8×8 becomes 6×6. After a few layers almost nothing is left of a small image."
    },
    {
     "etykieta": "5×5 filter without a frame",
     "uwaga": "A bigger filter takes more: 5×5 without padding turns an 8×8 image into 4×4 — half the width disappears in one layer."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>' + str(obraz.shape) + ' → ' + str(wynik.shape) + ('. Size kept.' if wynik.shape == obraz.shape else '. <span class=\"zle\">The image shrank — each layer \"eats\" the edges.</span>') + '</p>'}"
  },
  "dalej": [
   [
    null,
    "padding (Parameter glossary)"
   ],
   [
    null,
    "stride, padding and size"
   ],
   [
    null,
    "pooling"
   ],
   [
    null,
    "sizes shrink, channels grow"
   ]
  ],
  "_nazwy": {
   "obraz": "image",
   "filtr": "kernel",
   "wynik": "result",
   "wejście": "input",
   "po": "after",
   "konwolucji": "convolution"
  },
  "sens": "Use \"same\" when you stack several convolutions in a row or add the output to the input (a skip connection), because the sizes must then match."
 },
 "slownik-konwencje-rl": {
  "title": "Reinforcement learning (RL) conventions",
  "intro": "Standard names in reinforcement learning. They describe the learning loop: an <code>agent</code> in a given <code>state</code> takes an <code>action</code>, gets a <code>reward</code> and a new state; it repeats this over many <code>episode</code>s. Entries in order: <a class=\"analiza-xlink\" data-id=\"metoda-ml-rl-bandyta\">bandit</a> → <a class=\"analiza-xlink\" data-id=\"metoda-ml-rl-q-learning\">Q-learning</a> → <a class=\"analiza-xlink\" data-id=\"metoda-ml-rl-sarsa\">SARSA</a> → <a class=\"analiza-xlink\" data-id=\"metoda-ml-rl-gymnasium\">Gymnasium</a> → <a class=\"analiza-xlink\" data-id=\"metoda-ml-rl-dqn\">DQN</a> → <a class=\"analiza-xlink\" data-id=\"metoda-ml-rl-sb3\">stable-baselines3</a>."
 },
 "metoda-slownik-rl-1": {
  "nazwa": "agent",
  "regula": "The agent is the \"player\" that chooses moves itself and learns from rewards how to choose better. Nobody gives it the correct answers (like y in supervised learning) — only afterwards does it find out whether a move paid off.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "attempts"
    },
    {
     "etykieta": "reward",
     "opcje": [
      [
       "1 for right"
      ],
      [
       "always 1"
      ]
     ]
    },
    {
     "etykieta": "learning step"
    }
   ],
   "pulapki": [
    {
     "etykieta": "too few attempts",
     "uwaga": "After 2 attempts the agent knows almost nothing — the values are close to 0, and the \"best move\" is chance. The agent needs many repetitions for a pattern to emerge from the rewards."
    },
    {
     "etykieta": "reward always 1",
     "uwaga": "When every move gives the same reward, the agent has nothing to learn — both moves look equally good. It is the reward (not the agent) that says what we want."
    },
    {
     "etykieta": "learning step 1.0",
     "uwaga": "With a step of 1.0 the agent remembers only the LAST reward and completely forgets the earlier ones. A small step (0.1) averages the experience — the same idea as the learning rate in networks."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [[k, round(v, 2), ZI if k == 'prawo' else SZ] for k, v in wartosc.items()], 'opis': '<p>After ' + str({N}) + ' attempts the agent rates \"prawo\" at ' + format(wartosc['prawo'], '.2f') + ' and \"lewo\" at ' + format(wartosc['lewo'], '.2f') + '. Only a move to the right gives a reward — the agent has to discover this by itself.</p>'}"
  },
  "_nazwy": {
   "wartosc": "values",
   "lewo": "left",
   "prawo": "right",
   "proba": "attempt",
   "akcja": "action",
   "nagroda": "reward",
   "wybrałby": "would_pick"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "Q-learning: the agent in code"
   ],
   [
    null,
    "the agent’s policy"
   ]
  ],
  "sens": "We speak of an agent when decisions come one after another and affect what follows: a game, a robot, heating control. For a one-off prediction an ordinary model is enough."
 },
 "metoda-slownik-rl-2": {
  "nazwa": "state",
  "regula": "The state is a description of the situation right now — the agent decides what to do based on it. On a board it is the position (row, column); in a card game — the cards in your hand.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "moves",
     "opcje": [
      [
       "right, down, right"
      ],
      [
       "right, up"
      ]
     ]
    },
    {
     "etykieta": "row =",
     "opcje": [
      null,
      [
       "clamped to 0…2"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "leaving the board",
     "uwaga": "The \"up\" move from the first row gives the state (−1, 1) — a square that does not exist. The environment must guard the edges: <code>max(0, min(2, …))</code>, otherwise the agent \"escapes\" from the board."
    },
    {
     "etykieta": "guarding the edges",
     "uwaga": "With clamping to 0…2 the state stays on the board: a move up from row 0 is \"hitting the wall\" — the agent stays where it is."
    }
   ],
   "dane": "_poza = not (0 <= state[0] <= 2 and 0 <= state[1] <= 2)\n_rys = {'bez_rysunku': True, 'opis': '<p>Final state: <b>' + str(state) + '</b> on a 3×3 board (rows and columns 0–2).</p>' + ('<p class=\"zle\">Off the board — the environment does not guard the edges.</p>' if _poza else '')}"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "Q table: row = state"
   ],
   [
    null,
    "state value V(s)"
   ]
  ],
  "_nazwy": {
   "ruchy": "moves",
   "dol": "down",
   "prawo": "right",
   "gora": "up",
   "akcja": "action"
  },
  "sens": "When designing a task, put into the state everything needed for a good decision and nothing more. Too many details mean more situations to learn."
 },
 "metoda-slownik-rl-3": {
  "nazwa": "action",
  "regula": "An action is one move the agent can make in a given state. The agent usually picks the best known action, but sometimes (with probability epsilon) it tries a random one — to find out whether there is a better one.",
  "sterowanie": {
   "pulapki": [
    {
     "uwaga": "Without random draws the agent always does what it already knows — it will never try \"jump\", even if it were better. This is the \"locally best\" pitfall: zero exploration = zero new discoveries."
    },
    {
     "uwaga": "With epsilon = 1 the agent only draws at random and does not use what it has learned at all. You usually start with a large epsilon and decrease it during learning."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_l = sum(w != najlepsza_znana for w in wybory)\n_rys = {'slupki': [['best', 20 - _l, ZI], ['other', _l, ZL]], 'opis': '<p>epsilon = ' + str(epsilon) + ': ' + str(20 - _l) + ' times the best known action, ' + str(_l) + ' times something else (exploration).</p>'}"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "bandit: choosing an action"
   ],
   [
    null,
    "exploration and ε-greedy"
   ]
  ],
  "_nazwy": {
   "akcje": "actions",
   "najlepsza_znana": "best_known",
   "wybory": "choices",
   "lewo": "left",
   "prawo": "right",
   "skok": "jump",
   "losowych": "explored",
   "innych": "other",
   "z": "of"
  },
  "sens": "Before choosing an algorithm, list the possible actions. Q-learning and DQN need a short list of moves; for continuous values (e.g. a steering angle) use e.g. PPO or SAC."
 },
 "metoda-slownik-rl-4": {
  "nazwa": "reward",
  "regula": "The reward is a number after each action: positive = good, negative = a penalty. The agent does not aim for one big reward, but for the largest possible SUM of rewards over the whole episode.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "draw ="
    },
    {
     "etykieta": "games",
     "opcje": [
      [
       "W, D, L, W"
      ],
      [
       "4 draws"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "draw = 1",
     "uwaga": "When a draw gives as much as a win, the agent will learn to play \"for a draw\" — it is safer, and the reward is the same. The agent does exactly what you pay for, not what you had in mind."
    },
    {
     "etykieta": "only draws",
     "uwaga": "A series of draws gives a sum of 0 — the same as wins alternating with losses. The sum of rewards does not tell these two situations apart; sometimes you also look at the number of wins."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [[p[:4], n, ZI if n > 0 else (RD if n < 0 else SZ)] for p, n in zip(partie, nagrody)], 'opis': '<p>Sum of rewards: <b>' + str(sum(nagrody)) + '</b> — the agent tries to make this number bigger.</p>'}"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "discount γ"
   ],
   [
    null,
    "sparse reward"
   ]
  ],
  "_nazwy": {
   "nagroda": "reward",
   "wynik": "outcome",
   "wygrana": "win",
   "przegrana": "loss",
   "remis": "draw",
   "partie": "games",
   "nagrody": "rewards",
   "suma": "total"
  },
  "sens": "The reward is the only way to tell the agent what you want. When it behaves strangely, first check whether something you do not want pays off."
 },
 "metoda-slownik-rl-5": {
  "nazwa": "episode",
  "regula": "An episode is one complete game: from the start to the end (a win, a loss or the step limit). The agent learns over many episodes — after each one it starts again, but with what it has already learned.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "step limit"
    }
   ],
   "pulapki": [
    {
     "etykieta": "no step limit",
     "uwaga": "Without a limit (here: 1000 steps) an episode of a wandering agent can last very long. The step limit is a safety fuse: it ends the episode even when the goal was not reached."
    },
    {
     "etykieta": "limit of 2 steps",
     "uwaga": "Reaching the goal takes at least 3 steps — with a limit of 2 no episode succeeds, and the agent never sees the reward for the goal. A limit that is too short = nothing to learn from."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>Limit ' + str({L}) + ' steps per episode. Each episode starts at position 0 — the goal is square 3.</p>'}"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "Gymnasium: reset and step"
   ],
   [
    null,
    "replay buffer"
   ]
  ],
  "_nazwy": {
   "pozycja": "position",
   "kroki": "steps",
   "epizod": "Episode",
   "cel": "goal"
  },
  "sens": "Episodes are how you measure progress: the sum of rewards in successive episodes should grow over time. A single episode says little, so look at the mean of many."
 },
 "metoda-slownik-rl-6": {
  "nazwa": "env (environment)",
  "regula": "env (the environment) is the \"world\" of the game: it takes the agent's action and gives back the new state, the reward and whether it is over. The convention (e.g. in the Gymnasium library): <code>env.reset()</code> starts an episode, <code>env.step(akcja)</code> makes one move.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "moves",
     "opcje": [
      [
       "straight: 1, 1"
      ],
      [
       "goes in circles"
      ]
     ]
    },
    {
     "etykieta": "penalty per step"
    }
   ],
   "pulapki": [
    {
     "etykieta": "penalty 0 per step",
     "uwaga": "Without a small penalty for each step (−0.1) wandering costs nothing — the sum of rewards is the same with 2 and with 6 steps. The step penalty teaches the agent to go to the goal by the shortest path."
    },
    {
     "etykieta": "going in circles",
     "uwaga": "The agent walks back and forth: 6 steps instead of 2, the sum of rewards drops from 0.9 to 0.5. The environment \"charges\" every move — this is how the agent tells a good path from a bad one."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>Sum of rewards ' + format(suma, '.2f') + ' — ' + ('goal reached.' if done else 'goal not reached.') + ' Every <code>step</code> returns (state, reward, done).</p>'}"
  },
  "_nazwy": {
   "Korytarz": "Corridor",
   "pozycja": "position",
   "akcja": "action",
   "koniec": "finished",
   "suma": "total",
   "nagród": "rewards"
  },
  "dalej": [
   null,
   null,
   null,
   null,
   [
    null,
    "Gymnasium: ready-made environments"
   ],
   [
    null,
    "stable-baselines3"
   ]
  ],
  "sens": "Thanks to this contract the same algorithm works on different tasks without changing the code. Start with a ready environment, e.g. CartPole, and write your own only later."
 },
 "slownik-idiomy-python-dane": {
  "title": "Idioms: Python and data",
  "intro": "<p>Good habits and common pitfalls when working with lists, NumPy, pandas, SQL and charts.</p>"
 },
 "slownik-idiomy-kolekcji": {
  "title": "Sequence and collection idioms",
  "intro": "<p>Common pitfalls and conventions when working with lists/strings: methods that work in place, the difference between a copy and a modification, and safe searching.</p>"
 },
 "metoda-slownik-idiomy-kolekcji-1": {
  "nazwa": "In-place methods return None",
  "regula": "sort(), reverse() and append() change the list \"in place\" and return None. Do not save their result to a variable — the list has simply already been changed.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "result ="
    }
   ],
   "pulapki": [
    {
     "etykieta": "numbers = numbers.sort()",
     "uwaga": "<code>liczby = liczby.sort()</code> — the list got sorted, but right after that the variable got None. The data is lost; further code will crash on <code>NoneType</code>."
    },
    {
     "etykieta": "append in an assignment",
     "uwaga": "<code>wynik = liczby.append(4)</code> → None, even though 4 was added to the list. Write methods that change a list on a separate line, without <code>=</code>."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': ('<p class=\"zle\">wynik = None — the method changed the list in place and returned nothing.</p>' if wynik is None else '<p>sorted() returned a NEW list ' + str(wynik) + '; the original ' + str(liczby) + ' is unchanged.</p>')}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "mutability"
   ]
  ],
  "_nazwy": {
   "liczby": "numbers",
   "wynik": "result"
  },
  "sens": "Remember this when a variable suddenly is None or you see an error with <code>NoneType</code>. Usually it is enough to remove <code>x =</code> before the call."
 },
 "metoda-slownik-idiomy-kolekcji-2": {
  "nazwa": "sorted() vs sort() — copy vs modification",
  "regula": "sorted(list) gives a NEW sorted list and leaves the original alone, while list.sort() reorders the original (and returns None). sorted works on anything you can loop over — strings and dictionaries too.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    }
   ],
   "pulapki": [
    {
     "etykieta": "string",
     "uwaga": "<code>sorted(\"kot\")</code> returns a LIST of letters ['a', 'c', 't'], not a string. To get a string: <code>\"\".join(sorted(\"kot\"))</code>."
    },
    {
     "etykieta": "numbers and texts",
     "uwaga": "A list with numbers and text → <code>TypeError: '&lt;' not supported</code>: Python does not know whether 3 is \"smaller\" than \"a\". Typical after loading a dirty column — unify the type first."
    }
   ],
   "dane": "_T = {'not supported between': 'the list has numbers and texts — Python cannot compare them.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': '<p>New list ' + str(nowa) + ' (type ' + type(nowa).__name__ + '), original untouched: ' + repr(oryginal) + '.</p>'}"
  },
  "_nazwy": {
   "oryginal": "original",
   "nowa": "new_list",
   "oryginał": "original",
   "kot": "cat"
  },
  "sens": "Take <code>sorted</code> by default, because it does not spoil data someone may still use. Choose <code>sort()</code> for a large list whose old order is no longer needed."
 },
 "metoda-slownik-idiomy-kolekcji-3": {
  "nazwa": "index() raises ValueError",
  "regula": "list.index(x) returns the position of the FIRST occurrence of x, and when x is not on the list — it raises ValueError (it does not return −1 as in some languages). Check <code>x in lista</code> first or use try/except.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "search",
     "opcje": [
      null,
      [
       "all (enumerate)"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "missing element",
     "uwaga": "<code>lista.index(40)</code> → <code>ValueError: 40 is not in list</code>. Safely: <code>lista.index(x) if x in lista else None</code>."
    },
    {
     "etykieta": "only the first",
     "uwaga": "20 is on the list twice, but <code>index</code> returns only 1 (the first). All positions: <code>[i for i, v in enumerate(lista) if v == x]</code>."
    }
   ],
   "dane": "_T = {'is not in list': 'this value is not on the list — index does not return -1, it raises an error.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': '<p>Result: <b>' + str({F}) + '</b>. List: ' + str(lista) + '.</p>'}"
  },
  "dalej": [
   null,
   [
    null,
    "x in sequence"
   ],
   null,
   [
    null,
    "exception"
   ]
  ],
  "_nazwy": {
   "lista": "items",
   "pozycja": "position"
  },
  "sens": "It is useful when you need the number, not just the answer \"is there / is not\", e.g. to take the element at the same position from a second list."
 },
 "metoda-slownik-idiomy-kolekcji-4": {
  "nazwa": "extend()/join() instead of +",
  "regula": "When gluing many pieces, use \"sep\".join(list) for strings and list.extend(other) for lists, not + in a loop. join glues once, while + in a loop creates a new string every time (slower with big data).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "columns"
    }
   ],
   "pulapki": [
    {
     "etykieta": "join on numbers",
     "uwaga": "<code>\",\".join([1, 2, 3])</code> → <code>TypeError: expected str instance, int found</code>. join glues only strings — convert first: <code>\",\".join(str(x) for x in numbers)</code>."
    },
    {
     "etykieta": "join on a string",
     "uwaga": "<code>\",\".join(\"abc\")</code> raises no error, it just puts a comma between the LETTERS: a,b,c. join goes through the elements — in a string the elements are letters."
    }
   ],
   "dane": "_T = {'expected str instance': 'join glues only strings — numbers must be converted with str(x).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': '<p>Result: <code>' + naglowek + '</code> — one string from ' + str(len(kolumny)) + ' pieces.</p>'}"
  },
  "inne_kody": [
   {
    "opis": "another example — adds: extend"
   }
  ],
  "_nazwy": {
   "kolumny": "columns",
   "naglowek": "header"
  },
  "sens": "It matters when there are hundreds or thousands of pieces, e.g. when building a file line by line. For two or three strings a plain plus or an f-string is fine."
 },
 "metoda-slownik-idiomy-kolekcji-5": {
  "nazwa": "{} is an empty dictionary, not a set",
  "regula": "{} is an empty DICTIONARY, and an empty set can only be created with set(). Curly braces with elements ({1, 2}) are a set, empty ones — a dictionary.",
  "sterowanie": {
   "pulapki": [
    {
     "uwaga": "<code>{}</code> is a dictionary, and a dictionary has no <code>add</code> method → <code>AttributeError: 'dict' object has no attribute 'add'</code>. An empty set: <code>set()</code>."
    },
    {
     "uwaga": "<code>set(\"abc\")</code> is a set of LETTERS {'a', 'b', 'c'}, not a set with one string. A set with one string: <code>{\"abc\"}</code>."
    }
   ],
   "dane": "_T = {\"has no attribute 'add'\": 'x is a dictionary — dictionaries have no add. An empty set is set().'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': '<p>x is a <b>' + type(x).__name__ + '</b>: ' + repr(x) + '.</p>'}"
  },
  "dalej": [
   null,
   null,
   [
    null,
    "brackets in Python"
   ],
   [
    null,
    "set"
   ]
  ],
  "sens": "It helps when you create an empty set before a loop, e.g. for numbers already seen. The error appears only at the first <code>add</code>, so it is easy to look in the wrong place."
 },
 "metoda-slownik-idiomy-kolekcji-6": {
  "nazwa": ".get() instead of [] with an uncertain key",
  "regula": "d.get(key, default) returns the value or a safe default, instead of the KeyError that d[key] gives for a missing key. The counting idiom: <code>counts[x] = counts.get(x, 0) + 1</code>.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "product"
    },
    {
     "etykieta": "price ="
    }
   ],
   "pulapki": [
    {
     "etykieta": "[] with a missing key",
     "uwaga": "<code>ceny[\"masło\"]</code> → <code>KeyError: 'masło'</code> and the program stops. When the key may be missing, use <code>.get</code>."
    },
    {
     "etykieta": ".get without a default",
     "uwaga": "<code>ceny.get(\"masło\")</code> returns None — there is no error, but <code>None + 1</code> will crash further on. Give a default that fits the later calculations: <code>.get(produkt, 0)</code>."
    }
   ],
   "dane": "_T = {'KeyError': 'there is no such key in the dictionary.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': '<p>' + produkt + ' → <b>' + repr(cena) + '</b>' + (' — a \"silent\" None; you cannot compute with it.' if cena is None else '') + '</p>'}"
  },
  "dalej": [
   null,
   [
    null,
    "key in dict"
   ],
   null,
   [
    null,
    "in on a dictionary"
   ]
  ],
  "_nazwy": {
   "ceny": "prices",
   "produkt": "product",
   "cena": "price",
   "chleb": "bread",
   "mleko": "milk",
   "masło": "butter"
  },
  "sens": "Use it when a missing key is a normal situation: an optional field in JSON, the first occurrence of a word. When the key must exist, keep <code>[]</code>, because the error shows the problem at once."
 },
 "metoda-slownik-idiomy-kolekcji-7": {
  "nazwa": "a one-element tuple needs a comma",
  "regula": "A tuple is defined by the COMMA, not the brackets: (42) is a plain number in brackets, (42,) is a tuple with one element. Brackets only group — just like in (2 + 3) * 4.",
  "sterowanie": {
   "pulapki": [
    {
     "etykieta": "(42) without a comma",
     "uwaga": "<code>(42)</code> is an int — the loop <code>for element in x</code> crashes: <code>TypeError: 'int' object is not iterable</code>. Typical when passing one element where a function wants a tuple."
    },
    {
     "etykieta": "an accidental comma",
     "uwaga": "<code>x = 42,</code> (a comma at the end of the line) is already a tuple (42,) — the number \"turns into\" a tuple and later calculations fall apart. Check line endings after copying."
    }
   ],
   "dane": "_T = {'not iterable': 'x is a plain number — you cannot loop over a number.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': '<p>x is a <b>' + type(x).__name__ + '</b> of length ' + str(len(x)) + '.</p>'}"
  },
  "dalej": [
   null,
   null,
   [
    null,
    "tuple"
   ],
   [
    null,
    "brackets"
   ]
  ],
  "sens": "You meet it in NumPy array shapes (<code>(3,)</code>), in SQL query parameters and in <code>args=(x,)</code>. A missing comma there gives an error that is hard to connect with a tuple."
 },
 "metoda-slownik-idiomy-kolekcji-8": {
  "nazwa": "in on a dictionary checks keys; max(d, key=d.get)",
  "regula": "\"in\" on a dictionary checks the KEYS, not the values. max(d, key=d.get) returns the key with the largest value — e.g. the name of the best model.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "looking for",
     "opcje": [
      [
       "\"forest\""
      ]
     ]
    },
    {
     "etykieta": "max(scores…)",
     "opcje": [
      null,
      [
       "no key"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "max without key",
     "uwaga": "<code>max(wyniki)</code> compares the KEYS alphabetically and returns \"tree\" (t &gt; l &gt; f), even though \"forest\" has the best score. By value: <code>max(wyniki, key=wyniki.get)</code>."
    },
    {
     "etykieta": "0.9 in scores",
     "uwaga": "<code>0.9 in wyniki</code> → False, because 0.9 is a value, not a key. You check values with <code>0.9 in wyniki.values()</code>."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_m = max(wyniki{K})\n_rys = {'slupki': [[k, v, ZI if k == _m else SZ] for k, v in wyniki.items()], 'opis': '<p>max returned <b>' + _m + '</b>' + (' — the top score.' if _m == 'las' else ' — <span class=\"zle\">the alphabetically last key, not the top score.</span>') + '</p>'}"
  },
  "dalej": [
   null,
   [
    null,
    "key in dict"
   ]
  ],
  "_nazwy": {
   "wyniki": "scores",
   "drzewo": "tree",
   "las": "forest",
   "najlepszy": "best"
  },
  "sens": "The first form protects you from a <code>KeyError</code>, the second picks the winner from a dictionary of scores without a loop. Both are common when comparing models."
 },
 "metoda-slownik-idiomy-kolekcji-9": {
  "nazwa": "break after finding",
  "regula": "When you look for the FIRST matching element, stop the loop with break right after finding it — the rest of the data is not needed. A one-line shortcut: <code>next((x for x in dane if x > 10), None)</code>.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    },
    {
     "etykieta": "after finding"
    }
   ],
   "pulapki": [
    {
     "etykieta": "no break",
     "uwaga": "Without break the loop goes to the end and OVERWRITES the result with every next match — you get 20 (the last big one), not 11 (the first). When looking for \"the first\", break changes the result, not just the time."
    },
    {
     "etykieta": "nothing matches",
     "uwaga": "When no element matches, first_big stays None — that is why it must be set BEFORE the loop. Without that line there would be a <code>NameError</code>."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['checked', sprawdzone, ZL], ['all', len(dane), SZ]], 'opis': '<p>Found: <b>' + str(pierwszy_duzy) + '</b> after checking ' + str(sprawdzone) + ' of ' + str(len(dane)) + ' elements.</p>'}"
  },
  "inne_kody": [
   {
    "opis": "another example — adds: next"
   }
  ],
  "_nazwy": {
   "dane": "data",
   "sprawdzone": "checked",
   "pierwszy_duzy": "first_big",
   "po": "after",
   "z": "of"
  },
  "sens": "Use it for \"is there one\" and \"which is first\" questions, especially on large data. When you need all matches, <code>break</code> does not fit; use a comprehension with <code>if</code>."
 },
 "metoda-slownik-idiomy-kolekcji-10": {
  "nazwa": "range() instead of list(range())",
  "regula": "range(n) produces numbers \"on demand\" and takes almost no memory, whatever n is. Do not turn it into list() if you only iterate over it or sum it.",
  "sterowanie": {
   "pulapki": [
    {
     "uwaga": "A list of a million numbers takes several megabytes for the pointers alone (4–8 MB, depending on the computer), while range takes a few dozen bytes. The sum is identical. list() makes sense only when you really need a list (e.g. to change it)."
    },
    {
     "uwaga": "Step 0 → <code>ValueError: range() arg 3 must not be zero</code> — range cannot stand still."
    }
   ],
   "dane": "_T = {'must not be zero': 'step 0 — range cannot stand still.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _b = sys.getsizeof(r)\n    _rys = {'bez_rysunku': True, 'opis': '<p>' + type(r).__name__ + ' takes <b>' + format(_b, ',').replace(',', ' ') + ' B</b> for ' + format(len(r), ',').replace(',', ' ') + ' numbers.</p>'}"
  },
  "dalej": [
   null,
   null,
   [
    null,
    "single-use generator"
   ]
  ],
  "_nazwy": {
   "zajmuje": "bytes",
   "bajtów": "used",
   "suma": "total"
  },
  "sens": "Follow this rule in every <code>for i in range(n)</code> loop. With a small n you see no difference; with millions it decides how much memory is used."
 },
 "metoda-slownik-idiomy-kolekcji-11": {
  "nazwa": "a built-in function instead of an aggregating loop",
  "regula": "Instead of writing a loop that computes the sum, minimum or maximum, use sum(), min(), max(), len(). Shorter and without typical loop errors (e.g. a wrong starting value).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "numbers"
    },
    {
     "etykieta": "biggest = (start)"
    }
   ],
   "pulapki": [
    {
     "etykieta": "all negative",
     "uwaga": "The loop starts from <code>najw = 0</code>, and all the numbers are negative — none beats 0, and the result is 0, which is not in the data. <code>max()</code> gives the correct −4."
    },
    {
     "etykieta": "empty list",
     "uwaga": "On an empty list <code>max([])</code> raises <code>ValueError</code>; with <code>default=None</code> it returns None. The loop with <code>najw = 0</code> silently claims the maximum is 0."
    }
   ],
   "dane": "_T = {'list index out of range': 'an empty list has no element [0] — starting from liczby[0] fails too. max(liczby, default=None) copes without any looping.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _m = max(liczby, default=None)\n    _rys = {'bez_rysunku': True, 'opis': ('<p>The loop and max() agree: ' + str(najw) + '.</p>' if najw == _m else '<p class=\"zle\">The loop says ' + str(najw) + ', but really it is ' + str(_m) + ' — the starting value is to blame: ' + str({S}) + '.</p>')}"
  },
  "dalej": [
   null,
   null,
   [
    null,
    "accumulator variable"
   ]
  ],
  "_nazwy": {
   "liczby": "numbers",
   "najw": "biggest",
   "pętla": "loop"
  },
  "sens": "Before writing a loop with a counter, check whether a ready function exists. In pandas and NumPy the methods <code>.sum()</code>, <code>.min()</code>, <code>.max()</code> play the same role."
 },
 "metoda-slownik-idiomy-kolekcji-12": {
  "nazwa": "a generator for a single pass",
  "regula": "When you go through the data only ONCE (e.g. summing), use a generator (x for …) instead of a list [x for …] — the numbers are produced one by one and do not take up memory all at once. A generator \"gets used up\": a second time it gives nothing.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "squares =",
     "opcje": [
      [
       "[x * x for x …] (list)"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "second pass",
     "uwaga": "The second sum from a generator is 0 — the generator is already empty, and Python raises no error. When you need the data several times, make a list."
    },
    {
     "etykieta": "map is single-use too",
     "uwaga": "<code>map(…)</code> (and <code>filter</code>, <code>zip</code>) behaves like a generator: the second sum is 0. When the result of map is to be used several times, turn it into a list right away: <code>list(map(…))</code>."
    }
   ],
   "dane": "_rys = {'bez_rysunku': True, 'opis': '<p>' + ('List: you can sum it many times.' if isinstance(kwadraty, list) else type(kwadraty).__name__ + ': empty after the first pass (the second total is 0).') + '</p>'}"
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "generator (Concept glossary)"
   ]
  ],
  "_nazwy": {
   "kwadraty": "squares",
   "pierwsza": "first",
   "druga": "second",
   "suma": "total"
  },
  "sens": "It fits well inside <code>sum()</code>, <code>max()</code>, <code>any()</code> and when reading large files line by line. When data is small or needed several times, stay with a list."
 },
 "metoda-slownik-idiomy-kolekcji-13": {
  "nazwa": "measure, don't guess — time.perf_counter()",
  "regula": "You time a piece of code with time.perf_counter() before and after. Compare variants by measuring, not by intuition — and measure several times, because a single measurement \"jumps\" (other programs, the cache).",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "clock"
    }
   ],
   "pulapki": [
    {
     "etykieta": "very small n",
     "uwaga": "With n = 10 both times are fractions of a microsecond, and the \"winner\" changes with every click — you are measuring noise, not code. Measure on data the size of what you really process, and repeat (the min of several measurements)."
    },
    {
     "uwaga": "<code>time.time()</code> is a wall clock: it has a weaker resolution (short spans can come out as 0.0) and can jump when the system time changes. <code>perf_counter</code> is for measuring spans."
    }
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_rys = {'slupki': [['comprehension', round(t_lista * 1000, 3), ZI], ['for + append', round(t_petla * 1000, 3), ZL]], 'opis': '<p>Times in milliseconds for n = ' + str(n) + '. Click the pitfall again or switch n — with a small n the order can change.</p>'}"
  },
  "dalej": [
   null,
   [
    null,
    "vectorisation"
   ]
  ],
  "_nazwy": {
   "szybsza": "faster",
   "lista": "list",
   "składana": "comprehension",
   "pętla": "loop"
  },
  "sens": "Reach for it when a program is too slow and you must choose what to improve. In a notebook <code>%timeit</code> is handier, because it repeats the measurement by itself."
 },
 "metoda-slownik-idiomy-kolekcji-14": {
  "nazwa": "self as the first parameter of a method",
  "regula": "Every method in a class has self as its first parameter — \"this particular object\" it was called on. Through self.n the method changes the data of ITS OWN object, not of all of them at once.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "parameters"
    },
    {
     "etykieta": "body"
    }
   ],
   "pulapki": [
    {
     "etykieta": "no self",
     "uwaga": "<code>def zwieksz():</code> without self → <code>TypeError: Licznik.zwieksz() takes 0 positional arguments but 1 was given</code>. Python itself passes the object as the first argument — the method must have room for it."
    },
    {
     "etykieta": "n instead of self.n",
     "uwaga": "<code>n += 1</code> without <code>self.</code> is a local variable that does not exist yet → <code>UnboundLocalError</code>. Object data always goes through <code>self.</code>."
    }
   ],
   "dane": "_T = {'positional argument': 'the method has no self parameter, and Python always passes the object as the first argument.', 'referenced before assignment': 'n without self. is a local variable, not a field of the object.', 'cannot access local variable': 'n without self. is a local variable, not a field of the object.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': '<p>a.n = <b>' + str(a.n) + '</b> — two calls on object a.</p>'}"
  },
  "dalej": [
   null,
   [
    null,
    "method"
   ],
   [
    null,
    "instance attribute"
   ],
   [
    null,
    "class"
   ]
  ],
  "_nazwy": {
   "Licznik": "Counter",
   "zwieksz": "increase"
  },
  "sens": "You need it in every class you write, including PyTorch models. When calling <code>a.method()</code> you do not pass self; Python puts it in for you."
 },
 "metoda-slownik-idiomy-kolekcji-15": {
  "nazwa": "super().__init__() in a child class constructor",
  "regula": "In the __init__ of a child class call super().__init__(…) so that the parent class sets up its fields. The child's own __init__ REPLACES the parent's __init__ — without super() the parent's code does not run at all.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "first line",
     "opcje": [
      null,
      [
       "(none)"
      ]
     ]
    }
   ],
   "pulapki": [
    {
     "etykieta": "no super()",
     "uwaga": "Without <code>super().__init__(nazwa)</code> the object has no <code>nazwa</code> field → <code>AttributeError</code> only at the first use, often far from where the error is."
    },
    {
     "etykieta": "super() without an argument",
     "uwaga": "<code>super().__init__()</code> without <code>nazwa</code> → <code>TypeError: missing 1 required positional argument</code>. super() passes on what you give it — the parent still requires its arguments."
    }
   ],
   "dane": "_T = {'has no attribute': 'the parent did not set the nazwa field — its __init__ did not run.', 'missing 1 required': 'the parent requires the nazwa argument, and super().__init__() did not get it.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': '<p>The object has both fields: nazwa (from the parent) and extra (from the child).</p>'}"
  },
  "dalej": [
   null,
   [
    null,
    "inheritance"
   ],
   null,
   [
    null,
    "inheritance (Concept glossary)"
   ]
  ],
  "_nazwy": {
   "Baza": "Base",
   "nazwa": "name"
  },
  "sens": "Write it as the first line of the child class <code>__init__</code>. You meet it most often with <code>nn.Module</code> in PyTorch, where no layer can be added without it."
 }
});
