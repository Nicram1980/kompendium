// Laboratorium → „🧱 Klockarnia” (18.12.2026; makieta zaakceptowana: _dev/makiety/klockarnia.html).
// Cel: zrozumieć, jak się buduje def i class (co wchodzi, co wychodzi, co w środku). Prosta matematyka.
// Trzy zakładki:
//   📘 Przewodnik — 9 tematów, jeden pomysł na temat: pytanie „co wyjdzie?” PRZED uruchomieniem → ▶ / 👣 → „✋ Twoja kolej”.
//   🔨 Warsztat — swobodny stół z gotowymi projektami.     🧩 Wyzwania — rozsypane klocki do ułożenia (cel = tekst w „Efekt”).
// Klocki → kod Pythona na żywo (w jedną stronę). ▶ liczy PRAWDZIWY Python (Pyodide, pyodideReadyPromise z js/python-runtime.js);
// 👣 = sys.settrace: linijka, klocek, pamięć funkcji (znika po return), co funkcja oddaje, obiekty z polami.
// Treść: window.KLOCKARNIA (js/klockarnia-tresc.js + klockarnia-def.js + klockarnia-class.js). EN: napisy przez _L, treść ma pola pl/en.
// Wejście: window.LabKlockarnia.widok(kontener), .ustaw(arg) (arg = id tematu / 'warsztat/<projekt>' / 'wyzwania/<id>').
// Hash: #laboratorium/klockarnia[/<id tematu>]. Test: window.LabKlockarnia.test.
(function () {
  'use strict';
  const EN = !!(window.JEZYK && window.JEZYK.en);
  const _L = (pl, en) => EN ? en : pl;
  const J = EN ? 'en' : 'pl';
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const TRESC = () => window.KLOCKARNIA || { tematy: {}, wyzwania: [], projekty: [], SLOTY: [] };

  // ───────── RODZAJE KLOCKÓW ─────────
  const TYPY = {
    def:      { et: _L('def — funkcja', 'def — function'), grupa: _L('Funkcje i klasy', 'Functions and classes'), f: { nazwa: _L('policz', 'compute'), param: 'x' }, s: ['cialo'],
                opis: _L('<b>def</b> to przepis z nazwą. W nawiasie to, <b>co wchodzi</b> (parametry). W środku kroki. Na końcu <b>return</b> oddaje wynik.',
                         '<b>def</b> is a recipe with a name. In brackets: <b>what goes in</b> (parameters). Inside: the steps. At the end <b>return</b> hands back the result.') },
    return:   { et: _L('return — oddaj wynik', 'return — hand back'), grupa: _L('Funkcje i klasy', 'Functions and classes'), f: { wyr: 'x' }, s: [],
                opis: _L('<b>return</b> kończy funkcję i oddaje wynik — to, <b>co wychodzi</b>. Działa tylko w środku <b>def</b>.',
                         '<b>return</b> ends the function and hands back the result — <b>what comes out</b>. It works only inside <b>def</b>.') },
    class:    { et: _L('class — klasa', 'class'), grupa: _L('Funkcje i klasy', 'Functions and classes'), f: { nazwa: _L('Rzecz', 'Thing'), param: _L('wartosc', 'value') }, s: ['init', 'metody'],
                opis: _L('<b>class</b> to przepis na obiekt. Mówi, <b>co obiekt pamięta</b> (pola <code>self.…</code>) i <b>co umie</b> (metody, czyli funkcje w środku klasy).',
                         '<b>class</b> is a recipe for an object. It says <b>what the object remembers</b> (<code>self.…</code> fields) and <b>what it can do</b> (methods — functions inside the class).') },
    for:      { et: _L('for — powtórz dla każdego', 'for — repeat for each'), grupa: _L('Pętle i warunki', 'Loops and conditions'), f: { zmienna: 'x', po: _L('lista', 'items') }, s: ['cialo'],
                opis: _L('<b>for</b> bierze po kolei każdy element i dla każdego robi kroki ze środka.', '<b>for</b> takes each element in turn and runs the steps inside for each one.') },
    while:    { et: _L('while — powtarzaj, dopóki', 'while — repeat while'), grupa: _L('Pętle i warunki', 'Loops and conditions'), f: { war: 'x < 10' }, s: ['cialo'],
                opis: _L('<b>while</b> powtarza kroki, dopóki warunek jest prawdziwy. Coś w środku musi go kiedyś zmienić.', '<b>while</b> repeats the steps as long as the condition is true. Something inside must change it at some point.') },
    if:       { et: _L('if / else — jeśli', 'if / else'), grupa: _L('Pętle i warunki', 'Loops and conditions'), f: { war: 'x > 0' }, s: ['tak', 'nie'],
                opis: _L('<b>if</b> sprawdza warunek. Prawda — robi kroki z „tak”. Fałsz — z „inaczej” (może zostać puste).', '<b>if</b> checks a condition. True — it runs the “yes” steps. False — the “else” steps (may stay empty).') },
    przypisz: { et: _L('zmienna = …', 'variable = …'), grupa: _L('Dane', 'Data'), f: { nazwa: _L('wynik', 'result'), wyr: '0' }, s: [],
                opis: _L('Zapisuje wartość pod nazwą. W klasie <code>self.nazwa = …</code> to coś, co <b>obiekt pamięta</b>.', 'Stores a value under a name. In a class <code>self.name = …</code> is something <b>the object remembers</b>.') },
    zmien:    { et: _L('zmienna += …', 'variable += …'), grupa: _L('Dane', 'Data'), f: { nazwa: _L('suma', 'total'), op: '+=', wyr: 'x' }, s: [],
                opis: _L('Zmienia to, co już jest pod nazwą: <code>+=</code> dodaje, <code>-=</code> odejmuje, <code>*=</code> mnoży.', 'Changes what is already stored under a name: <code>+=</code> adds, <code>-=</code> subtracts, <code>*=</code> multiplies.') },
    print:    { et: _L('print — wypisz', 'print'), grupa: _L('Dane', 'Data'), f: { wyr: _L('wynik', 'result') }, s: [],
                opis: _L('<b>print</b> pokazuje wartość w okienku „Efekt”. Kilka rzeczy — po przecinku.', '<b>print</b> shows a value in the “Output” box. Several things — separated by commas.') },
    wywolaj:  { et: _L('użyj — wywołaj', 'use — call'), grupa: _L('Dane', 'Data'), f: { wyr: _L('policz(5)', 'compute(5)') }, s: [],
                opis: _L('Uruchamia funkcję albo metodę obiektu, np. <code>t.ogrzej(5)</code>. Dopiero tu przepis z <b>def</b> naprawdę coś robi.', 'Runs a function or an object’s method, e.g. <code>t.warm_up(5)</code>. Only here does the <b>def</b> recipe really do something.') },
  };
  const PODPISY = { cialo: _L('w środku:', 'inside:'), tak: _L('tak →', 'yes →'), nie: _L('inaczej →', 'else →'),
    init: _L('co obiekt pamięta — def __init__:', 'what the object remembers — def __init__:'), metody: _L('co obiekt umie — metody:', 'what the object can do — methods:') };
  const PUSTE = { cialo: _L('wrzuć tu kroki', 'drop steps here'), tak: _L('kroki, gdy prawda', 'steps when true'), nie: _L('(puste = nic nie rób)', '(empty = do nothing)'),
    init: _L('np. self.stopnie = stopnie', 'e.g. self.degrees = degrees'), metody: _L('wrzuć tu klocki def', 'drop def blocks here'), korzen: _L('Przeciągnij tu klocki z lewej', 'Drag blocks here from the left') };
  const WZORY = ['sum( )', 'len( )', 'round( , 1)', 'min( )', 'max( )', ' ** 2', ' ** 0.5', ' // ', ' % ', '[1, 2, 3]', _L('"tekst"', '"text"'), 'self.'];

  // ───────── STAN ─────────
  let root = null;                      // kontener Klockarni (.klk)
  let licznik = 0;
  let drzewo = [];
  let zakladka = 'przewodnik', temat = 'def-przepis', projekt = 'srednia', wyzwanie = null;
  let przOdp = null, kodStartowy = '';
  let podpNr = 0, ujawniono = false;   // 💡 podpowiedzi: ile pokazano; czy pokazano rozwiązanie (wtedy bez ✓ w postępie)
  let wybraneGn = { blok: null, gn: 'korzen' };
  let liniaKlocka = {}, linieKlocek = {}, linie = [];
  let wynik = null, krok = 0, gra = null;
  let ostatniePole = null, uzbrojony = null, ciagniety = null;
  const $ = sel => root && root.querySelector(sel);
  const $$ = sel => root ? [...root.querySelectorAll(sel)] : [];

  // klocek ze spisu deklaratywnego ['typ', {pola}, {gniazda}]
  function K(t, f, s) {
    const b = { id: 'k' + (++licznik), t, f: Object.assign({}, TYPY[t].f, f || {}), s: {} };
    TYPY[t].s.forEach(n => { b.s[n] = ((s && s[n]) || []).map(z => K(z[0], z[1], z[2])); });
    return b;
  }
  const zSpisu = lista => (lista || []).map(z => K(z[0], z[1], z[2]));
  function znajdz(id, lista) {
    lista = lista || drzewo;
    for (let i = 0; i < lista.length; i++) {
      const b = lista[i];
      if (b.id === id) return { b, lista, i };
      for (const n in b.s) { const r = znajdz(id, b.s[n]); if (r) return r; }
    }
    return null;
  }
  const zawiera = (b, id) => b.id === id || Object.keys(b.s).some(n => b.s[n].some(x => zawiera(x, id)));
  function listaGn(blokId, gn) { if (!blokId) return drzewo; const r = znajdz(blokId); return r ? r.b.s[gn] : drzewo; }

  // ───────── GENERATOR KODU (klocki → Python) ─────────
  const pole = v => String(v == null ? '' : v).trim();
  function genListe(lista, ind, wKlasie, out) {
    if (!lista.length) { out.push({ t: ind + 'pass', id: null }); return; }
    lista.forEach((b, i) => {
      genBlok(b, ind, wKlasie, out);
      const nast = lista[i + 1];
      if (nast && ((b.t === 'def' || b.t === 'class') && ind === '' || b.t === 'def' && wKlasie)) out.push({ t: '', id: null });
    });
  }
  function genBlok(b, ind, wKlasie, out) {
    const f = b.f, B = s => (pole(s) || '___');
    const dodaj = t => { if (!liniaKlocka[b.id]) liniaKlocka[b.id] = out.length + 1; out.push({ t: ind + t, id: b.id }); };
    switch (b.t) {
      case 'def': {
        const p = pole(f.param), pars = (wKlasie ? ['self'] : []).concat(p ? [p] : []);
        dodaj('def ' + B(f.nazwa) + '(' + pars.join(', ') + '):'); genListe(b.s.cialo, ind + '    ', false, out); break; }
      case 'return': dodaj('return ' + pole(f.wyr)); break;
      case 'class': {
        dodaj('class ' + B(f.nazwa) + ':');
        const p = pole(f.param), init = b.s.init.length || p;
        if (init) { out.push({ t: ind + '    def __init__(self' + (p ? ', ' + p : '') + '):', id: b.id });
          genListe(b.s.init, ind + '        ', false, out); if (b.s.metody.length) out.push({ t: '', id: null }); }
        if (b.s.metody.length) genListe(b.s.metody, ind + '    ', true, out);
        else if (!init) out.push({ t: ind + '    pass', id: null });
        break; }
      case 'for': dodaj('for ' + B(f.zmienna) + ' in ' + B(f.po) + ':'); genListe(b.s.cialo, ind + '    ', false, out); break;
      case 'while': dodaj('while ' + B(f.war) + ':'); genListe(b.s.cialo, ind + '    ', false, out); break;
      case 'if': dodaj('if ' + B(f.war) + ':'); genListe(b.s.tak, ind + '    ', false, out);
        if (b.s.nie.length === 1 && b.s.nie[0].t === 'if') {   // jedno „if” w „inaczej” → elif (jak pisze się naprawdę)
          const pocz = out.length; genBlok(b.s.nie[0], ind, wKlasie, out); out[pocz].t = ind + 'el' + out[pocz].t.slice(ind.length);
        } else if (b.s.nie.length) { out.push({ t: ind + 'else:', id: b.id }); genListe(b.s.nie, ind + '    ', false, out); }
        break;
      case 'przypisz': dodaj(B(f.nazwa) + ' = ' + B(f.wyr)); break;
      case 'zmien': dodaj(B(f.nazwa) + ' ' + f.op + ' ' + B(f.wyr)); break;
      case 'print': dodaj('print(' + pole(f.wyr) + ')'); break;
      case 'wywolaj': dodaj(B(f.wyr)); break;
    }
  }
  function kod() {
    liniaKlocka = {}; linieKlocek = {};
    const out = [];
    if (drzewo.length) genListe(drzewo, '', false, out);
    out.forEach((l, i) => { if (l.id) linieKlocek[i + 1] = l.id; });
    return out;
  }
  function koloruj(t) {
    return esc(t).replace(/(&quot;[^&]*?&quot;)/g, '<span class="klk-st">$1</span>')
      .replace(/\b(def|class|return|for|in|while|if|elif|else|pass|and|or|not|True|False|None)\b(?![^<]*<\/span>)/g, '<span class="klk-kw">$1</span>')
      .replace(/\b(print|len|sum|round|min|max|self)\b(?![^<]*<\/span>)/g, '<span class="klk-nm">$1</span>');
  }
  const tekstKodu = () => linie.map(l => l.t).join('\n') + '\n';
  function pokazKod() {
    linie = kod();
    $('.klk-kod').innerHTML = linie.length ? linie.map((l, i) => '<span class="klk-ln" data-n="' + (i + 1) + '" data-id="' + (l.id || '') + '">' + koloruj(l.t) + '</span>').join('')
      : '<span class="klk-ln klk-cm" data-n="1"># ' + _L('stół jest pusty', 'the table is empty') + '</span>';
    const braki = $$('.klk-stol input.brak').length, nie = !linie.length || braki > 0;
    $('.klk-b-uruchom').disabled = nie; $('.klk-b-krok').disabled = nie;
    $('.klk-status').textContent = braki ? _L('✎ uzupełnij czerwone pola', '✎ fill in the red fields') : '';
  }

  // ───────── RYSOWANIE STOŁU ─────────
  const wymagane = (b, k) => !(['def', 'class'].includes(b.t) && k === 'param') && !['print', 'return'].includes(b.t);
  function rysujGn(lista, blokId, gn) {
    const zazn = wybraneGn.blok === blokId && wybraneGn.gn === gn;
    return '<div class="klk-gn' + (lista.length ? '' : ' pusty') + (zazn ? ' wybrane' : '') + '" data-blok="' + (blokId || '') + '" data-gn="' + gn + '" data-pusty="' + esc(PUSTE[gn]) + '">'
      + lista.map(b => rysujBlok(b, gn === 'metody')).join('') + '</div>';
  }
  function inp(b, k, szer, podpis) {
    const v = b.f[k] || '';
    const el = '<input data-id="' + b.id + '" data-f="' + k + '" value="' + esc(v) + '" size="' + Math.max(szer || 3, v.length + 1) + '"' + (wymagane(b, k) && !v.trim() ? ' class="brak"' : '') + ' spellcheck="false">';
    return podpis ? '<span class="klk-pole">' + el + '<small>' + podpis + '</small></span>' : el;
  }
  function rysujBlok(b, wKlasie) {
    const g = '<span class="klk-uchwyt" title="' + _L('chwyć klocek w dowolnym miejscu poza polami', 'grab the block anywhere outside the fields') + '">⠿</span>';
    const x = '<button type="button" class="klk-x" data-usun="' + b.id + '" title="' + _L('usuń klocek', 'remove block') + '">✕</button>';
    const wn = (gn, podpis) => (podpis ? '<div class="klk-podpis">' + podpis + '</div>' : '') + '<div class="klk-wn">' + rysujGn(b.s[gn], b.id, gn) + '</div>';
    let gl = '', srodek = '';
    switch (b.t) {
      case 'def': gl = 'def ' + inp(b, 'nazwa', 6, _L('nazwa', 'name')) + '(' + (wKlasie ? '<span class="klk-chip" title="' + _L('w klasie Python sam dopisuje self — to „ten obiekt”', 'inside a class Python adds self by itself — it means “this object”') + '">self,</span> ' : '')
        + inp(b, 'param', 4, _L('co wchodzi', 'what goes in')) + '):'; srodek = wn('cialo', PODPISY.cialo); break;
      case 'return': gl = 'return ' + inp(b, 'wyr', 8, _L('co wychodzi', 'what comes out')); break;
      case 'class': gl = 'class ' + inp(b, 'nazwa', 8, _L('nazwa (wielką literą)', 'name (capital letter)')) + ': &nbsp; ' + _L('tworzenie:', 'creating:') + ' <span class="klk-chip klk-cn">' + esc(b.f.nazwa || '___') + '</span>('
        + inp(b, 'param', 6, _L('co dostaje na start', 'what it gets at the start')) + ')'; srodek = wn('init', PODPISY.init) + wn('metody', PODPISY.metody); break;
      case 'for': gl = 'for ' + inp(b, 'zmienna', 3) + ' in ' + inp(b, 'po', 8) + ':'; srodek = wn('cialo'); break;
      case 'while': gl = 'while ' + inp(b, 'war', 10) + ':'; srodek = wn('cialo'); break;
      case 'if': gl = 'if ' + inp(b, 'war', 10) + ':'; srodek = wn('tak', PODPISY.tak) + wn('nie', PODPISY.nie); break;
      case 'przypisz': gl = inp(b, 'nazwa', 5) + ' = ' + inp(b, 'wyr', 8); break;
      case 'zmien': gl = inp(b, 'nazwa', 5) + ' <select data-id="' + b.id + '" data-f="op">' + ['+=', '-=', '*=', '/='].map(o => '<option' + (o === b.f.op ? ' selected' : '') + '>' + o + '</option>').join('') + '</select> ' + inp(b, 'wyr', 5); break;
      case 'print': gl = 'print(' + inp(b, 'wyr', 10) + ')'; break;
      case 'wywolaj': gl = '▶ ' + inp(b, 'wyr', 12, _L('użyj funkcji / metody', 'use a function / method')); break;
    }
    return '<div class="klk-kl klk-t-' + b.t + '" data-kl="' + b.id + '"><div class="klk-gl" draggable="true" data-ciagnij="' + b.id + '">' + g + gl + x + '</div>' + srodek + '</div>';
  }
  function rysuj() { $('.klk-stol').innerHTML = rysujGn(drzewo, null, 'korzen'); pokazKod(); wyczyscWynik(); }

  // ───────── PYTHON (Pyodide) ─────────
  const PY_SLEDZ = `
import sys as _kl_sys, io as _kl_io, json as _kl_json, types as _kl_types
def _kl_uruchom(kod):
    kroki = []
    out = _kl_io.StringIO()
    g = {'__name__': '__main__'}
    def opis(v):
        if isinstance(v, _kl_types.FunctionType):
            c = v.__code__
            return '__PRZEPIS_DEF__ ' + v.__name__ + '(' + ', '.join(c.co_varnames[:c.co_argcount]) + ')'
        if isinstance(v, type):
            return '__PRZEPIS_CLASS__ ' + v.__name__
        if isinstance(v, _kl_types.MethodType):
            return '__METODA__ ' + v.__func__.__name__
        r = repr(v)
        return r if len(r) < 70 else r[:67] + '…'
    def zrzut(d):
        wyn = []
        for k, v in list(d.items()):
            if k.startswith('__'):
                continue
            ob = None
            if type(v).__module__ == '__main__' and not isinstance(v, type) and hasattr(v, '__dict__'):
                ob = {'klasa': type(v).__name__, 'pola': [[a, opis(x)] for a, x in vars(v).items()]}
            wyn.append({'n': k, 'w': opis(v), 'ob': ob})
        return wyn
    def tracer(fr, ev, arg):
        if fr.f_code.co_filename != '<klocki>':
            return None
        if ev in ('line', 'return'):
            if len(kroki) >= 400:
                raise RuntimeError('400')
            stos = []
            f = fr
            while f is not None and f.f_code.co_filename == '<klocki>':
                stos.append(f.f_code.co_name)
                f = f.f_back
            fn = fr.f_code.co_name
            if ev == 'return' and fn == '<module>':
                return tracer
            kroki.append({'l': fr.f_lineno, 'ev': ev, 'fn': fn, 'stos': stos[::-1],
                          'lok': zrzut(fr.f_locals) if fn != '<module>' else [],
                          'glob': zrzut(g), 'out': out.getvalue(),
                          'ret': opis(arg) if ev == 'return' else None})
        return tracer
    kon = lambda: {'l': None, 'ev': 'koniec', 'fn': '<module>', 'stos': [], 'lok': [], 'glob': zrzut(g), 'out': out.getvalue(), 'ret': None}
    try:
        c = compile(kod, '<klocki>', 'exec')
    except SyntaxError as e:
        return _kl_json.dumps({'kroki': [kon()], 'out': '', 'blad': {'typ': 'SyntaxError', 'msg': e.msg, 'l': e.lineno}})
    blad = None
    stary = _kl_sys.stdout
    _kl_sys.stdout = out
    _kl_sys.settrace(tracer)
    try:
        exec(c, g)
    except Exception as e:
        tb = e.__traceback__
        l = None
        while tb is not None:
            if tb.tb_frame.f_code.co_filename == '<klocki>':
                l = tb.tb_lineno
            tb = tb.tb_next
        blad = {'typ': type(e).__name__, 'msg': str(e), 'l': l}
    finally:
        _kl_sys.settrace(None)
        _kl_sys.stdout = stary
    kroki.append(kon())
    return _kl_json.dumps({'kroki': kroki, 'out': out.getvalue(), 'blad': blad})
`;
  let pyGotowy = null;
  function python() {
    if (pyGotowy) return pyGotowy;
    let p;
    if (typeof pyodideReadyPromise !== 'undefined') p = pyodideReadyPromise;   // wspólny Python strony (js/python-runtime.js)
    else p = Promise.reject(new Error(_L('Python strony nie jest dostępny.', 'The page’s Python is not available.')));
    pyGotowy = p.then(async py => { if (!py) throw new Error(_L('Python nie wczytał się (sprawdź internet).', 'Python did not load (check your internet connection).')); await py.runPythonAsync(PY_SLEDZ); return py; });
    pyGotowy.catch(() => { pyGotowy = null; });
    return pyGotowy;
  }
  const PODP_BLEDU = {
    NameError: _L('Python nie zna tej nazwy. Czy klocek, który ją tworzy, stoi <b>wyżej</b>? Czy nazwa jest wpisana tak samo?', 'Python does not know this name. Is the block that creates it placed <b>higher up</b>? Is the name spelled the same way?'),
    SyntaxError: _L('W którymś polu jest coś, czego Python nie rozumie (np. brak nawiasu albo cudzysłowu). Czy <b>return</b> stoi w środku <b>def</b>?', 'One of the fields has something Python does not understand (e.g. a missing bracket or quote). Is <b>return</b> inside a <b>def</b>?'),
    TypeError: _L('Coś dostało nie to, czego się spodziewało — np. funkcja dostała inną liczbę danych, niż ma parametrów w nawiasie.', 'Something got what it did not expect — e.g. a function got a different number of values than it has parameters.'),
    ZeroDivisionError: _L('Dzielenie przez zero — np. średnia z pustej listy.', 'Division by zero — e.g. the average of an empty list.'),
    AttributeError: _L('Obiekt nie ma takiego pola ani metody. Sprawdź nazwę po kropce i czy w <b>__init__</b> jest <code>self.…</code>.', 'The object has no such field or method. Check the name after the dot and whether <b>__init__</b> has <code>self.…</code>.'),
    UnboundLocalError: _L('Zmienna jest używana w funkcji, zanim dostała wartość — np. <code>suma += x</code> bez <code>suma = 0</code> wcześniej.', 'A variable is used in the function before it got a value — e.g. <code>total += x</code> without <code>total = 0</code> earlier.'),
    IndentationError: _L('Klocek stoi w złym miejscu — np. pusty <b>def</b> albo <b>class</b> bez niczego w środku.', 'A block is in the wrong place — e.g. an empty <b>def</b> or <b>class</b>.'),
    RuntimeError: _L('Program robi za dużo kroków (ponad 400) — pętla <b>while</b> chyba się nie kończy.', 'The program takes too many steps (over 400) — the <b>while</b> loop probably never ends.'),
  };
  // opis wartości z Pythona → tekst dla człowieka (PL / EN)
  const czytaj = w => String(w || '').replace(/^__PRZEPIS_DEF__ /, _L('przepis def ', 'recipe def ')).replace(/^__PRZEPIS_CLASS__ /, _L('przepis class ', 'recipe class ')).replace(/^__METODA__ /, _L('metoda ', 'method '));

  async function uruchom(krokowo) {
    const kodTxt = tekstKodu();
    $('.klk-status').textContent = _L('⏳ ładuję Pythona (pierwszy raz kilka sekund)…', '⏳ loading Python (a few seconds the first time)…');
    $('.klk-b-uruchom').disabled = $('.klk-b-krok').disabled = true;
    let py;
    try { py = await python(); } catch (er) { pokazKod(); $('.klk-status').textContent = '✗ ' + er.message; return; }
    if (!root || !root.isConnected) return;
    if (/\bsklearn\b/.test(kodTxt) && window.zapewnijPakietyDlaKodu) {   // temat „to samo robi sklearn”
      $('.klk-status').textContent = _L('⏳ ładuję scikit-learn…', '⏳ loading scikit-learn…');
      try { await window.zapewnijPakietyDlaKodu(py, kodTxt, { bazy: false }); } catch (_) { }
    }
    py.globals.set('_kl_kod', kodTxt);
    wynik = JSON.parse(py.runPython('_kl_uruchom(_kl_kod)'));
    pokazKod(); $('.klk-status').textContent = _L('✓ uruchomiono', '✓ done');
    $('.klk-k-suw').max = wynik.kroki.length - 1;
    $('.klk-krokbar').classList.toggle('wid', !!krokowo && wynik.kroki.length > 1);
    pokazKrok(krokowo ? 0 : wynik.kroki.length - 1, !krokowo);
  }
  function nazwaFn(s) { return s === '__init__' ? _L('tworzenia obiektu (__init__)', 'object creation (__init__)') : s + '()'; }
  function opisLinii(k) {
    if (k.ev === 'koniec') return '🏁 <b>' + _L('Koniec programu.', 'End of the program.') + '</b>';
    if (k.ev === 'return' && k.fn === '__init__') return '↩ <b>__init__</b> ' + _L('skończone — obiekt jest gotowy i trafia pod nazwę po lewej stronie <code>=</code>.', 'finished — the object is ready and goes to the name on the left of <code>=</code>.');
    if (k.ev === 'return' && k.ret === 'None') return '↩ <b>' + esc(k.fn) + '()</b> ' + _L('kończy pracę. Nie ma <b>return</b>, więc oddaje <span class="klk-oddaje">None</span> (nic) — robi coś (np. wypisuje), ale wyniku nie oddaje.', 'finishes. There is no <b>return</b>, so it hands back <span class="klk-oddaje">None</span> (nothing) — it does something (e.g. prints) but returns no result.');
    if (k.ev === 'return') return '↩ <b>' + esc(k.fn) + '()</b> ' + _L('kończy pracę i oddaje:', 'finishes and returns:') + ' <span class="klk-oddaje">' + esc(czytaj(k.ret)) + '</span>';
    const kl = linieKlocek[k.l], r = kl && znajdz(kl);
    const gdzie = k.stos.length > 1 ? _L('w środku ', 'inside ') + '<b>' + k.stos.slice(1).map(nazwaFn).map(esc).join(' → ') + '</b>' : _L('w programie głównym', 'in the main program');
    return _L('Linijka', 'Line') + ' <b>' + k.l + '</b>, ' + gdzie + (r ? ' — ' + _L('klocek', 'block') + ' <i>' + esc(TYPY[r.b.t].et) + '</i>' : '');
  }
  function tabela(lista, poprzednia) {
    if (!lista.length) return '<div class="klk-status">' + _L('(pusto)', '(empty)') + '</div>';
    const stare = {}; (poprzednia || []).forEach(z => { stare[z.n] = z.w + JSON.stringify(z.ob); });
    return '<table class="klk-zm">' + lista.map(z => {
      const nowa = poprzednia && stare[z.n] !== z.w + JSON.stringify(z.ob);
      const w = z.ob ? '<div class="klk-obiekt"><div class="klk-ob-t">🧱 ' + _L('obiekt klasy', 'object of class') + ' ' + esc(z.ob.klasa) + '</div>'
          + (z.ob.pola.length ? z.ob.pola.map(p => esc(z.n) + '.' + esc(p[0]) + ' = <b>' + esc(czytaj(p[1])) + '</b>').join('<br>') : _L('(nic nie pamięta)', '(remembers nothing)')) + '</div>'
        : esc(czytaj(z.w));
      return '<tr' + (nowa ? ' class="nowa"' : '') + '><td>' + esc(z.n) + '</td><td>' + w + '</td></tr>'; }).join('') + '</table>';
  }
  function pokazKrok(i, koncowy) {
    if (!wynik) return;
    krok = Math.max(0, Math.min(i, wynik.kroki.length - 1));
    const k = wynik.kroki[krok], pop = krok > 0 ? wynik.kroki[krok - 1] : null;
    $$('.klk-kl.teraz, .klk-kl.blad').forEach(x => x.classList.remove('teraz', 'blad'));
    $$('.klk-kod .klk-ln.teraz, .klk-kod .klk-ln.zle').forEach(x => x.classList.remove('teraz', 'zle'));
    $('.klk-k-suw').value = krok; $('.klk-k-nr').textContent = _L('krok ', 'step ') + (krok + 1) + ' / ' + wynik.kroki.length;
    if (!koncowy && k.l) {
      const ln = $('.klk-kod .klk-ln[data-n="' + k.l + '"]'); if (ln) ln.classList.add('teraz');
      const kl = $('[data-kl="' + linieKlocek[k.l] + '"]'); if (kl) { kl.classList.add('teraz'); kl.scrollIntoView({ block: 'nearest' }); }
    }
    $('.klk-gdzie').innerHTML = koncowy ? '' : opisLinii(k);
    $('.klk-out').textContent = k.out || '';
    $('.klk-fn').innerHTML = !koncowy && k.fn !== '<module>' && k.lok.length
      ? '<div class="klk-ramka-fn"><div class="klk-rf-t">📦 ' + _L('pamięć funkcji', 'memory of function') + ' ' + esc(k.fn) + '() — ' + _L('znika, gdy funkcja skończy', 'disappears when the function ends') + '</div>'
        + tabela(k.lok, pop && pop.fn === k.fn ? pop.lok : null) + '</div>' : '';
    $('.klk-pamiec').innerHTML = tabela(k.glob, koncowy ? null : (pop ? pop.glob : null));
    const ost = krok === wynik.kroki.length - 1;
    let b = '';
    if (wynik.blad && ost) {
      const bl = wynik.blad, msg = bl.typ === 'RuntimeError' && bl.msg === '400' ? _L('za dużo kroków', 'too many steps') : bl.msg;
      b = '<div class="klk-blad-box">✗ <b>' + esc(bl.typ) + '</b>: ' + esc(msg) + (bl.l ? ' (' + _L('linijka', 'line') + ' ' + bl.l + ')' : '') + '<br>💡 '
        + (PODP_BLEDU[bl.typ] || _L('Sprawdź klocek podświetlony na czerwono.', 'Check the block highlighted in red.')) + '</div>';
      const ln = $('.klk-kod .klk-ln[data-n="' + bl.l + '"]'); if (ln) ln.classList.add('zle');
      const kl = $('[data-kl="' + linieKlocek[bl.l] + '"]'); if (kl) kl.classList.add('blad');
    }
    if (ost && !wynik.blad) b += ocenaZadania();
    $('.klk-blad').innerHTML = b;
  }
  function ocenaZadania() {
    const out = (wynik.out || '');
    if (zakladka === 'wyzwania' && wyzwanie) {
      const w = (TRESC().wyzwania.find(x => x.id === wyzwanie) || {})[J]; if (!w) return '';
      if (out.trim() === w.oczek) zaliczone('wyzwania', wyzwanie);
      return out.trim() === w.oczek ? '<div class="klk-ok-box">✅ <b>' + _L('Brawo!', 'Well done!') + '</b> ' + _L('Wyszło', 'You got') + ' ' + esc(w.oczek) + '. ' + _L('Zobacz 👣, jak to działa krok po kroku.', 'Watch 👣 to see how it works step by step.') + '</div>'
        : '<div class="klk-blad-box">' + _L('Jeszcze nie: w „Efekt” ma być', 'Not yet: “Output” should show') + ' <b>' + esc(w.oczek) + '</b>. ' + _L('Sprawdź, czy wszystkie klocki są na swoich miejscach.', 'Check that every block is in its place.') + '</div>';
    }
    if (zakladka === 'przewodnik' && przOdp !== null && tekstKodu() !== kodStartowy) {
      const t = (TRESC().tematy[temat] || {})[J]; if (!t) return '';
      if (t.czy(out)) zaliczone('tematy', temat);
      return t.czy(out) ? '<div class="klk-ok-box">✅ <b>' + _L('Brawo!', 'Well done!') + '</b> ' + t.dobrze + '</div>'
        : '<div class="klk-blad-box">' + _L('Jeszcze nie — sprawdź zadanie „Twoja kolej” nad stołem.', 'Not yet — check the “Your turn” task above the table.') + '</div>';
    }
    return '';
  }
  function wyczyscWynik() {
    wynik = null; stopGra(); $('.klk-krokbar').classList.remove('wid');
    $('.klk-gdzie').innerHTML = ''; $('.klk-fn').innerHTML = ''; $('.klk-out').textContent = ''; $('.klk-blad').innerHTML = '';
    $('.klk-pamiec').innerHTML = '<div class="klk-status">' + _L('Kliknij ▶ Uruchom — tu pojawią się zmienne i obiekty.', 'Click ▶ Run — variables and objects will appear here.') + '</div>';
    $$('.klk-kl.teraz, .klk-kl.blad').forEach(x => x.classList.remove('teraz', 'blad'));
  }
  function stopGra() { if (gra) { clearInterval(gra); gra = null; const g = $('.klk-k-gra'); if (g) g.textContent = '⏯'; } }

  // ───────── POSTĘP (localStorage): ✓ tematy i wyzwania zrobione bez „pokaż rozwiązanie”, ostatnie miejsce ─────────
  const KLUCZ = 'klockarnia-postep';
  function postep() { try { const p = JSON.parse(localStorage.getItem(KLUCZ) || '{}'); return { tematy: p.tematy || {}, wyzwania: p.wyzwania || {}, gdzie: p.gdzie || '' }; } catch (_) { return { tematy: {}, wyzwania: {}, gdzie: '' }; } }
  function zapiszPostep(f) { const p = postep(); f(p); try { localStorage.setItem(KLUCZ, JSON.stringify(p)); } catch (_) { } }
  function zaliczone(rodzaj, id) { if (ujawniono) return; zapiszPostep(p => { p[rodzaj][id] = 1; }); rysujListe(); rysujPasekPostepu(); }
  function rysujPasekPostepu() {
    const el = $('.klk-postep'); if (!el) return;
    const p = postep(), got = gotoweTematy(), wz = TRESC().wyzwania;
    const t = got.filter(id => p.tematy[id]).length, w = wz.filter(x => p.wyzwania[x.id]).length, razem = got.length + wz.length;
    el.innerHTML = '<span>' + _L('Twój postęp:', 'Your progress:') + ' 📘 ' + t + ' / ' + got.length + ' · 🧩 ' + w + ' / ' + wz.length + '</span>'
      + '<span class="klk-postep-pas"><i style="width:' + (razem ? Math.round(100 * (t + w) / razem) : 0) + '%"></i></span>'
      + (t + w ? '<button type="button" class="klk-postep-zero" title="' + _L('zacznij od nowa', 'start over') + '">↺</button>' : '');
  }

  // ───────── PODPOWIEDZI (💡 1 → 💡 2 → 👀 rozwiązanie) ─────────
  function htmlPodpowiedzi(id) {
    const pp = ((TRESC().PODP || {})[id] || {})[J] || [];
    let h = '<div class="klk-podp">';
    for (let i = 0; i < Math.min(podpNr, pp.length); i++) h += '<div class="klk-podp-t">💡 ' + pp[i] + '</div>';
    if (ujawniono) h += '<div class="klk-podp-t">👀 ' + _L('Na stole jest jedno z rozwiązań — kliknij ▶ Uruchom i 👣, żeby zobaczyć, jak działa.', 'One possible solution is on the table — click ▶ Run and 👣 to see how it works.') + '</div>';
    else if (podpNr < pp.length) h += '<button type="button" class="klk-podp-b" data-podp="1">💡 ' + (podpNr ? _L('Jeszcze jedna podpowiedź', 'Another hint') : _L('Podpowiedź', 'Hint')) + '</button>';
    else h += '<button type="button" class="klk-podp-b" data-pokaz="1">👀 ' + _L('Pokaż rozwiązanie', 'Show the solution') + '</button>';
    return h + '</div>';
  }
  function pokazRozwiazanie() {
    const o = zakladka === 'wyzwania' ? TRESC().wyzwania.find(x => x.id === wyzwanie) : TRESC().tematy[temat];
    const r = o && o[J] && o[J].rozw; if (!r) return;
    ujawniono = true; drzewo = zSpisu(r); rysujCel(); rysuj();
  }

  // ───────── PRZEWODNIK / WARSZTAT / WYZWANIA ─────────
  const gotoweTematy = () => (TRESC().SLOTY || []).filter(s => TRESC().tematy[s.id]).map(s => s.id);
  function rysujCel() {
    const c = $('.klk-cel');
    if (zakladka === 'buduj') { const p = TRESC().projekty.find(x => x.id === projekt); c.innerHTML = p ? p[J].cel : ''; return; }
    if (zakladka === 'wyzwania') { const w = TRESC().wyzwania.find(x => x.id === wyzwanie); c.innerHTML = w ? w[J].cel + htmlPodpowiedzi(wyzwanie) : ''; return; }
    const sl = TRESC().SLOTY, nr = sl.findIndex(s => s.id === temat), t = TRESC().tematy[temat][J];
    const got = gotoweTematy(), poz = got.indexOf(temat), poprz = got[poz - 1], nast = got[poz + 1];
    let h = '<div class="klk-prz-nag"><span class="klk-nr">' + _L('temat', 'topic') + ' ' + (nr + 1) + ' / ' + sl.length + '</span><h3>' + t.tyt + '</h3></div>'
      + '<div class="klk-prz-tekst">' + t.tekst + '</div>'
      + '<div class="klk-pytanie"><div class="klk-q">🤔 ' + _L('Zanim uruchomisz:', 'Before you run it:') + ' ' + t.pyt + '</div>'
      + t.opcje.map((o, i) => '<button type="button" data-odp="' + i + '"' + (przOdp !== null ? ' disabled' : '')
          + (przOdp !== null && i === t.dobra ? ' class="dobra"' : (przOdp === i ? ' class="zla"' : '')) + '>' + esc(o) + '</button>').join('');
    if (przOdp !== null) h += '<div class="klk-wyjasn">' + (przOdp === t.dobra ? '✅ <b>' + _L('Dobrze!', 'Correct!') + '</b> ' : '❌ <b>' + _L('Nie tym razem.', 'Not this time.') + '</b> ') + t.wyj + '</div>';
    h += '</div>';
    if (przOdp !== null) h += '<div class="klk-twoja">✋ <b>' + _L('Twoja kolej:', 'Your turn:') + '</b> ' + t.zad + ' ' + _L('Potem ▶ Uruchom.', 'Then ▶ Run.') + htmlPodpowiedzi(temat) + '</div>';
    h += '<div class="klk-prz-nav"><button type="button" data-temat="' + (poprz || '') + '"' + (poprz ? '' : ' disabled') + '>◀ ' + _L('Wstecz', 'Back') + '</button>'
      + '<button type="button" data-temat="' + (nast || '') + '"' + (nast ? '' : ' disabled') + '>' + _L('Dalej', 'Next') + ' ▶</button></div>';
    c.innerHTML = h;
  }
  function rysujListe() {
    const l = $('.klk-lista');
    if (zakladka === 'przewodnik') {
      l.innerHTML = '<span>' + _L('tematy:', 'topics:') + '</span>' + TRESC().SLOTY.map((s, i) => { const jest = !!TRESC().tematy[s.id];
        return '<button type="button" data-temat="' + s.id + '" class="' + (s.id === temat ? 'akt' : '') + (jest ? '' : ' off') + '"' + (jest ? '' : ' disabled title="' + _L('wkrótce', 'coming soon') + '"') + '>' + (postep().tematy[s.id] ? '✓ ' : '') + (i + 1) + '. ' + esc(s[J]) + '</button>'; }).join('');
    } else if (zakladka === 'buduj') {
      l.innerHTML = '<span>' + _L('projekt:', 'project:') + '</span>' + TRESC().projekty.map(p => '<button type="button" data-proj="' + p.id + '"' + (p.id === projekt ? ' class="akt"' : '') + '>' + esc(p[J].n) + '</button>').join('');
    } else {
      l.innerHTML = '<span>' + _L('wyzwanie:', 'challenge:') + '</span>' + TRESC().wyzwania.map((w, i) => '<button type="button" data-wyz="' + w.id + '"' + (w.id === wyzwanie ? ' class="akt"' : '') + '>' + (postep().wyzwania[w.id] ? '✓ ' : '') + (i + 1) + '. ' + esc(w[J].n) + '</button>').join('');
    }
  }
  function laduj() {
    wybraneGn = { blok: null, gn: 'korzen' }; przOdp = null; podpNr = 0; ujawniono = false;
    if (zakladka === 'przewodnik') { if (!TRESC().tematy[temat]) temat = gotoweTematy()[0]; drzewo = zSpisu(TRESC().tematy[temat][J].kl); }
    else if (zakladka === 'buduj') { const p = TRESC().projekty.find(x => x.id === projekt) || TRESC().projekty[0]; projekt = p.id; drzewo = zSpisu(p[J].kl); }
    else { const w = TRESC().wyzwania.find(x => x.id === wyzwanie) || TRESC().wyzwania[0]; wyzwanie = w.id; drzewo = zSpisu(w[J].kl); }
    $$('.klk-zakl button').forEach(b => b.classList.toggle('akt', b.dataset.z === zakladka));
    rysujListe(); rysujCel(); rysuj(); rysujPasekPostepu(); kodStartowy = tekstKodu();
    const gdzie = zakladka === 'przewodnik' ? temat : zakladka === 'buduj' ? 'warsztat/' + projekt : 'wyzwania/' + wyzwanie;
    zapiszPostep(p => { p.gdzie = gdzie; });
    try { history.replaceState(null, '', '#laboratorium/klockarnia/' + gdzie); } catch (_) { }
  }
  let ustawiono = false;
  function ustaw(arg) {
    ustawiono = true;
    const a = String(arg || '').split('/');
    if (a[0] === 'warsztat') { zakladka = 'buduj'; if (a[1]) projekt = a[1]; }
    else if (a[0] === 'wyzwania') { zakladka = 'wyzwania'; if (a[1]) wyzwanie = a[1]; }
    else if (a[0]) { zakladka = 'przewodnik'; temat = a[0]; }
  }

  // ───────── WIDOK ─────────
  function widok(cont) {
    const grupy = []; Object.keys(TYPY).forEach(t => { const g = TYPY[t].grupa; if (!grupy.includes(g)) grupy.push(g); });
    cont.innerHTML = '<div class="klk">'
      + '<h1 class="lab-h1">🧱 ' + _L('Klockarnia', 'Block builder') + '</h1>'
      + '<p class="lab-pod">' + _L('Układasz z klocków funkcje (<b>def</b>) i klasy (<b>class</b>), obok widzisz prawdziwy kod Pythona, a 👣 pokazuje krok po kroku, co dzieje się w środku.',
          'Build functions (<b>def</b>) and classes (<b>class</b>) from blocks, see the real Python code next to them, and 👣 shows step by step what happens inside.') + '</p>'
      + '<div class="klk-pasek"><div class="klk-zakl">'
      + '<button type="button" data-z="przewodnik">📘 ' + _L('Przewodnik', 'Guide') + '</button>'
      + '<button type="button" data-z="buduj">🔨 ' + _L('Warsztat (swobodnie)', 'Free build') + '</button>'
      + '<button type="button" data-z="wyzwania">🧩 ' + _L('Wyzwania', 'Challenges') + '</button></div>'
      + '<div class="klk-lista"></div></div>'
      + '<div class="klk-postep"></div>'
      + '<div class="klk-cel"></div>'
      + '<div class="klk-uklad">'
      + '<aside class="klk-kol klk-paleta"><h2>' + _L('Klocki', 'Blocks') + '</h2>'
      + grupy.map(g => '<div class="klk-pal-gr">' + esc(g) + '</div>' + Object.keys(TYPY).filter(t => TYPY[t].grupa === g)
          .map(t => '<div class="klk-pal-k klk-t-' + t + '" draggable="true" data-nowy="' + t + '">' + esc(TYPY[t].et) + '</div>').join('')).join('')
      + '<div class="klk-pal-gr">📐 ' + _L('Do wzorów (kliknij albo przeciągnij na pole)', 'For formulas (click or drag onto a field)') + '</div>'
      + '<div class="klk-pal-wz">' + WZORY.map(w => '<button type="button" draggable="true" data-wz="' + esc(w) + '">' + esc(w.trim()) + '</button>').join('') + '</div>'
      + '<div class="klk-pal-opis">' + _L('Przeciągnij klocek na stół albo kliknij go — trafi do zaznaczonego miejsca.', 'Drag a block onto the table or click it — it goes to the selected place.') + '</div>'
      + '<div class="klk-kosz">🗑 ' + _L('upuść tu, żeby usunąć', 'drop here to delete') + '</div></aside>'
      + '<section class="klk-kol"><div class="klk-stol-pas"><h2>' + _L('Stół', 'Table') + '</h2><small>' + _L('kliknij puste miejsce, żeby je zaznaczyć', 'click an empty place to select it') + '</small></div><div class="klk-stol"></div></section>'
      + '<section class="klk-kol"><h2>' + _L('Kod Pythona (zmienia się z klockami)', 'Python code (changes with the blocks)') + '</h2>'
      + '<pre class="klk-kod"></pre>'
      + '<div class="klk-przyc"><button type="button" class="gl klk-b-uruchom">▶ ' + _L('Uruchom', 'Run') + '</button>'
      + '<button type="button" class="klk-b-krok">👣 ' + _L('Krok po kroku', 'Step by step') + '</button>'
      + '<button type="button" class="klk-b-kopiuj">📋 ' + _L('Kopiuj kod', 'Copy code') + '</button><span class="klk-status"></span></div>'
      + '<div class="klk-krokbar"><button type="button" class="klk-k-pocz" title="' + _L('na początek', 'to the start') + '">⏮</button><button type="button" class="klk-k-wst" title="' + _L('krok wstecz', 'step back') + '">◀</button>'
      + '<input type="range" class="klk-k-suw" min="0" value="0"><span class="klk-k-nr"></span>'
      + '<button type="button" class="klk-k-dal" title="' + _L('krok dalej', 'step forward') + '">▶</button><button type="button" class="klk-k-gra" title="' + _L('odtwórz', 'play') + '">⏯</button></div>'
      + '<div class="klk-gdzie"></div><div class="klk-fn"></div>'
      + '<div class="klk-h3">' + _L('Efekt (to, co wypisał print)', 'Output (what print showed)') + '</div><pre class="klk-out"></pre><div class="klk-blad"></div>'
      + '<div class="klk-h3">' + _L('Pamięć programu (zmienne i obiekty)', 'Program memory (variables and objects)') + '</div><div class="klk-pamiec"></div>'
      + '</section></div></div>';
    root = cont.querySelector('.klk');
    if (!ustawiono && postep().gdzie) ustaw(postep().gdzie);   // wejście bez adresu tematu → wróć tam, gdzie skończyłeś
    ustawiono = false;
    podepnij();
    laduj();
  }

  // ───────── ZDARZENIA ─────────
  function podepnij() {
    root.addEventListener('click', e => {
      const t = e.target;
      const z = t.closest('.klk-zakl button'); if (z) { if (z.dataset.z !== zakladka) { zakladka = z.dataset.z; laduj(); } return; }
      if (t.dataset.temat) { temat = t.dataset.temat; zakladka = 'przewodnik'; laduj(); return; }
      if (t.dataset.proj) { projekt = t.dataset.proj; laduj(); return; }
      if (t.dataset.wyz) { wyzwanie = t.dataset.wyz; laduj(); return; }
      if (t.dataset.podp) { podpNr++; rysujCel(); return; }
      if (t.dataset.pokaz) { pokazRozwiazanie(); return; }
      if (t.classList.contains('klk-postep-zero')) { if (window.confirm && !window.confirm(_L('Wyczyścić postęp Klockarni?', 'Clear your Block builder progress?'))) return; try { localStorage.removeItem(KLUCZ); } catch (_) { } rysujListe(); rysujPasekPostepu(); return; }
      if (t.dataset.odp !== undefined && przOdp === null) { przOdp = +t.dataset.odp; rysujCel(); uruchom(false); return; }
      if (t.dataset.nowy) { listaGn(wybraneGn.blok, wybraneGn.gn).push(K(t.dataset.nowy)); rysuj(); return; }
      if (t.dataset.wz) {
        if (ostatniePole && ostatniePole.isConnected) { rozbroj(); wstawWzor(ostatniePole, t.dataset.wz); return; }
        rozbroj(); uzbrojony = t.dataset.wz; t.classList.add('akt');
        $('.klk-pal-opis').innerHTML = '👉 ' + _L('Teraz kliknij pole w klocku — wstawię tam', 'Now click a field in a block — I will insert') + ' <code>' + esc(t.dataset.wz.trim()) + '</code>.'; return;
      }
      if (t.dataset.usun) { const r = znajdz(t.dataset.usun); if (r) r.lista.splice(r.i, 1); rysuj(); return; }
      if (t.matches('.klk-stol input')) { if (uzbrojony) { const w = uzbrojony; rozbroj(); wstawWzor(t, w); } return; }
      if (t.closest('.klk-stol') && !t.closest('input,select,button')) {
        const gn = t.closest('.klk-gn'); if (!gn) return;
        wybraneGn = { blok: gn.dataset.blok || null, gn: gn.dataset.gn };
        $$('.klk-gn.wybrane').forEach(g => g.classList.remove('wybrane')); gn.classList.add('wybrane');
      }
    });
    root.addEventListener('mouseover', e => { const t = e.target.dataset && e.target.dataset.nowy; if (t) $('.klk-pal-opis').innerHTML = TYPY[t].opis; });
    root.addEventListener('focusin', e => { if (e.target.matches('.klk-stol input')) ostatniePole = e.target; });
    root.addEventListener('input', e => {
      const id = e.target.dataset.id, k = e.target.dataset.f; if (!id || e.target.tagName !== 'INPUT') return;
      const r = znajdz(id); if (!r) return; r.b.f[k] = e.target.value;
      e.target.size = Math.max(3, e.target.value.length + 1);
      e.target.classList.toggle('brak', wymagane(r.b, k) && !e.target.value.trim());
      if (r.b.t === 'class' && k === 'nazwa') { const ch = e.target.closest('.klk-gl').querySelector('.klk-cn'); if (ch) ch.textContent = e.target.value || '___'; }
      pokazKod(); wyczyscWynik();
    });
    root.addEventListener('change', e => { if (e.target.tagName === 'SELECT') { const r = znajdz(e.target.dataset.id); if (r) { r.b.f.op = e.target.value; pokazKod(); wyczyscWynik(); } } });
    // pole w klocku: przeciąganie paska wyłączone na czas klikania, żeby dało się zaznaczać tekst
    root.addEventListener('mousedown', e => { if (e.target.matches('.klk-stol input, .klk-stol select')) { const gl = e.target.closest('.klk-gl'); if (gl) gl.draggable = false; } });
    if (!window._klkMouseup) { window._klkMouseup = true; document.addEventListener('mouseup', () => { if (root) $$('.klk-gl[draggable="false"]').forEach(g => { g.draggable = true; }); }); }
    // najechanie na linijkę kodu podświetla jej klocek
    const kodEl = $('.klk-kod');
    kodEl.addEventListener('mouseover', e => { $$('.klk-kl.hov').forEach(k => k.classList.remove('hov'));
      const l = e.target.closest('.klk-ln'); if (l && l.dataset.id) { const k = $('[data-kl="' + l.dataset.id + '"]'); if (k) k.classList.add('hov'); } });
    kodEl.addEventListener('mouseleave', () => $$('.klk-kl.hov').forEach(k => k.classList.remove('hov')));
    // przyciski
    $('.klk-b-uruchom').onclick = () => uruchom(false);
    $('.klk-b-krok').onclick = () => uruchom(true);
    $('.klk-b-kopiuj').onclick = () => { if (navigator.clipboard) navigator.clipboard.writeText(tekstKodu()); $('.klk-status').textContent = '📋 ' + _L('skopiowano', 'copied'); };
    $('.klk-k-pocz').onclick = () => { stopGra(); pokazKrok(0); };
    $('.klk-k-wst').onclick = () => { stopGra(); pokazKrok(krok - 1); };
    $('.klk-k-dal').onclick = () => { stopGra(); pokazKrok(krok + 1); };
    $('.klk-k-suw').oninput = e => { stopGra(); pokazKrok(+e.target.value); };
    $('.klk-k-gra').onclick = () => { if (gra) return stopGra(); $('.klk-k-gra').textContent = '⏸';
      gra = setInterval(() => { if (!wynik || krok >= wynik.kroki.length - 1 || !root.isConnected) return stopGra(); pokazKrok(krok + 1); }, 900); };
    // przeciąganie (HTML5)
    root.addEventListener('dragstart', e => {
      const d = e.target.dataset || {};
      if (d.wz) { ciagniety = { wz: d.wz }; e.dataTransfer.setData('text/plain', d.wz); e.dataTransfer.effectAllowed = 'copy'; return; }
      if (d.nowy) ciagniety = { nowy: d.nowy };
      else if (d.ciagnij) { ciagniety = { id: d.ciagnij }; const el = $('[data-kl="' + d.ciagnij + '"]'); if (el) e.dataTransfer.setDragImage(el, 10, 10); }
      else return;
      e.dataTransfer.setData('text/plain', 'klocek'); e.dataTransfer.effectAllowed = 'move';
    });
    root.addEventListener('dragover', e => {
      if (!ciagniety) return;
      if (ciagniety.wz) { if (e.target.matches('.klk-stol input')) e.preventDefault(); return; }
      const kosz = $('.klk-kosz');
      if (e.target.closest('.klk-kosz')) { e.preventDefault(); kosz.classList.add('nad'); return; }
      kosz.classList.remove('nad');
      const gn = e.target.closest('.klk-gn'); if (!gn) return;
      if (ciagniety.id && gn.dataset.blok) { const r = znajdz(ciagniety.id); if (r && zawiera(r.b, gn.dataset.blok)) return; }
      e.preventDefault(); usunWskaznik(); gn.classList.add('nad');
      const p = pozycja(gn, e.clientY), dzieci = [...gn.children].filter(c => c.classList.contains('klk-kl'));
      const w = document.createElement('div'); w.className = 'klk-wstaw';
      if (p < dzieci.length) gn.insertBefore(w, dzieci[p]); else gn.appendChild(w);
    });
    root.addEventListener('drop', e => {
      if (!ciagniety) return; e.preventDefault();
      const c = ciagniety; ciagniety = null; usunWskaznik(); $('.klk-kosz').classList.remove('nad');
      if (c.wz) { if (e.target.matches('.klk-stol input')) { const el = e.target; el.focus(); el.setSelectionRange(el.value.length, el.value.length); wstawWzor(el, c.wz); } return; }
      if (e.target.closest('.klk-kosz')) { if (c.id) { const r = znajdz(c.id); if (r) r.lista.splice(r.i, 1); rysuj(); } return; }
      const gn = e.target.closest('.klk-gn'); if (!gn) return;
      const docel = listaGn(gn.dataset.blok || null, gn.dataset.gn);
      let p = pozycja(gn, e.clientY), b;
      if (c.nowy) b = K(c.nowy);
      else { const r = znajdz(c.id); if (!r) return; b = r.b; if (r.lista === docel && r.i < p) p--; r.lista.splice(r.i, 1); }
      docel.splice(p, 0, b); wybraneGn = { blok: gn.dataset.blok || null, gn: gn.dataset.gn }; rysuj();
    });
    root.addEventListener('dragend', () => { ciagniety = null; usunWskaznik(); const k = $('.klk-kosz'); if (k) k.classList.remove('nad'); });
  }
  function pozycja(gn, y) {
    const dzieci = [...gn.children].filter(c => c.classList.contains('klk-kl'));
    for (let i = 0; i < dzieci.length; i++) { const r = dzieci[i].getBoundingClientRect(); if (y < r.top + r.height / 2) return i; }
    return dzieci.length;
  }
  function usunWskaznik() { $$('.klk-wstaw').forEach(w => w.remove()); $$('.klk-gn.nad').forEach(g => g.classList.remove('nad')); }
  function wstawWzor(el, w) {
    const a = el.selectionStart != null ? el.selectionStart : el.value.length, z = el.selectionEnd != null ? el.selectionEnd : a;
    el.value = el.value.slice(0, a) + w + el.value.slice(z); el.dispatchEvent(new Event('input', { bubbles: true })); el.focus();
    const poz = a + (w.indexOf('( ') >= 0 ? w.indexOf('( ') + 1 : w.length); el.setSelectionRange(poz, poz);
    ostatniePole = el;
  }
  function rozbroj() { uzbrojony = null; $$('.klk-pal-wz button.akt').forEach(b => b.classList.remove('akt')); }

  window.LabKlockarnia = {
    widok, ustaw,
    test: { stan: () => ({ drzewo, wynik, krok, zakladka, temat, wyzwanie, przOdp }), tekstKodu, uruchom, pokazKrok, TYPY,
      ustawKlocki: spis => { drzewo = zSpisu(spis); rysuj(); } },   // test: rozwiązanie z pola `rozw` tematu / wyzwania
  };
})();
