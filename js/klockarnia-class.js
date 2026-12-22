// 🧱 KLOCKARNIA — Przewodnik, tematy 6–9 (class) + wyzwania z class. Format: js/klockarnia-tresc.js (nagłówek). Silnik: js/lab-klockarnia.js.
(function () {
  'use strict';
  const K = window.KLOCKARNIA; if (!K) return;
  const ma = (out, ...t) => t.every(x => out.includes(x));

  K.dodajTemat({ id: 'class-foremka',
    pl: { tyt: 'class to foremka, obiekty to ciastka',
      tekst: '<b>class Termometr</b> to foremka. Mówi, co każdy termometr <b>pamięta</b> (<code>self.stopnie</code>) i co <b>umie</b> (<code>ogrzej</code>). Z jednej foremki robimy dwa obiekty: <code>kuchnia</code> i <code>salon</code>. Ogrzewamy tylko kuchnię.',
      kl: [['class', { nazwa: 'Termometr', param: 'stopnie' }, {
             init: [['przypisz', { nazwa: 'self.stopnie', wyr: 'stopnie' }]],
             metody: [['def', { nazwa: 'ogrzej', param: 'o_ile' }, { cialo: [['zmien', { nazwa: 'self.stopnie', op: '+=', wyr: 'o_ile' }]] }]] }],
           ['przypisz', { nazwa: 'kuchnia', wyr: 'Termometr(20)' }], ['przypisz', { nazwa: 'salon', wyr: 'Termometr(18)' }],
           ['wywolaj', { wyr: 'kuchnia.ogrzej(5)' }],
           ['print', { wyr: '"kuchnia:", kuchnia.stopnie' }], ['print', { wyr: '"salon:", salon.stopnie' }]],
      pyt: 'Ile stopni pokaże salon?', opcje: ['18', '23', '25'], dobra: 0,
      wyj: 'Każdy obiekt ma <b>własną pamięć</b>. <code>kuchnia.ogrzej(5)</code> zmienia tylko kuchnię — salon dalej ma 18. W „Pamięci programu” widać dwa osobne obiekty z tej samej foremki.',
      zad: 'Ogrzej <b>salon</b> tak, żeby pokazywał <b>20</b>. Kuchnia ma zostać 25.', czy: out => ma(out, 'kuchnia: 25', 'salon: 20'),
      dobrze: 'Ta sama metoda <code>ogrzej</code>, inny obiekt przed kropką — i zmienia się tylko ten obiekt.',
      rozw: [['class', { nazwa: 'Termometr', param: 'stopnie' }, {
             init: [['przypisz', { nazwa: 'self.stopnie', wyr: 'stopnie' }]],
             metody: [['def', { nazwa: 'ogrzej', param: 'o_ile' }, { cialo: [['zmien', { nazwa: 'self.stopnie', op: '+=', wyr: 'o_ile' }]] }]] }],
           ['przypisz', { nazwa: 'kuchnia', wyr: 'Termometr(20)' }], ['przypisz', { nazwa: 'salon', wyr: 'Termometr(18)' }],
           ['wywolaj', { wyr: 'kuchnia.ogrzej(5)' }], ['wywolaj', { wyr: 'salon.ogrzej(2)' }],
           ['print', { wyr: '"kuchnia:", kuchnia.stopnie' }], ['print', { wyr: '"salon:", salon.stopnie' }]] },
    en: { tyt: 'a class is a cookie cutter, objects are cookies',
      tekst: '<b>class Thermometer</b> is a cookie cutter. It says what every thermometer <b>remembers</b> (<code>self.degrees</code>) and what it <b>can do</b> (<code>warm_up</code>). From one cutter we make two objects: <code>kitchen</code> and <code>living_room</code>. We warm up only the kitchen.',
      kl: [['class', { nazwa: 'Thermometer', param: 'degrees' }, {
             init: [['przypisz', { nazwa: 'self.degrees', wyr: 'degrees' }]],
             metody: [['def', { nazwa: 'warm_up', param: 'by' }, { cialo: [['zmien', { nazwa: 'self.degrees', op: '+=', wyr: 'by' }]] }]] }],
           ['przypisz', { nazwa: 'kitchen', wyr: 'Thermometer(20)' }], ['przypisz', { nazwa: 'living_room', wyr: 'Thermometer(18)' }],
           ['wywolaj', { wyr: 'kitchen.warm_up(5)' }],
           ['print', { wyr: '"kitchen:", kitchen.degrees' }], ['print', { wyr: '"living room:", living_room.degrees' }]],
      pyt: 'How many degrees will the living room show?', opcje: ['18', '23', '25'], dobra: 0,
      wyj: 'Every object has <b>its own memory</b>. <code>kitchen.warm_up(5)</code> changes only the kitchen — the living room still has 18. In “Program memory” you see two separate objects from the same cutter.',
      zad: 'Warm up the <b>living room</b> so that it shows <b>20</b>. The kitchen must stay at 25.', czy: out => ma(out, 'kitchen: 25', 'living room: 20'),
      dobrze: 'The same <code>warm_up</code> method, a different object before the dot — and only that object changes.',
      rozw: [['class', { nazwa: 'Thermometer', param: 'degrees' }, {
             init: [['przypisz', { nazwa: 'self.degrees', wyr: 'degrees' }]],
             metody: [['def', { nazwa: 'warm_up', param: 'by' }, { cialo: [['zmien', { nazwa: 'self.degrees', op: '+=', wyr: 'by' }]] }]] }],
           ['przypisz', { nazwa: 'kitchen', wyr: 'Thermometer(20)' }], ['przypisz', { nazwa: 'living_room', wyr: 'Thermometer(18)' }],
           ['wywolaj', { wyr: 'kitchen.warm_up(5)' }], ['wywolaj', { wyr: 'living_room.warm_up(2)' }],
           ['print', { wyr: '"kitchen:", kitchen.degrees' }], ['print', { wyr: '"living room:", living_room.degrees' }]] } });

  // ── 7. self ──
  const druzyna = (kl, gol, a, b) => [['class', { nazwa: kl, param: '' }, {
      init: [['przypisz', { nazwa: 'self.' + gol[0], wyr: '0' }]],
      metody: [['def', { nazwa: gol[1], param: '' }, { cialo: [['zmien', { nazwa: 'self.' + gol[0], op: '+=', wyr: '1' }]] }]] }],
    ['przypisz', { nazwa: a, wyr: kl + '()' }], ['przypisz', { nazwa: b, wyr: kl + '()' }]];
  const selfPl = (...uzycia) => druzyna('Druzyna', ['gole', 'gol'], 'czerwoni', 'niebiescy').concat(uzycia.map(x => ['wywolaj', { wyr: x + '.gol()' }]),
    [['print', { wyr: '"czerwoni:", czerwoni.gole' }], ['print', { wyr: '"niebiescy:", niebiescy.gole' }]]);
  const selfEn = (...uzycia) => druzyna('Team', ['goals', 'goal'], 'reds', 'blues').concat(uzycia.map(x => ['wywolaj', { wyr: x + '.goal()' }]),
    [['print', { wyr: '"reds:", reds.goals' }], ['print', { wyr: '"blues:", blues.goals' }]]);
  K.dodajTemat({ id: 'class-self',
    pl: { tyt: 'self to „ten obiekt przed kropką”',
      tekst: 'Metoda <code>gol</code> jest jedna dla wszystkich drużyn. Skąd wie, której drużynie dodać gola? Z <b>self</b>. Gdy piszesz <code>czerwoni.gol()</code>, Python sam wkłada <code>czerwoni</code> do <code>self</code>.',
      kl: selfPl('czerwoni', 'czerwoni', 'niebiescy'),
      pyt: 'Gdy działa <code>czerwoni.gol()</code>, czym jest <code>self</code> w środku metody?', opcje: ['obiektem czerwoni', 'obiektem niebiescy', 'obiema drużynami naraz', 'klasą Druzyna'], dobra: 0,
      wyj: '<b>self</b> to obiekt, który stoi <b>przed kropką</b>. Kliknij 👣: w pamięci metody <code>gol()</code> stoi <code>self</code> — fioletowa ramka z tymi samymi golami co u czerwonych. Dlatego <code>self.gole += 1</code> zmienia tylko czerwonych.',
      zad: 'Niech <b>niebiescy</b> mają <b>3</b> gole. Czerwoni zostają z 2.', czy: out => ma(out, 'czerwoni: 2', 'niebiescy: 3'),
      dobrze: 'Ta sama metoda, inny obiekt przed kropką — więc inny <b>self</b> i inne pole się zmienia.',
      rozw: selfPl('czerwoni', 'czerwoni', 'niebiescy', 'niebiescy', 'niebiescy') },
    en: { tyt: 'self is “the object before the dot”',
      tekst: 'The <code>goal</code> method is one for all teams. How does it know which team gets the goal? From <b>self</b>. When you write <code>reds.goal()</code>, Python puts <code>reds</code> into <code>self</code> for you.',
      kl: selfEn('reds', 'reds', 'blues'),
      pyt: 'While <code>reds.goal()</code> runs, what is <code>self</code> inside the method?', opcje: ['the reds object', 'the blues object', 'both teams at once', 'the Team class'], dobra: 0,
      wyj: '<b>self</b> is the object that stands <b>before the dot</b>. Click 👣: in the memory of <code>goal()</code> you see <code>self</code> — a purple box with the same goals as the reds. That is why <code>self.goals += 1</code> changes only the reds.',
      zad: 'Give the <b>blues</b> <b>3</b> goals. The reds stay at 2.', czy: out => ma(out, 'reds: 2', 'blues: 3'),
      dobrze: 'The same method, a different object before the dot — so a different <b>self</b>, and a different field changes.',
      rozw: selfEn('reds', 'reds', 'blues', 'blues', 'blues') } });

  // ── 8. metoda zmienia pole ──
  const plecak = (kl, pole, met, par, ob, rzeczy, napisy) => [['class', { nazwa: kl, param: '' }, {
      init: [['przypisz', { nazwa: 'self.' + pole, wyr: '[]' }]],
      metody: [['def', { nazwa: met, param: par }, { cialo: [['wywolaj', { wyr: 'self.' + pole + '.append(' + par + ')' }]] }]] }],
    ['przypisz', { nazwa: ob, wyr: kl + '()' }],
    ['przypisz', { nazwa: napisy[2], wyr: ob + '.' + met + '("' + rzeczy[0] + '")' }]]
    .concat(rzeczy.slice(1).map(r => ['wywolaj', { wyr: ob + '.' + met + '("' + r + '")' }]),
      [['print', { wyr: '"' + napisy[0] + '", ' + ob + '.' + pole }], ['print', { wyr: '"' + napisy[1] + '", ' + napisy[2] }]]);
  const plPl = (...r) => plecak('Plecak', 'rzeczy', 'spakuj', 'rzecz', 'p', r, ['w plecaku:', 'spakuj oddaje:', 'wynik']);
  const plEn = (...r) => plecak('Backpack', 'items', 'pack', 'item', 'b', r, ['in the backpack:', 'pack returns:', 'result']);
  K.dodajTemat({ id: 'class-zmienia',
    pl: { tyt: 'metoda zmienia pole i nic nie oddaje',
      tekst: 'Plecak <b>pamięta</b> listę rzeczy (<code>self.rzeczy</code>). Metoda <code>spakuj</code> dokłada rzecz do tej listy. Nie ma w niej <b>return</b> — jej praca to zmiana pola, a nie oddanie wyniku.',
      kl: plPl('woda', 'kanapka'),
      pyt: 'Co pokaże druga linia: <code>spakuj oddaje: …</code>?', opcje: ['woda', "['woda']", 'None'], dobra: 2,
      wyj: 'Metoda bez <b>return</b> oddaje <b>None</b>, czyli „nic”. Kliknij 👣: przy wyjściu z <code>spakuj()</code> widać „oddaje None”. Ale w „Pamięci programu” lista w ramce plecaka rośnie po każdym spakowaniu.',
      zad: 'Spakuj jeszcze <b>"jabłko"</b>. Ma się pojawić w plecaku.', czy: out => ma(out, "'jabłko'"),
      dobrze: 'Wywołanie <code>p.spakuj(…)</code> zmieniło pole obiektu. Wynik jest w <code>p.rzeczy</code>, nie w tym, co metoda oddała.',
      rozw: plPl('woda', 'kanapka', 'jabłko') },
    en: { tyt: 'a method changes a field and returns nothing',
      tekst: 'The backpack <b>remembers</b> a list of items (<code>self.items</code>). The <code>pack</code> method adds an item to that list. It has no <b>return</b> — its job is to change the field, not to give back a result.',
      kl: plEn('water', 'sandwich'),
      pyt: 'What will the second line show: <code>pack returns: …</code>?', opcje: ['water', "['water']", 'None'], dobra: 2,
      wyj: 'A method without <b>return</b> gives back <b>None</b>, which means “nothing”. Click 👣: when <code>pack()</code> ends you see “hands back None”. But in “Program memory” the list in the backpack box grows after each packing.',
      zad: 'Pack one more thing: <b>"apple"</b>. It must show up in the backpack.', czy: out => ma(out, "'apple'"),
      dobrze: 'Calling <code>b.pack(…)</code> changed the object field. The result is in <code>b.items</code>, not in what the method gave back.',
      rozw: plEn('water', 'sandwich', 'apple') } });

  // ── 9. metoda oddaje wynik ──
  const prost = (kl, sz, wy, met, ob, napisy) => [['class', { nazwa: kl, param: sz + ', ' + wy }, {
      init: [['przypisz', { nazwa: 'self.' + sz, wyr: sz }], ['przypisz', { nazwa: 'self.' + wy, wyr: wy }]],
      metody: [['def', { nazwa: met, param: '' }, { cialo: [['return', { wyr: 'self.' + sz + ' * self.' + wy }]] }]] }],
    ['przypisz', { nazwa: ob, wyr: kl + '(4, 3)' }],
    ['print', { wyr: '"' + napisy[0] + '", ' + ob + '.' + met + '()' }]];
  const prPl = prost('Prostokat', 'szer', 'wys', 'pole', 'boisko', ['pole:']);
  const prEn = prost('Rectangle', 'width', 'height', 'area', 'pitch', ['area:']);
  K.dodajTemat({ id: 'class-oddaje',
    pl: { tyt: 'metoda oddaje wynik przez return',
      tekst: 'Prostokąt <b>pamięta</b> szerokość i wysokość. Metoda <code>pole</code> liczy z nich pole i <b>oddaje</b> je przez <b>return</b>. Wynik możemy wypisać albo użyć dalej.',
      kl: prPl,
      pyt: 'Boisko ma 4 na 3. Co pokaże „Efekt”?', opcje: ['pole: 7', 'pole: 12', 'pole: None'], dobra: 1,
      wyj: '<code>self.szer * self.wys</code> to 4 · 3 = 12. Kliknij 👣: metoda bierze liczby z pól w fioletowej ramce boiska, a na końcu widać „oddaje 12”. Ta liczba trafia tam, gdzie stało <code>boisko.pole()</code>.',
      zad: 'Dopisz <b>print</b>, który pokaże pole <b>dwóch</b> takich boisk: <code>dwa boiska: 24</code>.', czy: out => ma(out, 'dwa boiska: 24'),
      dobrze: 'Dzięki <b>return</b> wynik metody to zwykła liczba — można ją pomnożyć, zapisać albo wypisać.',
      rozw: prPl.concat([['print', { wyr: '"dwa boiska:", boisko.pole() * 2' }]]) },
    en: { tyt: 'a method returns a result',
      tekst: 'A rectangle <b>remembers</b> its width and height. The <code>area</code> method computes the area from them and <b>gives it back</b> with <b>return</b>. We can print the result or use it further.',
      kl: prEn,
      pyt: 'The pitch is 4 by 3. What will “Output” show?', opcje: ['area: 7', 'area: 12', 'area: None'], dobra: 1,
      wyj: '<code>self.width * self.height</code> is 4 · 3 = 12. Click 👣: the method takes the numbers from the fields in the purple pitch box, and at the end you see “returns 12”. That number goes where <code>pitch.area()</code> stood.',
      zad: 'Add a <b>print</b> that shows the area of <b>two</b> such pitches: <code>two pitches: 24</code>.', czy: out => ma(out, 'two pitches: 24'),
      dobrze: 'Thanks to <b>return</b> the method result is a plain number — you can multiply it, store it or print it.',
      rozw: prEn.concat([['print', { wyr: '"two pitches:", pitch.area() * 2' }]]) } });

  // ── Wyzwania z class ──
  K.dodajWyzwanie({ id: 'w-kubek',
    pl: { n: 'kubek', oczek: 'zostało: 150', cel: '🧩 <b>Ułóż klocki tak, żeby w „Efekt” pojawiło się <code>zostało: 150</code>.</b> Pole <code>self.woda</code> włóż do „co obiekt pamięta”, a <b>def</b> do „co obiekt umie”.',
      kl: [['wywolaj', { wyr: 'k.wypij(100)' }], ['zmien', { nazwa: 'self.woda', op: '-=', wyr: 'ile' }], ['class', { nazwa: 'Kubek', param: 'woda' }],
           ['print', { wyr: '"zostało:", k.woda' }], ['def', { nazwa: 'wypij', param: 'ile' }], ['przypisz', { nazwa: 'k', wyr: 'Kubek(250)' }],
           ['przypisz', { nazwa: 'self.woda', wyr: 'woda' }]],
      rozw: [['class', { nazwa: 'Kubek', param: 'woda' }, { init: [['przypisz', { nazwa: 'self.woda', wyr: 'woda' }]],
             metody: [['def', { nazwa: 'wypij', param: 'ile' }, { cialo: [['zmien', { nazwa: 'self.woda', op: '-=', wyr: 'ile' }]] }]] }],
             ['przypisz', { nazwa: 'k', wyr: 'Kubek(250)' }], ['wywolaj', { wyr: 'k.wypij(100)' }], ['print', { wyr: '"zostało:", k.woda' }]] },
    en: { n: 'cup', oczek: 'left: 150', cel: '🧩 <b>Arrange the blocks so that <code>left: 150</code> appears in “Output”.</b> Put the field <code>self.water</code> into “what the object remembers”, and the <b>def</b> into “what the object can do”.',
      kl: [['wywolaj', { wyr: 'c.drink(100)' }], ['zmien', { nazwa: 'self.water', op: '-=', wyr: 'amount' }], ['class', { nazwa: 'Cup', param: 'water' }],
           ['print', { wyr: '"left:", c.water' }], ['def', { nazwa: 'drink', param: 'amount' }], ['przypisz', { nazwa: 'c', wyr: 'Cup(250)' }],
           ['przypisz', { nazwa: 'self.water', wyr: 'water' }]],
      rozw: [['class', { nazwa: 'Cup', param: 'water' }, { init: [['przypisz', { nazwa: 'self.water', wyr: 'water' }]],
             metody: [['def', { nazwa: 'drink', param: 'amount' }, { cialo: [['zmien', { nazwa: 'self.water', op: '-=', wyr: 'amount' }]] }]] }],
             ['przypisz', { nazwa: 'c', wyr: 'Cup(250)' }], ['wywolaj', { wyr: 'c.drink(100)' }], ['print', { wyr: '"left:", c.water' }]] } });

  K.dodajWyzwanie({ id: 'w-prostokat',
    pl: { n: 'prostokąt', oczek: 'pole: 12', cel: '🧩 <b>Ułóż klocki tak, żeby w „Efekt” pojawiło się <code>pole: 12</code>.</b> Obiekt ma pamiętać dwa pola, a metoda <code>pole</code> ma <b>oddać</b> wynik.',
      kl: [['return', { wyr: 'self.szer * self.wys' }], ['przypisz', { nazwa: 'self.wys', wyr: 'wys' }], ['print', { wyr: '"pole:", s.pole()' }],
           ['class', { nazwa: 'Prostokat', param: 'szer, wys' }], ['przypisz', { nazwa: 's', wyr: 'Prostokat(3, 4)' }],
           ['def', { nazwa: 'pole', param: '' }], ['przypisz', { nazwa: 'self.szer', wyr: 'szer' }]],
      rozw: [['class', { nazwa: 'Prostokat', param: 'szer, wys' }, { init: [['przypisz', { nazwa: 'self.szer', wyr: 'szer' }], ['przypisz', { nazwa: 'self.wys', wyr: 'wys' }]],
             metody: [['def', { nazwa: 'pole', param: '' }, { cialo: [['return', { wyr: 'self.szer * self.wys' }]] }]] }],
             ['przypisz', { nazwa: 's', wyr: 'Prostokat(3, 4)' }], ['print', { wyr: '"pole:", s.pole()' }]] },
    en: { n: 'rectangle', oczek: 'area: 12', cel: '🧩 <b>Arrange the blocks so that <code>area: 12</code> appears in “Output”.</b> The object must remember two fields, and the <code>area</code> method must <b>give back</b> the result.',
      kl: [['return', { wyr: 'self.width * self.height' }], ['przypisz', { nazwa: 'self.height', wyr: 'height' }], ['print', { wyr: '"area:", r.area()' }],
           ['class', { nazwa: 'Rectangle', param: 'width, height' }], ['przypisz', { nazwa: 'r', wyr: 'Rectangle(3, 4)' }],
           ['def', { nazwa: 'area', param: '' }], ['przypisz', { nazwa: 'self.width', wyr: 'width' }]],
      rozw: [['class', { nazwa: 'Rectangle', param: 'width, height' }, { init: [['przypisz', { nazwa: 'self.width', wyr: 'width' }], ['przypisz', { nazwa: 'self.height', wyr: 'height' }]],
             metody: [['def', { nazwa: 'area', param: '' }, { cialo: [['return', { wyr: 'self.width * self.height' }]] }]] }],
             ['przypisz', { nazwa: 'r', wyr: 'Rectangle(3, 4)' }], ['print', { wyr: '"area:", r.area()' }]] } });

  K.dodajWyzwanie({ id: 'w-plecak',
    pl: { n: 'plecak', oczek: "['mapa', 'latarka']\nrzeczy: 2", cel: '🧩 <b>Ułóż klocki tak, żeby „Efekt” pokazał listę <code>[\'mapa\', \'latarka\']</code>, a pod nią <code>rzeczy: 2</code>.</b> Pusta lista na start idzie do „co obiekt pamięta”.',
      kl: [['print', { wyr: 'p.rzeczy' }], ['def', { nazwa: 'spakuj', param: 'rzecz' }], ['wywolaj', { wyr: 'p.spakuj("latarka")' }],
           ['przypisz', { nazwa: 'self.rzeczy', wyr: '[]' }], ['class', { nazwa: 'Plecak', param: '' }], ['print', { wyr: '"rzeczy:", len(p.rzeczy)' }],
           ['wywolaj', { wyr: 'self.rzeczy.append(rzecz)' }], ['przypisz', { nazwa: 'p', wyr: 'Plecak()' }], ['wywolaj', { wyr: 'p.spakuj("mapa")' }]],
      rozw: [['class', { nazwa: 'Plecak', param: '' }, { init: [['przypisz', { nazwa: 'self.rzeczy', wyr: '[]' }]],
             metody: [['def', { nazwa: 'spakuj', param: 'rzecz' }, { cialo: [['wywolaj', { wyr: 'self.rzeczy.append(rzecz)' }]] }]] }],
             ['przypisz', { nazwa: 'p', wyr: 'Plecak()' }], ['wywolaj', { wyr: 'p.spakuj("mapa")' }], ['wywolaj', { wyr: 'p.spakuj("latarka")' }],
             ['print', { wyr: 'p.rzeczy' }], ['print', { wyr: '"rzeczy:", len(p.rzeczy)' }]] },
    en: { n: 'backpack', oczek: "['map', 'torch']\nitems: 2", cel: '🧩 <b>Arrange the blocks so that “Output” shows the list <code>[\'map\', \'torch\']</code> and under it <code>items: 2</code>.</b> The empty starting list goes into “what the object remembers”.',
      kl: [['print', { wyr: 'b.items' }], ['def', { nazwa: 'pack', param: 'item' }], ['wywolaj', { wyr: 'b.pack("torch")' }],
           ['przypisz', { nazwa: 'self.items', wyr: '[]' }], ['class', { nazwa: 'Backpack', param: '' }], ['print', { wyr: '"items:", len(b.items)' }],
           ['wywolaj', { wyr: 'self.items.append(item)' }], ['przypisz', { nazwa: 'b', wyr: 'Backpack()' }], ['wywolaj', { wyr: 'b.pack("map")' }]],
      rozw: [['class', { nazwa: 'Backpack', param: '' }, { init: [['przypisz', { nazwa: 'self.items', wyr: '[]' }]],
             metody: [['def', { nazwa: 'pack', param: 'item' }, { cialo: [['wywolaj', { wyr: 'self.items.append(item)' }]] }]] }],
             ['przypisz', { nazwa: 'b', wyr: 'Backpack()' }], ['wywolaj', { wyr: 'b.pack("map")' }], ['wywolaj', { wyr: 'b.pack("torch")' }],
             ['print', { wyr: 'b.items' }], ['print', { wyr: '"items:", len(b.items)' }]] } });
})();
