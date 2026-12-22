// EDYTOR ZAPASOWY (20.12, paczka D) — gdy CodeMirror nie doszedł z żadnego CDN (szkoła / firma blokuje cdnjs i jsdelivr,
// brak internetu), kod przykładów nie może zniknąć. Zamiast edytora z kolorami: zwykłe pole tekstowe z tym samym kodem.
// Udaje tylko tę część API CodeMirror, której używa strona (getValue / setValue / focus / getWrapperElement…);
// każda inna metoda jest bezpieczną „pustą” funkcją (Proxy), więc zwijanie danych, podpowiedzi itd. po prostu się nie pokażą.
(function () {
  'use strict';
  if (typeof window.CodeMirror !== 'undefined') return;
  console.warn('CodeMirror niedostępny (CDN) — edytor zapasowy (zwykłe pole tekstowe).');

  const NIC = new Proxy(function () { }, { get: (t, k) => (k === 'then' ? undefined : NIC), apply: () => NIC });

  function edytor(ta, opcje) {
    opcje = opcje || {};
    ta.classList.add('cm-zapas');
    ta.spellcheck = false;
    ta.setAttribute('autocomplete', 'off');
    if (opcje.readOnly) ta.readOnly = true;
    if (opcje.value !== undefined) ta.value = opcje.value;
    const dopasuj = () => { ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 4) + 'px'; };
    ta.addEventListener('input', dopasuj);
    ta.addEventListener('keydown', (e) => {   // Tab wstawia 4 spacje (jak w edytorze), zamiast wychodzić z pola
      if (e.key !== 'Tab' || e.shiftKey || ta.readOnly) return;
      e.preventDefault();
      const a = ta.selectionStart, b = ta.selectionEnd;
      ta.value = ta.value.slice(0, a) + '    ' + ta.value.slice(b);
      ta.selectionStart = ta.selectionEnd = a + 4;
      ta.dispatchEvent(new Event('input'));
    });
    const linie = () => ta.value.split('\n');
    const api = {
      getValue: () => ta.value,
      setValue: (v) => { ta.value = String(v == null ? '' : v); requestAnimationFrame(dopasuj); },
      getWrapperElement: () => ta,
      getTextArea: () => ta,
      getInputField: () => ta,
      focus: () => ta.focus(),
      refresh: dopasuj,
      setOption: (k, v) => { if (k === 'readOnly') ta.readOnly = !!v; },
      getOption: (k) => (k === 'readOnly' ? ta.readOnly : opcje[k]),
      lineCount: () => linie().length,
      getLine: (i) => linie()[i],
      firstLine: () => 0,
      lastLine: () => linie().length - 1,
      getCursor: () => { const p = ta.value.slice(0, ta.selectionStart).split('\n'); return { line: p.length - 1, ch: p[p.length - 1].length }; },
      replaceRange: (t) => { const a = ta.selectionStart; ta.value = ta.value.slice(0, a) + t + ta.value.slice(a); dopasuj(); },
      on: (zd, fn) => { if (zd === 'change' || zd === 'changes') ta.addEventListener('input', () => fn(api)); },
      operation: (fn) => fn(),
      getDoc: () => api,
    };
    requestAnimationFrame(dopasuj);
    return new Proxy(api, { get: (t, k) => (k in t ? t[k] : (k === 'then' ? undefined : NIC)) });
  }

  // CodeMirror(miejsce, opcje) — edytor tylko do odczytu w blokach kodu (uruchom-u-mnie.js)
  function CodeMirror(miejsce, opcje) {
    const ta = document.createElement('textarea');
    if (typeof miejsce === 'function') miejsce(ta); else if (miejsce) miejsce.appendChild(ta);
    return edytor(ta, opcje);
  }
  CodeMirror.fromTextArea = (ta, opcje) => edytor(ta, opcje);
  CodeMirror.Pass = {};
  CodeMirror.zapasowy = true;
  CodeMirror.defineMode = CodeMirror.defineMIME = CodeMirror.defineOption = CodeMirror.registerHelper = function () { };
  window.CodeMirror = CodeMirror;
})();
