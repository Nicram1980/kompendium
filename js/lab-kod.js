// KOLOROWANIE SKŁADNI — jedna wspólna funkcja dla WSZYSTKICH pól kodu Laboratorium (v90):
// Żywe wzory i Matematyka (zywe-wzory.js), Piaskownica (pandas / NumPy / Python / SQL), Warsztat ML, Parametry i atrybuty.
// Bez zewnętrznych bibliotek. Klasy: .k słowo kluczowe, .b funkcja wbudowana, .s napis, .n liczba, .c komentarz (szary, pochylony).
// Kolory: css/laboratorium.css (.kk …). Pola edytowalne (textarea[data-kolor]) dostają nakładkę: pod przezroczystym tekstem
// leży <pre> z pokolorowanym tym samym tekstem (kursor i zaznaczenie zostają z textarea).
(function (g) {
  'use strict';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const PY_K = 'import|from|as|for|in|def|return|if|else|elif|not|and|or|is|None|True|False|lambda|while|with|try|except|finally|raise|class|pass|break|continue|yield|global|del|assert';
  const PY_B = 'print|range|len|sum|round|zip|min|max|sorted|list|dict|set|tuple|int|float|str|bool|abs|enumerate|type|isinstance|map|filter|any|all|open';
  const SQL_K = 'SELECT|FROM|WHERE|GROUP|BY|ORDER|HAVING|JOIN|LEFT|RIGHT|INNER|OUTER|ON|AS|LIMIT|AND|OR|NOT|NULL|IS|LIKE|IN|DESC|ASC|DISTINCT|CASE|WHEN|THEN|ELSE|END|UNION|ALL|BETWEEN';
  const SQL_B = 'COUNT|SUM|AVG|MIN|MAX|ROUND|LENGTH|UPPER|LOWER|COALESCE';
  const RE = {
    python: new RegExp('\\b(' + PY_K + ')\\b|(?<![.\\w])(' + PY_B + ')(?=\\s*\\()|(\\b\\d+(?:\\.\\d+)?(?:[eE][-+]?\\d+)?\\b)', 'g'),
    sql: new RegExp('\\b(' + SQL_K + ')\\b|\\b(' + SQL_B + ')(?=\\s*\\()|(\\b\\d+(?:\\.\\d+)?\\b)', 'gi'),
  };
  function slowa(buf, jez) {
    return esc(buf).replace(RE[jez] || RE.python, (m, k, b, n) => k ? '<span class="k">' + k + '</span>' : b ? '<span class="b">' + b + '</span>' : '<span class="n">' + n + '</span>');
  }
  // koloruj(tekst, 'python' | 'sql') → HTML (tekst może mieć wiele linii; napisy w potrójnym cudzysłowie też)
  function koloruj(t, jez) {
    t = String(t == null ? '' : t); jez = jez || 'python';
    const kom = jez === 'sql' ? '--' : '#';
    let out = '', buf = '', i = 0;
    const zrzuc = () => { if (buf) out += slowa(buf, jez); buf = ''; };
    while (i < t.length) {
      const ch = t[i];
      if (t.startsWith(kom, i)) { zrzuc(); let j = t.indexOf('\n', i); if (j < 0) j = t.length; out += '<span class="c">' + esc(t.slice(i, j)) + '</span>'; i = j; continue; }
      if (ch === '"' || ch === "'") {
        const potr = t.startsWith(ch.repeat(3), i), zam = potr ? ch.repeat(3) : ch;
        let j = i + zam.length;
        while (j < t.length && !t.startsWith(zam, j)) { if (t[j] === '\\') j++; else if (!potr && t[j] === '\n') break; j++; }
        j = Math.min(t.length, j + (t.startsWith(zam, j) ? zam.length : 0));
        let pre = ''; const mm = jez === 'python' && buf.match(/(?:^|[^\w])([fFrRbB]{1,2})$/); if (mm) { pre = mm[1]; buf = buf.slice(0, -pre.length); }
        zrzuc(); out += '<span class="s">' + esc(pre + t.slice(i, j)) + '</span>'; i = j; continue;
      }
      buf += ch; i++;
    }
    zrzuc(); return out;
  }
  // tekst z jednym wyróżnionym fragmentem (np. kod wybranego kroku) — kolorujemy części osobno, wyróżnienie owija środek
  function kolorujZWyroznieniem(t, od, dl, jez, klasa) {
    if (od < 0 || !dl) return koloruj(t, jez);
    return koloruj(t.slice(0, od), jez) + '<span class="' + (klasa || 'hl') + '">' + koloruj(t.slice(od, od + dl), jez) + '</span>' + koloruj(t.slice(od + dl), jez);
  }
  // nakładka na textarea: <div.kk-ed><pre.kk-tlo/><textarea/></div>; textarea ma przezroczysty tekst, widać kolorowe tło
  function nakladka(ta) {
    if (!ta || ta.dataset.kkGotowe || !ta.parentNode) return;
    ta.dataset.kkGotowe = '1';
    const jez = ta.dataset.kolor || 'python', cs = getComputedStyle(ta);
    const w = document.createElement('div'); w.className = 'kk-ed';
    const pre = document.createElement('pre'); pre.className = 'kk kk-tlo'; pre.setAttribute('aria-hidden', 'true');
    ['fontFamily', 'fontSize', 'lineHeight', 'letterSpacing', 'tabSize', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderLeftWidth', 'borderRadius'].forEach(p => { pre.style[p] = cs[p]; });
    pre.style.background = cs.backgroundColor; pre.style.color = cs.color; pre.style.borderStyle = 'solid'; pre.style.borderColor = 'transparent'; pre.style.borderRightWidth = cs.borderRightWidth; pre.style.borderBottomWidth = cs.borderBottomWidth;
    ta.parentNode.insertBefore(w, ta); w.appendChild(pre); w.appendChild(ta);
    ta.classList.add('kk-przezr'); ta.setAttribute('wrap', 'off');
    const dopasuj = () => { pre.style.top = ta.offsetTop + 'px'; pre.style.left = ta.offsetLeft + 'px'; pre.style.width = ta.offsetWidth + 'px'; pre.style.height = ta.offsetHeight + 'px'; };
    const odswiez = () => { pre.innerHTML = koloruj(ta.value, jez) + '\n'; dopasuj(); pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; };
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(dopasuj).observe(ta);
    ta.addEventListener('input', odswiez); ta.addEventListener('scroll', () => { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; });
    odswiez();
  }
  // gotowy <pre> z kodem (Piaskownica, Warsztat ML, Parametry): kolorujemy jego tekst; wyróżnienia (<span class="hl">) zostają
  const KLASY_KK = /^(k|b|s|n|c)$/;
  function kolorujPre(pre) {
    if (!pre || pre.dataset.kk) return;
    pre.dataset.kk = '1'; pre.classList.add('kk');
    const jez = pre.dataset.kolor || (pre.classList.contains('pz-sql') ? 'sql' : 'python');
    const rob = el => [...el.childNodes].forEach(n => {
      if (n.nodeType === 3) { if (!n.nodeValue) return; const t = document.createElement('span'); t.innerHTML = koloruj(n.nodeValue, jez); n.replaceWith(...t.childNodes); }
      else if (n.nodeType === 1 && !KLASY_KK.test(n.className)) rob(n);
    });
    rob(pre);
  }
  // pola kodu Laboratorium (gotowe <pre>) — nowe pojawiają się przy każdym przerysowaniu, więc kolorujemy je automatycznie
  const PRE_SEL = '#page-laboratorium pre.pz-kod, #page-laboratorium pre.par-kod, #page-laboratorium .par-kod-dane pre.par-pre, pre[data-kolor]';
  // automatycznie: każde textarea[data-kolor] pojawiające się na stronie dostaje nakładkę, każde pole kodu — kolory
  if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined') {
    const skan = r => { if (!r || !r.querySelectorAll) return; r.querySelectorAll('textarea[data-kolor]').forEach(nakladka); r.querySelectorAll(PRE_SEL).forEach(kolorujPre); if (r.matches && r.matches(PRE_SEL)) kolorujPre(r); };
    const start = () => { skan(document.body); new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType !== 1 || (n.tagName === 'SPAN' && KLASY_KK.test(n.className))) return; if (n.matches && n.matches('textarea[data-kolor]')) nakladka(n); else skan(n); }))).observe(document.body, { childList: true, subtree: true }); };
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  }
  g.LAB_KOD = { koloruj, kolorujZWyroznieniem, kolorujPre, nakladka, esc };
})(typeof window !== 'undefined' ? window : globalThis);
