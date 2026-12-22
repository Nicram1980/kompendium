// „💬 Opinia” — przycisk w górnym pasku → okno z krótką opinią o kompendium.
// Wysyłka BEZ tokenu w stronie: przycisk otwiera na GitHubie gotowy formularz zgłoszenia
// (issue form z repo OPINIE_REPO, pola wypełnione z adresu). Zgłoszenie wysyła sam użytkownik,
// ze swojego konta GitHub; do tej chwili nic nie opuszcza przeglądarki.
// Bez konta GitHub: przycisk otwiera program pocztowy z gotowym tekstem (mailto), a „Kopiuj tekst” daje go do wklejenia w pocztę w przeglądarce.
// Strona NIE dokleja: imienia, maila, pseudonimu, ścieżek, treści kodu, dziennika nauki.
// Tekst przechodzi przez NaukaLog.anonimizuj (maile, telefony, ścieżki, adresy → [ukryte]).
(function () {
  const OPINIE_REPO = KOMPENDIUM.opinie, MAIL = KOMPENDIUM.mail;
  const SZABLON = 'opinia.yml';
  const MAX_POLE = 1500;   // URL ma limit (414 URI Too Long) — 3 pola po 1500 znaków mieszczą się
  const _L = (pl, en) => (window.JEZYK && window.JEZYK.en) ? en : pl;   // EN (runda 16) — po polsku bez zmian
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const anon = t => (window.NaukaLog ? NaukaLog.anonimizuj(t) : String(t || '')).trim().slice(0, MAX_POLE);

  // Otwarte hasło (adres #h/<id>) — tylko wtedy opinia może dotyczyć hasła; inaczej zawsze całego kompendium.
  function hasloTeraz() {
    const zak = String((typeof activeTab !== 'undefined' ? activeTab : window.activeTab) || '').trim();
    const m = /^#h\/([\w-]+)/.exec(location.hash || '');
    if (!m || zak === 'start') return null;
    const c = (window.CELLS || []).concat(typeof CELLS !== 'undefined' ? CELLS : []).find(x => x && x.id === m[1] && x.title);
    let t = c ? c.title : '';
    if (!t) { const n = nazwaHasla(m[1]); t = n === m[1] ? '' : n.replace(' (' + m[1] + ')', ''); }
    return { id: m[1], tytul: t || m[1] };
  }

  function nazwaHasla(id0) {
    const id = String(id0).replace(/^(nk|ws)-/, '');
    let t = '';
    if (window.MANIFEST) (MANIFEST.pliki || []).some(p => (p.komorki || []).some(k => { if (k && k.id === id) { t = k.nazwa || k.title || ''; return true; } return false; }));
    return t ? t + ' (' + id + ')' : id;
  }

  // Krótkie podsumowanie nauki z dziennika (NaukaLog) — same liczby i nazwy, bez kodu i pseudonimu.
  function podsumowanieNauki() {
    const zd = window.NaukaLog ? NaukaLog.historia() : [];
    if (!zd.length) return '';
    const dzien = ts => new Date(ts).toISOString().slice(0, 10);
    const norm = id => String(id || '').replace(/^(gen|pr)-/, '').replace(/-(solution|checker)$/, '');
    const top = (obj, n) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => k + ' ×' + v).join(', ');
    const otw = new Set(), zal = new Set(), podg = new Set(), B = {}, Q = {}, H = {};
    zd.forEach(e => {
      const id = norm(e.id);
      if (e.typ === 'zadanie' && id) otw.add(id);
      if (e.typ === 'sprawdz' && e.werdykt === 'ok' && id) zal.add(id);
      if (e.typ === 'rozwiazanie' && id) podg.add(id);
      if (e.typ === 'blad' && e.rodzaj) B[e.rodzaj] = (B[e.rodzaj] || 0) + 1;
      if (e.typ === 'zapytanie' && e.q) { const q = anon(e.q).toLowerCase(); if (q.length > 2) Q[q] = (Q[q] || 0) + 1; }
      if ((e.typ === 'podglad-metoda' || e.typ === 'szukaj-rozwin') && e.id) { const t = nazwaHasla(e.id); H[t] = (H[t] || 0) + 1; }
    });
    // wpisywanie zapisuje się w trakcie („ko”, „kowa”…) — zostaw tylko zapytania, które nie są początkiem dłuższych
    Object.keys(Q).forEach(q => { if (Object.keys(Q).some(r => r !== q && r.startsWith(q))) delete Q[q]; });
    const L = [_L('Okres: ', 'Period: ') + dzien(zd[0].ts) + ' – ' + dzien(zd[zd.length - 1].ts) + _L(', dni aktywnych: ', ', active days: ') + new Set(zd.map(e => dzien(e.ts))).size,
      _L('Zadania: otwarte ', 'Tasks: opened ') + otw.size + _L(', zaliczone ', ', passed ') + zal.size + _L(', z podglądem rozwiązania ', ', with solution peeked ') + podg.size];
    if (Object.keys(B).length) L.push(_L('Błędy w kodzie: ', 'Code errors: ') + top(B, 6));
    if (Object.keys(Q).length) L.push(_L('Wyszukiwania: ', 'Searches: ') + top(Q, 8));
    if (Object.keys(H).length) L.push(_L('Najczęściej otwierane hasła: ', 'Most opened entries: ') + top(H, 8));
    return L.join('\n').slice(0, MAX_POLE);
  }

  function wersja() {
    return (window.DLA_INNYCH ? _L('publiczna', 'public') : 'Marcina') + (window.JEZYK && window.JEZYK.en ? ', EN' : '') + ', ' + new Date().toISOString().slice(0, 10);
  }

  function dane(okno) {
    const v = s => okno.querySelector(s);
    const ocena = (okno.querySelector('input[name="op-ocena"]:checked') || {}).value || '';
    return {
      ocena: ocena,
      dobre: anon(v('#op-dobre').value),
      zle: anon(v('#op-zle').value),
      dotyczy: (() => { const h = okno._haslo; const r = okno.querySelector('input[name="op-dotyczy"]:checked');
        return h && r && r.value === 'haslo' ? _L('hasła: ', 'entry: ') + h.tytul + ' (#h/' + h.id + ')' : _L('całego kompendium', 'the whole compendium'); })(),
      aktywnosc: v('#op-nauka-on').checked ? podsumowanieNauki() : '',
      wersja: wersja()
    };
  }

  function adres(d) {
    const p = new URLSearchParams({ template: SZABLON, title: _L('Opinia', 'Feedback') + (d.ocena ? ' ' + d.ocena + '/5' : '') + (/^(hasła|entry): /.test(d.dotyczy) ? ' — ' + d.dotyczy.replace(/^(hasła|entry): /, '').replace(/ \(#h\/.*$/, '') : '') });
    ['ocena', 'dobre', 'zle', 'dotyczy', 'aktywnosc', 'wersja'].forEach(k => { if (d[k]) p.set(k, d[k]); });
    return 'https://github.com/' + OPINIE_REPO + '/issues/new?' + p.toString();
  }

  // Ten sam tekst co w podglądzie — do maila (droga bez konta GitHub)
  function tekst(d) {
    const p = (n, t) => t ? n + ': ' + t + '\n' : '';
    return p(_L('Dotyczy', 'About'), d.dotyczy) + p(_L('Ocena', 'Rating'), d.ocena ? d.ocena + '/5' : '') + p(_L('Co pomaga', 'What helps'), d.dobre)
      + p(_L('Co przeszkadza / czego brakuje', 'What gets in the way / what is missing'), d.zle) + p(_L('Podsumowanie nauki', 'Learning summary'), d.aktywnosc) + p(_L('Wersja strony', 'Site version'), d.wersja);
  }
  // krótszy limit niż w formularzu: Windows ucina adresy mailto powyżej ok. 2000 znaków — wtedy zostaje „Kopiuj tekst”
  const adresMail = d => 'mailto:' + MAIL + '?subject=' + encodeURIComponent(_L('Opinia o kompendium', 'Compendium feedback')) + '&body=' + encodeURIComponent(tekst(d));
  const MAX_MAILTO = 1900;
  const MAX_GITHUB = 7500;

  function podglad(d) {
    const w = (n, t) => '<tr><th>' + n + '</th><td>' + (t ? esc(t).replace(/\n/g, '<br>') : '<i>—</i>') + '</td></tr>';
    return '<table class="op-tab">' + w(_L('Dotyczy', 'About'), d.dotyczy) + w(_L('Ocena', 'Rating'), d.ocena ? d.ocena + ' / 5' : '') + w(_L('Co pomaga', 'What helps'), d.dobre) + w(_L('Co przeszkadza / czego brakuje', 'What gets in the way / what is missing'), d.zle)
      + (d.aktywnosc ? w(_L('Podsumowanie nauki', 'Learning summary'), d.aktywnosc) : '') + w(_L('Wersja strony', 'Site version'), d.wersja) + '</table>';
  }

  function otworz(tekstStartowy) {   // tekstStartowy: gotowe zdanie w polu „czego brakuje” (np. ➕ brak w łańcuchu pojęć)
    let tlo = document.getElementById('op-tlo');
    if (tlo) { tlo.hidden = false; wstawStart(tlo, tekstStartowy); ustawDotyczy(tlo.querySelector('#op-okno')); tlo.querySelector('#op-dobre').focus(); return; }
    tlo = document.createElement('div');
    tlo.id = 'op-tlo';
    tlo.innerHTML =
      '<div id="op-okno" role="dialog" aria-modal="true" aria-labelledby="op-tytul">'
      + _L('<button type="button" class="op-x" aria-label="Zamknij">×</button>', '<button type="button" class="op-x" aria-label="Close">×</button>')
      + _L('<h2 id="op-tytul">💬 Twoja opinia o kompendium</h2>', '<h2 id="op-tytul">💬 Your feedback on the compendium</h2>')
      + _L('<p class="op-lead">Dwa zdania wystarczą. Każda opinia pomaga poprawić stronę.</p>', '<p class="op-lead">Two sentences are enough. Every piece of feedback helps improve the site.</p>')
      + '<fieldset class="op-dotyczy" id="op-dotyczy" hidden></fieldset>'
      + _L('<fieldset class="op-ocena"><legend>Jak Ci się korzysta? <span>(opcjonalnie)</span></legend>', '<fieldset class="op-ocena"><legend>How is it going? <span>(optional)</span></legend>')
      +   [1, 2, 3, 4, 5].map(n => '<label><input type="radio" name="op-ocena" value="' + n + '"><span>' + n + '</span></label>').join('')
      +   _L('<small>1 = słabo, 5 = świetnie</small></fieldset>', '<small>1 = poor, 5 = great</small></fieldset>')
      + _L('<label class="op-pole">Co pomaga, co się podoba?<textarea id="op-dobre" rows="3" maxlength="', '<label class="op-pole">What helps, what do you like?<textarea id="op-dobre" rows="3" maxlength="') + MAX_POLE + _L('" placeholder="np. panel „Co jeśli…” przy modelach"></textarea></label>', '" placeholder="e.g. the “What if…” panel for models"></textarea></label>')
      + _L('<label class="op-pole">Co przeszkadza, czego brakuje?<textarea id="op-zle" rows="3" maxlength="', '<label class="op-pole">What gets in the way, what is missing?<textarea id="op-zle" rows="3" maxlength="') + MAX_POLE + _L('" placeholder="np. nie mogłem znaleźć, jak połączyć dwie tabele"></textarea></label>', '" placeholder="e.g. I could not find how to join two tables"></textarea></label>')
      + _L('<label class="op-check"><input type="checkbox" id="op-nauka-on"> Dołącz krótkie podsumowanie mojej nauki <span class="op-szary">(same liczby: zadania, nazwy błędów, wyszukiwania, otwierane hasła — bez Twojego kodu; zobaczysz je w podglądzie)</span></label>', '<label class="op-check"><input type="checkbox" id="op-nauka-on"> Attach a short summary of my learning <span class="op-szary">(numbers only: exercises, error names, searches, opened entries — without your code; you will see it in the preview)</span></label>')
      + _L('<details class="op-info"><summary>Co zbieramy i po co</summary>', '<details class="op-info"><summary>What we collect and why</summary>')
      +   '<ul>'
      +   _L('<li><b>Co:</b> tylko to, co widzisz w podglądzie niżej — czego dotyczy opinia (całe kompendium albo jedno hasło), ocena, Twoje dwa zdania i data, a jeśli zaznaczysz — krótkie podsumowanie nauki z tej przeglądarki. ', '<li><b>What:</b> only what you see in the preview below — what the feedback is about (the whole compendium or one entry), the rating, your two sentences and the date, and — if you tick it — a short learning summary from this browser. ')
      +     _L('Strona nie dokleja imienia, maila, nazwy komputera ani Twojego kodu. Maile, telefony i ścieżki plików w tekście zamienia na [ukryte].</li>', 'The site does not add your name, email, computer name or your code. Emails, phone numbers and file paths in the text are replaced with [ukryte] (hidden).</li>')
      +   _L('<li><b>Po co:</b> żeby poprawić kompendium — brakujące hasła, niejasne opisy, błędy; podsumowanie nauki pokazuje, które zadania są za trudne i czego ludzie szukają bez skutku.</li>', '<li><b>Why:</b> to improve the compendium — missing entries, unclear descriptions, errors; the learning summary shows which exercises are too hard and what people search for without success.</li>')
      +   _L('<li><b>Gdzie trafia:</b> jako publiczne zgłoszenie (issue) w repozytorium <a href="https://github.com/', '<li><b>Where it goes:</b> as a public issue in the repository <a href="https://github.com/') + OPINIE_REPO + '" target="_blank" rel="noopener">' + OPINIE_REPO + _L('</a> na GitHubie. ', '</a> on GitHub. ')
      +     _L('Widać je razem z Twoim loginem GitHub — nie wpisuj tam danych, których nie chcesz pokazać. <b>E-mail</b> trafia tylko do autora kompendium (widzi Twój adres) i nie jest publikowany.</li>', 'It is visible together with your GitHub login — do not write anything you do not want to show. An <b>e-mail</b> goes only to the author of the compendium (who sees your address) and is not published.</li>')
      +   _L('<li><b>Jak wysłać:</b> przycisk otwiera GitHub z wypełnionym formularzem; wysyłasz sam przyciskiem „Create”. Potrzebne darmowe konto GitHub. Bez konta: „Wyślij e-mailem” otwiera Twoją pocztę z gotowym tekstem. Do tej chwili nic nie opuszcza Twojej przeglądarki.</li>', '<li><b>How to send:</b> the button opens GitHub with the form filled in; you send it yourself with the “Create” button. A free GitHub account is needed. Without one, “Send by e-mail” opens your mail app with the text ready. Until then nothing leaves your browser.</li>')
      +   _L('<li><b>Jak poprawić lub usunąć:</b> swoje zgłoszenie możesz edytować na GitHubie; jeśli chcesz je usunąć, dopisz pod nim komentarz „usuń” — autor kompendium je skasuje. Opinię z maila poprawisz albo usuniesz, pisząc na ten sam adres.</li>', '<li><b>How to correct or delete:</b> you can edit your issue on GitHub; to delete it, add the comment “delete” under it — the author of the compendium will remove it. For e-mail feedback, write to the same address.</li>')
      +   '</ul></details>'
      + _L('<p class="op-szary">Wysyłając opinię, zgadzasz się, że jej treść może zostać wykorzystana w kompendium, także w wersjach udostępnianych na osobnej licencji (np. płatnym kursom).</p>', '<p class="op-szary">By sending feedback you agree that its content may be used in the compendium, also in versions shared under a separate license (e.g. with paid courses).</p>')
      + _L('<div class="op-podglad-nag">Podgląd — dokładnie to wyślesz:</div>', '<div class="op-podglad-nag">Preview — exactly this will be sent:</div>')
      + '<div id="op-podglad"></div>'
      + '<div class="op-akcje">'
      +   _L('<button type="button" id="op-wyslij" class="op-glowny">Otwórz formularz na GitHubie ↗</button>', '<button type="button" id="op-wyslij" class="op-glowny">Open the form on GitHub ↗</button>')
      +   _L('<button type="button" id="op-mail">✉ Wyślij e-mailem (bez konta GitHub)</button>', '<button type="button" id="op-mail">✉ Send by e-mail (no GitHub account)</button>')
      +   _L('<button type="button" id="op-kopiuj">📋 Kopiuj tekst</button>', '<button type="button" id="op-kopiuj">📋 Copy text</button>')
      + '</div>'
      + '<div id="op-info" aria-live="polite"></div>'
      + '</div>';
    document.body.appendChild(tlo);
    wstawStart(tlo, tekstStartowy);
    const okno = tlo.querySelector('#op-okno');
    const odswiez = () => {
      okno.querySelector('#op-podglad').innerHTML = podglad(dane(okno));
    };
    okno._odswiez = odswiez;
    okno.addEventListener('input', odswiez);
    okno.addEventListener('change', odswiez);
    const zamknij = () => { tlo.hidden = true; };
    okno.querySelector('.op-x').addEventListener('click', zamknij);
    tlo.addEventListener('click', e => { if (e.target === tlo) zamknij(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !tlo.hidden) zamknij(); });
    const info = okno.querySelector('#op-info');
    const gotowaOpinia = () => {
      const d = dane(okno);
      if (d.dobre || d.zle || d.ocena) return d;
      info.textContent = _L('Wpisz choć jedno zdanie albo wybierz ocenę.', 'Write at least one sentence or choose a rating.');
      return null;
    };
    const mailHtml = '<b>' + esc(MAIL) + '</b>';
    const kopiuj = async d => {
      try { await navigator.clipboard.writeText(tekst(d)); return true; }
      catch (e) {   // strona otwarta z pliku / starsza przeglądarka: zaznacz podgląd do ręcznego Ctrl+C
        const z = document.createRange(); z.selectNodeContents(okno.querySelector('#op-podglad'));
        const s = getSelection(); s.removeAllRanges(); s.addRange(z); return false;
      }
    };
    const pokazSkopiowane = ok => { info.innerHTML = (ok ? _L('✓ Tekst skopiowany. Wklej go do maila na adres ', '✓ Text copied. Paste it into an e-mail to ') : _L('Zaznaczyłem podgląd — naciśnij Ctrl+C i wklej do maila na adres ', 'The preview is selected — press Ctrl+C and paste it into an e-mail to ')) + mailHtml + '.'; };
    okno.querySelector('#op-kopiuj').addEventListener('click', async () => { const d = gotowaOpinia(); if (d) pokazSkopiowane(await kopiuj(d)); });
    okno.querySelector('#op-mail').addEventListener('click', async () => {
      const d = gotowaOpinia(); if (!d) return;
      const u = adresMail(d);
      if (u.length > MAX_MAILTO) { pokazSkopiowane(await kopiuj(d)); return; }
      location.href = u;
      info.innerHTML = _L('✓ Otwieram Twoją pocztę z gotowym tekstem. Nic się nie otworzyło? Kliknij „📋 Kopiuj tekst” i wklej go do maila na adres ', '✓ Opening your mail app with the text ready. Nothing opened? Click “📋 Copy text” and paste it into an e-mail to ') + mailHtml + '.';
    });
    okno.querySelector('#op-wyslij').addEventListener('click', () => {
      const d = gotowaOpinia(); if (!d) return;
      let u = adres(d);
      if (u.length > MAX_GITHUB) {   // GitHub odrzuca za długi adres — tekst do schowka, formularz pusty
        kopiuj(d);
        u = 'https://github.com/' + OPINIE_REPO + '/issues/new?template=' + SZABLON;
        window.open(u, '_blank', 'noopener');
        info.innerHTML = _L('✓ Tekst jest długi, więc go skopiowałem. Wklej go (Ctrl+V) w formularzu na GitHubie.', '✓ The text is long, so I copied it. Paste it (Ctrl+V) into the form on GitHub.');
        return;
      }
      window.open(u, '_blank', 'noopener');
      okno.querySelector('#op-info').innerHTML = _L('✓ Otworzyłem GitHub w nowej karcie. Sprawdź tekst i kliknij <b>Create</b>. Dziękuję!', '✓ GitHub opened in a new tab. Check the text and click <b>Create</b>. Thank you!')
        + _L('<br><span class="op-szary">Nie otworzyło się? <a href="', '<br><span class="op-szary">It did not open? <a href="') + esc(u) + _L('" target="_blank" rel="noopener">Otwórz stronę zgłoszenia</a>.</span>', '" target="_blank" rel="noopener">Open the issue page</a>.</span>');
    });
    ustawDotyczy(okno);
    okno.querySelector('#op-dobre').focus();
  }

  function wstawStart(tlo, t) {
    const pole = tlo.querySelector('#op-zle');
    if (typeof t === 'string' && t && !pole.value.includes(t)) pole.value = (pole.value ? pole.value + '\n' : '') + t;
  }

  // Wybór „Twoja opinia dotyczy” — tylko gdy jest otwarte hasło; domyślnie całe kompendium.
  function ustawDotyczy(okno) {
    const h = hasloTeraz(); okno._haslo = h;
    const fs = okno.querySelector('#op-dotyczy');
    fs.hidden = !h;
    fs.innerHTML = h ? _L('<legend>Twoja opinia dotyczy:</legend>', '<legend>Your feedback is about:</legend>')
      + _L('<label><input type="radio" name="op-dotyczy" value="calosc" checked> całego kompendium</label>', '<label><input type="radio" name="op-dotyczy" value="calosc" checked> the whole compendium</label>')
      + _L('<label><input type="radio" name="op-dotyczy" value="haslo"> tego hasła: <b>', '<label><input type="radio" name="op-dotyczy" value="haslo"> this entry: <b>') + esc(h.tytul) + '</b></label>' : '';
    if (okno._odswiez) okno._odswiez();
  }

  window.OpiniaKompendium = { otworz, adres, adresMail, tekst, OPINIE_REPO };

  function przycisk() {
    const nav = document.getElementById('tab-nav');
    if (!nav || document.getElementById('op-btn')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'op-btn'; b.textContent = _L('💬 Opinia', '💬 Feedback');
    b.title = _L('Napisz, co pomaga, a co przeszkadza', 'Write what helps and what gets in the way');
    b.addEventListener('click', () => otworz());
    const jz = document.getElementById('jezyk');
    nav.insertBefore(b, jz || null);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', przycisk); else przycisk();
})();
