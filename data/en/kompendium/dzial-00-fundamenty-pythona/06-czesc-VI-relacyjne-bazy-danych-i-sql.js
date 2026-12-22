// EN — nakładka na data/kompendium/dzial-00-fundamenty-pythona/06-czesc-VI-relacyjne-bazy-danych-i-sql.js
// Tylko pola po angielsku; null = zostaw polskie (np. kod na przycisku). Kontrola: _dev/narzedzia/en/spojnosc.py
Object.assign(window.EN_NAKLADKI = window.EN_NAKLADKI || {}, {
 "lex-czesc-vi-relacyjne-bazy-danych-i-sql": {
  "title": "SQL"
 },
 "lex-sql-polaczenie": {
  "title": "Database connection"
 },
 "lex-sql-select": {
  "title": "Selecting columns (SELECT)"
 },
 "lex-sql-where": {
  "title": "Selecting rows (WHERE)"
 },
 "lex-sql-kolejnosc": {
  "title": "Order and paging"
 },
 "lex-sql-agregacja": {
  "title": "Aggregation and grouping"
 },
 "lex-sql-join": {
  "title": "Joining tables"
 },
 "lex-sql-podzapytania": {
  "title": "Subqueries and CTEs"
 },
 "lex-sql-okna": {
  "title": "Window functions"
 },
 "lex-sql-daty": {
  "title": "Dates"
 },
 "lex-sql-wydajnosc": {
  "title": "Performance"
 },
 "lex-sql-k-polaczenie": {
  "title": "From a DataFrame to a query result",
  "intro": "<p>Every example explicitly: connection → table in the database → query as text → result as a DataFrame.</p>"
 },
 "metoda-sql-setup-1": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "mysz": "mouse",
   "kabel": "cable",
   "produkty": "products",
   "czytaj": "reader",
   "sklep": "shop",
   "skelp": "shpo"
  },
  "regula": "sqlite3.connect opens a database and returns the connection conn — you send every query through it.",
  "sens": "A <code>.db</code> file stays on disk, and at the next <code>connect</code> the data are still there. A <code>\":memory:\"</code> database lives only as long as that one connection — handy for learning and tests.",
  "opis": "<p>argument — a file path <code>\"sklep.db\"</code> or <code>\":memory:\"</code> (an in-memory database that disappears when closed); <code>check_same_thread=False</code> — lets you use the connection from another thread (web apps).</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: execute, fetchone"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "database",
     "opcje": [
      [
       "\":memory:\" (in memory)"
      ],
      [
       "\"shop.db\" (file)"
      ]
     ]
    },
    {
     "etykieta": "reading through",
     "opcje": [
      [
       "the same conn"
      ],
      [
       "new connect(\":memory:\")"
      ],
      [
       "new connect(\"shop.db\")"
      ],
      [
       "connect(\"shpo.db\") — a typo"
      ]
     ]
    }
   ],
   "dane": "_T = {'no such table': 'the database you read from has no <code>produkty</code> table.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _o = 'Table found: ' + str(len(pd.read_sql_query('SELECT * FROM produkty', czytaj))) + ' rows.'\n    if '''{B2}''' != 'conn': _o += ' A second connection to THE SAME file sees the same data — the file stays on disk.'\n    _rys = {'bez_rysunku': True, 'opis': _o}\n_B1, _B2 = '''{B1}''', '''{B2}'''\nif _blad and 'memory' in _B2:\n    _rys['opis'] += ' Every <code>connect(\":memory:\")</code> is a <b>separate, empty</b> database — the data live only in the first <code>conn</code>.'\nelif _blad and 'skelp' in _B2:\n    _rys['opis'] += ' A typo in the file name gives no error at <code>connect</code>: SQLite silently creates a new, empty file.'\nelif _blad and 'sklep.db' in _B2:\n    _rys['opis'] += ' The data were saved in the in-memory database, but you read from the file — these are two different databases.'",
   "pulapki": [
    {
     "etykieta": "second in-memory database",
     "uwaga": "A second <code>sqlite3.connect(\":memory:\")</code> does not open the same database but a new, empty one → <code>no such table: produkty</code>."
    },
    {
     "etykieta": "typo in the file name",
     "uwaga": "<code>connect(\"skelp.db\")</code> instead of <code>\"sklep.db\"</code> raises no error — it creates a new empty file; the error shows up only at the query."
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
    "table"
   ]
  ]
 },
 "metoda-sql-setup-2": {
  "_nazwy": {
   "klienci": "customers",
   "imie": "name",
   "wiek": "age"
  },
  "nazwa": "DataFrame.to_sql(name, conn)",
  "regula": "to_sql saves a pandas DataFrame as a table in the database — from then on you can query it with SQL.",
  "na_tabeli": "df.to_sql(\"sales\", conn, if_exists=\"replace\", index=False)",
  "opis": "<ul><li><b>1st argument</b> — the table name</li><li><b>2nd argument</b> — <code>conn</code></li><li><code>index=False</code> — without pandas row numbers</li><li><code>if_exists</code> — <code>\"fail\"</code> (default: error), <code>\"replace\"</code> (overwrite), <code>\"append\"</code> (add)</li><li><code>chunksize=</code>, <code>method=\"multi\"</code> — writing in batches / many rows in one INSERT</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "second write (running again)",
     "opcje": [
      [
       "no"
      ],
      [
       "yes"
      ]
     ]
    },
    {
     "opcje": [
      [
       "(default \"fail\")"
      ]
     ]
    },
    {
     "opcje": [
      null,
      [
       "(default True)"
      ]
     ]
    }
   ],
   "dane": "_T = {'already exists': 'the <code>klienci</code> table is already in the database, and the default <code>if_exists=\"fail\"</code> does not let you overwrite it. When reloading: <code>if_exists=\"replace\"</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _w = pd.read_sql_query('SELECT * FROM klienci', conn)\n    _o = f'The table has {len(_w)} rows, columns: ' + ', '.join(_w.columns) + '.'\n    if len(_w) == 4: _o = '<span class=\"zle\">4 rows instead of 2</span> — <code>\"append\"</code> added the same people a second time. Use <code>\"replace\"</code> for reloading.'\n    elif 'index' in _w.columns: _o += ' The <code>index</code> column is the pandas row numbers (0, 1) — without <code>index=False</code> they go into the table.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "second run",
     "uwaga": "A second write of the same table with the default <code>if_exists=\"fail\"</code> → <code>ValueError: Table 'customers' already exists.</code>"
    },
    {
     "etykieta": "append duplicates",
     "uwaga": "<code>if_exists=\"append\"</code> on a second run adds the same rows — the table has 4 instead of 2, with no warning."
    },
    {
     "etykieta": "without index=False",
     "uwaga": "By default <code>index=True</code>: pandas row numbers go into the table as an extra <code>index</code> column."
    }
   ]
  },
  "dalej": [
   [
    null,
    "read_sql_query (the reverse)"
   ],
   null,
   null,
   null
  ]
 },
 "metoda-sql-setup-3": {
  "_nazwy": {
   "klienci": "customers",
   "imie": "name",
   "wiek": "age"
  },
  "nazwa": "pd.read_sql_query(query, conn)",
  "regula": "pd.read_sql_query sends an SQL query to the database and returns the result as a pandas DataFrame — then you analyse it like any DataFrame.",
  "na_tabeli": "df = pd.read_sql_query(\"SELECT * FROM sales WHERE amount > ?\", conn, params=(100,))",
  "opis": "<ul><li>1st — the query text (longer ones conveniently in <code>\"\"\"…\"\"\"</code>)</li><li>2nd — <code>conn</code></li><li><code>params=(…)</code> — values inserted in place of <code>?</code></li><li><code>index_col=</code> — a column as the index</li><li><code>parse_dates=</code> — columns converted to dates</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "name"
    },
    {
     "etykieta": "value in the query"
    }
   ],
   "dane": "_T = {'syntax error': \"the apostrophe in O'Neil closed the text in the query, and the rest (<code>Neil'</code>) is gibberish to SQL. Pass values through <code>params=</code> — the database inserts them safely itself.\"}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _w = pd.read_sql_query('SELECT * FROM klienci WHERE imie = ?', conn, params=(imie,))\n    _o = f'Found {len(_w)} row(s).'\n    if len(_w) == 0: _o = '<span class=\"zle\">Empty</span> — text comparison in SQL is case-sensitive: \"bob\" ≠ \"Bob\".'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "apostrophe in an f-string",
     "uwaga": "For \"O'Neil\" a query glued together with an f-string ends with a syntax error (and in applications it is a door to \"SQL injection\"). With <code>params=</code> it works."
    },
    {
     "etykieta": "letter case",
     "uwaga": "<code>imie = 'bob'</code> will not find \"Bob\" — the equals sign in SQLite compares text exactly."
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
    "SQL query"
   ]
  ]
 },
 "metoda-sql-read-sql": {
  "_nazwy": {
   "klienci": "customers",
   "imie": "name",
   "wiek": "age"
  },
  "nazwa": "pd.read_sql(query_or_table, conn)",
  "regula": "pd.read_sql is a more general version of read_sql_query: it takes a query, and with a create_engine engine (SQLAlchemy) also a table name alone.",
  "na_tabeli": "df = pd.read_sql(\"SELECT city, amount FROM sales\", conn)",
  "opis": "<p>1st — the query (or, with an SQLAlchemy engine, a table name); 2nd — <code>conn</code> / <code>engine</code>; <code>params=</code> — values in place of <code>?</code>; <code>index_col=</code>, <code>parse_dates=</code> — as in read_sql_query.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "1st argument",
     "opcje": [
      null,
      [
       "\"customers\" (name only)"
      ]
     ]
    },
    {
     "opcje": [
      null,
      [
       "(35) — no comma"
      ]
     ]
    }
   ],
   "dane": "_T = {'near \"klienci\"': 'with an <code>sqlite3</code> connection a table name alone does not work — you have to write <code>SELECT * FROM klienci</code>. Only an SQLAlchemy engine accepts a name.', 'unsupported type': '<code>(35)</code> is a plain number in parentheses, not a tuple. A one-element tuple needs a comma: <code>(35,)</code>.', 'Incorrect number of bindings': 'the query has no <code>?</code> sign, but you gave a value to insert.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': 'The value from <code>params</code> goes in place of <code>?</code> — just like in <code>read_sql_query</code>.'}",
   "pulapki": [
    {
     "etykieta": "table name alone",
     "uwaga": "<code>pd.read_sql(\"klienci\", conn)</code> with an sqlite3 connection → a syntax error; a table name works only with an SQLAlchemy engine (<code>create_engine</code>)."
    },
    {
     "etykieta": "(35) is not a tuple",
     "uwaga": "<code>params=(35)</code> is the number 35, not a tuple → a type error. One element: <code>(35,)</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "create_engine — a company database"
   ]
  ]
 },
 "metoda-sql-create-engine": {
  "_nazwy": {
   "sprzedaz": "sales",
   "sklep": "shop",
   "kwota": "amount",
   "suma": "total",
   "bez": "no",
   "drugiego": "second",
   "zapisu": "write",
   "zamowienia": "orders"
  },
  "nazwa": "create_engine(url) — Python ↔ a company database",
  "regula": "create_engine(url) opens a \"pipe\" to a company database (PostgreSQL, MySQL, SQL Server, SQLite) — through it pd.read_sql loads tables into pandas, and df.to_sql writes results back.",
  "na_tabeli": "df = pd.read_sql(\"sales\", create_engine(\"sqlite:///shop.db\"))",
  "opis": "<ul><li><code>url</code> — where the database is: <code>\"dialect://user:password@server:port/database\"</code>; <code>\"sqlite://\"</code> = a small in-memory database (for learning).</li><li>with an engine <code>pd.read_sql</code> takes an SQL query <b>or just a table name</b>.</li><li><code>to_sql(…, if_exists=)</code> — what if the table already exists: <code>\"fail\"</code> (default, error), <code>\"append\"</code> (add), <code>\"replace\"</code> (overwrite).</li></ul><p>At work the URL points to the company database, and the password is not in the code (<a class=\"analiza-xlink\" data-id=\"pojecie-connection-string\">database URL and password outside the code</a>).</p><p class=\"jk-odsylacz\">The same topic in library code — the <b>🗄 SQLAlchemy</b> button above the code under the panel.</p>",
  "inne_kody": [
   {
    "opis": "The code below does not run in the browser — only SQLite is available here",
    "nie_uruchomisz": "the address of a real PostgreSQL database on a company server (only SQLite works in the browser)",
    "znaczy": "<code>engine</code> is a \"cable\" to the database: <code>pd.read_sql</code> sends a query through it and returns the result as an ordinary DataFrame — then you work as with a table from a CSV. You take the database password from <code>os.environ</code> and never type it into the code."
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "writing to the database",
     "opcje": [
      [
       "one write"
      ],
      [
       "second write: \"replace\""
      ],
      [
       "second write: \"append\""
      ],
      [
       "second write: default"
      ]
     ]
    },
    {
     "etykieta": "pd.read_sql — 1st argument",
     "opcje": [
      [
       "\"sales\" (name only)"
      ],
      [
       "SQL: total per shop"
      ]
     ]
    }
   ],
   "dane": "_T = {'already exists': 'the <code>sprzedaz</code> table is already in the database, and the default <code>if_exists=\"fail\"</code> does not allow a second write. Adding: <code>\"append\"</code>, overwriting: <code>\"replace\"</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _n = len(pd.read_sql('SELECT * FROM sprzedaz', engine))\n    if _n == 6:\n        _o = '<span class=\"zle\">The database has 6 rows instead of 3</span> — <code>\"append\"</code> added the same rows a second time, so the totals doubled. When refreshing a report: <code>\"replace\"</code> or add only new rows.'\n    else:\n        _o = 'The database has ' + str(_n) + ' rows' + (' — <code>\"replace\"</code> removed the old table and wrote it again. ' if 'replace' in '''{Z}''' else '. ') + ('With an engine <code>read_sql</code> takes a table name alone.' if 'SELECT' not in '''{A}''' else 'The SQL query computes the totals in the database — pandas receives the finished result.')\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "second write without if_exists",
     "uwaga": "A second <code>to_sql</code> to the same table with the default <code>if_exists=\"fail\"</code> → <code>ValueError: Table 'sales' already exists</code>."
    },
    {
     "etykieta": "append duplicates the data",
     "uwaga": "The same report written a second time with <code>\"append\"</code> → 6 rows instead of 3, shop A total 340 instead of 170."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "database URL and password outside the code"
   ]
  ]
 },
 "metoda-sql-cursor": {
  "_nazwy": {
   "klienci": "customers",
   "imie": "name",
   "wiek": "age",
   "kursor": "cur"
  },
  "regula": "conn.execute sends a query without pandas, and fetchall() receives the rows as a list of tuples (without column names).",
  "na_tabeli": "rows = conn.execute(\"SELECT * FROM sales\").fetchall()",
  "opis": "<ul><li><code>.fetchall()</code> — all rows</li><li><code>.fetchone()</code> — one row or <code>None</code></li><li><code>.fetchmany(n)</code> — at most n</li><li><code>conn.execute(\"… ?\", (a,))</code> — values in place of <code>?</code></li><li><code>conn.executemany</code> — the same statement for a list of tuples; after changing data <code>conn.commit()</code></li><li><b>Classically through a cursor:</b> <code>cur = conn.cursor()</code>, then <code>cur.execute(…)</code> / <code>cur.executemany(…)</code> and <code>cur.fetchall()</code> — works the same</li><li><code>conn.execute</code> is a shortcut that creates the cursor for you</li></ul><p><code>conn.executescript(\"…; …;\")</code> — several SQL statements at once (e.g. a whole script creating tables); <code>cur.lastrowid</code> — the id of the last inserted row; <code>cur.rowcount</code> — how many rows the last statement changed.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "fetching"
    },
    {
     "etykieta": "how many fetches"
    }
   ],
   "dane": "_ile = len(conn.execute('SELECT * FROM klienci').fetchall())\n_o = {'fetchall()': 'fetchall() returns ALL remaining rows at once', 'fetchone()': 'fetchone() returns one row (a tuple) or None when nothing is left', 'fetchmany(1)': 'fetchmany(n) returns a list of at most n rows'}['{F}'] + '. The cursor reads the result like a tape — every fetch takes rows away.'\nif '{F}' == 'fetchall()' and {R} > 1: _o = '<span class=\"zle\">The second fetchall() is []</span> — a cursor result can be fetched only once. Need it again? Run the query again or save the list in a variable.'\nelif '{F}' == 'fetchone()' and {R} > _ile: _o = f'<span class=\"zle\">The third fetchone() is None</span> — the result had only {_ile} rows. Before using it check <code>if row is not None</code>.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "second fetchall()",
     "uwaga": "A second <code>fetchall()</code> on the same cursor returns an empty list <code>[]</code> — the rows have already been fetched."
    },
    {
     "etykieta": "fetchone() too far",
     "uwaga": "After two rows the third <code>fetchone()</code> returns <code>None</code>; <code>None[0]</code> would already be an error."
    }
   ]
  },
  "dalej": [
   [
    null,
    "read_sql_query (DataFrame)"
   ],
   null,
   null,
   null,
   [
    null,
    "transaction: commit and rollback"
   ]
  ]
 },
 "metoda-sql-setup-5": {
  "_nazwy": {
   "notatki": "notes",
   "wierszy": "rows",
   "w": "inside",
   "pliku": "file"
  },
  "regula": "conn.close() closes the connection to the database — like hanging up the phone.",
  "sens": "Unsaved changes (without commit) are lost.",
  "opis": "<p>no arguments; before it <code>conn.commit()</code> — saves the changes (INSERT, UPDATE, DELETE); <code>with sqlite3.connect(…) as conn:</code> commits at the end of the block, but does NOT close the connection.</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: ProgrammingError, try"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "commit before close",
     "opcje": [
      [
       "yes"
      ],
      [
       "no"
      ]
     ]
    },
    {
     "etykieta": "query after closing",
     "opcje": [
      [
       "no"
      ],
      [
       "yes"
      ]
     ]
    }
   ],
   "dane": "_T = {'closed database': 'the connection is already closed — every query after <code>close()</code> ends with an error. Open a new one with <code>sqlite3.connect</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _rys = {'bez_rysunku': True, 'opis': 'After reopening the file the data are in place — <code>commit()</code> saved them before closing.' if '{C}' == '' else '<span class=\"zle\">0 rows</span> — an INSERT without <code>commit()</code> is a \"draft\" change; <code>close()</code> threw it away.'}",
   "pulapki": [
    {
     "etykieta": "without commit()",
     "uwaga": "An INSERT without <code>conn.commit()</code>, then <code>close()</code> → after reopening the file has 0 rows."
    },
    {
     "etykieta": "query after close()",
     "uwaga": "A query on a closed connection → <code>ProgrammingError: Cannot operate on a closed database.</code>"
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "INSERT INTO (commit)"
   ]
  ]
 },
 "lex-sql-k-ddl": {
  "title": "Tables without pandas",
  "intro": "<p>Creating a table and inserting rows with SQL alone.</p>"
 },
 "metoda-sql-tabele-i-daty-1": {
  "_nazwy": {
   "produkty": "products",
   "nazwa": "name",
   "cena": "price",
   "mysz": "mouse",
   "kabel": "cable",
   "typ_ceny": "price_type",
   "tanio": "cheap"
  },
  "regula": "CREATE TABLE creates a new, empty table: column names and their types.",
  "sens": "PRIMARY KEY marks the column that uniquely identifies a row (like a national ID number).",
  "na_tabeli": "CREATE TABLE IF NOT EXISTS sales (id INTEGER PRIMARY KEY, date TEXT, amount REAL)",
  "opis": "<ul><li><code>col TYPE</code> — SQLite types: <code>INTEGER</code>, <code>REAL</code>, <code>TEXT</code></li><li><code>PRIMARY KEY</code> — a unique identifier</li><li><code>NOT NULL</code> — a required field</li><li><code>IF NOT EXISTS</code> — do not create it if it already exists</li><li><code>DROP TABLE</code> — removes a table</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "no"
      ],
      [
       "yes"
      ]
     ]
    },
    {
     "etykieta": "CREATE a second time",
     "opcje": [
      [
       "no"
      ],
      [
       "yes"
      ]
     ]
    },
    {
     "etykieta": "inserted row"
    }
   ],
   "dane": "_T = {'already exists': 'the <code>produkty</code> table already exists. In scripts run many times write <code>CREATE TABLE IF NOT EXISTS</code>.', 'NOT NULL': 'the <code>nazwa</code> column has <code>NOT NULL</code> — a row without a name is rejected.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _w = pd.read_sql_query('SELECT *, typeof(cena) AS t FROM produkty', conn)\n    _o = 'The table has the columns id, nazwa, cena; <code>id</code> was assigned automatically (1), because it is an <code>INTEGER PRIMARY KEY</code>.'\n    if _w['t'].iloc[0] == 'text': _o = '<span class=\"zle\"><code>tanio</code> saved in a REAL column</span> — in SQLite a column type is only a hint; the database accepts text without an error (typeof → text).'\n    elif '{DR}' == '' and '{INE}': _o = '<code>IF NOT EXISTS</code>: the second CREATE did nothing, because the table already existed — the old column layout stayed.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "CREATE a second time",
     "uwaga": "Running <code>CREATE TABLE produkty</code> again (e.g. running the cell a second time) → <code>table products already exists</code>."
    },
    {
     "etykieta": "NULL in NOT NULL",
     "uwaga": "A row without a name in a <code>NOT NULL</code> column → <code>IntegrityError: NOT NULL constraint failed: products.name</code>."
    },
    {
     "etykieta": "text in a REAL column",
     "uwaga": "SQLite accepts <code>'tanio'</code> in the <code>cena REAL</code> column without an error — the column type is only a suggestion; <code>typeof(cena)</code> = text."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "to_sql (from a DataFrame)"
   ],
   [
    null,
    "primary key"
   ],
   [
    null,
    "foreign key"
   ]
  ]
 },
 "metoda-sql-tabele-i-daty-2": {
  "_nazwy": {
   "produkty": "products",
   "nazwa": "name",
   "cena": "price",
   "mysz": "mouse",
   "kabel": "cable"
  },
  "regula": "INSERT INTO adds new rows to a table — one or many at once.",
  "sens": "The values go in the order in which you list the columns.",
  "na_tabeli": "INSERT INTO sales (date, amount) VALUES ('2024-03-01', 250)",
  "opis": "<p><code>INSERT INTO table (col1, col2) VALUES (…), (…)</code> — many rows at once; a left-out <code>INTEGER PRIMARY KEY</code> column numbers itself; values from Python — <code>conn.execute(\"… VALUES (?, ?)\", (a, b))</code> or <code>executemany</code>; finish with <code>conn.commit()</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "inserted"
    }
   ],
   "dane": "_T = {'UNIQUE constraint': 'two rows with the same <code>id</code> = 1, but a primary key must be unique. Leave out <code>id</code> — the database numbers the rows itself.', 'values were supplied': 'the table has 3 columns (id, nazwa, cena), but you gave 2 values. List the columns in parentheses: <code>(nazwa, cena)</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _w = pd.read_sql_query('SELECT * FROM produkty', conn)\n    _o = f'Added {len(_w)} row(s); <code>id</code> numbered itself (1, 2…), because it was left out of the column list.'\n    if str(_w['nazwa'].iloc[0]) == '60': _o = '<span class=\"zle\">nazwa = 60, cena = \"mysz\"</span> — the values went in the order of the columns in the parentheses. SQLite does not enforce types, so there is no error.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "repeated key",
     "uwaga": "Twice <code>id = 1</code> → <code>IntegrityError: UNIQUE constraint failed: products.id</code>; nothing was added."
    },
    {
     "etykieta": "swapped order",
     "uwaga": "<code>(nazwa, cena) VALUES (60, 'mysz')</code> saves 60 as the name and \"mouse\" as the price — with no error."
    },
    {
     "etykieta": "no column list",
     "uwaga": "<code>VALUES ('mysz', 60)</code> without a column list needs values for ALL columns → the error \"3 columns but 2 values\"."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "execute / executemany"
   ],
   [
    null,
    "to_sql (a whole DataFrame)"
   ]
  ]
 },
 "lex-sql-k-select": {
  "title": "Columns and expressions",
  "intro": "<p>Pick specific columns instead of <code>SELECT *</code>; with a new table start with <code>LIMIT</code>.</p>"
 },
 "metoda-sql-14-1": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "miasto": "city",
   "klawiatura": "keyboard",
   "słuchawki": "headphones",
   "ceny": "prices",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk"
  },
  "regula": "SELECT … FROM tells the database: \"show me these columns from this table\" — that is how every query starts.",
  "na_tabeli": "SELECT date, city, amount FROM sales",
  "opis": "<ul><li><code>SELECT col1, col2</code> — the chosen columns in this order</li><li><code>*</code> — all of them</li><li>a name with a space in double quotes: <code>\"Product line\"</code></li><li>the order of query parts: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "columns",
     "opcje": [
      null,
      null,
      null,
      [
       "'price' (apostrophes)"
      ],
      [
       "prices (typo)"
      ]
     ]
    }
   ],
   "dane": "_T = {'no such column': 'the table has no <code>ceny</code> column — column names must match letter by letter.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _wsz = pd.read_sql_query('SELECT * FROM produkty', conn)\n    _w = pd.read_sql_query(zapytanie, conn)\n    _o = 'The result has the columns in the SELECT order: ' + ', '.join(_w.columns) + '. There are as many rows as in the table (' + str(len(_w)) + ') — SELECT picks columns, not rows.'\n    if \"'cena'\" in zapytanie: _o = '<span class=\"zle\">Every row has the text <code>cena</code></span> — in apostrophes it is plain text, not a column name. The column: <code>cena</code> or <code>\"cena\"</code> (double quotes).'\n    _rys = {'tabele': [_tab(_wsz, 'produkty (framed = selected columns)', indeks=False, wyroznij=[c for c in _w.columns if c in _wsz.columns])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "apostrophes around a name",
     "uwaga": "<code>SELECT 'cena'</code> returns the text \"price\" in every row. Apostrophes = text; a column name goes without them (or in double quotes)."
    },
    {
     "etykieta": "typo in a column",
     "uwaga": "<code>SELECT ceny</code> → <code>no such column: prices</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "AS (alias)"
   ],
   [
    null,
    "WHERE (rows)"
   ],
   null,
   [
    null,
    "df[[…]] in pandas"
   ],
   [
    null,
    "SQL query"
   ]
  ]
 },
 "metoda-sql-14-4": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "miasto": "city",
   "klawiatura": "keyboard",
   "słuchawki": "headphones",
   "brutto": "gross",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk"
  },
  "nazwa": "AS (column alias)",
  "regula": "AS gives a column in the result a readable name — especially a computed column, which otherwise is named after the whole formula.",
  "sens": "The table in the database does not change.",
  "na_tabeli": "SELECT amount * 1.23 AS gross_amount FROM sales",
  "opis": "<ul><li><code>col AS new</code></li><li>for computed columns: <code>cena * 1.23 AS brutto</code></li><li>a table alias: <code>FROM produkty AS p</code> (a shortcut in JOINs)</li><li>a name with a space in double quotes: <code>AS \"price in EUR\"</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "(no alias)"
      ]
     ]
    }
   ],
   "dane": "_T = {'syntax error': 'an alias with a space must go in double quotes: <code>AS \"cena brutto\"</code>; without them SQL sees two separate words.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _w = pd.read_sql_query(zapytanie, conn)\n    _o = 'The second column is called <code>' + _w.columns[1] + '</code>.'\n    if '''{A}''' == '': _o = '<span class=\"zle\">The column is called <code>cena * 1.23</code></span> — without an alias the whole formula is the name; in pandas you would have to write <code>df[\"cena * 1.23\"]</code>.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no alias",
     "uwaga": "A computed column without <code>AS</code> gets the name <code>cena * 1.23</code> — awkward for further work."
    },
    {
     "etykieta": "space without quotes",
     "uwaga": "<code>AS cena brutto</code> → a syntax error; a name with a space: <code>AS \"cena brutto\"</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "calculations in SELECT"
   ],
   [
    null,
    "rename in pandas"
   ],
   [
    null,
    "table aliases in JOIN"
   ]
  ]
 },
 "metoda-sql-14-3": {
  "_nazwy": {
   "klient": "customer",
   "miasto": "city",
   "zakupy": "purchases",
   "ilu": "how_many",
   "zapytanie": "query",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk"
  },
  "regula": "DISTINCT keeps every value only once — \"in which cities do we have customers?\" without repeating the same city.",
  "na_tabeli": "SELECT DISTINCT city FROM customers",
  "opis": "<p><code>SELECT DISTINCT col</code> — unique values; <code>SELECT DISTINCT a, b</code> — unique pairs; <code>COUNT(DISTINCT col)</code> — how many different ones there are.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      null,
      [
       "customer (no DISTINCT)"
      ]
     ]
    }
   ],
   "dane": "_wsz = pd.read_sql_query('SELECT * FROM zakupy', conn)\n_w = pd.read_sql_query(zapytanie, conn)\n_D = '''{D}'''\n_kl = sorted(set(_wsz['klient']))\n_g = [_kl.index(k) for k in _wsz['klient']]\n_o = f'{len(_wsz)} rows, but only {len(_kl)} different customers (colours) — DISTINCT keeps each one once.'\nif _D == 'klient': _o = f'<span class=\"zle\">Without DISTINCT: {len(_w)} rows</span> — Ala three times, because SELECT returns every row of the table.'\nelif 'miasto' in _D: _o = f'<span class=\"zle\">{len(_w)} rows, but there are {len(_kl)} customers</span> — DISTINCT applies to the WHOLE row: (Ala, Poznań) and (Ala, Gdańsk) are different pairs.'\nelif 'COUNT' in _D: _o = f'<code>COUNT(DISTINCT klient)</code> = {_w.iloc[0, 0]} — one number: how many different customers there are.'\n_rys = {'tabele': [_tab(_wsz, 'zakupy (colour = customer)', indeks=False, grupy=_g)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "two columns",
     "uwaga": "<code>DISTINCT klient, miasto</code> gives 4 rows — unique PAIRS, so Ala appears twice."
    },
    {
     "etykieta": "without DISTINCT",
     "uwaga": "<code>SELECT klient</code> alone returns all 5 rows, with repeats."
    }
   ]
  },
  "dalej": [
   [
    null,
    "GROUP BY (how many times)"
   ],
   null,
   null,
   null,
   null
  ]
 },
 "metoda-sql-15-8": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "gumka": "eraser",
   "wynik": "result"
  },
  "nazwa": "Calculations in SELECT + ROUND",
  "regula": "In SELECT you can compute new columns from existing ones (+ − * /), and ROUND rounds the result — the table in the database does not change.",
  "na_tabeli": "SELECT product, ROUND(price * 1.23, 2) AS gross FROM sales",
  "opis": "<p>arithmetic <code>+ - * /</code> on columns and numbers; <code>ROUND(x, n)</code> — to n decimal places (without n — to a whole number, with a \".0\" result).</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "expression"
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_W = '''{W}'''\n_o = 'Every row computed separately: ' + ', '.join(f'{p}: {v:g}' for p, v in zip(_w['produkt'], _w['wynik'])) + '.'\nif _W == 'ROUND(cena)': _o = '<span class=\"zle\">gumka: ROUND(2.5) = 3.0</span>, but in Python <code>round(2.5)</code> = ' + str(round(2.5)) + ' (rounding to even). Results from the database and from pandas may differ by a cent.'\nelif _W == 'cena / 4': _o = '<span class=\"zle\">kabel: 15 / 4 = 3</span> (while gumka 2.5 / 4 = 0.625) — two integers give an integer result in SQLite, the fraction is lost. <code>4.0</code> helps.'\nelif _W == 'cena * 1.23': _o += ' Without ROUND long tails remain (3.075).'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "halves",
     "uwaga": "<code>ROUND(2.5)</code> in SQLite gives 3.0, but <code>round(2.5)</code> in Python gives 2."
    },
    {
     "etykieta": "integer division",
     "uwaga": "<code>cena / 4</code>: for the whole-number price 15 the result is 3, not 3.75; for 2.5 — 0.625. <code>4.0</code> is enough."
    }
   ]
  },
  "dalej": [
   [
    null,
    "CAST and division"
   ],
   null,
   [
    null,
    "aggregates"
   ],
   [
    null,
    "round() in Python"
   ]
  ]
 },
 "metoda-sql-cast": {
  "_nazwy": {
   "dzien": "day",
   "pon": "mon",
   "wt": "tue",
   "szt": "qty",
   "kod": "raw",
   "sprzedaz": "sales",
   "srednia": "mean",
   "liczby_z_tekstu": "numbers_from_text",
   "zapytanie": "query"
  },
  "nazwa": "CAST(x AS type)  and division",
  "regula": "CAST(x AS type) changes the type of a value (text ↔ number, integer ↔ with a fraction).",
  "sens": "It matters, because in SQLite dividing two integers cuts off the fraction.",
  "na_tabeli": "SELECT CAST(SUM(amount) AS REAL) / COUNT(*) FROM sales",
  "opis": "<p><code>CAST(x AS REAL)</code> — a number with a fraction; <code>AS INTEGER</code> — an integer (cuts off the fraction); <code>AS TEXT</code> — text; a shortcut when dividing: <code>7 / 2.0</code> or <code>x * 1.0 / y</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "mean"
    },
    {
     "etykieta": "text → number"
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_s = _w['srednia'].iloc[0]\n_o = f'The mean of 3 and 4 = {_s:g}. The texts \"42\" and \"4,5\" after conversion: {_w.iloc[0, 1]}.'\nif '''{SR}''' == 'SUM(szt) / COUNT(*)': _o = '<span class=\"zle\">Mean = 3, not 3.5</span> — 7 / 2 are two integers, so SQLite cuts off the fraction. <code>CAST(… AS REAL)</code>, <code>* 1.0</code> or simply <code>AVG</code> helps.'\nif 'REAL' in '''{T}''': _o += ' <span class=\"zle\">\"4,5\" → 4.0</span>: SQLite reads the number up to the first character that does not fit (the comma) and raises no error. Replace commas with dots: <code>REPLACE(kod, \\',\\', \\'.\\')</code>.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "7 / 2 = 3",
     "uwaga": "<code>SUM(szt) / COUNT(*)</code> on integers gives 3 instead of 3.5 — with no error."
    },
    {
     "etykieta": "comma in the text",
     "uwaga": "<code>CAST('4,5' AS REAL)</code> = 4.0 — SQLite silently cuts off everything from the comma."
    }
   ]
  },
  "dalej": [
   [
    null,
    "calculations + ROUND"
   ],
   null,
   [
    null,
    "astype in pandas"
   ],
   null
  ]
 },
 "metoda-sql-tekst": {
  "_nazwy": {
   "produkt": "product",
   "miasto": "city",
   "produkty": "products",
   "zapytanie": "query",
   "wynik": "result",
   "mysz": "mouse",
   "kabel": "cable",
   "Poznań": "Poznan",
   "Łódź": "Lodz"
  },
  "regula": "Text functions in a query: UPPER / LOWER change the letter case, LENGTH counts characters, SUBSTR cuts out a piece, and || glues strings together.",
  "na_tabeli": "SELECT UPPER(city), LENGTH(name), SUBSTR(name, 1, 3) FROM customers",
  "opis": "<p><code>UPPER</code> / <code>LOWER</code>; <code>TRIM(t)</code> — spaces from the edges; <code>LENGTH(t)</code>; <code>SUBSTR(t, start, count)</code> — start from 1; <code>a || b</code> — gluing; <code>REPLACE(t, old, new)</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_F = '''{F}'''\n_o = 'Result: <code>' + ', '.join(str(v) for v in _w['wynik']) + '</code>.'\nif _F.startswith('UPPER'): _o = '<span class=\"zle\"><code>słuchawki</code> → <code>SłUCHAWKI</code></span> — UPPER in SQLite changes only plain Latin letters, without diacritics. Normalise texts with accented letters in pandas: <code>.str.upper()</code>.'\nelif _F == 'SUBSTR(produkt, 0, 3)': _o = '<span class=\"zle\">only 2 characters each</span>. In SQL characters are counted from 1, not from 0 as in Python; start 0 \"eats\" one character.'\nelif '+' in _F: _o = '<span class=\"zle\">Only zeros</span> — <code>+</code> in SQL adds numbers; text that is not a number counts as 0. Gluing text: <code>||</code>.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "accented letters",
     "uwaga": "<code>UPPER('słuchawki')</code> = <code>SłUCHAWKI</code> — the <code>ł</code> stays lowercase."
    },
    {
     "etykieta": "SUBSTR from 0",
     "uwaga": "<code>SUBSTR(produkt, 0, 3)</code> gives 2 characters, because in SQL the first character has number 1."
    },
    {
     "etykieta": "+ instead of ||",
     "uwaga": "<code>produkt + miasto</code> gives 0 — plus adds numbers, and <code>||</code> glues texts."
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
 "metoda-sql-16-4": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "drogi": "expensive",
   "średni": "medium",
   "tani": "cheap",
   "przedzial": "band"
  },
  "regula": "CASE WHEN creates a new column from \"if… then…, otherwise…\" conditions — like if / elif / else in Python.",
  "sens": "The first true condition wins.",
  "na_tabeli": "SELECT CASE WHEN amount >= 1000 THEN 'large' ELSE 'small' END AS size FROM sales",
  "opis": "<ul><li><code>CASE WHEN cond1 THEN v1 WHEN cond2 THEN v2 ELSE other END AS name</code></li><li>the order of WHENs matters</li><li>without ELSE → NULL</li><li>in an aggregate — conditional counting: <code>SUM(CASE WHEN cena >= 100 THEN 1 ELSE 0 END)</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "WHEN order",
     "opcje": [
      [
       ">= 1000, then >= 100"
      ],
      [
       ">= 100, then >= 1000"
      ]
     ]
    },
    {
     "opcje": [
      null,
      [
       "(no ELSE)"
      ]
     ]
    },
    {
     "etykieta": "pendrive price",
     "opcje": [
      null,
      [
       "None (missing)"
      ]
     ]
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_o = 'Every row got the label from the first true WHEN: ' + ', '.join(f'{p} → {e}' for p, e in zip(_w['produkt'], _w['przedzial'])) + '.'\nif zapytanie.index('>= 100 ') < zapytanie.index('>= 1000'): _o = '<span class=\"zle\">laptop (3200) → \"medium\"</span> — the <code>>= 100</code> condition stands first and is already true, so <code>>= 1000</code> has no chance. Write the narrowest condition at the top.'\nelif '{BRAK}' == 'None' and 'ELSE' in zapytanie: _o = '<span class=\"zle\">pendrive without a price → \"cheap\"</span> — NULL meets no WHEN and silently falls into ELSE. Handle gaps with the first condition: <code>WHEN cena IS NULL THEN \\'missing\\'</code>.'\nelif 'ELSE' not in zapytanie: _o = '<span class=\"zle\">Without ELSE cheap products get None</span> — a row that met no WHEN gets NULL.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "wrong order",
     "uwaga": "When <code>WHEN cena >= 100</code> stands before <code>>= 1000</code>, the laptop for 3200 gets \"medium\"."
    },
    {
     "etykieta": "missing price → ELSE",
     "uwaga": "A product without a price (NULL) meets no WHEN and gets \"cheap\" from ELSE."
    },
    {
     "etykieta": "without ELSE",
     "uwaga": "Without <code>ELSE</code> rows that match no WHEN have NULL (None in pandas)."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "GROUP BY on a label"
   ],
   null,
   null,
   [
    null,
    "elif in Python"
   ]
  ]
 },
 "lex-sql-k-where": {
  "title": "Conditions",
  "intro": "<p>Filter in SQL (at the source) instead of fetching the whole table and filtering in pandas.</p>"
 },
 "metoda-sql-15-1": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "miasto": "city",
   "klawiatura": "keyboard",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk"
  },
  "regula": "WHERE keeps only the rows that meet the condition (e.g. price > 100) — like a sieve every row goes through separately.",
  "sens": "Only the rows you need travel to pandas, so filter in the database before fetching data. WHERE works on single rows, before anything is grouped.",
  "na_tabeli": "SELECT * FROM sales WHERE amount > 100 AND city = 'London'",
  "opis": "<ul><li>comparisons <code>= &lt; &gt; &lt;= &gt;= != (&lt;&gt;)</code>; text in apostrophes</li><li><code>AND</code>, <code>OR</code>, <code>NOT</code>, parentheses</li><li><b>shortcuts:</b> <code>IN</code>, <code>BETWEEN</code>, <code>LIKE</code>, <code>IS NULL</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "condition"
    }
   ],
   "dane": "_T = {'no such column': \"without apostrophes <code>Poznań</code> is a column name to SQL. Text always goes in apostrophes: <code>miasto = 'Poznań'</code>.\"}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _wsz = pd.read_sql_query('SELECT * FROM produkty', conn)\n    _w = pd.read_sql_query(zapytanie, conn)\n    _jest = set(_w['produkt']) if 'produkt' in _w.columns else set()\n    _skr = [i for i, n in enumerate(_wsz['produkt']) if n not in _jest]\n    _W = '''{W}'''\n    _o = f'Passed: {len(_w)} of {len(_wsz)} rows (crossed out = rejected).'\n    if _W.startswith('NOT'): _o = f'<span class=\"zle\">pendrive (no price) passed neither <code>cena > 100</code> nor <code>NOT cena > 100</code></span> — a comparison with NULL is \"unknown\", so gaps disappear from both sides of the filter.'\n    elif _W.startswith(\"miasto = 'Kraków' OR\"): _o = '<span class=\"zle\">keyboard (Krakow, 120) and monitor passed, and \"price > 100\" applies only to Poznan</span> — AND binds tighter than OR: it reads as <code>Kraków OR (Poznań AND cena > 100)</code>. When mixing AND and OR, use parentheses.'\n    _rys = {'tabele': [_tab(_wsz, 'produkty', indeks=False, skresl=_skr)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "AND before OR",
     "uwaga": "Without parentheses <code>A OR B AND C</code> means <code>A OR (B AND C)</code> — the price condition does not apply to Krakow."
    },
    {
     "etykieta": "NULL disappears from both sides",
     "uwaga": "The pendrive without a price passes neither <code>cena > 100</code> nor <code>NOT cena > 100</code>."
    },
    {
     "etykieta": "text without apostrophes",
     "uwaga": "<code>WHERE miasto = Poznań</code> → <code>no such column: Poznan</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "HAVING (group filter)"
   ],
   null,
   null,
   null,
   [
    null,
    "a mask in pandas"
   ]
  ]
 },
 "metoda-sql-15-2": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "miasto": "city",
   "klawiatura": "keyboard",
   "poznań": "poznan",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk"
  },
  "regula": "IN checks whether a value is on a list — a shorter way to write several OR conditions.",
  "na_tabeli": "SELECT * FROM customers WHERE city IN ('London', 'Leeds')",
  "opis": "<p><code>col IN (a, b, c)</code> — a value from the list; <code>NOT IN</code> — outside the list; a subquery can provide the list: <code>IN (SELECT …)</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "condition"
    }
   ],
   "dane": "if True:\n    _wsz = pd.read_sql_query('SELECT * FROM produkty', conn)\n    _w = pd.read_sql_query(zapytanie, conn)\n    _jest = set(_w['produkt']) if 'produkt' in _w.columns else set()\n    _skr = [i for i, n in enumerate(_wsz['produkt']) if n not in _jest]\n    _W = '''{W}'''\n    _o = f'Passed: {len(_w)} of {len(_wsz)} rows (crossed out = rejected).'\n    if _W == \"miasto IN ('poznań')\": _o = '<span class=\"zle\">Empty</span> — <code>poznań</code> in lowercase is a different text from <code>Poznań</code>.'\n    elif 'NULL)' in _W: _o = '<span class=\"zle\">Empty</span> — when NULL is on a NOT IN list, every row gives \"unknown\" and nothing passes. Most often the NULL comes from a subquery <code>NOT IN (SELECT …)</code>.'\n    elif _W.startswith('miasto NOT'): _o += ' <span class=\"zle\">pendrive (empty city) dropped out too</span> — NULL is not \"outside the list\", it is \"unknown\".'\n    _rys = {'tabele': [_tab(_wsz, 'produkty', indeks=False, skresl=_skr)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "letter case",
     "uwaga": "<code>IN ('poznań')</code> will not find \"Poznan\" — the result is empty."
    },
    {
     "etykieta": "NULL on a NOT IN list",
     "uwaga": "<code>NOT IN ('Poznań', NULL)</code> returns an empty result — with no error."
    },
    {
     "etykieta": "NOT IN loses gaps",
     "uwaga": "<code>NOT IN</code> also rejects the row with an empty city."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "IN (subquery)"
   ],
   null,
   [
    null,
    ".isin in pandas"
   ]
  ]
 },
 "metoda-sql-15-3": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "klawiatura": "keyboard",
   "słuchawki": "headphones"
  },
  "regula": "BETWEEN a AND b checks whether a value lies in the range from a to b — with both ends included.",
  "na_tabeli": "SELECT * FROM sales WHERE date BETWEEN '2024-01-01' AND '2024-03-31'",
  "opis": "<p><code>col BETWEEN a AND b</code> = <code>col &gt;= a AND col &lt;= b</code>; <code>NOT BETWEEN</code> — outside the range; also works on dates in the YYYY-MM-DD format.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "condition"
    }
   ],
   "dane": "_wsz = pd.read_sql_query('SELECT * FROM produkty', conn)\n_w = pd.read_sql_query(zapytanie, conn)\n_Z = '''{Z}'''\n_jest = set(_w['produkt'])\n_pk = [{'x': float(c), 'et': p, 'kolor': '#4f7a5c' if p in _jest else '#c8bfa8'} for p, c in zip(_wsz['produkt'], _wsz['cena'])]\n_o = f'In the range (green): {len(_w)} products. BETWEEN counts both ends — 60 and 250 passed too.'\nif '250 AND 60' in _Z: _o = '<span class=\"zle\">Empty</span> — BETWEEN needs the smaller number first. \"From 250 to 60\" is an empty range, and the database raises no error.'\nelif '>' in _Z: _o = '<span class=\"zle\">Mouse (60) and headphones (250) dropped out</span> — strict inequalities <code>&gt;</code> and <code>&lt;</code> do not count the ends, and BETWEEN does.'\nelif 'NOT' in _Z: _o = 'NOT BETWEEN: outside the range — both ends (60 and 250) do NOT pass any more.'\n_rys = {'min': 0, 'max': 1000, 'punkty': _pk, 'przedzial': [60, 250], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "reversed bounds",
     "uwaga": "<code>BETWEEN 250 AND 60</code> returns an empty result, with no error."
    },
    {
     "etykieta": "strict inequalities",
     "uwaga": "<code>cena > 60 AND cena < 250</code> loses the ends: mouse (60) and headphones (250)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "dates as text"
   ],
   [
    null,
    "a mask in pandas"
   ]
  ]
 },
 "metoda-sql-15-4": {
  "_nazwy": {
   "produkt": "product",
   "produkty": "products",
   "zapytanie": "query"
  },
  "regula": "LIKE checks whether a text matches a pattern: % means \"anything (also nothing)\", and _ — \"exactly one character\".",
  "na_tabeli": "SELECT * FROM customers WHERE email LIKE '%@gmail.com'",
  "opis": "<p><code>'k%'</code> — starts with k; <code>'%ka'</code> — ends with \"ka\"; <code>'%mon%'</code> — contains \"mon\"; <code>_</code> — any one character; <code>NOT LIKE</code> — does not match.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "pattern"
    }
   ],
   "dane": "_wsz = pd.read_sql_query('SELECT * FROM produkty', conn)\n_w = pd.read_sql_query(zapytanie, conn)\n_W = '''{W}'''\n_jest = set(_w['produkt'])\n_o = f'Matches: <code>{\", \".join(_w[\"produkt\"]) or \"nothing\"}</code>.'\nif _W == 'K%': _o = 'A capital K also finds <code>kabel</code> and <code>klawiatura</code> — LIKE in SQLite ignores letter case… but only for plain Latin letters without diacritics.'\nelif _W == '\\u0141%': _o = '<span class=\"zle\"><code>łącznik</code> does not match <code>Ł%</code></span> — for accented letters the case matters. It is best to normalise the text in pandas (<code>.str.lower()</code>).'\nelif _W == 'k_': _o = '<span class=\"zle\">Empty</span> — <code>_</code> is EXACTLY one character: \"k_\" matches only two-letter words starting with k.'\n_rys = {'tabele': [_tab(_wsz, 'produkty', indeks=False, skresl=[i for i, p in enumerate(_wsz['produkt']) if p not in _jest])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "capital accented letter",
     "uwaga": "<code>LIKE 'Ł%'</code> does not find <code>łącznik</code> — for letters with diacritics the case matters (for k/K it does not)."
    },
    {
     "etykieta": "_ is one character",
     "uwaga": "<code>'k_'</code> matches only two-letter words — empty."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "text functions"
   ],
   null,
   [
    null,
    "LIKE '%…' and an index"
   ]
  ]
 },
 "lex-sql-k-null": {
  "title": "Gaps (NULL)",
  "intro": "<p>NULL means \"unknown\": a comparison with it gives neither true nor false — that is why <code>IS NULL</code>, never <code>= NULL</code>.</p>"
 },
 "metoda-sql-16-3": {
  "_nazwy": {
   "imie": "name",
   "klienci": "customers",
   "poczta": "mail",
   "zapytanie": "query"
  },
  "regula": "IS NULL finds rows with a missing value.",
  "sens": "NULL means \"unknown\", which is why you check it only with IS NULL, never with = NULL.",
  "na_tabeli": "SELECT * FROM customers WHERE email IS NULL",
  "opis": "<ul><li><code>col IS NULL</code> — missing</li><li><code>col IS NOT NULL</code> — has a value</li><li>NULL is not 0 and not an empty text</li><li>aggregates (<code>COUNT(col)</code>, <code>AVG</code>, <code>SUM</code>) skip NULL, <code>COUNT(*)</code> counts all rows</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "condition"
    }
   ],
   "dane": "_wsz = pd.read_sql_query('SELECT * FROM klienci', conn)\n_w = pd.read_sql_query(zapytanie, conn)\n_W = '''{W}'''\n_jest = set(_w['imie'])\n_o = 'Passed: ' + (', '.join(_w['imie']) or 'nobody') + '.'\nif _W == 'email IS NULL': _o += ' Cyryl has an empty text \"\" — that is NOT NULL, so IS NULL does not catch him.'\nelif _W == 'email = NULL': _o = '<span class=\"zle\">Empty, with no error</span> — a comparison with NULL gives \"unknown\", never true. You look for gaps with <code>IS NULL</code>.'\nelif \"= ''\" in zapytanie: _o = 'An empty text \"\" is caught only by a comparison with <code>\\'\\'</code>. Gaps can take two forms — check both: <code>email IS NULL OR email = \\'\\'</code>.'\n_rys = {'tabele': [_tab(_wsz, 'klienci', indeks=False, skresl=[i for i, p in enumerate(_wsz['imie']) if p not in _jest])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "= NULL",
     "uwaga": "<code>WHERE email = NULL</code> returns an empty result — with no error at all."
    },
    {
     "etykieta": "an empty text is not NULL",
     "uwaga": "Cyryl has the email \"\" (an empty text). <code>email = ''</code> catches it, not <code>IS NULL</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "COUNT skips NULL"
   ],
   [
    null,
    "isna in pandas"
   ],
   [
    null,
    "missing data"
   ]
  ]
 },
 "metoda-sql-16-7": {
  "_nazwy": {
   "imie": "name",
   "klienci": "customers",
   "poczta": "mail",
   "zapytanie": "query",
   "telefon": "phone",
   "kontakt": "contact",
   "brak": "none"
  },
  "regula": "COALESCE substitutes a replacement value for a gap: it returns the first non-empty (non-NULL) value from the list.",
  "na_tabeli": "SELECT name, COALESCE(email, 'none') AS email FROM customers",
  "opis": "<p><code>COALESCE(a, b, …)</code> — the first non-NULL value; typical: <code>COALESCE(email, 'no address')</code>, <code>COALESCE(SUM(amount), 0)</code>; <code>NULLIF(x, '')</code> — turns an empty text into NULL.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "expression"
    },
    {
     "etykieta": "Cyryl's email",
     "opcje": [
      null,
      [
       "\"\" (empty text)"
      ]
     ]
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_W = '''{W}'''\n_o = 'Contact: ' + ', '.join(f'{i} → \"{k}\"' for i, k in zip(_w['imie'], _w['kontakt'])) + '.'\nif _W.startswith(\"COALESCE('brak'\"): _o = '<span class=\"zle\">Everybody has \"none\"</span> — COALESCE takes the FIRST non-empty value, and a constant text is never empty. The replacement value goes at the end of the list.'\nelif '{CY}' == '\"\"' and 'NULLIF' not in _W: _o = '<span class=\"zle\">Cyryl has an empty contact \"\"</span> — an empty text is not NULL, so COALESCE does not replace it. What helps: <code>NULLIF(email, \\'\\')</code> (empty → NULL).'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "empty text",
     "uwaga": "When Cyryl's email is \"\" (an empty text), <code>COALESCE(email, 'brak')</code> keeps \"\" — it is not NULL."
    },
    {
     "etykieta": "wrong order",
     "uwaga": "<code>COALESCE('brak', email)</code> always gives \"none\" — the first value on the list is not empty."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "COALESCE after LEFT JOIN"
   ],
   [
    null,
    "fillna in pandas"
   ]
  ]
 },
 "lex-sql-k-kolejnosc": {
  "title": "Sorting and paging",
  "intro": "<p>Order of execution: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.</p>"
 },
 "metoda-sql-15-5": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "miasto": "city",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable"
  },
  "regula": "ORDER BY puts the result rows in order by a column: ASC — ascending (default), DESC — descending.",
  "sens": "Without ORDER BY the database returns rows in any order (usually the order they were written), so \"the first three\" means nothing. Together with LIMIT it gives a \"top N\" ranking.",
  "na_tabeli": "SELECT * FROM sales ORDER BY amount DESC",
  "opis": "<ul><li><code>ORDER BY col</code> — ascending</li><li><code>DESC</code> — descending</li><li>several columns: <code>ORDER BY miasto, cena DESC</code> — the second one breaks ties (each with its own direction)</li><li>you can sort by an alias or an aggregate</li><li><code>NULLS LAST</code> / <code>NULLS FIRST</code> — where the gaps should go</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "sort by"
    },
    {
     "etykieta": "direction",
     "opcje": [
      [
       "ASC (default)"
      ]
     ]
    },
    {
     "etykieta": "gaps",
     "opcje": [
      [
       "(default)"
      ]
     ]
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_o = 'Order: ' + ', '.join(_w['produkt']) + '.'\nif '{K}' == 'cena' and '{KI}' == '' and '{NL}' == '': _o = '<span class=\"zle\">The \"cheapest\" is the pendrive without a price</span> — in SQLite NULL goes FIRST with ASC. <code>NULLS LAST</code> helps, or <code>WHERE cena IS NOT NULL</code>.'\nelif '{K}' == 'miasto' and '{KI}' == '': _o = '<span class=\"zle\"><code>Łódź</code> at the very end, after Zabrze</span> — text is sorted by character codes, and accented letters have codes larger than \"Z\".'\nelif '{K}' == 'miasto, cena' and '{KI}': _o = '<span class=\"zle\">Cities still ascending</span> — <code>DESC</code> applies only to the column right before it (price). Both descending: <code>miasto DESC, cena DESC</code>.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "NULL first",
     "uwaga": "With <code>ORDER BY cena</code> (ASC) the pendrive without a price lands in first place — it looks like the cheapest."
    },
    {
     "etykieta": "accented letters",
     "uwaga": "<code>ORDER BY miasto</code>: <code>Gdańsk, Poznań, Zabrze, Łódź</code> — <code>Ł</code> after <code>Z</code>."
    },
    {
     "etykieta": "DESC on one column only",
     "uwaga": "<code>ORDER BY miasto, cena DESC</code> — cities ascending, prices descending within each city."
    }
   ]
  },
  "dalej": [
   [
    null,
    "LIMIT (top N)"
   ],
   null,
   null,
   null,
   [
    null,
    "sorting and top N"
   ]
  ]
 },
 "metoda-sql-14-2": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "słuchawki": "headphones",
   "głośnik": "speaker"
  },
  "regula": "LIMIT n returns at most n rows of the result — a quick preview of a big table or, after sorting, a \"top N\".",
  "na_tabeli": "SELECT * FROM sales ORDER BY amount DESC LIMIT 10",
  "opis": "<p><code>LIMIT n</code> — at most n rows; it works at the very end (after WHERE, GROUP BY and ORDER BY); <code>LIMIT n OFFSET m</code> — skip the first m.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "sorting",
     "opcje": [
      null,
      [
       "(no ORDER BY)"
      ]
     ]
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_wsz = pd.read_sql_query('SELECT * FROM produkty', conn)\n_o = 'Top ' + str({N}) + ': ' + (', '.join(_w['produkt']) or 'nothing') + '.'\n_N = {N}\nif 'ORDER' not in zapytanie: _o = '<span class=\"zle\">These are not the most expensive products</span> — without ORDER BY, LIMIT takes the first rows in the order they were written: ' + ', '.join(_w['produkt']) + '.'\nelif _N == 3: _o = '<span class=\"zle\">speaker (also 250) dropped out</span> — with a tie at the boundary LIMIT cuts without a word. Full ties are shown by <code>RANK()</code>.'\n_rys = {'slupki': [[p, int(c), '#a35a3c' if p in set(_w['produkt']) else '#c8bfa8'] for p, c in zip(_wsz['produkt'], _wsz['cena'])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without ORDER BY",
     "uwaga": "<code>LIMIT 2</code> without sorting means \"the first 2 written\", not the two most expensive."
    },
    {
     "etykieta": "tie at the boundary",
     "uwaga": "<code>LIMIT 3</code>: the headphones and the speaker cost 250 each, and only one fits."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "RANK (ties)"
   ],
   null,
   null
  ]
 },
 "metoda-sql-15-7": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "słuchawki": "headphones",
   "głośnik": "speaker"
  },
  "nazwa": "OFFSET (paging)",
  "regula": "OFFSET m skips the first m rows and returns the next ones — that is how result pages work (\"show page 2 of 10 per page\").",
  "na_tabeli": "SELECT * FROM sales ORDER BY date LIMIT 10 OFFSET 10",
  "opis": "<p><code>LIMIT n OFFSET m</code> — skip m, return n; page k: <code>OFFSET (k - 1) * n</code>; always with <code>ORDER BY</code> — otherwise pages can overlap.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "opcje": [
      null,
      [
       "(no LIMIT)"
      ]
     ]
    }
   ],
   "dane": "_T = {'near \"OFFSET\"': 'in SQLite OFFSET does not work without LIMIT. \"Everything from the 3rd row\" is <code>LIMIT -1 OFFSET 2</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _w = pd.read_sql_query(zapytanie, conn)\n    _o = 'Page ' + str({OF} // 2 + 1) + ': ' + (', '.join(_w['produkt']) or 'nothing') + '. Page k with n rows each: <code>LIMIT n OFFSET (k - 1) * n</code>.'\n    if len(_w) == 0: _o = '<span class=\"zle\">Empty, with no error</span> — OFFSET went past the end of the result (5 rows).'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "OFFSET without LIMIT",
     "uwaga": "<code>… OFFSET 2</code> without LIMIT → a syntax error in SQLite."
    },
    {
     "etykieta": "too far",
     "uwaga": "<code>OFFSET 6</code> with 5 rows → an empty result, with no error."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "iloc in pandas"
   ]
  ]
 },
 "lex-sql-k-agregacja": {
  "title": "Summaries",
  "intro": "<p>One number from the whole table or from each group.</p>"
 },
 "metoda-sql-15-6": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "miasto": "city",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk",
   "wynik": "result",
   "Łódź": "Lodz"
  },
  "regula": "Aggregates collapse a whole column into one number: COUNT — how many, SUM — the sum, AVG — the mean, MIN / MAX — the smallest and largest value.",
  "na_tabeli": "SELECT COUNT(*), SUM(amount), AVG(amount), MAX(amount) FROM sales",
  "opis": "<ul><li><code>COUNT(*)</code> — how many rows</li><li><code>COUNT(col)</code> — how many non-empty</li><li><code>COUNT(DISTINCT col)</code> — how many different</li><li><code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code> — skip NULL; <code>ROUND(AVG(price), 1)</code></li><li>SQLite has no median — compute it in pandas</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "aggregate"
    },
    {
     "etykieta": "filter",
     "opcje": [
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_v = _w['wynik'].iloc[0]\n_F = '''{F}'''\n_o = 'Result: ' + str(_v) + '. The pendrive has no price (NULL) — SUM, AVG, MIN, MAX and COUNT(cena) skip it, COUNT(*) counts it.'\nif _F == 'SUM(cena) / COUNT(*)': _o = f'<span class=\"zle\">{_v} instead of 1043.75 (AVG)</span> — the \"manual\" mean also divides by the row without a price (4175 / 5), and with integers it also cuts off the fraction.'\nelif _F == 'COUNT(*)' and 'WHERE' not in zapytanie: _o = 'COUNT(*) = 5 — it counts rows. <code>COUNT(cena)</code> gives 4, because it skips the gap.'\nelif 'WHERE' in zapytanie and _v is None: _o = '<span class=\"zle\">None instead of 0</span> — no product passed WHERE, and an aggregate of an empty set is NULL. Zero comes from <code>COALESCE(SUM(cena), 0)</code>.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "manual mean",
     "uwaga": "<code>SUM(cena) / COUNT(*)</code> = 835, while <code>AVG(cena)</code> = 1043.75 — dividing by the row with a gap and a cut-off fraction."
    },
    {
     "etykieta": "COUNT(*) vs COUNT(col)",
     "uwaga": "<code>COUNT(*)</code> = 5 (rows), <code>COUNT(cena)</code> = 4 (non-empty only)."
    },
    {
     "etykieta": "sum of nothing",
     "uwaga": "After <code>WHERE miasto = 'Kraków'</code> nothing is left: <code>SUM(cena)</code> = None, not 0."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "CAST and division"
   ],
   [
    null,
    ".agg in pandas"
   ],
   [
    null,
    "aggregation"
   ]
  ]
 },
 "metoda-sql-16-1": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "miasto": "city",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "klawiatura": "keyboard",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk",
   "wynik": "result"
  },
  "regula": "GROUP BY splits rows into groups (e.g. by city) and computes one number in each group — COUNT, SUM, AVG… The result: one row per group.",
  "sens": "It answers every \"…broken down by…\" question: sales by city, number of customers by segment. The result is a small table — you usually sort it to find the best group, or draw a bar chart from it.",
  "na_tabeli": "SELECT city, SUM(amount) AS total FROM sales GROUP BY city",
  "opis": "<ul><li><code>GROUP BY col</code> — what to split by</li><li>several columns — a group for each combination</li><li>in SELECT only the GROUP BY columns and aggregates</li><li>after grouping usually <code>ORDER BY total DESC</code></li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "aggregate"
    },
    {
     "etykieta": "product in SELECT",
     "opcje": [
      [
       "no"
      ],
      [
       "yes"
      ]
     ]
    },
    {
     "etykieta": "pendrive city",
     "opcje": [
      null,
      [
       "None (missing)"
      ]
     ]
    }
   ],
   "dane": "_wsz = pd.read_sql_query('SELECT * FROM produkty', conn)\n_w = pd.read_sql_query(zapytanie, conn)\n_m = sorted({m for m in _wsz['miasto'] if m is not None})\n_g = [(_m.index(m) if m is not None else -1) for m in _wsz['miasto']]\n_o = 'Split (colours) → compute in each group → one row per group: ' + ', '.join(f'{m}: {v:g}' for m, v in zip(_w['miasto'], _w['wynik'])) + '.'\nif 'produkt' in _w.columns: _o = '<span class=\"zle\">Poznań shows \"' + str(_w.loc[_w['miasto'] == 'Poznań', 'produkt'].iloc[0]) + '\", but Poznań has two products</span> — a column outside GROUP BY and the aggregate is a value from ONE row of the group. SQLite raises no error (other databases do).'\nelif _wsz['miasto'].isna().any(): _o = '<span class=\"zle\">The pendrive without a city makes a separate None group</span> — in SQL a gap in the key is a group of its own. Pandas <code>groupby</code> would drop it by default (<code>dropna=True</code>).'\n_rys = {'tabele': [_tab(_wsz, 'produkty (colour = group)', indeks=False, grupy=_g)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "column outside GROUP BY",
     "uwaga": "<code>SELECT miasto, produkt, SUM(cena) … GROUP BY miasto</code> — next to each city one random product, with no error."
    },
    {
     "etykieta": "gap in the key",
     "uwaga": "A product without a city makes a separate None group in SQL — pandas groupby would skip it."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "aggregates"
   ],
   null,
   [
    null,
    "groupby in pandas"
   ],
   [
    null,
    "grouping"
   ]
  ]
 },
 "metoda-sql-16-2": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "miasto": "city",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "klawiatura": "keyboard",
   "słuchawki": "headphones",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk",
   "liczba": "n_products",
   "suma": "total"
  },
  "regula": "HAVING filters out whole GROUPS after the aggregate is computed (e.g. \"only cities with at least 2 products\").",
  "sens": "WHERE filters out single rows even before grouping.",
  "na_tabeli": "SELECT city, COUNT(*) FROM sales GROUP BY city HAVING COUNT(*) >= 10",
  "opis": "<p><code>HAVING condition</code> — a condition on an aggregate: <code>COUNT(*) &gt;= 2</code>, <code>SUM(amount) &gt; 1000</code>; order: … WHERE … GROUP BY … HAVING … ORDER BY …; SQLite accepts a SELECT alias in HAVING, but repeating the aggregate is safer.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "filter"
    }
   ],
   "dane": "_T = {'misuse of aggregate': 'when WHERE runs, the groups and their counts do not exist yet. A condition on COUNT / SUM / AVG goes into HAVING.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _wsz = pd.read_sql_query('SELECT * FROM produkty', conn)\n    _w = pd.read_sql_query(zapytanie, conn)\n    _m = sorted(set(_wsz['miasto']))\n    _skr = [i for i, c in enumerate(_wsz['cena']) if 'WHERE cena' in zapytanie and not c > 200]\n    _o = 'Groups left: ' + ', '.join(f'{m} ({n} pcs, {s} PLN)' for m, n, s in zip(_w['miasto'], _w['liczba'], _w['suma'])) + '.'\n    if 'WHERE cena' in zapytanie: _o = '<span class=\"zle\">Poznań stayed, but with a total of 250 instead of 325</span> — WHERE cut the cheap rows BEFORE counting (crossed out), so it changed the totals themselves. HAVING drops or keeps WHOLE groups.'\n    _rys = {'tabele': [_tab(_wsz, 'produkty (colour = group, crossed out = cut by WHERE)', indeks=False, grupy=[_m.index(m) for m in _wsz['miasto']], skresl=_skr)], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "aggregate in WHERE",
     "uwaga": "<code>WHERE COUNT(*) >= 2</code> → <code>misuse of aggregate: COUNT()</code>."
    },
    {
     "etykieta": "WHERE changes the totals",
     "uwaga": "Compare <code>HAVING SUM(cena) > 200</code> with <code>WHERE cena > 200</code>: <code>Poznań</code> has a total of 325 or 250 — these are two different questions."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "subquery"
   ],
   null
  ]
 },
 "metoda-sql-zaawansowane-joiny-okna-5": {
  "_nazwy": {
   "produkt": "product",
   "miasto": "city",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "kategoria": "category",
   "akcesoria": "accessories",
   "ekrany": "screens",
   "lista": "items"
  },
  "nazwa": "GROUP_CONCAT(column)",
  "regula": "GROUP_CONCAT glues the values of a group into one text — like SUM, but instead of adding numbers it makes a list (\"which products are in each city?\").",
  "na_tabeli": "SELECT city, GROUP_CONCAT(name, ', ') FROM customers GROUP BY city",
  "opis": "<p><code>GROUP_CONCAT(col)</code> — a comma separator; <code>GROUP_CONCAT(col, ' | ')</code> — your own separator; <code>GROUP_CONCAT(DISTINCT col)</code> — no repeats (then no separator); used with GROUP BY.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "aggregate"
    },
    {
     "etykieta": "4th product",
     "opcje": [
      null,
      [
       "None (no name)"
      ]
     ]
    }
   ],
   "dane": "_T = {'DISTINCT aggregates': 'with <code>DISTINCT</code> GROUP_CONCAT takes only one argument — no custom separator (the comma stays).'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _w = pd.read_sql_query(zapytanie, conn)\n    _o = 'Lists: ' + '; '.join(f'{m}: {l}' for m, l in zip(_w['miasto'], _w['lista'])) + '.'\n    if '{P4}' == 'None' and 'produkt' in zapytanie: _o = '<span class=\"zle\">Poznań: only 2 products, although there are 3 rows</span> — NULL is silently skipped. The order of items in the list is not guaranteed either.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "NULL disappears",
     "uwaga": "A product without a name (NULL) does not make it onto the list — \"mouse, cable\" instead of three items."
    },
    {
     "etykieta": "DISTINCT + separator",
     "uwaga": "<code>GROUP_CONCAT(DISTINCT kategoria, ', ')</code> → an error: with DISTINCT only one argument."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "|| (concatenation)"
   ]
  ]
 },
 "lex-sql-k-join": {
  "title": "JOIN and UNION",
  "intro": "<p>JOIN adds columns from a second table (by a key), UNION adds rows. Short table aliases (<code>customers AS k</code>) shorten the code.</p>"
 },
 "metoda-sql-16-5": {
  "_nazwy": {
   "klienci": "customers",
   "imie": "name",
   "zamowienia": "orders",
   "klient_id": "customer_id",
   "kwota": "amount",
   "nr": "num",
   "zapytanie": "query",
   "suma": "total"
  },
  "regula": "INNER JOIN glues two tables by a shared key (e.g. the customer id) and keeps ONLY the rows that have a pair on both sides.",
  "na_tabeli": "SELECT c.name, s.amount FROM sales s JOIN customers c ON s.customer_id = c.id",
  "opis": "<p><code>FROM a AS k INNER JOIN b AS z ON k.id = z.customer_id</code> — plain <code>JOIN</code> means the same; aliases shorten the code. Write a column with the same name in both tables with an alias (<code>k.id</code>), otherwise <code>ambiguous column name</code>. A composite key: <code>ON … AND …</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "customers",
     "opcje": [
      null,
      [
       "id 1 entered twice"
      ]
     ]
    }
   ],
   "dane": "_k = pd.read_sql_query('SELECT * FROM klienci', conn)\n_z = pd.read_sql_query('SELECT * FROM zamowienia', conn)\n_w = pd.read_sql_query(zapytanie, conn)\n_o = f'{len(_w)} rows: Bob (no orders) and order 104 (customer 4, who does not exist) dropped out — INNER keeps only pairs.'\nif 'SUM' in zapytanie: _o = f'Total after the join: {_w.iloc[0, 0]}, but all orders add up to 1110 — <span class=\"zle\">order 104 without a customer disappeared</span>. Compare COUNT / SUM before and after a JOIN.'\nif len(_k) > 3: _o = '<span class=\"zle\">Customer 1 is in the table twice, so their orders were duplicated</span>' + (f' — total {_w.iloc[0, 0]} instead of 1080.' if 'SUM' in zapytanie else f' — {len(_w)} rows instead of 3.') + ' The key on the \"lookup\" side must be unique.'\n_rys = {'tabele': [_tab(_k, 'klienci', indeks=False, skresl=[i for i, v in enumerate(_k['id']) if v not in set(_z['klient_id'])]),\n                   _tab(_z, 'zamowienia', indeks=False, skresl=[i for i, v in enumerate(_z['klient_id']) if v not in set(_k['id'])])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "lost without a pair",
     "uwaga": "<code>SUM(z.kwota)</code> after INNER JOIN = 1080, although the orders add up to 1110 — the order of customer 4 silently dropped out."
    },
    {
     "etykieta": "repeated key",
     "uwaga": "When customer 1 is in the table twice, each of their orders appears twice — the total grows to 1260, with no warning."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "UNION (rows)"
   ],
   null,
   [
    null,
    "join"
   ]
  ]
 },
 "metoda-sql-16-6": {
  "_nazwy": {
   "klienci": "customers",
   "imie": "name",
   "zamowienia": "orders",
   "klient_id": "customer_id",
   "kwota": "amount",
   "nr": "num",
   "zapytanie": "query",
   "wynik": "result"
  },
  "regula": "LEFT JOIN keeps ALL rows of the left table and attaches the matching data from the right one; where there is no pair, it puts NULL.",
  "sens": "This is the join for \"for every customer / product / day\" reports: the list stays complete, and the gaps show up as NULL. After the join, check how many rows found no pair.",
  "na_tabeli": "SELECT c.name, s.amount FROM customers c LEFT JOIN sales s ON s.customer_id = c.id",
  "opis": "<ul><li><code>FROM left LEFT JOIN right ON …</code> — \"left\" is the table from which nothing may disappear</li><li>no pair → NULL (NaN in pandas, integers become float)</li><li><code>WHERE right.col IS NULL</code> — who has NO pair</li><li><code>COALESCE(SUM(…), 0)</code> — zero instead of a gap</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "in each group"
    },
    {
     "etykieta": "condition amount > 50",
     "opcje": [
      [
       "(none)"
      ],
      [
       "in ON"
      ],
      [
       "in WHERE"
      ]
     ]
    }
   ],
   "dane": "_k = pd.read_sql_query('SELECT * FROM klienci', conn)\n_z = pd.read_sql_query('SELECT * FROM zamowienia', conn)\n_w = pd.read_sql_query(zapytanie, conn)\n_o = 'Every customer from the left table stayed: ' + ', '.join(f'{i} → {v}' for i, v in zip(_w['imie'], _w['wynik'])) + '. Bob has no pair, so he got NULL (None).'\nif 'WHERE' in zapytanie: _o = '<span class=\"zle\">Bob disappeared</span> — a condition on a right-table column in WHERE rejects rows with NULL, so LEFT JOIN silently works like INNER. Put such a condition into ON.'\nelif 'COUNT(*)' in zapytanie: _o = '<span class=\"zle\">Bob has \"1 order\"</span> — COUNT(*) also counts the empty row added by LEFT JOIN. Count a column from the right: <code>COUNT(z.nr)</code>.'\nelif 'SUM' in zapytanie: _o += ' Zero instead of None: <code>COALESCE(SUM(z.kwota), 0)</code>.'\n_rys = {'tabele': [_tab(_k, 'klienci (left — nothing is lost)', indeks=False), _tab(_z, 'zamowienia (right)', indeks=False, skresl=[i for i, v in enumerate(_z['klient_id']) if v not in set(_k['id'])])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "condition in WHERE",
     "uwaga": "<code>WHERE z.kwota > 50</code> throws out Bob — LEFT JOIN turns into INNER. With <code>ON … AND z.kwota > 50</code> Bob stays."
    },
    {
     "etykieta": "COUNT(*) counts the empty row",
     "uwaga": "After LEFT JOIN <code>COUNT(*)</code> gives Bob 1 order; correct: <code>COUNT(z.nr)</code> = 0."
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
 "metoda-sql-zaawansowane-joiny-okna-1": {
  "_nazwy": {
   "klienci": "customers",
   "imie": "name",
   "zamowienia": "orders",
   "klient_id": "customer_id",
   "kwota": "amount",
   "nr": "num",
   "zapytanie": "query",
   "wynik": "result"
  },
  "regula": "RIGHT JOIN keeps ALL rows of the RIGHT table and attaches the matching ones from the left (no pair → NULL) — the mirror image of LEFT JOIN.",
  "na_tabeli": "SELECT c.name, s.amount FROM customers c RIGHT JOIN sales s ON s.customer_id = c.id",
  "opis": "<ul><li><code>FROM a RIGHT JOIN b ON …</code> — nothing is lost from <code>b</code></li><li><code>WHERE a.id IS NULL</code> — rows of <code>b</code> without a pair</li><li>SQLite supports RIGHT and FULL JOIN since version 3.39</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "join"
    },
    {
     "etykieta": "filter",
     "opcje": [
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_o = f'{len(_w)} rows: ' + ', '.join(f'{n}' for n in _w['nr'].dropna().astype(int)) + ' — all orders stayed.'\nif 'k.id IS NULL' in zapytanie: _o = 'Only the \"orphans\": orders whose customer is not in the database (' + ', '.join(str(int(n)) for n in _w['nr'].dropna()) + '). This is a consistency check.'\nelif 'zamowienia AS z\\n    LEFT' in zapytanie: _o = 'The same result as <code>klienci RIGHT JOIN zamowienia</code> — RIGHT JOIN is LEFT JOIN with the tables swapped. That is why in practice people almost always write LEFT JOIN.'\nelif 'klienci AS k\\n    LEFT' in zapytanie: _o = '<span class=\"zle\">A different result: Bob is there, order 104 is not</span> — just swapping RIGHT for LEFT (without swapping the tables) reverses which side \"loses nothing\".'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "RIGHT → LEFT without swapping tables",
     "uwaga": "<code>klienci LEFT JOIN zamowienia</code> is NOT the same as <code>klienci RIGHT JOIN zamowienia</code> — Bob stays, order 104 disappears."
    },
    {
     "etykieta": "mirror",
     "uwaga": "<code>zamowienia LEFT JOIN klienci</code> gives exactly the same as <code>klienci RIGHT JOIN zamowienia</code>."
    }
   ]
  }
 },
 "metoda-sql-zaawansowane-joiny-okna-2": {
  "_nazwy": {
   "klienci": "customers",
   "imie": "name",
   "zamowienia": "orders",
   "klient_id": "customer_id",
   "kwota": "amount",
   "nr": "num",
   "zapytanie": "query",
   "klient": "customer"
  },
  "regula": "FULL OUTER JOIN returns ALL rows of both tables: pairs side by side, and where there is no pair, the columns of the other side are NULL — nothing is lost.",
  "na_tabeli": "SELECT c.name, s.amount FROM customers c FULL OUTER JOIN sales s ON s.customer_id = c.id",
  "opis": "<ul><li><code>FROM a FULL OUTER JOIN b ON …</code> = LEFT + RIGHT at once</li><li>rows without a pair have NULL on the other side</li><li><code>WHERE a.id IS NULL OR b.id IS NULL</code> — only the mismatches</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "key column"
    },
    {
     "etykieta": "filter",
     "opcje": [
      [
       "(none)"
      ],
      [
       "mismatches only"
      ]
     ]
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_o = f'{len(_w)} rows: pairs + Bob without orders + order 104 without a customer.'\nif 'COALESCE' not in zapytanie: _o = '<span class=\"zle\">Order 104 has customer None</span> — it came only from the right table, so <code>k.id</code> is NULL. Grouping by <code>k.id</code> will lose its key; a shared key: <code>COALESCE(k.id, z.klient_id)</code>.'\nelif 'IS NULL OR' in zapytanie: _o = 'Only the mismatches between the tables: a customer without orders and an order without a customer — a typical quality check when combining sources.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "key from one side",
     "uwaga": "With <code>k.id</code> as the key, order 104 gets customer None — that number is only in <code>z.klient_id</code>."
    },
    {
     "etykieta": "mismatches only",
     "uwaga": "<code>WHERE k.id IS NULL OR z.nr IS NULL</code> keeps only rows without a pair — 2 problems to explain."
    }
   ]
  }
 },
 "metoda-sql-zaawansowane-joiny-okna-3": {
  "_nazwy": {
   "rozmiary": "sizes",
   "kolory": "colours",
   "rozmiar": "size",
   "kolor": "colour",
   "czarny": "black",
   "biały": "white",
   "szary": "grey",
   "zielony": "green",
   "zapytanie": "query"
  },
  "regula": "CROSS JOIN combines every row of one table with every row of the other — all combinations, without any condition.",
  "sens": "The result has A × B rows.",
  "na_tabeli": "SELECT DISTINCT c.city, s.product FROM customers c CROSS JOIN sales s",
  "opis": "<p><code>FROM a CROSS JOIN b</code> — all combinations; <code>FROM a, b</code> without a condition gives the same; the number of rows grows fast: 1000 × 1000 = a million.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "sizes"
    },
    {
     "etykieta": "colours"
    },
    {
     "etykieta": "syntax",
     "opcje": [
      null,
      [
       ", colours AS k (comma)"
      ]
     ]
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_o = f'{len(rozmiary)} × {len(kolory)} = {len(_w)} variants — every size with every colour.'\nif len(kolory) == 0: _o = '<span class=\"zle\">0 rows</span> — when one table is empty, the product is empty too (3 × 0 = 0). Sizes \"without a colour\" do not stay.'\nelif 'CROSS' not in zapytanie: _o = '<span class=\"zle\">A comma in FROM without a condition is a CROSS JOIN</span> — ' + _o + ' A forgotten join condition (<code>FROM a, b</code> without <code>WHERE a.id = b.id</code>) silently multiplies rows and inflates totals.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "comma = CROSS JOIN",
     "uwaga": "<code>FROM rozmiary, kolory</code> without a condition gives the same product — in old queries a common error that inflates totals."
    },
    {
     "etykieta": "empty table",
     "uwaga": "When there are 0 colours, the result has 0 rows — there is no \"size without a colour\" combination."
    }
   ]
  },
  "dalej": [
   [
    null,
    "INNER JOIN (with a condition)"
   ],
   null,
   [
    null,
    "LEFT JOIN with a grid"
   ],
   null
  ]
 },
 "metoda-sql-zaawansowane-joiny-okna-4": {
  "_nazwy": {
   "imie": "name",
   "szef_id": "boss_id",
   "pracownicy": "employees",
   "pracownik": "employee",
   "druga_strona": "other_side",
   "zapytanie": "query"
  },
  "regula": "A self-JOIN joins a table with itself (under two aliases) — e.g. next to each employee, the name of their boss from the same table.",
  "na_tabeli": "SELECT a.name, b.name FROM customers a JOIN customers b ON a.city = b.city AND a.id < b.id",
  "opis": "<p><code>FROM t AS p LEFT JOIN t AS s ON p.boss_id = s.id</code> — aliases are required. Typical hierarchies: employee → boss, category → parent category. Pairs of rows: <code>ON a.id &lt; b.id</code> — each pair once.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "join"
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_o = 'Employee → boss: ' + ', '.join(f'{a} → {b}' for a, b in zip(_w['pracownik'], _w['druga_strona'])) + '. Ewa is at the top (szef_id = NULL).'\nif '{ON}' == 'p.id = s.szef_id': _o = '<span class=\"zle\">These are subordinates, not bosses</span> — a reversed ON condition: ' + ', '.join(f'{a} → {b}' for a, b in zip(_w['pracownik'], _w['druga_strona'])) + '. With a self-JOIN it is easy to mix up the direction.'\nelif '{J}' == 'INNER': _o = '<span class=\"zle\">Ewa disappeared</span> — she has no boss (NULL), so INNER JOIN does not join her. Use LEFT JOIN for hierarchies.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "INNER loses the top",
     "uwaga": "With INNER JOIN Ewa disappears — the person without a boss (<code>szef_id</code> = NULL)."
    },
    {
     "etykieta": "reversed ON",
     "uwaga": "<code>ON p.id = s.szef_id</code> gives each person's subordinates, not their boss."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "aliases (AS)"
   ],
   [
    null,
    "LAG (previous row)"
   ],
   null
  ]
 },
 "metoda-sql-union": {
  "_nazwy": {
   "produkt": "product",
   "szt": "qty",
   "sklep_a": "shop_a",
   "sklep_b": "shop_b",
   "mysz": "mouse",
   "kabel": "cable",
   "zapytanie": "query"
  },
  "regula": "UNION puts the result of one query under the other (it adds ROWS).",
  "sens": "UNION removes repeated rows, UNION ALL keeps everything.",
  "na_tabeli": "SELECT city FROM customers UNION SELECT city FROM sales",
  "opis": "<ul><li>both queries — the same number of columns, matched by position</li><li><code>UNION</code> — no duplicates</li><li><code>UNION ALL</code> — everything (faster)</li><li>a \"where from\" column: <code>SELECT product, 'A' AS shop …</code></li><li><code>ORDER BY</code> once, at the end of the whole</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "combining"
    },
    {
     "etykieta": "columns from shop_b"
    }
   ],
   "dane": "_T = {'same number of result columns': 'both queries must have the same number of columns — here 2 and 1.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _w = pd.read_sql_query(zapytanie, conn)\n    _s = pd.to_numeric(_w['szt'], errors='coerce').sum()\n    _o = f'{len(_w)} rows, {_s:g} pcs in total — UNION ALL keeps both \"cable, 5\" rows.'\n    if '{U}' == 'UNION': _o = f'<span class=\"zle\">3 rows left, {_s:g} pcs in total instead of 13</span> — UNION removed the repeated row (kabel, 5), although these are two real sales in two shops. For totals: UNION ALL.'\n    if '{K}' == 'szt, produkt': _o = '<span class=\"zle\">Numbers in the produkt column, names in szt</span> — UNION matches columns by POSITION, not by name; there is no error.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "UNION eats repeats",
     "uwaga": "With <code>UNION</code> the second \"cable, 5\" disappears — 8 pcs in total instead of 13."
    },
    {
     "etykieta": "swapped order",
     "uwaga": "<code>SELECT szt, produkt</code> in the second query mixes up the columns with no error."
    },
    {
     "etykieta": "different number of columns",
     "uwaga": "2 columns over 1 → the error \"do not have the same number of result columns\"."
    }
   ]
  },
  "dalej": [
   [
    null,
    "JOIN (columns side by side)"
   ],
   null,
   null,
   null
  ]
 },
 "lex-sql-k-podzapytania": {
  "title": "A query inside a query",
  "intro": "<p>The result of one query used in another — in parentheses or named with <code>WITH</code>.</p>"
 },
 "metoda-sql-18-1": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "miasto": "city",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "klawiatura": "keyboard",
   "słuchawki": "headphones",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk",
   "zwroty": "returns"
  },
  "nazwa": "Subquery",
  "regula": "A subquery is a query in parentheses inside another query.",
  "sens": "The database computes the parentheses first and puts their result (a number or a list) into the condition.",
  "na_tabeli": "SELECT * FROM sales WHERE amount > (SELECT AVG(amount) FROM sales)",
  "opis": "<ul><li>the parentheses return one number → a comparison (<code>price &gt; (SELECT AVG(price) …)</code>)</li><li>a list → <code>IN (SELECT …)</code> / <code>NOT IN</code></li><li>in FROM: <code>FROM (SELECT …) AS t</code> — an intermediate table</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "condition"
    }
   ],
   "dane": "_T = {'misuse of aggregate': 'AVG in WHERE does not know what to compute it from — each row has only its own price. A subquery gives the mean of the whole table: <code>(SELECT AVG(cena) FROM produkty)</code>.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _wsz = pd.read_sql_query('SELECT * FROM produkty', conn)\n    _w = pd.read_sql_query(zapytanie, conn)\n    _o = f'First the parentheses: mean = {_wsz[\"cena\"].mean():g}. Then the comparison with every row — {len(_w)} passed (crossed out = rejected).'\n    if \"= (SELECT cena\" in zapytanie: _o = '<span class=\"zle\">Only the monitor, although Kraków has two products</span> — the subquery gave two prices (900 and 120), and SQLite silently took the FIRST one. For a list use <code>IN (SELECT …)</code>.'\n    elif 'NOT IN' in zapytanie: _o = '<span class=\"zle\">Empty</span> — the zwroty table has a row with NULL, and <code>NOT IN</code> with NULL on the list is never true. Add to the subquery <code>WHERE produkt IS NOT NULL</code>.'\n    _rys = {'tabele': [_tab(_wsz, 'produkty', indeks=False, skresl=[i for i, p in enumerate(_wsz['produkt']) if p not in set(_w['produkt'])])], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "aggregate without a subquery",
     "uwaga": "<code>WHERE cena > AVG(cena)</code> → <code>misuse of aggregate</code>; the mean of the whole must be computed in parentheses."
    },
    {
     "etykieta": "several rows in the parentheses",
     "uwaga": "<code>= (SELECT cena … Kraków)</code> returns two prices, and SQLite takes the first one with no error."
    },
    {
     "etykieta": "NOT IN with NULL",
     "uwaga": "One NULL in the subquery and <code>NOT IN</code> gives an empty result."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "subqueries and CTE"
   ]
  ]
 },
 "metoda-sql-zaawansowane-joiny-okna-9": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "miasto": "city",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "klawiatura": "keyboard",
   "słuchawki": "headphones",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk",
   "wynik": "result",
   "srednie": "averages",
   "srednia": "city_avg",
   "srednia_miasta": "avg_of_city",
   "srednia_srednich": "mean_of_means",
   "srednia_calosci": "overall_mean"
  },
  "regula": "WITH name AS (…) gives a subquery a name for the duration of one query — after that you use it like an ordinary table.",
  "sens": "A complex query then reads step by step, like variables in Python.",
  "na_tabeli": "WITH t AS (SELECT city, SUM(amount) AS s FROM sales GROUP BY city) SELECT * FROM t",
  "opis": "<p><code>WITH name AS (SELECT …) SELECT … FROM name</code>; several steps: <code>WITH a AS (…), b AS (…)</code> — b can use a. A CTE is joined with JOIN like a table. Typical: a ranking in a CTE + the filter <code>WHERE place &lt;= 3</code> outside.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "then",
     "opcje": [
      [
       "products pricier than their city mean"
      ],
      [
       "mean of the city means"
      ]
     ]
    },
    {
     "etykieta": "separate query to averages",
     "opcje": [
      [
       "no"
      ],
      [
       "yes"
      ]
     ]
    }
   ],
   "dane": "_T = {'no such table': 'a CTE lives only in one query (the one with WITH). A separate <code>SELECT * FROM srednie</code> no longer sees it — keep the result in pandas or as a table.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _o = 'Step 1 (WITH): the mean of each city. Step 2: comparing every product with the mean of ITS city.'\n    if 'srednia_srednich' in zapytanie: _o = f'<span class=\"zle\">The mean of the means ({wynik.iloc[0, 0]:g}) ≠ the overall mean ({wynik.iloc[0, 1]:g})</span> — every city weighs the same, although Gdańsk has 1 product and Poznań 3. Compute the overall mean from the rows.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "CTE in a separate query",
     "uwaga": "A second <code>read_sql_query(\"SELECT * FROM srednie\")</code> → <code>no such table: averages</code>."
    },
    {
     "etykieta": "mean of the means",
     "uwaga": "AVG of the city means (1272.8) is not the mean of all products (757.5) — cities with one product weigh as much as big ones."
    }
   ]
  },
  "dalej": [
   [
    null,
    "subquery"
   ],
   [
    null,
    "ranking in a CTE"
   ],
   null,
   [
    null,
    "transform in pandas"
   ],
   [
    null,
    "subqueries and CTE"
   ]
  ]
 },
 "lex-sql-k-okna": {
  "title": "Numbers, rankings, neighbours",
  "intro": "<p><code>… OVER (…)</code> computes within a \"window\" of rows without collapsing them into groups.</p>"
 },
 "metoda-sql-zaawansowane-joiny-okna-6": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "miasto": "city",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "słuchawki": "headphones",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk",
   "głośnik": "speaker",
   "nr": "num"
  },
  "regula": "ROW_NUMBER() numbers rows 1, 2, 3… in a set order — each one gets a different number, even with a tie.",
  "sens": "The rows do not collapse; only a column with the number is added.",
  "na_tabeli": "SELECT *, ROW_NUMBER() OVER (PARTITION BY city ORDER BY amount DESC) AS nr FROM sales",
  "opis": "<ul><li><code>ROW_NUMBER() OVER (ORDER BY …)</code> — a number across the whole table</li><li><code>OVER (PARTITION BY group ORDER BY …)</code> — from 1 in each group</li><li>typical: \"exactly one best per group\" (CTE + <code>WHERE num = 1</code>), removing duplicates, pages</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "(none)"
      ]
     ]
    },
    null,
    {
     "etykieta": "filter in the same query",
     "opcje": [
      [
       "no"
      ]
     ]
    }
   ],
   "dane": "_T = {'misuse of': 'the number is created only after WHERE, so you cannot filter by it in the same query. Compute the number in a CTE and filter outside.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _w = pd.read_sql_query(zapytanie, conn)\n    _o = 'Numbers: ' + ', '.join(f'{p} {n}' for p, n in zip(_w['produkt'], _w['nr'])) + '.'\n    if '{PB}': _o = 'PARTITION BY miasto: numbering from 1 in each city separately — ' + _o\n    if '{K}' == 'cena DESC': _o += ' <span class=\"zle\">the headphones and the speaker cost the same but get different numbers</span> — with a tie the order is random. Add a second key (<code>cena DESC, produkt</code>) to make the result repeatable.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "filter by the number",
     "uwaga": "<code>WHERE nr = 1</code> in the same query → an error: a window function is computed after WHERE."
    },
    {
     "etykieta": "tie without a second key",
     "uwaga": "With only <code>ORDER BY cena DESC</code> two products at 250 get different numbers in a random order; a second key (<code>produkt</code>) fixes it."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "CTE (filter num = 1)"
   ],
   null
  ]
 },
 "metoda-sql-zaawansowane-joiny-okna-7": {
  "_nazwy": {
   "uczen": "student",
   "klasa": "class_name",
   "punkty": "points",
   "wyniki": "scores",
   "miejsce": "place",
   "zapytanie": "query"
  },
  "regula": "RANK() assigns places in a ranking, and with PARTITION BY — separately in each group (e.g. a podium in each class).",
  "sens": "Every row stays, and a column with the place is added. Unlike GROUP BY, nothing collapses — every row stays with its place. This is the basis of \"top N in each group\" questions: the most expensive product in each category, the best salesperson in each region.",
  "na_tabeli": "SELECT *, RANK() OVER (PARTITION BY city ORDER BY amount DESC) AS place FROM sales",
  "opis": "<ul><li><code>RANK() OVER (PARTITION BY group ORDER BY col DESC)</code></li><li>without PARTITION — one ranking</li><li><code>DESC</code> — the highest = 1</li><li>ties: <code>RANK</code> 1, 1, 3</li><li><code>DENSE_RANK</code> 1, 1, 2</li><li><code>ROW_NUMBER</code> 1, 2, 3</li><li>filtering by place only in a CTE / subquery</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "function"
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
     "etykieta": "filter (outside the CTE)",
     "opcje": [
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_o = {'RANK': 'RANK: a tie = the same place, and the next place with a gap (1, 1, 3 — like on a podium).', 'DENSE_RANK': 'DENSE_RANK: a tie = the same place, no gap (1, 1, 2).', 'ROW_NUMBER': 'ROW_NUMBER: each a different number, a tie broken arbitrarily (1, 2, 3).'}['{F}']\nif 'PARTITION' not in zapytanie: _o = '<span class=\"zle\">One ranking for both classes</span> — without PARTITION BY Emil (88 pts) is 3rd in the school, not 1st in his class.'\nelif 'WHERE' in zapytanie and '{F}' != 'ROW_NUMBER': _o = '<span class=\"zle\">\"The best in class 1a\" is two people</span> — Ala and Cyryl have 90 pts each and both are in place 1. If it must be exactly one: ROW_NUMBER with a second key in ORDER BY.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without PARTITION BY",
     "uwaga": "Without <code>PARTITION BY klasa</code> one ranking for everyone is created — Emil drops from 1st to 3rd place."
    },
    {
     "etykieta": "top 1 with a tie",
     "uwaga": "<code>WHERE miejsce = 1</code> with RANK returns two people in class 1a (a tie at 90 pts)."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "GROUP BY (collapses)"
   ],
   null,
   [
    null,
    ".rank() in pandas"
   ]
  ]
 },
 "metoda-sql-zaawansowane-joiny-okna-8": {
  "_nazwy": {
   "produkt": "product",
   "miesiac": "month",
   "kwota": "amount",
   "sprzedaz": "sales",
   "wynik": "result",
   "zapytanie": "query"
  },
  "regula": "LAG reaches for the PREVIOUS row, and LEAD for the NEXT one (in a set order) — e.g. last month's sales next to the current one.",
  "na_tabeli": "SELECT date, amount - LAG(amount) OVER (ORDER BY date) AS change FROM sales",
  "opis": "<ul><li><code>LAG(col) OVER (ORDER BY …)</code> — the previous row (first → NULL)</li><li><code>LEAD</code> — the next one</li><li><code>LAG(col, n, default)</code> — n rows back, a value instead of NULL</li><li><code>PARTITION BY</code> — neighbours only within the same group</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "column",
     "opcje": [
      null,
      null,
      null,
      [
       "100 * (amount - LAG) / LAG"
      ],
      [
       "100.0 * (amount - LAG) / LAG"
      ]
     ]
    },
    {
     "etykieta": "window"
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_o = 'The value from a neighbouring row of the same product; the first (LAG) or last (LEAD) month of a product gets NULL.'\n_b1 = _w[(_w['produkt'] == 'B') & (_w['miesiac'] == '2024-01')]['wynik'].iloc[0]\nif 'PARTITION' not in zapytanie and 'LAG' in zapytanie and pd.notna(_b1): _o = f'<span class=\"zle\">B in January has \"previous\" = {_b1:g}</span> — without PARTITION BY produkt the first month of B reaches into the last month of A. No error, and the change makes no sense.'\nelif 'PARTITION' not in zapytanie and 'LEAD' in zapytanie: _o = '<span class=\"zle\">A in March has \"next\" = 50 (January of B)</span> — without PARTITION BY the neighbour can come from another product.'\nelif zapytanie.count('100 *') and '100.0' not in zapytanie: _o = '<span class=\"zle\">The % changes are integers (−30 instead of −30.77)</span> — SQLite cut off the fraction because it divided integers. Start with <code>100.0 *</code>.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without PARTITION BY",
     "uwaga": "Without <code>PARTITION BY produkt</code> January of product B gets March of product A (90) as its \"previous\"."
    },
    {
     "etykieta": "% with a cut-off fraction",
     "uwaga": "<code>100 * (kwota - LAG) / LAG</code> on integers gives −30 for A in March instead of −30.77."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "strftime (months)"
   ],
   [
    null,
    ".shift in pandas"
   ],
   null
  ]
 },
 "lex-sql-k-daty": {
  "title": "Date functions (SQLite)",
  "intro": "<p>SQLite keeps dates as text <code>YYYY-MM-DD</code>; date functions compute on it.</p>"
 },
 "metoda-sql-tabele-i-daty-3": {
  "_nazwy": {
   "data": "order_date",
   "kwota": "amount",
   "zamowienia": "orders",
   "zapytanie": "query",
   "okres": "period",
   "suma": "total"
  },
  "nazwa": "strftime(format, date)",
  "regula": "strftime pulls a part of a date out as text (year, month, day of the week…) — most often to sum up sales \"by month\".",
  "na_tabeli": "SELECT strftime('%Y-%m', date) AS month, SUM(amount) FROM sales GROUP BY month",
  "opis": "<p><code>'%Y'</code> — year, <code>'%m'</code> — month (01–12), <code>'%d'</code> — day, <code>'%Y-%m'</code> — year-month, <code>'%w'</code> — day of the week (0 = Sunday), <code>'%H'</code> — hour; the date must be in the YYYY-MM-DD format.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "%Y-%m (year-month)"
      ],
      [
       "%m (month)"
      ],
      [
       "%w (weekday, 0 = Sun)"
      ]
     ]
    },
    {
     "etykieta": "filter",
     "opcje": [
      [
       "(none)"
      ]
     ]
    },
    {
     "etykieta": "4th date"
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_o = 'Totals: ' + ', '.join(f'{o}: {s}' for o, s in zip(_w['okres'], _w['suma'])) + '. The result of strftime is always TEXT.'\nif '= 2' in zapytanie and \"= '02'\" not in zapytanie: _o = '<span class=\"zle\">Empty</span> — on the left the text \"02\", on the right the number 2; in SQLite these are never equal. Compare with <code>\\'02\\'</code> or convert: <code>CAST(strftime(\\'%m\\', data) AS INTEGER)</code>.'\nelif _w['okres'].isna().any(): _o = '<span class=\"zle\">The order dated \"20.03.2024\" landed in the None group</span> — strftime understands only YYYY-MM-DD; another format silently gives NULL.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "text vs number",
     "uwaga": "<code>WHERE strftime('%m', data) = 2</code> returns nothing — \"02\" (text) ≠ 2 (number)."
    },
    {
     "etykieta": "wrong date format",
     "uwaga": "The date \"20.03.2024\" → strftime gives NULL; the order lands in the None group."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "LAG (month to month)"
   ],
   [
    null,
    ".dt in pandas"
   ],
   [
    null,
    "date and time"
   ]
  ]
 },
 "metoda-sql-tabele-i-daty-4": {
  "_nazwy": {
   "data": "order_date",
   "kwota": "amount",
   "zamowienia": "orders",
   "zapytanie": "query",
   "dni_temu": "days_ago"
  },
  "nazwa": "julianday(date)",
  "regula": "julianday turns a date into a number of days — the difference of two such numbers is the number of days between the dates (\"how many days ago was the order?\").",
  "na_tabeli": "SELECT date, julianday('now') - julianday(date) AS days_ago FROM sales",
  "opis": "<p><code>julianday('2024-03-31') - julianday(date)</code> — days between dates (with a fraction when there are hours); <code>julianday('now')</code> — now; <code>date(date)</code> — the date alone without the time.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "expression"
    },
    {
     "etykieta": "4th date"
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_o = 'Days: ' + ', '.join(f'{v:g}' if pd.notna(v) else 'None' for v in _w['dni_temu']) + '.'\nif 'julianday' not in zapytanie: _o = '<span class=\"zle\">Only zeros</span> — subtracting dates as text: SQLite takes only the number 2024 from \"2024-03-31\" and subtracts 2024. Dates must first be converted with julianday.'\nelif _w['dni_temu'].isna().any(): _o = '<span class=\"zle\">The last order: None</span> — \"20.03.2024\" is not in the YYYY-MM-DD format, so julianday silently returns NULL.'\nelif (_w['dni_temu'] % 1 != 0).any(): _o = '<span class=\"zle\">10.25 days instead of 11</span> — a date with a time also counts a fraction of a day. Whole days: <code>CAST(… AS INTEGER)</code> or <code>julianday(date(data))</code>.'\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "subtracting text",
     "uwaga": "<code>'2024-03-31' - data</code> gives 0 for every row — it is not a date difference."
    },
    {
     "etykieta": "time in the date",
     "uwaga": "\"2024-03-20 18:00\" → 10.25 days: julianday counts a fraction of a day."
    },
    {
     "etykieta": "wrong format",
     "uwaga": "\"20.03.2024\" → None, with no error."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    ".dt.days in pandas"
   ],
   [
    null,
    "date and time"
   ]
  ]
 },
 "lex-sql-k-wydajnosc": {
  "title": "Query plan and indexes",
  "intro": "<p>How the database runs a query and how to speed it up.</p>"
 },
 "metoda-sql-18-3": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "miasto": "city",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "klawiatura": "keyboard",
   "słuchawki": "headphones",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk",
   "idx_miasto": "idx_city",
   "POZNAŃ": "POZNAN",
   "ań": "an"
  },
  "regula": "EXPLAIN QUERY PLAN shows how the database intends to run a query: go through the whole table (SCAN) or jump straight to the rows through an index (SEARCH).",
  "na_tabeli": "EXPLAIN QUERY PLAN SELECT * FROM customers WHERE city = 'London'",
  "opis": "<p><code>EXPLAIN QUERY PLAN SELECT …</code> — the plan without running the query; the <code>detail</code> column: <code>SCAN table</code> — a full scan, <code>SEARCH … USING INDEX</code> — a jump through an index.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "index",
     "opcje": [
      [
       "CREATE INDEX on city"
      ],
      [
       "(none)"
      ]
     ]
    },
    {
     "etykieta": "condition"
    }
   ],
   "dane": "_w = pd.read_sql_query(zapytanie, conn)\n_d = ' '.join(_w['detail'])\n_o = ('SEARCH — the database jumps through the index straight to the matching rows.' if 'SEARCH' in _d else 'SCAN — the database goes through the whole table row by row (slow with millions of rows).')\nif 'SCAN' in _d and 'idx_miasto' in '''{IX}''' and 'miasto =' not in zapytanie: _o = '<span class=\"zle\">SCAN, although there is an index</span> — ' + ('a function on the column (UPPER) switches the index off.' if 'UPPER' in zapytanie else ('a pattern starting with % gives no starting point in the index.' if '%ań' in zapytanie else 'LIKE in SQLite ignores letter case, but an ordinary index distinguishes it — so it will not use it.'))\n_rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "function on the column",
     "uwaga": "<code>WHERE UPPER(miasto) = …</code> → SCAN despite the index on <code>miasto</code>."
    },
    {
     "etykieta": "LIKE '%…'",
     "uwaga": "<code>LIKE '%ań'</code> (percent at the start) → SCAN."
    },
    {
     "etykieta": "even LIKE 'Po%'",
     "uwaga": "In SQLite <code>LIKE 'Po%'</code> also gives SCAN: LIKE ignores letter case, and the index does not."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "PRIMARY KEY (index)"
   ],
   null
  ]
 },
 "metoda-sql-18-4": {
  "_nazwy": {
   "produkt": "product",
   "cena": "price",
   "miasto": "city",
   "produkty": "products",
   "zapytanie": "query",
   "mysz": "mouse",
   "kabel": "cable",
   "klawiatura": "keyboard",
   "słuchawki": "headphones",
   "Poznań": "Poznan",
   "Kraków": "Krakow",
   "Gdańsk": "Gdansk"
  },
  "nazwa": "CREATE INDEX (speed-up)",
  "regula": "CREATE INDEX builds an index on a column — like the index at the back of a book: the database finds rows without going through the whole table.",
  "na_tabeli": "CREATE INDEX idx_city ON customers (city)",
  "opis": "<ul><li><code>CREATE INDEX name ON table(column)</code></li><li><code>UNIQUE</code> — enforces different values</li><li>helps WHERE, JOIN and ORDER BY columns on large tables</li><li>cost: space and slower inserts</li><li><code>DROP INDEX name</code> — removes it</li></ul><p>A composite index: <code>CREATE INDEX idx ON orders(customer_id, order_date)</code> — it helps conditions on the first column or on both, but not on the second one alone.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "index",
     "opcje": [
      [
       "on city"
      ],
      [
       "on price"
      ],
      [
       "UNIQUE on city"
      ],
      [
       "(none)"
      ]
     ]
    }
   ],
   "dane": "_T = {'UNIQUE constraint': 'a UNIQUE index requires different values, but Poznań appears in the table 3 times — the index was not created.'}\nif _blad:\n    _t = next((v for k, v in _T.items() if k in _blad), _blad.split(': ', 1)[-1])\n    _rys = {'bez_rysunku': True, 'opis': '<span class=\"zle\">' + _blad.split(':')[0].split('.')[-1] + '</span> — ' + _t}\nelse:\n    _d = ' '.join(pd.read_sql_query(zapytanie, conn)['detail'])\n    _o = 'SEARCH through the index — a fast jump to the rows for Poznań.' if 'SEARCH' in _d else 'SCAN — going through the whole table.'\n    if 'cena)' in zapytanie or '(cena)' in '''{IX}''': _o = '<span class=\"zle\">SCAN despite the index</span> — the index is on <code>cena</code>, but you filter by <code>miasto</code>. An index helps only the column it was built on.'\n    _rys = {'bez_rysunku': True, 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "index on another column",
     "uwaga": "An index on <code>cena</code> does not speed up <code>WHERE miasto = …</code> — the plan is still SCAN."
    },
    {
     "etykieta": "UNIQUE with repeats",
     "uwaga": "<code>CREATE UNIQUE INDEX</code> on a column with repeated values → <code>UNIQUE constraint failed</code>."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "JOIN by key"
   ],
   [
    null,
    "how an index works (B-tree)"
   ]
  ]
 }
});
