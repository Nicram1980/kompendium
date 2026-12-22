// Nakładka (overlay): otwiera wpis w panelu NAD bieżącym widokiem.
// „← Wróć" zamyka panel — zostajesz dokładnie tam, gdzie byłeś (bez nawigacji, bez utraty scrolla/wyników).
// Używane przez: odnośniki ⟳ (.analiza-xlink) oraz ↗ w wynikach wyszukiwarki semantycznej.
(function () {
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  let root = null, panel = null, ostatnie = null, historia = [], wymusSzeroko = false;

  function zbuduj() {
    if (root) return;
    root = document.createElement('div');
    root.className = 'nk-tlo';
    root.innerHTML = '<div class="nk-panel" role="dialog" aria-modal="true"></div>';
    document.body.appendChild(root);
    panel = root.querySelector('.nk-panel');
    root.addEventListener('click', e => { if (e.target === root) zamknij(); });
    // 22.12 runda 8: „Wstecz” w przeglądarce cofa w podglądzie (albo go zamyka), a nie stronę pod nim
    window.addEventListener('popstate', () => {
      if (!root.classList.contains('nk-on')) return;
      if (historia.length) { wpisHistorii(); const p = historia.pop(); pokaz(p.id, p.tab); } else zamknij(true);
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('nk-on')) wroc(); });
  }

  // jeden wpis w historii przeglądarki na otwarty podgląd (adres bez zmian)
  function wpisHistorii() { try { history.pushState({ nk: 1 }, ''); } catch (e) { /* plik lokalny */ } }

  function komorkaHtml(c) {
    const pid = 'nk-' + c.id;
    if (c.type === 'koncept' || c.type === 'metoda') {
      return (typeof renderujKomorke === 'function') ? renderujKomorke(c, pid) : '';
    }
    if (c.type === 'theory') {
      return '<div class="cell">' + (c.title ? '<h3 class="nk-h3">' + esc(c.title) + '</h3>' : '')
        + '<div class="cell-body">' + (c.html || '') + '</div></div>';
    }
    if (c.type === 'code') {
      return '<div class="cell"><div class="code-wrap" data-editor-for="' + pid + '"><div class="cm-placeholder">' + esc(c.code || '') + '</div></div>'
        + '<div class="cell-toolbar"><button class="run-btn" data-cell="' + pid + '" data-out="out-' + pid + '">▶ Uruchom</button></div>'
        + '<div class="output" id="out-' + pid + '"></div></div>';
    }
    if (c.type === 'section' || c.type === 'subsection') {
      return '<h3 class="nk-h3">' + esc(c.title || c.id) + '</h3>';
    }
    return '';
  }

  // Zbierz treść do pokazania dla danego id: koncept → + jego metody; sekcja → kolejne komórki do następnej sekcji.
  function zbierz(c, lista) {
    let html = komorkaHtml(c);
    if (c.type === 'koncept') {
      lista.filter(x => x.tab === c.tab && x.type === 'metoda' && x.koncept === c.id)
        .forEach(m => { html += komorkaHtml(m); });
    } else if (c.type === 'section' || c.type === 'subsection') {
      const i = lista.indexOf(c);
      let n = 0;
      for (let k = i + 1; k < lista.length && n < 40; k++) {
        const x = lista[k];
        if (x.tab !== c.tab) continue;
        if (x.type === 'section' || (c.type === 'subsection' && x.type === 'subsection')) break;
        if (x.type === 'metoda') continue;              // metody dochodzą przez swój koncept
        html += komorkaHtml(x);
        if (x.type === 'koncept') {
          lista.filter(m => m.tab === x.tab && m.type === 'metoda' && m.koncept === x.id).forEach(m => { html += komorkaHtml(m); });
        }
        n++;
      }
    }
    return html;
  }

  // Otwórz wpis. Jeśli nakładka już jest otwarta — zapamiętaj poprzedni wpis (historia),
  // żeby „← Wróć" cofał krok po kroku po grafie, a dopiero na końcu zamykał nakładkę.
  // opcje.szeroko (20.11, „⤢ Otwórz szeroko” przy haśle): ten podgląd od razu szeroki — bez zmiany zapamiętanego ⇔
  function otworz(id, tab, opcje) {
    if (!root || !root.classList.contains('nk-on')) wymusSzeroko = !!(opcje && opcje.szeroko);
    if (window.PRZEKIEROWANIA && window.PRZEKIEROWANIA[id]) { id = window.PRZEKIEROWANIA[id]; tab = undefined; }
    zbuduj();
    if (root.classList.contains('nk-on') && ostatnie && ostatnie.id !== id) historia.push(ostatnie);
    else if (!root.classList.contains('nk-on')) { historia = []; wpisHistorii(); }
    return pokaz(id, tab);
  }

  function wroc() {
    if (historia.length) { const p = historia.pop(); pokaz(p.id, p.tab); }
    else zamknij();
  }

  async function pokaz(id, tab) {
    ostatnie = { id, tab };
    const pop = historia.length ? historia[historia.length - 1] : null;
    const etykieta = pop ? ('← Wróć do: ' + esc(tytulWpisu(pop.id))) : '← Wróć tu, gdzie byłeś';
    panel.innerHTML = '<div class="nk-pasek"><button class="nk-wroc">' + etykieta + '</button>'
      + (historia.length ? '<button class="nk-zamknij">✕ Zamknij</button>' : '')
      + '<button class="nk-dzial">Otwórz w dziale ↗</button><button class="nk-szer" title="poszerz / zwęź podgląd">⇔ Poszerz / zwęź</button></div><div class="nk-tresc"><div class="pracownia-empty">Ładowanie…</div></div>';
    panel.querySelector('.nk-wroc').addEventListener('click', wroc);
    panel.classList.toggle('nk-szeroki', wymusSzeroko || !!window.__nkSzeroki);
    panel.querySelector('.nk-szer').addEventListener('click', () => {
      const teraz = !panel.classList.contains('nk-szeroki');
      wymusSzeroko = false; window.__nkSzeroki = teraz; panel.classList.toggle('nk-szeroki', teraz); });
    const zb = panel.querySelector('.nk-zamknij'); if (zb) zb.addEventListener('click', zamknij);
    panel.querySelector('.nk-dzial').addEventListener('click', () => {
      zamknij(true);
      if (typeof nawigujDoKomorki === 'function') nawigujDoKomorki(ostatnie.id, ostatnie.tab);
    });
    root.classList.add('nk-on');
    document.body.classList.add('nk-zablokuj');

    const lista = (typeof CELLS !== 'undefined') ? CELLS : [];
    let c = lista.find(x => x.id === id && (!tab || x.tab === tab)) || lista.find(x => x.id === id);
    const tabDoWczytania = (c && c.tab) || tab;
    try {
      if (tabDoWczytania && window.LOADER && LOADER.wczytajTab) await LOADER.wczytajTab(tabDoWczytania);
      if (typeof wtopPelneKomorki === 'function') wtopPelneKomorki();
    } catch (e) { /* pokaż, co jest */ }
    c = lista.find(x => x.id === id && (!tab || x.tab === tab)) || lista.find(x => x.id === id);

    const tresc = panel.querySelector('.nk-tresc');
    if (!c) {
      tresc.innerHTML = '<div class="pracownia-empty">Nie znalazłem wpisu „' + esc(id) + '". Spróbuj „Otwórz w dziale ↗".</div>';
      return;
    }
    const zrodlo = c.tab === 'leksykon' ? 'Leksykon' : (c.tab === 'analiza' ? 'Analiza' : 'Kompendium');
    tresc.innerHTML = '<div class="nk-zrodlo">' + zrodlo + '</div>' + (zbierz(c, lista) || '<div class="pracownia-empty">Brak treści do podglądu.</div>');
    // wpis Leksykonu otwiera się od razu rozwinięty (nie trzeba klikać nagłówka, panel „Co jeśli” od razu widoczny)
    const nag = tresc.querySelector('.metoda-naglowek[data-toggle-metoda][aria-expanded="false"]');
    if (nag) nag.click();
    if (typeof initLazyEditors === 'function') initLazyEditors();
    panel.scrollTop = 0;
  }

  function tytulWpisu(id) {
    const lista = (typeof CELLS !== 'undefined') ? CELLS : [];
    const c = lista.find(x => x.id === id);
    return c ? (c.title || c.nazwa || id) : id;
  }

  function zamknij(bezCofania) {
    historia = []; wymusSzeroko = false;
    if (!root) return;
    if (bezCofania !== true && root.classList.contains('nk-on') && history.state && history.state.nk) { try { history.back(); } catch (e) { /* nic */ } }
    root.classList.remove('nk-on');
    document.body.classList.remove('nk-zablokuj');
  }

  window.Nakladka = { otworz, zamknij };
})();
