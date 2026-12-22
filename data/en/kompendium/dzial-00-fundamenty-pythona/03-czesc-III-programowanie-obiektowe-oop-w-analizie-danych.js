// EN — nakładka na data/kompendium/dzial-00-fundamenty-pythona/03-czesc-III-programowanie-obiektowe-oop-w-analizie-danych.js
// Tylko pola po angielsku; null = zostaw polskie (np. kod na przycisku). Kontrola: _dev/narzedzia/en/spojnosc.py
Object.assign(window.EN_NAKLADKI = window.EN_NAKLADKI || {}, {
 "lex-py-klasy": {
  "title": "Classes (OOP)"
 },
 "klasy-obiekty-atrybuty-ref": {
  "title": "Classes, objects, attributes — quick reference",
  "intro": "<p>Short, runnable examples of the basic parts of a class: the definition, the constructor, instance attributes and class attributes.</p>"
 },
 "metoda-klasy-obiekty-atrybuty-ref-1": {
  "_nazwy": {
   "Produkt": "Product"
  },
  "regula": "class creates a new \"template\" (type) of objects; each call Class() makes a separate copy from this template — an object.",
  "sens": "Why in analysis: most of the tools you use are classes — <code>LinearRegression()</code> creates a model object, <code>pd.DataFrame(...)</code> a table object. Each object remembers its own data, e.g. the learned weights.",
  "inne_kody": [
   {
    "opis": "another example — adds: isinstance"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "class body",
     "opcje": [
      null,
      [
       "— (empty)"
      ]
     ]
    }
   ],
   "dane": "_c, _w = '''{C}''', '''{W}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a class must have an indented body — an empty class needs at least <code>pass</code>.'\nelif _w == 'Produkt':\n    _o = 'Without brackets <code>p</code> is just a second name for the CLASS (type <code>type</code>), not a new object. Only <code>Produkt()</code> makes an object.'\nelse:\n    _o = '<code>Produkt()</code> cuts a new object out of the \"mould\". p and q come from the same class, but they are two separate objects (<code>p is q</code> → False).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without brackets",
     "uwaga": "<code>p = Produkt</code> does not create an object — <code>type(p)</code> is <code>type</code>, that is the class itself."
    },
    {
     "etykieta": "empty class",
     "uwaga": "A class without a body → IndentationError: expected an indented block. A placeholder: <code>pass</code>."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "method"
   ],
   [
    null,
    "class"
   ],
   [
    null,
    "model.fit (a model object)"
   ]
  ]
 },
 "metoda-klasy-obiekty-atrybuty-ref-2": {
  "_nazwy": {
   "Produkt": "Product",
   "nazwa": "name",
   "cena": "price",
   "Zeszyt": "Notebook"
  },
  "regula": "__init__ is the \"starting instruction\" that runs by itself when an object is created; self is the object being created, on which you store data (self.name = …).",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "first parameter",
     "opcje": [
      null,
      [
       "— (none)"
      ]
     ]
    },
    {
     "etykieta": "storing"
    },
    {
     "etykieta": "creating"
    }
   ],
   "dane": "_p, _z, _w = '''{PAR}''', '''{ZAP}''', '''{W}'''\nif _blad:\n    if 'AttributeError' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>nazwa = nazwa</code> without <code>self.</code> is an ordinary variable in __init__ — it disappears when it ends, the object does not have it.'\n    elif 'missing' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the arguments from <code>Produkt(…)</code> go to the parameters of __init__ — <code>cena</code> is missing.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'Python passes the object being created as the first argument by itself — without <code>self</code> in def there is one argument too many.'\nelse:\n    _o = '__init__ ran by itself at <code>Produkt(…)</code>; <code>self.nazwa = …</code> stored the data ON this object.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "no self",
     "uwaga": "<code>def __init__(nazwa, cena)</code> → TypeError: <code>Produkt.__init__()</code> takes 2 positional arguments but 3 were given."
    },
    {
     "etykieta": "name without self.",
     "uwaga": "<code>nazwa = nazwa</code> stores nothing on the object → AttributeError: <code>'Produkt'</code> object has no attribute <code>'nazwa'</code>."
    },
    {
     "etykieta": "missing argument",
     "uwaga": "<code>Produkt(\"Zeszyt\")</code> → TypeError … missing 1 required positional argument: <code>'cena'</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "instance attribute"
   ],
   [
    null,
    "class attribute"
   ],
   [
    null,
    "default parameter"
   ],
   null
  ],
  "sens": "Thanks to it every object has a full set of data from the start, e.g. a product always has a name and a price. Without it you would add the fields by hand after creating the object."
 },
 "metoda-klasy-obiekty-atrybuty-ref-3": {
  "_nazwy": {
   "Prostokat": "Rectangle",
   "pole": "area"
  },
  "nazwa": "instance attribute",
  "regula": "An instance attribute (self.x) is data belonging to one particular object — each object has its own, independent value.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "new a"
    },
    {
     "etykieta": "storing"
    }
   ],
   "dane": "_n, _a = '''{NAZ}''', {A}\n_kol = list(dict.fromkeys(list(vars(r1)) + list(vars(r2))))\n_df = pd.DataFrame([[vars(o).get(k, '—') for k in _kol] for o in (r1, r2)], index=['r1', 'r2'], columns=_kol)\nif _n == 'r1.A':\n    _o = 'The typo <code>r1.A</code> raises no error — it creates a NEW attribute A, and <code>r1.a</code> stays old.'\nelif _a != 3:\n    _o = f'Only <code>r1.a</code> changed — <code>r2</code> has its own a. But <code>r1.pole</code> is still 12: computed ONCE in __init__, it does not recompute by itself.'\nelse:\n    _o = 'r1 and r2 have separate \"notebooks\" of attributes (vars) — changing one does not touch the other.'\n_rys = {'tabele': [_tab(_df, tytul='vars(r1), vars(r2)')], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "the area does not recompute",
     "uwaga": "After <code>r1.a = 10</code> the area is still 12 — an attribute is a remembered number, not a formula. Compute dependent values in a method."
    },
    {
     "etykieta": "a typo creates an attribute",
     "uwaga": "<code>r1.A = 10</code> (a capital letter) silently adds a new attribute — no error, <code>r1.a</code> unchanged."
    }
   ]
  },
  "dalej": [
   [
    null,
    "class attribute"
   ],
   null,
   [
    null,
    "method (computing on demand)"
   ]
  ],
  "sens": "Keep in it what makes objects differ: a customer's name, a product's price, the sides of a rectangle. sklearn models do the same, e.g. <code>model.coef_</code> appears after <code>fit</code>."
 },
 "metoda-klasy-obiekty-atrybuty-ref-4": {
  "_nazwy": {
   "Konto": "Account",
   "licznik": "counter",
   "historia": "history",
   "wlasciciel": "owner",
   "Ala": "Alice",
   "wpłata": "deposit"
  },
  "nazwa": "class attribute",
  "regula": "A class attribute is single and shared by all objects of the class — like a notice board in the corridor that everyone sees.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "counter +1 via"
    },
    {
     "etykieta": "history",
     "opcje": [
      [
       "own (self.historia = [])"
      ],
      [
       "shared from the class"
      ]
     ]
    }
   ],
   "dane": "_l, _h = '''{L}''', '''{H}'''\nif _h == 'pass':\n    _o = 'The list is a CLASS attribute — shared by all accounts: Alice\\'s deposit appeared in Bob\\'s history. Create \"own\" lists in __init__: <code>self.historia = []</code>.'\nelif _l.startswith('self'):\n    _o = '<code>self.licznik += 1</code> creates its own copy in EACH object (0 + 1) — the shared <code>Konto.licznik</code> stays 0. Change a shared value through the class name.'\nelse:\n    _o = 'There is one <code>Konto.licznik</code>: after two accounts = 2, and the objects read it (<code>a.licznik</code>, <code>b.licznik</code>). The history of each account — separate.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "self.counter += 1",
     "uwaga": "Through <code>self</code> each object gets its own copy of the counter: <code>Konto.licznik</code> = 0, <code>a.licznik</code> = 1, <code>b.licznik</code> = 1."
    },
    {
     "etykieta": "shared list",
     "uwaga": "<code>historia = []</code> in the class body is ONE for everyone — <code>b.historia</code> shows Alice's deposit."
    }
   ]
  },
  "dalej": [
   [
    null,
    "instance attribute"
   ],
   [
    null,
    "a list as a default parameter"
   ],
   null
  ],
  "sens": "Use it for things shared by all: a counter of objects, a tax rate, a company name. Always store the data of a single object through <code>self</code>."
 },
 "metody-dziedziczenie-ref": {
  "title": "Methods and inheritance — quick reference",
  "intro": "<p>Runnable examples of object behaviour and of reusing code through inheritance and <code>super()</code>.</p>"
 },
 "metoda-metody-dziedziczenie-ref-1": {
  "_nazwy": {
   "Licznik": "Counter",
   "wartosc": "value",
   "zwieksz": "increase",
   "ile": "amount"
  },
  "nazwa": "method",
  "regula": "A method is a function written in a class — an action that the object can perform on its own data (through self).",
  "sens": "In sklearn <code>fit</code> and <code>predict</code> are exactly methods: <code>model.fit(X, y)</code> changes the data of the model itself — it remembers the learned weights.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "call"
    },
    {
     "etykieta": "parameters",
     "opcje": [
      null,
      [
       "amount=1 (no self)"
      ]
     ]
    },
    {
     "etykieta": "change"
    }
   ],
   "dane": "_s, _z, _w = '''{S}''', '''{Z}''', '''{W}'''\nif _blad:\n    if 'UnboundLocal' in _blad or \"'wartosc'\" in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a bare <code>wartosc</code> is a local variable of the method — the object data is under <code>self.wartosc</code>.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'a method gets the object as the first argument (self) — without <code>self</code> in def there is no way to reach the object data.'\nelif _w == 'c.zwieksz':\n    _o = 'Without brackets the method does NOT run — it is only a \"pointer\" to it. The counter stays 0.'\nelif _w.startswith('Licznik.'):\n    _o = '<code>Licznik.zwieksz(c, 5)</code> = <code>c.zwieksz(5)</code> — this is what Python really does: it puts the object in as self.'\nelse:\n    _o = f'<code>{_w}</code> → the method changes the data of ITS object through <code>self.wartosc</code>; the value after the call: {c.wartosc}.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without brackets",
     "uwaga": "<code>c.zwieksz</code> does not call the method — the value stays 0, with no error at all."
    },
    {
     "etykieta": "no self",
     "uwaga": "<code>def zwieksz(ile=1)</code>: the object goes into <code>ile</code>, and <code>self</code> does not exist → an error."
    },
    {
     "etykieta": "value without self.",
     "uwaga": "<code>wartosc += ile</code> → UnboundLocalError — the method looks for a local variable, not for the object data."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "def (an ordinary function)"
   ],
   null,
   [
    null,
    "model.predict (a model method)"
   ]
  ]
 },
 "metoda-metody-dziedziczenie-ref-2": {
  "_nazwy": {
   "Zwierze": "Animal",
   "jedz": "eat",
   "Pies": "Dog",
   "szczekaj": "bark",
   "Je": "Eats",
   "Hau": "Woof"
  },
  "nazwa": "inheritance  class B(A)",
  "regula": "class Child(Base) creates a class that \"inherits\" all the methods and attributes of the base class and can add its own.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "call"
    },
    {
     "opcje": [
      null,
      [
       "— (no parent)"
      ]
     ]
    }
   ],
   "dane": "_b, _w = '''{BAZ}''', '''{W}'''\nif _blad:\n    if 'Zwierze' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'inheritance works only DOWNWARDS — the parent (Zwierze) does not know the methods of the child.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>class Pies:</code> without brackets inherits nothing — it has no <code>jedz</code>.'\nelif _w.startswith('Pies().jedz'):\n    _o = '<code>jedz</code> is not written in the class Pies — the dog inherited it from Zwierze.'\nelse:\n    _o = 'The class\\'s own method (or the parent\\'s, called on the parent) — works normally.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "the parent does not know the child",
     "uwaga": "<code>Zwierze().szczekaj()</code> → AttributeError: <code>'Zwierze'</code> object has no attribute <code>'szczekaj'</code>."
    },
    {
     "etykieta": "missing (Animal)",
     "uwaga": "Without a parent in brackets the dog has no <code>jedz</code> → AttributeError."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "overriding a method"
   ],
   [
    null,
    "composition (\"has\")"
   ],
   null
  ],
  "sens": "Use it when a new class is a variety of an old one, e.g. a detailed report is still a report. You write the shared code once, in the base class."
 },
 "metoda-metody-dziedziczenie-ref-3": {
  "_nazwy": {
   "Zwierze": "Animal",
   "Pies": "Dog",
   "waga": "weight",
   "rasa": "breed"
  },
  "regula": "super() lets a child class call a method of the parent — most often super().__init__(…), so that the parent sets \"its\" attributes.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "first line",
     "opcje": [
      null,
      null,
      [
       "— (no super)"
      ]
     ]
    }
   ],
   "dane": "_s = '''{S}'''\nif _blad:\n    if 'missing' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>super().__init__()</code> must be given what the parent\\'s __init__ needs — here <code>waga</code>.'\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the own __init__ in Pies REPLACED the parent\\'s __init__ — without <code>super().__init__(waga)</code> nobody stored <code>self.waga</code>. The breed is there, the weight is not.'\nelse:\n    _o = '<code>super().__init__(waga)</code> ran the parent\\'s __init__ (it stored the weight), then Pies added its breed.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without super()",
     "uwaga": "The own __init__ replaces the parent's — <code>p.rasa</code> works, but <code>p.waga</code> → AttributeError: <code>'Pies'</code> object has no attribute <code>'waga'</code>."
    },
    {
     "etykieta": "super() without an argument",
     "uwaga": "<code>super().__init__()</code> → TypeError … missing 1 required positional argument: <code>'waga'</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "inheritance"
   ],
   [
    null,
    "overriding"
   ],
   null
  ],
  "sens": "Use it when a derived class has its own <code>__init__</code> and you want to keep what the parent sets up. You will see it in every custom PyTorch model: <code>super().__init__()</code>."
 },
 "metoda-metody-dziedziczenie-ref-4": {
  "_nazwy": {
   "Raport": "Report",
   "generuj": "generate",
   "RaportSzczegolowy": "DetailedReport",
   "genruj": "genrate",
   "raport": "report",
   "podstawowy": "basic",
   "szczegółowy": "detailed",
   "szczegóły": "details"
  },
  "nazwa": "overriding a method (override)",
  "regula": "Overriding is writing a method in a child class with the same name as in the parent — objects of the child class use the new version.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "name in the child"
    },
    {
     "etykieta": "parameters"
    },
    {
     "etykieta": "returns",
     "opcje": [
      [
       "own version"
      ],
      [
       "parent + extra"
      ]
     ]
    }
   ],
   "dane": "_n, _p, _r = '''{NAZ}''', '''{P}''', '''{R}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the overridden method has different parameters than in the parent — code that calls <code>generuj()</code> the old way stops working. Keep the same parameters.'\nelif _n != 'generuj':\n    _o = 'A typo (<code>genruj</code>) creates a NEW method — <code>generuj()</code> is still the parent\\'s version. No error, a wrong result.'\nelif _r.startswith('super'):\n    _o = '<code>super().generuj()</code> takes the parent\\'s result and extends it — instead of writing everything again.'\nelse:\n    _o = 'The same name in the child covered the parent\\'s version — a RaportSzczegolowy object uses its own, Raport — its own.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "a typo in the name",
     "uwaga": "<code>def genruj</code> does not override <code>generuj</code> — the child silently returns <code>\"raport podstawowy\"</code>."
    },
    {
     "etykieta": "different parameters",
     "uwaga": "<code>def generuj(self, format)</code> → the call <code>generuj()</code> gives TypeError … missing 1 required positional argument: 'format'."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "inheritance"
   ]
  ],
  "sens": "Use it when a variety of a class should do the same job differently. The rest of the program still calls the same method and need not know which version it deals with."
 },
 "metoda-metody-dziedziczenie-ref-5": {
  "_nazwy": {
   "transformuj": "transform_data",
   "Normalizator": "Normalizer",
   "dane": "data",
   "Zaimplementuj": "Implement",
   "w": "in_your",
   "klasie": "own",
   "potomnej": "subclass"
  },
  "regula": "raise NotImplementedError in a parent method means \"there should be code here, but each child class must write it by itself\".",
  "sens": "This is how libraries are built: the base class sets the method names, and each concrete class (a scaler, a model) fills them in its own way.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "object"
    },
    {
     "etykieta": "name in the child"
    },
    {
     "etykieta": "data"
    }
   ],
   "dane": "_k, _n, _d = '''{K}''', '''{NAZ}''', '''{D}'''\nif _blad:\n    if 'NotImplemented' in _blad:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + ('a typo in the name of the child method — the PARENT version was called, which only raises an error.' if _n != 'transformuj' else 'the base class only DECLARES the method — the child must write a working version.')\n    else:\n        _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'all values equal → max − min = 0 and division by zero. Min–max normalisation needs a guard for a constant column.'\nelse:\n    _o = 'The child wrote its own <code>transformuj</code> — it works; the parent only set the common \"face\" (the method name).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "calling the parent",
     "uwaga": "<code>Transformer().transformuj(…)</code> → NotImplementedError. The object itself can be created — the error comes only at the call."
    },
    {
     "etykieta": "a typo in the child",
     "uwaga": "<code>def transform</code> instead of <code>transformuj</code> → the parent version is called → NotImplementedError."
    },
    {
     "etykieta": "constant column",
     "uwaga": "<code>[5, 5, 5]</code>: max − min = 0 → ZeroDivisionError. Real scalers (e.g. MinMaxScaler) handle it."
    }
   ]
  },
  "dalej": [
   [
    null,
    "overriding"
   ],
   null,
   null,
   null
  ]
 },
 "metody-specjalne-i-kompozycja-ref": {
  "title": "Composition and special methods — quick reference",
  "intro": "<p>Apart from inheritance, classes can be combined through <strong>composition</strong> (a class \"has\" objects of other classes as attributes) and enriched with <strong>special methods</strong> such as <code>__str__</code>, which control the behaviour of built-in operations (e.g. <code>print</code>). In Data Science, ML pipelines are built exactly from components through composition.</p>"
 },
 "metoda-metody-specjalne-i-kompozycja-ref-1": {
  "_nazwy": {
   "Klient": "Customer",
   "imie": "name",
   "wydatki": "spending",
   "zł": "PLN"
  },
  "regula": "__str__ decides how an object looks in print() — instead of <…object at 0x…> it shows a readable description.",
  "sterowanie": {
   "kontrolki": [
    {
     "opcje": [
      [
       "returns text"
      ],
      [
       "returns a number"
      ],
      [
       "— (none)"
      ]
     ]
    },
    {
     "etykieta": "print"
    }
   ],
   "dane": "_s, _w = '''{STR}''', '''{W}'''\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + '<code>__str__</code> must return TEXT — convert a number: <code>return str(…)</code> or an f-string.'\nelif not _s:\n    _o = 'Without __str__ print shows only the class name and the address in memory (&lt;…Klient object at 0x…&gt;).'\nelif _w == '[k]':\n    _o = 'A list of objects uses <code>__repr__</code>, not <code>__str__</code> — that is why despite __str__ you see &lt;… object at 0x…&gt;. Add __repr__ too or print the objects one by one.'\nelse:\n    _o = 'print(k) and str(k) silently call <code>k.__str__()</code> — you see a readable description.'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "without __str__",
     "uwaga": "The default printout of an object is <code>&lt;…Klient object at 0x…&gt;</code> — it tells you nothing."
    },
    {
     "etykieta": "returns a number",
     "uwaga": "<code>return sum(…)</code> → TypeError: __str__ returned non-string (type int)."
    },
    {
     "etykieta": "an object in a list",
     "uwaga": "<code>print([k])</code> uses <code>__repr__</code> — despite __str__ you see the address in memory."
    }
   ]
  },
  "dalej": [
   [
    null,
    "method"
   ],
   null,
   null
  ],
  "sens": "Add it when you print objects often, e.g. when hunting bugs or in a report. One line of description then tells you which customer or product it is."
 },
 "metoda-metody-specjalne-i-kompozycja-ref-2": {
  "_nazwy": {
   "Silnik": "Engine",
   "moc": "power",
   "Samochod": "Car",
   "silnik": "engine",
   "KM": "HP"
  },
  "nazwa": "composition (the \"has\" relation)",
  "regula": "Composition is building an object from other objects kept in attributes (the \"has\" relation) — a car HAS an engine and hands part of the work over to it.",
  "sens": "This is how Pipeline works in sklearn: it is made of steps (a scaler, a model) and hands the work over to them one after another.",
  "inne_kody": [
   {
    "opis": "another example — adds: jedz"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "engine a",
     "opcje": [
      [
       "new Engine(75)"
      ],
      [
       "shared s"
      ]
     ]
    },
    {
     "etykieta": "engine b",
     "opcje": [
      [
       "new Engine(75)"
      ],
      [
       "shared s"
      ],
      [
       "the number 75"
      ]
     ]
    },
    {
     "etykieta": "new power of a"
    }
   ],
   "dane": "_s1, _s2, _m = '''{S1}''', '''{S2}''', {M}\nif _blad:\n    _o = '<span class=\"zle\">' + (_blad or '').split(':')[0] + '</span> — ' + 'the car got a NUMBER instead of an Engine object — <code>75.moc</code> does not exist. A component must be able to do what is required of it.'\nelif _s1 == 's' and _s2 == 's':\n    _o = f'Both cars hold THE SAME engine object — changing the power in a also changed b ({_m} HP). An attribute stores the object, not a copy.'\nelse:\n    _o = f'Each car HAS its own engine — changing the power in a ({_m} HP) does not touch b. The car only hands the work over to the engine (<code>self.silnik.moc</code>).'\n_rys = {'opis': _o}",
   "pulapki": [
    {
     "etykieta": "shared engine",
     "uwaga": "The same object given to two owners is shared — tuning up the engine of a \"tunes up\" b as well."
    },
    {
     "etykieta": "a number instead of an object",
     "uwaga": "<code>Samochod(75)</code> → at <code>opis()</code> AttributeError: 'int' object has no attribute <code>'moc'</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "inheritance (\"is\")"
   ],
   null,
   null,
   [
    null,
    "instance attribute"
   ]
  ]
 }
});
