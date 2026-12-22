/* Przełącznik PL | EN (szkielet EN, 13.12).
 * Ładowany PRZED loader.js i app.js — język musi być znany, zanim powstaną szkielety haseł.
 *   • wybór: localStorage „kompendium-jezyk” (albo ?jezyk=en w adresie); zmiana = przeładowanie strony
 *   • treść haseł: nakładki w data/en/** (window.EN_NAKLADKI[id] = pola po angielsku) — PL bez zmian;
 *     nakładka zastępuje tylko podane pola, tablice łączone po indeksie, null = zostaw polskie
 *   • tytuły w lewym panelu: data/en/indeks.js (EN_INDEKS.tytuly, generowany przez _dev/narzedzia/en/zbuduj_indeks.py)
 *   • napisy interfejsu: data/en/ui.js (EN_UI.teksty — dokładne napisy, EN_UI.wzorce — [wyrażenie, zamiana])
 *   • hasło bez tłumaczenia: po polsku + plakietka „not translated yet”
 */
(function () {
  'use strict';
  var KLUCZ = 'kompendium-jezyk';
  var kod = 'pl';
  try {
    var m = /[?&]jezyk=(pl|en)\b/.exec(location.search);
    kod = m ? m[1] : (localStorage.getItem(KLUCZ) === 'en' ? 'en' : 'pl');
  } catch (e) { }
  var en = kod === 'en';
  if (en) document.documentElement.lang = 'en';
  // 20.12: angielski indeks wyszukiwarki (data/en/index-wyszukiwarki.js, _dev/narzedzia/en/zbuduj_szukaj.py) — tylko w EN,
  // wstawiony zaraz za tym plikiem: podmienia tytuł / treść / synonimy w window.INDEKS_WYSZUKIWARKI (już po filtrze dla-innych.js).
  if (en && document.readyState === 'loading') {
    try { document.write('<script src="data/en/index-wyszukiwarki.js?v=' + ((/[?&]v=([^&#]+)/.exec((document.querySelector('script[src*="data/en/ui.js"]') || {}).src || '') || [])[1] || '') + '"><\/script>'); } catch (e) { }
  }

  function nakladki() { return window.EN_NAKLADKI || {}; }
  function indeks() { return window.EN_INDEKS || { pliki: {}, tytuly: {} }; }

  // nakładka → kopia polskiego pola: obiekty po kluczach, tablice po indeksie, null = zostaw polskie
  function polacz(pl, nak) {
    if (nak === null || nak === undefined) return pl;
    if (Array.isArray(nak) && Array.isArray(pl)) return pl.map(function (x, i) { return i < nak.length ? polacz(x, nak[i]) : x; });
    if (nak && typeof nak === 'object' && pl && typeof pl === 'object' && !Array.isArray(pl)) {
      var w = Object.assign({}, pl);
      Object.keys(nak).forEach(function (k) { w[k] = polacz(pl[k], nak[k]); });
      return w;
    }
    return nak;
  }

  // mapa nazw zmiennych (_nazwy w nakładce, np. {"wiek": "age"}): zmienia nazwy w kodzie hasła i w <code>…</code> tekstów.
  // Te same zasady w _dev/narzedzia/en/wspolne.py (zmien_nazwy) — spojnosc.py uruchamia kod po zmianie.
  var KOD_POLA = { szablon: 1, wartosc: 1, dane: 1, przyklad: 1, wynik: 1, kod: 1 };
  function zmienNazwy(s, mapa) {
    var k = Object.keys(mapa).sort(function (a, b) { return b.length - a.length; });
    if (!k.length || typeof s !== 'string') return s;
    // granica słowa jak Unicode \w w Pythonie (wspolne.py) — inaczej „obraz” podmieniało się w „obrazów”
    var re = new RegExp('(^|[^\\p{L}\\p{N}_])(' + k.join('|') + ')(?![\\p{L}\\p{N}_])', 'gu');
    // 21.12 runda 5: w komentarzu „# …” słowo zamienione na frazę (jako → as_a) pisze się ze spacjami: „as a step of pipeline”
    return s.split('\n').map(function (l) {
      var c = komentarzOd(l), kod = c < 0 ? l : l.slice(0, c), kom = c < 0 ? '' : l.slice(c);
      return kod.replace(re, function (m, p, n) { return p + mapa[n]; })
        + kom.replace(re, function (m, p, n) { var v = mapa[n]; return p + (n.indexOf('_') < 0 ? v.replace(/_/g, ' ') : v); });
    }).join('\n');
  }
  // indeks „#” zaczynającego komentarz Pythona (poza napisem w '…' / "…"), -1 gdy brak
  function komentarzOd(l) {
    var nap = null;
    for (var i = 0; i < l.length; i++) {
      var ch = l[i];
      if (nap) { if (ch === '\\') i++; else if (ch === nap) nap = null; continue; }
      if (ch === '"' || ch === "'") nap = ch;
      else if (ch === '#' && (i === 0 || /\s/.test(l[i - 1]))) return i;
    }
    return -1;
  }
  function nazwyWKodzie(x, mapa, klucz) {
    if (typeof x === 'string') {
      if (KOD_POLA[klucz]) return zmienNazwy(x, mapa);
      return x.replace(/<code>([\s\S]*?)<\/code>/g, function (m, c) { return '<code>' + zmienNazwy(c, mapa) + '</code>'; });
    }
    if (Array.isArray(x)) {
      if (klucz === 'opcje') return x.map(function (o) { return Array.isArray(o) ? o.map(function (y) { return zmienNazwy(y, mapa); }) : o; });   // 21.12 runda 5: także napis na przycisku (on="klient_id" → client_id)
      return x.map(function (y) { return nazwyWKodzie(y, mapa, klucz); });
    }
    if (x && typeof x === 'object') {
      var w = {};
      Object.keys(x).forEach(function (k) {
        if (klucz === 'ustaw') w[k] = zmienNazwy(x[k], mapa);
        else if (k === 'dalej' || k === 'id' || k === 'koncept' || k === 'param' || k === 'nazwa' || k === 'regula') w[k] = x[k];
        else w[k] = nazwyWKodzie(x[k], mapa, k);
      });
      return w;
    }
    return x;
  }

  // 21.12 runda 5: całe linijki kodu po angielsku (data/en/kod-teksty.js) — komentarze i napisy, których _nazwy (pojedyncze słowa) nie przetłumaczy
  function linieEn(t) {
    var M = window.EN_KOD_TEKSTY;
    return t.split('\n').map(function (l) { var k = l.trim(); return k && M.hasOwnProperty(k) ? l.slice(0, l.indexOf(k)) + M[k] + l.slice(l.indexOf(k) + k.length) : l; }).join('\n');
  }
  function kodTeksty(x, klucz) {
    if (typeof x === 'string') {
      if (KOD_POLA[klucz]) return linieEn(x);
      return x.indexOf('<code>') < 0 ? x : x.replace(/<code>([\s\S]*?)<\/code>/g, function (m, c) { return '<code>' + linieEn(c) + '</code>'; });
    }
    if (Array.isArray(x)) return x.map(function (y) { return kodTeksty(y, klucz); });
    if (x && typeof x === 'object') {
      var w = {};
      Object.keys(x).forEach(function (k) { w[k] = (k === 'dalej' || k === 'id' || k === 'koncept' || k === 'param' || k === 'nazwa' || k === 'regula') ? x[k] : kodTeksty(x[k], KOD_POLA[klucz] ? klucz : k); });
      return w;
    }
    return x;
  }

  // pełne komórki z window.CELLS_KOMPENDIUM: nałóż angielski tam, gdzie jest; resztę oznacz „bez tłumaczenia”
  function nalozNaKomorki() {
    if (!en) return;
    var arr = window.CELLS_KOMPENDIUM || [], N = nakladki();
    for (var i = 0; i < arr.length; i++) {
      var c = arr[i];
      if (!c || !c.id || c._jezyk === 'en') continue;   // 'pl' sprawdzane znowu — nakładka pliku mogła dojść później
      var n = N[c.id];
      if (n) {
        c = polacz(c, n);
        if (n._nazwy) { c = nazwyWKodzie(c, n._nazwy, ''); delete c._nazwy; }
        if (window.EN_KOD_TEKSTY) c = kodTeksty(c, '');
        arr[i] = c; c._jezyk = 'en';
      }
      else c._jezyk = 'pl';
    }
  }

  // szkielet z manifestu (lewy panel, zanim wczyta się treść)
  function nalozSzkielet(k) {
    if (!en || !k || !k.id) return;
    var t = indeks().tytuly[k.id];
    if (t) Object.keys(t).forEach(function (p) { if (k[p] !== undefined) k[p] = t[p]; });
  }

  function plikEn(sciezka) { return en ? (indeks().pliki[sciezka] || null) : null; }

  // napisy interfejsu (bez treści haseł — ta przychodzi z nakładek)
  var POMIN = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };
  // exact: dokładny napis (zawsze); poza hasłem bez tłumaczenia ([data-jezyk="pl"]) także wzorce i znane kawałki w środku napisu
  var _kawalki = null;
  function kawalki() {
    if (_kawalki !== null) return _kawalki;
    var k = Object.keys((window.EN_UI || {}).teksty || {}).filter(function (x) { return x.length >= 10; })
      .sort(function (a, b) { return b.length - a.length; });
    _kawalki = k.length ? new RegExp(k.map(function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|'), 'g') : false;
    return _kawalki;
  }
  function T(s, tylkoDokladne) {
    if (!en || !s) return s;
    var ui = window.EN_UI || {}, tk = ui.teksty || {};
    var t = s.trim();
    if (!t) return s;
    if (Object.prototype.hasOwnProperty.call(tk, t)) return s.replace(t, tk[t]);
    if (tylkoDokladne) return s;
    var w = s;
    (ui.wzorce || []).forEach(function (p) { w = w.replace(new RegExp(p[0], 'g'), p[1]); });
    var re = kawalki();
    if (re) w = w.replace(re, function (m) { return tk[m]; });
    return w;
  }
  function polskie(e) { return !!(e && e.closest && e.closest('[data-jezyk="pl"]')); }
  function tlumaczWezel(root) {
    if (!en || !root) return;
    if (root.nodeType === 3) { var v = T(root.nodeValue, polskie(root.parentElement)); if (v !== root.nodeValue) root.nodeValue = v; return; }
    if (root.nodeType !== 1 || POMIN[root.tagName] || (root.closest && root.closest('.CodeMirror, pre, code, .cm-placeholder'))) return;
    ['title', 'placeholder', 'aria-label'].forEach(function (a) {
      var v = root.getAttribute(a); if (v) { var x = T(v, polskie(root)); if (x !== v) root.setAttribute(a, x); }
    });
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) return (POMIN[n.tagName] || (n.classList && (n.classList.contains('CodeMirror') || n.classList.contains('cm-placeholder')))) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) { var t = T(n.nodeValue, polskie(n.parentElement)); if (t !== n.nodeValue) n.nodeValue = t; }
      else ['title', 'placeholder', 'aria-label'].forEach(function (a) {
        var v = n.getAttribute(a); if (v) { var x = T(v, polskie(n)); if (x !== v) n.setAttribute(a, x); }
      });
    }
  }

  function pokrycie() {
    var t = indeks(); return { przetlumaczone: t.ile || 0, wszystkie: t.wszystkie || 0 };
  }

  function ustaw(nowy) {
    try { localStorage.setItem(KLUCZ, nowy); } catch (e) { }
    var u = location.href.replace(/([?&])jezyk=(pl|en)&?/, '$1').replace(/[?&]$/, '');
    if (u !== location.href) location.href = u; else location.reload();
  }

  window.JEZYK = { kod: kod, en: en, T: T, polacz: polacz, nazwyWKodzie: nazwyWKodzie, zmienNazwy: zmienNazwy, nalozNaKomorki: nalozNaKomorki, nalozSzkielet: nalozSzkielet, plikEn: plikEn, tlumaczWezel: tlumaczWezel, pokrycie: pokrycie, ustaw: ustaw };

  function start() {
    var box = document.getElementById('jezyk'); if (!box) return;
    var bPl = box.querySelector('.jz-pl'), bEn = box.querySelector('.jz-en'), dymek = document.getElementById('jz-dymek'), czas = null;
    var akt = en ? bEn : bPl, inny = en ? bPl : bEn;
    akt.setAttribute('aria-current', 'true'); inny.removeAttribute('aria-current');
    box.classList.toggle('jz-tryb-en', en);
    if (en) {
      var p = pokrycie();
      dymek.innerHTML = p.przetlumaczone >= p.wszystkie ? 'English version<br><span>All ' + p.wszystkie + ' entries translated.</span>'   // 21.12 runda 4: przy 100% bez „the rest is shown in Polish”
        : 'English version — work in progress<br><span>' + p.przetlumaczone + ' of ' + p.wszystkie + ' entries translated; the rest is shown in Polish.</span>';
    } else {
      dymek.innerHTML = 'English version — work in progress<br><span>Wersja angielska w przygotowaniu — kliknij EN, żeby zobaczyć, co już jest.</span>';
    }
    function pokaz(ms) { dymek.hidden = false; clearTimeout(czas); if (ms) czas = setTimeout(ukryj, ms); }
    function ukryj() { clearTimeout(czas); dymek.hidden = true; }
    [bPl, bEn].forEach(function (b) {
      b.addEventListener('click', function (e) { e.stopPropagation(); var k = b === bEn ? 'en' : 'pl'; if (k !== kod) ustaw(k); else pokaz(3000); });
    });
    bEn.addEventListener('mouseenter', function () { pokaz(0); });
    bEn.addEventListener('mouseleave', function () { pokaz(3000); });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) ukryj(); });

    if (!en) return;
    tlumaczWezel(document.body);
    var kolejka = [], zaplanowane = false;
    new MutationObserver(function (lista) {
      lista.forEach(function (m) {
        if (m.type === 'attributes') kolejka.push(m.target);
        else m.addedNodes.forEach(function (n) { kolejka.push(n); });
      });
      if (zaplanowane) return;
      zaplanowane = true;
      requestAnimationFrame(function () { zaplanowane = false; var k = kolejka; kolejka = []; k.forEach(tlumaczWezel); });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['title', 'placeholder'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
