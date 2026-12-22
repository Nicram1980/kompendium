// 🧱 KLOCKARNIA — rejestr treści (18.12.2026). Silnik: js/lab-klockarnia.js, wygląd: css/klockarnia.css.
// Treść tematów Przewodnika jest w osobnych plikach (każdy agent / partia — swój plik):
//   js/klockarnia-def.js   → tematy 1–5 (def)        js/klockarnia-class.js → tematy 6–9 (class) + Wyzwania
//   js/klockarnia-model.js → tematy 10–11 (class jak model → sklearn)   js/klockarnia-podpowiedzi.js → 💡 podpowiedzi (K.PODP)
// Ten plik: kolejność i nazwy 9 tematów (SLOTY), projekty Warsztatu (swobodny stół) i funkcja rejestrująca.
//
// FORMAT KLOCKÓW (deklaratywny, osobno PL i EN — nazwy w kodzie po angielsku w wersji EN):
//   ['def', { nazwa, param }, { cialo: [...] }]          ['return', { wyr }]
//   ['class', { nazwa, param }, { init: [...], metody: [ ['def', …], … ] }]   (def w „metody” dostaje self sam)
//   ['for', { zmienna, po }, { cialo }]   ['while', { war }, { cialo }]   ['if', { war }, { tak, nie }]  (jedno if w „nie” = elif)
//   ['przypisz', { nazwa, wyr }]   ['zmien', { nazwa, op: '+=', wyr }]   ['print', { wyr }]   ['wywolaj', { wyr }]
// TEMAT: { id, pl: {…}, en: {…} }, gdzie każdy język ma:
//   tyt, tekst (HTML), kl (klocki), pyt, opcje [..], dobra (indeks), wyj (HTML, wyjaśnienie po odpowiedzi),
//   zad (HTML, „Twoja kolej”), czy(out) → true, gdy zadanie zrobione (out = tekst z „Efekt”), dobrze (HTML, pochwała).
//   Zasada: kod startowy NIE spełnia czy(); zdania ≤ 30 słów; pytanie PRZED uruchomieniem; jeden pomysł na temat.
//   startBlad: true — gdy kod startowy CELOWO kończy się błędem (np. temat „pamięć funkcji znika” → NameError); wtedy
//   wyj tłumaczy błąd, a ramka błędu pokazuje podpowiedź. Bez tego pola kod startowy musi działać bez błędu.
//   rozw (klocki) — przykładowe rozwiązanie „Twojej kolei” (tylko do testu: _dev/narzedzia/testy/klockarnia/przegladarka.py sprawdza czy(rozw) = true).
// WYZWANIE: { id, pl: { n, cel (HTML), oczek (dokładny tekst „Efekt” po trim), kl (klocki rozsypane płasko), rozw (ułożone — do testu) }, en: {…} }
(function () {
  'use strict';
  const K = window.KLOCKARNIA = window.KLOCKARNIA || { tematy: {}, wyzwania: [], projekty: [] };
  K.dodajTemat = t => { K.tematy[t.id] = t; };
  K.dodajWyzwanie = w => { if (!K.wyzwania.some(x => x.id === w.id)) K.wyzwania.push(w); };

  // 11 tematów Przewodnika — kolejność = kolejność nauki. Temat bez treści w rejestrze = wyszarzony „wkrótce”.
  K.SLOTY = [
    { id: 'def-przepis', pl: 'def — przepis', en: 'def — a recipe' },
    { id: 'def-parametr', pl: 'parametr', en: 'parameter' },
    { id: 'def-return', pl: 'return czy print', en: 'return or print' },
    { id: 'def-dane', pl: 'jeden przepis, różne dane', en: 'one recipe, different data' },
    { id: 'def-pamiec', pl: 'pamięć funkcji znika', en: 'function memory disappears' },
    { id: 'class-foremka', pl: 'class — foremka', en: 'class — a cookie cutter' },
    { id: 'class-self', pl: 'self', en: 'self' },
    { id: 'class-zmienia', pl: 'metoda zmienia pole', en: 'a method changes a field' },
    { id: 'class-oddaje', pl: 'metoda oddaje wynik', en: 'a method returns a result' },
    { id: 'class-model', pl: 'class jak model: fit i predict', en: 'a class as a model: fit and predict' },   // js/klockarnia-model.js
    { id: 'class-sklearn', pl: 'to samo robi sklearn', en: 'sklearn does the same' },
  ];

  // Hasła, w których pojawia się przycisk „🧱 Ułóż w Klockarni” → temat Przewodnika (przycisk rysuje js/zywe-wzory.js → K.przycisk,
  // klik obsługuje js/laboratorium.js: .lab-otworz-kl → otworzLaboratorium('klockarnia', temat)). Ten plik ładuje się PRZED zywe-wzory.js.
  K.HASLA = {
    'metoda-definiowanie-funkcji-i-parametry-domyslne-1': 'def-przepis', 'pojecie-funkcja': 'def-przepis', 'lex-py-funkcje': 'def-przepis',
    'pojecie-argument': 'def-parametr',
    'metoda-definiowanie-funkcji-i-parametry-domyslne-3': 'def-return',
    'metoda-klasy-obiekty-atrybuty-ref-1': 'class-foremka', 'pojecie-klasa': 'class-foremka', 'pojecie-obiekt': 'class-foremka', 'lex-py-klasy': 'class-foremka',
    'metoda-klasy-obiekty-atrybuty-ref-3': 'class-foremka', 'pojecie-atrybut': 'class-foremka',
    'metoda-klasy-obiekty-atrybuty-ref-2': 'class-self',
    'pojecie-metoda-obiektu': 'class-zmienia',
    'metoda-metody-dziedziczenie-ref-1': 'class-oddaje',
  };
  K.przycisk = c => {
    const t = c && K.HASLA[c.id], i = t ? K.SLOTY.findIndex(s => s.id === t) : -1; if (i < 0) return '';
    const en = !!(window.JEZYK && window.JEZYK.en), e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    return '<div class="lab-zw-wejscie"><button type="button" class="lab-otworz-kl" data-kl-temat="' + t + '">' + (en ? '🧱 Build it from blocks' : '🧱 Ułóż w Klockarni') + '</button>'
      + '<span>' + (en ? 'Block builder — topic ' : 'Klockarnia — temat ') + (i + 1) + ': ' + e(K.SLOTY[i][en ? 'en' : 'pl']) + (en ? ' (question → run → step by step → your turn)' : ' (pytanie → uruchom → krok po kroku → Twoja kolej)') + '</span></div>';
  };

  // Warsztat (swobodny stół): gotowe projekty do rozbierania i zmieniania
  K.projekty = [
    { id: 'pusty',
      pl: { n: 'Pusty stół', cel: 'Pusty stół — ułóż coś swojego. Zacznij od klocka <b>def</b> albo <b>class</b>, potem <b>użyj</b> go klockiem z dołu palety.', kl: [] },
      en: { n: 'Empty table', cel: 'Empty table — build something of your own. Start with a <b>def</b> or <b>class</b> block, then <b>use</b> it with a block from the bottom of the palette.', kl: [] } },
    { id: 'srednia',
      pl: { n: 'def srednia', cel: '<b>def srednia</b>: funkcja dostaje listę ocen (<b>co wchodzi</b>), w środku pętlą liczy sumę, oddaje średnią (<b>co wychodzi</b>).',
        kl: [['def', { nazwa: 'srednia', param: 'liczby' }, { cialo: [
              ['przypisz', { nazwa: 'suma', wyr: '0' }],
              ['for', { zmienna: 'x', po: 'liczby' }, { cialo: [['zmien', { nazwa: 'suma', op: '+=', wyr: 'x' }]] }],
              ['return', { wyr: 'suma / len(liczby)' }]] }],
            ['przypisz', { nazwa: 'oceny', wyr: '[4, 5, 3, 6]' }],
            ['przypisz', { nazwa: 'wynik', wyr: 'srednia(oceny)' }],
            ['print', { wyr: '"Średnia:", wynik' }]] },
      en: { n: 'def average', cel: '<b>def average</b>: the function gets a list of grades (<b>what goes in</b>), adds them up in a loop and returns the average (<b>what comes out</b>).',
        kl: [['def', { nazwa: 'average', param: 'numbers' }, { cialo: [
              ['przypisz', { nazwa: 'total', wyr: '0' }],
              ['for', { zmienna: 'x', po: 'numbers' }, { cialo: [['zmien', { nazwa: 'total', op: '+=', wyr: 'x' }]] }],
              ['return', { wyr: 'total / len(numbers)' }]] }],
            ['przypisz', { nazwa: 'grades', wyr: '[4, 5, 3, 6]' }],
            ['przypisz', { nazwa: 'result', wyr: 'average(grades)' }],
            ['print', { wyr: '"Average:", result' }]] } },
    { id: 'temperatura',
      pl: { n: 'def + if', cel: '<b>def ocen_temperature</b>: wchodzą stopnie, w środku <b>if</b> wybiera opis, wychodzi tekst. Ten sam przepis użyty trzy razy.',
        kl: [['def', { nazwa: 'ocen_temperature', param: 'stopnie' }, { cialo: [
              ['if', { war: 'stopnie < 18' }, { tak: [['przypisz', { nazwa: 'opis', wyr: '"zimno"' }]],
                nie: [['if', { war: 'stopnie <= 24' }, { tak: [['przypisz', { nazwa: 'opis', wyr: '"w sam raz"' }]], nie: [['przypisz', { nazwa: 'opis', wyr: '"gorąco"' }]] }]] }],
              ['return', { wyr: 'opis' }]] }],
            ['for', { zmienna: 't', po: '[15, 21, 30]' }, { cialo: [['print', { wyr: 't, "°C →", ocen_temperature(t)' }]] }]] },
      en: { n: 'def + if', cel: '<b>def rate_temperature</b>: degrees go in, an <b>if</b> inside picks a label, text comes out. The same recipe used three times.',
        kl: [['def', { nazwa: 'rate_temperature', param: 'degrees' }, { cialo: [
              ['if', { war: 'degrees < 18' }, { tak: [['przypisz', { nazwa: 'label', wyr: '"cold"' }]],
                nie: [['if', { war: 'degrees <= 24' }, { tak: [['przypisz', { nazwa: 'label', wyr: '"just right"' }]], nie: [['przypisz', { nazwa: 'label', wyr: '"hot"' }]] }]] }],
              ['return', { wyr: 'label' }]] }],
            ['for', { zmienna: 't', po: '[15, 21, 30]' }, { cialo: [['print', { wyr: 't, "°C →", rate_temperature(t)' }]] }]] } },
    { id: 'termometr',
      pl: { n: 'class Termometr', cel: '<b>class Termometr</b>: obiekt <b>pamięta</b> stopnie i <b>umie</b> się ogrzać i przeliczyć na °F.',
        kl: [['class', { nazwa: 'Termometr', param: 'stopnie' }, {
              init: [['przypisz', { nazwa: 'self.stopnie', wyr: 'stopnie' }]],
              metody: [['def', { nazwa: 'ogrzej', param: 'o_ile' }, { cialo: [['zmien', { nazwa: 'self.stopnie', op: '+=', wyr: 'o_ile' }]] }],
                       ['def', { nazwa: 'na_fahrenheita', param: '' }, { cialo: [['return', { wyr: 'self.stopnie * 9 / 5 + 32' }]] }]] }],
            ['przypisz', { nazwa: 't', wyr: 'Termometr(20)' }],
            ['wywolaj', { wyr: 't.ogrzej(5)' }],
            ['print', { wyr: 't.stopnie, "°C"' }],
            ['print', { wyr: 't.na_fahrenheita(), "°F"' }]] },
      en: { n: 'class Thermometer', cel: '<b>class Thermometer</b>: the object <b>remembers</b> degrees and <b>can</b> warm up and convert to °F.',
        kl: [['class', { nazwa: 'Thermometer', param: 'degrees' }, {
              init: [['przypisz', { nazwa: 'self.degrees', wyr: 'degrees' }]],
              metody: [['def', { nazwa: 'warm_up', param: 'by' }, { cialo: [['zmien', { nazwa: 'self.degrees', op: '+=', wyr: 'by' }]] }],
                       ['def', { nazwa: 'to_fahrenheit', param: '' }, { cialo: [['return', { wyr: 'self.degrees * 9 / 5 + 32' }]] }]] }],
            ['przypisz', { nazwa: 't', wyr: 'Thermometer(20)' }],
            ['wywolaj', { wyr: 't.warm_up(5)' }],
            ['print', { wyr: 't.degrees, "°C"' }],
            ['print', { wyr: 't.to_fahrenheit(), "°F"' }]] } },
  ];
})();
