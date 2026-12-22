// 🧱 KLOCKARNIA — Przewodnik, tematy 10–11: „class jak model” (most do sklearn: fit zapamiętuje, predict oddaje).
// Format: js/klockarnia-tresc.js (nagłówek). Temat 11 importuje sklearn (silnik dociąga pakiet: zapewnijPakietyDlaKodu).
(function () {
  'use strict';
  const K = window.KLOCKARNIA; if (!K) return;
  const ma = (out, ...t) => t.every(x => out.includes(x));
  const model = (nazwa, pole, X, y, fit, predict) => ['class', { nazwa, param: '' }, {
    init: [['przypisz', { nazwa: 'self.' + pole, wyr: 'None' }]],
    metody: [['def', { nazwa: 'fit', param: X + ', ' + y }, { cialo: [['przypisz', { nazwa: 'self.' + pole, wyr: fit }]] }],
             ['def', { nazwa: 'predict', param: X }, { cialo: [['return', { wyr: predict }]] }]] }];

  K.dodajTemat({ id: 'class-model',
    pl: { tyt: 'class jak model: fit się uczy, predict przewiduje',
      tekst: 'Prawdziwe modele ML to klasy. <b>fit</b> uczy się z danych, czyli <b>zapisuje coś w polu</b> obiektu. <b>predict</b> używa tego pola i <b>oddaje</b> przewidywania. Nasz najprostszy model zapamiętuje średnią temperaturę.',
      kl: [model('SredniaModel', 'srednia', 'X', 'y', 'sum(y) / len(y)', '[self.srednia] * len(X)'),
           ['przypisz', { nazwa: 'model', wyr: 'SredniaModel()' }],
           ['wywolaj', { wyr: 'model.fit([[1], [2], [3]], [20, 22, 24])' }],
           ['print', { wyr: '"jutro i pojutrze:", model.predict([[4], [5]])' }]],
      pyt: 'Co pokaże print?', opcje: ['[22.0, 22.0]', '[24, 26]', 'błąd — model nic nie wie'], dobra: 0,
      wyj: 'W 👣 zobacz: <b>fit</b> zapisuje 22.0 w polu <code>model.srednia</code> (fioletowa ramka w „Pamięci programu”). <b>predict</b> nic nie liczy od nowa — bierze to pole i oddaje je dla każdego dnia. Tak samo działa każdy model: nauka zostaje w obiekcie.',
      zad: 'Zmień <code>predict</code>, żeby pytał o <b>trzy</b> dni: <code>[[4], [5], [6]]</code>.', czy: out => ma(out, '[22.0, 22.0, 22.0]'),
      dobrze: 'Model nauczył się raz, a przewiduje dla dowolnej liczby dni. Nauka = pole obiektu ustawione przez <b>fit</b>.',
      rozw: [model('SredniaModel', 'srednia', 'X', 'y', 'sum(y) / len(y)', '[self.srednia] * len(X)'),
             ['przypisz', { nazwa: 'model', wyr: 'SredniaModel()' }],
             ['wywolaj', { wyr: 'model.fit([[1], [2], [3]], [20, 22, 24])' }],
             ['print', { wyr: '"jutro i pojutrze:", model.predict([[4], [5], [6]])' }]] },
    en: { tyt: 'a class as a model: fit learns, predict predicts',
      tekst: 'Real ML models are classes. <b>fit</b> learns from data, that is, it <b>stores something in a field</b> of the object. <b>predict</b> uses that field and <b>returns</b> predictions. Our simplest model remembers the average temperature.',
      kl: [model('MeanModel', 'mean', 'X', 'y', 'sum(y) / len(y)', '[self.mean] * len(X)'),
           ['przypisz', { nazwa: 'model', wyr: 'MeanModel()' }],
           ['wywolaj', { wyr: 'model.fit([[1], [2], [3]], [20, 22, 24])' }],
           ['print', { wyr: '"next two days:", model.predict([[4], [5]])' }]],
      pyt: 'What will print show?', opcje: ['[22.0, 22.0]', '[24, 26]', 'an error — the model knows nothing'], dobra: 0,
      wyj: 'In 👣 watch: <b>fit</b> stores 22.0 in the field <code>model.mean</code> (the purple box in “Program memory”). <b>predict</b> computes nothing new — it takes that field and returns it for each day. Every model works like this: what it learned stays in the object.',
      zad: 'Change <code>predict</code> so that it asks about <b>three</b> days: <code>[[4], [5], [6]]</code>.', czy: out => ma(out, '[22.0, 22.0, 22.0]'),
      dobrze: 'The model learned once and predicts for any number of days. Learning = a field of the object set by <b>fit</b>.',
      rozw: [model('MeanModel', 'mean', 'X', 'y', 'sum(y) / len(y)', '[self.mean] * len(X)'),
             ['przypisz', { nazwa: 'model', wyr: 'MeanModel()' }],
             ['wywolaj', { wyr: 'model.fit([[1], [2], [3]], [20, 22, 24])' }],
             ['print', { wyr: '"next two days:", model.predict([[4], [5], [6]])' }]] } });

  const dwa = (nazwa, pole, mojP, skP, y) => [model(nazwa, pole, 'X', 'y', 'sum(y) / len(y)', '[self.' + pole + '] * len(X)'),
    ['przypisz', { nazwa: 'X', wyr: '[[1], [2], [3]]' }], ['przypisz', { nazwa: 'y', wyr: y }],
    ['przypisz', { nazwa: 'moj', wyr: nazwa + '()' }], ['wywolaj', { wyr: 'moj.fit(X, y)' }],
    ['print', { wyr: '"' + mojP + ':", moj.predict([[4], [5]])' }],
    ['wywolaj', { wyr: 'from sklearn.dummy import DummyRegressor' }],
    ['przypisz', { nazwa: 'sk', wyr: 'DummyRegressor()' }], ['wywolaj', { wyr: 'sk.fit(X, y)' }],
    ['print', { wyr: '"sklearn:", sk.predict([[4], [5]])' }]];
  K.dodajTemat({ id: 'class-sklearn',
    pl: { tyt: 'to samo robi sklearn',
      tekst: 'Nasza klasa z poprzedniego tematu ma te same nazwy metod co modele <b>sklearn</b>: <code>fit(X, y)</code> i <code>predict(X)</code>. Obok niej prawdziwy model ze sklearn — <code>DummyRegressor</code>, który też przewiduje średnią.',
      kl: dwa('SredniaModel', 'srednia', 'mój', 'sklearn', '[20, 22, 24]'),
      pyt: 'Czy model ze sklearn przewidzi to samo co nasz?', opcje: ['tak, też 22', 'nie, coś innego', 'błąd — inny format danych'], dobra: 0,
      wyj: 'Oba pokazują 22 — sklearn wypisuje <code>[22. 22.]</code>, bo oddaje tablicę NumPy. Ten sam schemat ma <code>LinearRegression</code> czy las losowy: obiekt → <b>fit</b> zapisuje naukę w polach → <b>predict</b> z nich korzysta. W sklearn takie pola mają na końcu <code>_</code>, np. <code>constant_</code>.',
      zad: 'Zmień dane <code>y</code> na <code>[10, 20, 60]</code>. Oba modele mają pokazać <b>30</b>.', czy: out => ma(out, '[30.0, 30.0]', '[30. 30.]'),
      dobrze: 'Zmieniły się dane, a oba modele nauczyły się tego samego. Teraz wiesz, co dzieje się w środku <code>model.fit(X, y)</code>.',
      rozw: dwa('SredniaModel', 'srednia', 'mój', 'sklearn', '[10, 20, 60]') },
    en: { tyt: 'sklearn does the same',
      tekst: 'Our class from the previous topic has the same method names as <b>sklearn</b> models: <code>fit(X, y)</code> and <code>predict(X)</code>. Next to it is a real sklearn model — <code>DummyRegressor</code>, which also predicts the average.',
      kl: dwa('MeanModel', 'mean', 'mine', 'sklearn', '[20, 22, 24]'),
      pyt: 'Will the sklearn model predict the same as ours?', opcje: ['yes, also 22', 'no, something else', 'an error — a different data format'], dobra: 0,
      wyj: 'Both show 22 — sklearn prints <code>[22. 22.]</code> because it returns a NumPy array. <code>LinearRegression</code> or a random forest follow the same pattern: an object → <b>fit</b> stores what it learned in fields → <b>predict</b> uses them. In sklearn such fields end with <code>_</code>, e.g. <code>constant_</code>.',
      zad: 'Change the data <code>y</code> to <code>[10, 20, 60]</code>. Both models must show <b>30</b>.', czy: out => ma(out, '[30.0, 30.0]', '[30. 30.]'),
      dobrze: 'The data changed and both models learned the same thing. Now you know what happens inside <code>model.fit(X, y)</code>.',
      rozw: dwa('MeanModel', 'mean', 'mine', 'sklearn', '[10, 20, 60]') } });
})();
