// Pracownia → „📤 Raport i moje dane”.
// Użytkownik widzi, co strona zapisuje, może to wyłączyć/wyczyścić, a raport składa SAM:
// wybiera części, usuwa pojedyncze pozycje, ogląda dokładną zawartość pliku i dopiero wtedy zapisuje plik
// (np. na pendrive). Strona niczego nie wysyła do internetu.
// Na dole: „Dla mentora” — wczytanie wielu raportów naraz i zestawienie.
(function () {
  const _L = (pl, en) => (window.JEZYK && window.JEZYK.en) ? en : pl;   // EN (runda 16) — po polsku bez zmian
  const esc = t => String(t === undefined || t === null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dataPL = ts => new Date(ts).toLocaleString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const dzien = ts => new Date(ts).toISOString().slice(0, 10);
  const norm = id => String(id || '').replace(/^(gen|pr)-/, '').replace(/-(solution|checker)$/, '');

  const CZESCI = [
    ['zadania', _L('Zadania', 'Tasks'), _L('które zadania otwierałeś, ile było prób „Sprawdź wynik”, czy zaliczone, ile to trwało, czy podglądałeś rozwiązanie', 'which tasks you opened, how many “Check result” attempts, whether passed, how long it took, whether you peeked at the solution')],
    ['bledy', _L('Błędy w kodzie', 'Code errors'), _L('tylko NAZWA błędu (np. KeyError) i w którym zadaniu — bez treści Twojego kodu', 'only the error NAME (e.g. KeyError) and in which task — without the content of your code')],
    ['opinie', _L('Opinie', 'Feedback'), _L('Twoje 👍/👎 i komentarze pod zadaniami oraz uwagi ogólne z tej strony', 'your 👍/👎 and comments under tasks, plus general remarks from this page')],
    ['wyszukiwania', _L('Wyszukiwania', 'Searches'), _L('czego szukałeś w wyszukiwarce (pomaga znaleźć brakujące hasła)', 'what you searched for (helps find missing entries)')],
    ['przegladanie', _L('Przeglądane hasła', 'Viewed entries'), _L('które hasła kompendium otwierałeś najczęściej', 'which compendium entries you opened most often')],
    ['technika', _L('Dane techniczne', 'Technical data'), _L('tryb strony, przeglądarka, system, rozmiar ekranu, błędy samej strony', 'site mode, browser, system, screen size, errors of the site itself')]
  ];
  const stan = { czesci: new Set(CZESCI.map(c => c[0])), wyklucz: new Set(), uwagi: '', otwarte: new Set() };

  function tytulZadania(id, zdarzenia) {
    const z = zdarzenia.find(e => norm(e.id) === id && e.tytul);
    if (z) return z.tytul;
    const c = (typeof CELLS !== 'undefined') ? CELLS.find(x => x.id === id) : null;
    return c ? c.title : id;
  }

  function technika(zd) {
    const ua = navigator.userAgent;
    const prz = (/Edg\/(\d+)/.exec(ua) && 'Edge ' + /Edg\/(\d+)/.exec(ua)[1]) || (/Firefox\/(\d+)/.exec(ua) && 'Firefox ' + /Firefox\/(\d+)/.exec(ua)[1])
      || (/Chrome\/(\d+)/.exec(ua) && 'Chrome ' + /Chrome\/(\d+)/.exec(ua)[1]) || (/Version\/(\d+).*Safari/.exec(ua) && 'Safari ' + /Version\/(\d+)/.exec(ua)[1]) || _L('inna', 'other');
    const sys = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Mac OS/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : _L('inny', 'other');
    const tryb = location.protocol === 'file:' ? _L('ograniczony (plik index.html)', 'limited (index.html file)') : /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? ((window.NaukaLog && NaukaLog.bridgeOk()) ? _L('pełny (START-Kompendium + Claude Code)', 'full (START-Kompendium + Claude Code)') : _L('lokalny serwer, bez Claude Code', 'local server, without Claude Code')) : _L('strona w internecie', 'website on the internet');
    const bs = {};
    zd.filter(e => e.typ === 'blad-strony').forEach(e => { bs[e.msg] = (bs[e.msg] || 0) + 1; });
    return { tryb, przegladarka: prz, system: sys, ekran: screen.width + '×' + screen.height, bledy_strony: Object.entries(bs).map(([msg, ile]) => ({ msg, ile })) };
  }

  // Składa raport z dziennika. Zwraca też „wiersze” do podglądu (z kluczami do wykluczania).
  function zbuduj() {
    const zd = (window.NaukaLog ? NaukaLog.historia() : []);
    const R = { format: 'kompendium-raport', wersja: 1, pseudonim: (window.NaukaLog && NaukaLog.pseudonim()) || 'anonim', utworzono: new Date().toISOString() };
    if (zd.length) R.okres = { od: dzien(zd[0].ts), do: dzien(zd[zd.length - 1].ts), dni_aktywnych: new Set(zd.map(e => dzien(e.ts))).size };

    if (stan.czesci.has('zadania')) {
      const Z = {};
      const jestZad = id => /^(zad-|cw-|ai-)/.test(id) || ((typeof CELLS !== 'undefined') && CELLS.some(c => c.id === id && c.type === 'exercise'));
      zd.forEach(e => {
        const surowe = String(e.id || ''), id = norm(surowe);
        if (!id || !['zadanie', 'uruchom', 'sprawdz', 'rozwiazanie', 'blad'].includes(e.typ) || !jestZad(id)) return;
        const z = Z[id] || (Z[id] = { id, tytul: '', otwarto: 0, uruchomienia: 0, proby: 0, zaliczone: false, werdykty: {}, czas_do_zaliczenia_min: null, podgladal_rozwiazanie: false, bledy: 0, _start: e.ts });
        if (e.typ === 'zadanie') z.otwarto++;
        if (e.typ === 'uruchom' && !/-solution$/.test(surowe)) z.uruchomienia++;
        if (e.typ === 'rozwiazanie' || (e.typ === 'uruchom' && /-solution$/.test(surowe))) z.podgladal_rozwiazanie = true;
        if (e.typ === 'blad') z.bledy++;
        if (e.typ === 'sprawdz' && e.werdykt) {
          z.proby++; z.werdykty[e.werdykt] = (z.werdykty[e.werdykt] || 0) + 1;
          if (e.werdykt === 'ok' && !z.zaliczone) { z.zaliczone = true; z.czas_do_zaliczenia_min = Math.max(0, Math.round((e.ts - z._start) / 60000)); }
        }
      });
      R.zadania = Object.values(Z).map(z => { delete z._start; z.tytul = tytulZadania(z.id, zd); return z; })
        .filter(z => !stan.wyklucz.has('zadania|' + z.id));
    }
    if (stan.czesci.has('bledy')) {
      const B = {};
      zd.filter(e => e.typ === 'blad').forEach(e => {
        const b = B[e.rodzaj] || (B[e.rodzaj] = { rodzaj: e.rodzaj, ile: 0, zadania: new Set() });
        b.ile++; if (e.id) b.zadania.add(norm(e.id));
      });
      R.bledy = Object.values(B).sort((a, b) => b.ile - a.ile).map(b => ({ rodzaj: b.rodzaj, ile: b.ile, zadania: [...b.zadania].slice(0, 15) }))
        .filter(b => !stan.wyklucz.has('bledy|' + b.rodzaj));
    }
    if (stan.czesci.has('opinie')) {
      R.opinie = zd.filter(e => e.typ === 'opinia').map(e => ({ kiedy: dzien(e.ts), id: norm(e.id), tytul: e.tytul || tytulZadania(norm(e.id), zd), ocena: e.ocena > 0 ? '👍' : '👎', komentarz: e.komentarz || '' }))
        .filter(o => !stan.wyklucz.has('opinie|' + o.id + '|' + o.kiedy + '|' + o.komentarz));
      const u = window.NaukaLog ? NaukaLog.anonimizuj(stan.uwagi).trim() : '';
      if (u) R.uwagi_ogolne = u.slice(0, 2000);
    }
    if (stan.czesci.has('wyszukiwania')) {
      const Q = {};
      // wpisywanie jest zapisywane w trakcie („ko”, „kowa”, „kowar”…) — liczymy tylko to, co zostało wpisane do końca:
      // pomijamy zapytanie, jeśli w ciągu 60 s po nim przyszło dłuższe, które się od niego zaczyna
      const zq = zd.filter(e => e.typ === 'zapytanie' && e.q).map(e => ({ ts: e.ts, q: e.q.trim().toLowerCase() })).filter(e => e.q);
      zq.forEach((e, i) => { if (zq.slice(i + 1).some(f => f.ts - e.ts <= 60000 && f.q !== e.q && f.q.startsWith(e.q))) return; Q[e.q] = (Q[e.q] || 0) + 1; });
      R.wyszukiwania = Object.entries(Q).sort((a, b) => b[1] - a[1]).map(([q, ile]) => ({ q, ile })).filter(w => !stan.wyklucz.has('wyszukiwania|' + w.q));
    }
    if (stan.czesci.has('przegladanie')) {
      const P = {};
      zd.filter(e => (e.typ === 'podglad-metoda' || e.typ === 'szukaj-rozwin') && e.id).forEach(e => { P[e.id] = (P[e.id] || 0) + 1; });
      R.przegladane = Object.entries(P).sort((a, b) => b[1] - a[1]).slice(0, 30).map(([id, ile]) => ({ id, ile })).filter(p => !stan.wyklucz.has('przegladanie|' + p.id));
    }
    if (stan.czesci.has('technika')) R.technika = technika(zd);
    return R;
  }

  const x = k => '<button class="rap-x" data-k="' + esc(k) + _L('" title="nie dołączaj tego do raportu">✕</button>', '" title="do not include this in the report">✕</button>');
  function tabela(nag, wiersze) {
    if (!wiersze.length) return _L('<div class="rap-pusto">— brak danych —</div>', '<div class="rap-pusto">— no data —</div>');
    return '<table class="rap-tab"><tr>' + nag.map(n => '<th>' + n + '</th>').join('') + '<th></th></tr>' + wiersze.join('') + '</table>';
  }
  function podglad(R) {
    let h = '';
    // każda część zwijana; w nagłówku liczba pozycji, żeby od razu było widać, co jest w środku
    const ile = { zadania: (R.zadania || []).length, bledy: (R.bledy || []).length, opinie: (R.opinie || []).length + (R.uwagi_ogolne ? 1 : 0), wyszukiwania: (R.wyszukiwania || []).length, przegladanie: (R.przegladane || []).length, technika: null };
    const sek = (id, tresc) => { const c = CZESCI.find(c => c[0] === id); const n = ile[id]; h += '<details class="rap-sek"' + (stan.otwarte.has(id) ? ' open' : '') + ' data-sek="' + id + '"><summary><h4>' + c[1] + (n === null ? '' : ' <span class="rap-ile">(' + n + ')</span>') + '</h4></summary>' + tresc + '</details>'; };
    if (R.zadania) sek('zadania', tabela([_L('zadanie', 'task'), _L('otwarte', 'opened'), _L('uruchomień', 'runs'), _L('prób „Sprawdź”', '“Check” attempts'), _L('zaliczone', 'passed'), _L('czas do zaliczenia', 'time to pass'), _L('podgląd rozwiązania', 'peeked at solution'), _L('błędów', 'errors')],
      R.zadania.map(z => '<tr><td>' + esc(z.tytul) + '<br><small>' + esc(z.id) + '</small></td><td>' + z.otwarto + '</td><td>' + z.uruchomienia + '</td><td>' + z.proby + '</td><td>' + (z.zaliczone ? '✅' : '—') + '</td><td>' + (z.czas_do_zaliczenia_min === null ? '—' : z.czas_do_zaliczenia_min + ' min') + '</td><td>' + (z.podgladal_rozwiazanie ? _L('tak', 'yes') : _L('nie', 'no')) + '</td><td>' + z.bledy + '</td><td>' + x('zadania|' + z.id) + '</td></tr>')));
    if (R.bledy) sek('bledy', tabela([_L('błąd', 'error'), _L('ile razy', 'how many times'), _L('w zadaniach', 'in tasks')], R.bledy.map(b => '<tr><td><code>' + esc(b.rodzaj) + '</code></td><td>' + b.ile + '</td><td><small>' + esc(b.zadania.join(', ')) + '</small></td><td>' + x('bledy|' + b.rodzaj) + '</td></tr>')));
    if (R.opinie) sek('opinie', tabela([_L('kiedy', 'when'), _L('zadanie', 'task'), _L('ocena', 'rating'), _L('komentarz', 'comment')], R.opinie.map(o => '<tr><td>' + esc(o.kiedy) + '</td><td>' + esc(o.tytul) + '</td><td>' + esc(o.ocena) + '</td><td>' + esc(o.komentarz) + '</td><td>' + x('opinie|' + o.id + '|' + o.kiedy + '|' + o.komentarz) + '</td></tr>'))
      + (R.uwagi_ogolne ? _L('<div class="rap-uw"><b>Uwagi ogólne:</b> ', '<div class="rap-uw"><b>General remarks:</b> ') + esc(R.uwagi_ogolne) + '</div>' : ''));
    if (R.wyszukiwania) sek('wyszukiwania', tabela([_L('szukane', 'searched for'), _L('ile razy', 'how many times')], R.wyszukiwania.map(w => '<tr><td>' + esc(w.q) + '</td><td>' + w.ile + '</td><td>' + x('wyszukiwania|' + w.q) + '</td></tr>')));
    if (R.przegladane) sek('przegladanie', tabela([_L('hasło (id)', 'entry (id)'), _L('ile razy', 'how many times')], R.przegladane.map(p => '<tr><td>' + esc(p.id) + '</td><td>' + p.ile + '</td><td>' + x('przegladanie|' + p.id) + '</td></tr>')));
    if (R.technika) sek('technika', '<table class="rap-tab">' + [[_L('tryb strony', 'site mode'), R.technika.tryb], [_L('przeglądarka', 'browser'), R.technika.przegladarka], ['system', R.technika.system], [_L('ekran', 'screen'), R.technika.ekran], [_L('błędy strony', 'site errors'), R.technika.bledy_strony.map(b => b.msg + ' (' + b.ile + '×)').join('; ') || _L('brak', 'none')]]
      .map(r => '<tr><th>' + r[0] + '</th><td>' + esc(r[1]) + '</td></tr>').join('') + '</table>');
    return h || _L('<div class="rap-pusto">Nie wybrano żadnej części — raport będzie zawierał tylko pseudonim i datę.</div>', '<div class="rap-pusto">No part selected — the report will contain only the nickname and the date.</div>');
  }

  function nazwaPliku(R) {
    const p = String(R.pseudonim || 'anonim').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/Ł/g, 'L').replace(/[^A-Za-z0-9_-]+/g, '_').slice(0, 30) || 'anonim';
    return 'raport-' + p + '-' + R.utworzono.slice(0, 10) + '.json';
  }
  function pobierz(nazwa, tekst) {
    const blob = new Blob([tekst], { type: 'application/json' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = nazwa; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  window.widokRaport = async function (cont) {
    const NL = window.NaukaLog;
    const n = NL ? NL.liczba() : 0;
    cont.innerHTML =
      _L('<div class="pracownia-tytul">📤 Raport i moje dane</div>', '<div class="pracownia-tytul">📤 Report and my data</div>')
      + _L('<div class="rap-intro">🔒 <b>Wszystko zostaje na Twoim komputerze.</b> Strona nic nie wysyła do internetu. Raport to zwykły plik tekstowy, który <b>sam</b> zapisujesz i <b>sam</b> decydujesz, czy go komuś przekazać (np. na pendrive). Przed zapisaniem widzisz dokładnie, co w nim jest.</div>', '<div class="rap-intro">🔒 <b>Everything stays on your computer.</b> The site sends nothing to the internet. The report is a plain text file that <b>you</b> save and <b>you</b> decide whether to hand it to anyone (e.g. on a USB stick). Before saving you see exactly what is in it.</div>')
      + '<div class="rap-dwie">'
      +   _L('<div class="rap-kol"><h4>Co strona zapisuje</h4><ul>', '<div class="rap-kol"><h4>What the site records</h4><ul>') + CZESCI.map(c => '<li><b>' + c[1] + '</b> — ' + c[2] + '</li>').join('') + '</ul></div>'
      +   _L('<div class="rap-kol"><h4>Czego NIGDY nie zapisuje</h4><ul><li>imienia, nazwiska, maila, telefonu</li><li>nazwy komputera i ścieżek do plików</li><li>treści Twojego kodu</li><li>haseł i niczego spoza tej strony</li></ul>', '<div class="rap-kol"><h4>What it NEVER records</h4><ul><li>first name, surname, email, phone</li><li>computer name and file paths</li><li>the content of your code</li><li>passwords or anything outside this site</li></ul>')
      +   _L('<div class="rap-mini">Maile i numery telefonów wpisane przypadkiem w komentarz są zamieniane na <code>[ukryte]</code>.</div></div>', '<div class="rap-mini">Emails and phone numbers typed into a comment by accident are replaced with <code>[ukryte]</code> (hidden).</div></div>')
      + '</div>'
      + '<div class="rap-ust">'
      +   '<label class="rap-sw"><input type="checkbox" id="rap-on"' + (NL && NL.wlaczone() ? ' checked' : '') + _L('> Zapisuj moją aktywność</label>', '> Record my activity</label>')
      +   _L('<span class="rap-licz">zapisanych zdarzeń: <b>', '<span class="rap-licz">recorded events: <b>') + n + '</b>' + (NL && NL.bridgeOk() ? _L(' · kopia także w pliku <code>logi/aktywnosc.jsonl</code> na tym komputerze', ' · a copy also in the file <code>logi/aktywnosc.jsonl</code> on this computer') : '') + '</span>'
      +   _L('<button id="rap-czysc" class="hist-czysc-btn">🗑 Wyczyść moje dane</button>', '<button id="rap-czysc" class="hist-czysc-btn">🗑 Clear my data</button>')
      + '</div>'
      + _L('<h3 class="rap-h">Mój raport</h3>', '<h3 class="rap-h">My report</h3>')
      + '<div class="rap-form">'
      +   _L('<label>Pseudonim <input id="rap-pseudo" type="text" maxlength="30" placeholder="np. Kot123 (nie wpisuj imienia i nazwiska)" value="', '<label>Nickname <input id="rap-pseudo" type="text" maxlength="30" placeholder="e.g. Cat123 (do not enter your name and surname)" value="') + esc(NL ? NL.pseudonim() : '') + '"></label>'
      +   _L('<label class="rap-uwagi">Uwagi ogólne o stronie (opcjonalnie) <textarea id="rap-uwagi" rows="2" placeholder="Co pomaga, co przeszkadza, czego brakuje?">', '<label class="rap-uwagi">General remarks about the site (optional) <textarea id="rap-uwagi" rows="2" placeholder="What helps, what gets in the way, what is missing?">') + esc(stan.uwagi) + '</textarea></label>'
      +   _L('<div class="rap-czesci">Dołącz do raportu: ', '<div class="rap-czesci">Include in the report: ') + CZESCI.map(c => '<label><input type="checkbox" data-cz="' + c[0] + '"' + (stan.czesci.has(c[0]) ? ' checked' : '') + '> ' + c[1] + '</label>').join(' ') + '</div>'
      + '</div>'
      + _L('<div class="rap-mini">Podgląd poniżej to <b>dokładnie</b> to, co znajdzie się w pliku. Krzyżykiem ✕ usuniesz pojedynczą pozycję z tego raportu (z Twojej historii nie znika).</div>', '<div class="rap-mini">The preview below is <b>exactly</b> what will be in the file. The ✕ removes a single item from this report (it stays in your history).</div>')
      + '<div id="rap-podglad"></div>'
      + _L('<details class="rap-surowy"><summary>Pokaż dokładną zawartość pliku (tekst)</summary><pre id="rap-json"></pre></details>', '<details class="rap-surowy"><summary>Show the exact file content (text)</summary><pre id="rap-json"></pre></details>')
      + _L('<div class="rap-akcje"><button id="rap-zapisz" class="gen-ocen-btn">💾 Zapisz raport do pliku</button><span id="rap-info" class="rap-mini"></span></div>', '<div class="rap-akcje"><button id="rap-zapisz" class="gen-ocen-btn">💾 Save the report to a file</button><span id="rap-info" class="rap-mini"></span></div>')
      + _L('<details class="rap-prow"><summary>👩‍🏫 Dla mentora: zestawienie raportów kilku osób</summary>', '<details class="rap-prow"><summary>👩‍🏫 For a mentor: summary of several people’s reports</summary>')
      +   _L('<div class="rap-mini">Wybierz jeden lub wiele plików <code>raport-*.json</code> (np. z pendrive). Pliki czytane są tylko tutaj, w przeglądarce.</div>', '<div class="rap-mini">Choose one or more <code>raport-*.json</code> files (e.g. from a USB stick). The files are read only here, in the browser.</div>')
      +   '<input type="file" id="rap-pliki" accept=".json,application/json" multiple><div id="rap-zest"></div></details>';

    const odswiez = () => {
      const R = zbuduj();
      cont.querySelector('#rap-podglad').innerHTML = podglad(R);
      cont.querySelector('#rap-json').textContent = JSON.stringify(R, null, 2);
      cont.querySelectorAll('.rap-x').forEach(b => b.addEventListener('click', () => { stan.wyklucz.add(b.dataset.k); odswiez(); }));
      cont.querySelectorAll('#rap-podglad details[data-sek]').forEach(d => d.addEventListener('toggle', () => { d.open ? stan.otwarte.add(d.dataset.sek) : stan.otwarte.delete(d.dataset.sek); }));
      return R;
    };
    odswiez();

    cont.querySelector('#rap-on').addEventListener('change', e => { if (NL) NL.ustawWlaczone(e.target.checked); });
    cont.querySelector('#rap-czysc').addEventListener('click', () => {
      if (!confirm(_L('Usunąć całą zapisaną historię nauki z tej przeglądarki', 'Delete the whole saved learning history from this browser') + (NL && NL.bridgeOk() ? _L(' i z pliku logi/aktywnosc.jsonl', ' and from the file logi/aktywnosc.jsonl') : '') + _L('? Tego nie da się cofnąć.', '? This cannot be undone.'))) return;
      if (NL) NL.wyczysc(); stan.wyklucz.clear(); window.widokRaport(cont);
    });
    cont.querySelector('#rap-pseudo').addEventListener('change', e => { if (NL) { NL.ustawPseudonim(e.target.value); e.target.value = NL.pseudonim(); } odswiez(); });
    cont.querySelector('#rap-uwagi').addEventListener('input', e => { stan.uwagi = e.target.value; clearTimeout(e.target._t); e.target._t = setTimeout(odswiez, 400); });
    cont.querySelectorAll('[data-cz]').forEach(ch => ch.addEventListener('change', () => { ch.checked ? stan.czesci.add(ch.dataset.cz) : stan.czesci.delete(ch.dataset.cz); odswiez(); }));
    cont.querySelector('#rap-zapisz').addEventListener('click', () => {
      const ps = cont.querySelector('#rap-pseudo');
      if (NL) NL.ustawPseudonim(ps.value);
      const R = odswiez(), nazwa = nazwaPliku(R);
      pobierz(nazwa, JSON.stringify(R, null, 2));
      cont.querySelector('#rap-info').innerHTML = _L('✓ Zapisano <b>', '✓ Saved <b>') + esc(nazwa) + _L('</b> (zwykle w folderze „Pobrane”). Skopiuj go na pendrive i przekaż mentorowi — jeśli chcesz.', '</b> (usually in the “Downloads” folder). Copy it to a USB stick and hand it to your mentor — if you want.');
    });
    cont.querySelector('#rap-pliki').addEventListener('change', async e => {
      const raporty = [], zle = [];
      for (const f of e.target.files) {
        try { const j = JSON.parse(await f.text()); if (j.format === 'kompendium-raport') raporty.push(oczysc(j)); else zle.push(f.name); } catch (_) { zle.push(f.name); }
      }
      cont.querySelector('#rap-zest').innerHTML = zestawienie(raporty) + (zle.length ? _L('<div class="ws-blad">Pominięte (to nie raport kompendium): ', '<div class="ws-blad">Skipped (not a compendium report): ') + esc(zle.join(', ')) + '</div>' : '');
    });
  };

  // cudzy plik .json: liczby tylko jako liczby, ocena tylko 👍 / 👎, teksty zostają (escapowane przy wypisaniu)
  function oczysc(R) {
    const L = v => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
    const Lnull = v => (v === null || v === undefined || v === '') ? null : L(v);
    const T = v => (v === null || v === undefined) ? '' : String(v);
    const tab = a => Array.isArray(a) ? a.filter(o => o && typeof o === 'object') : [];
    const W = { format: R.format, pseudonim: T(R.pseudonim), uwagi_ogolne: T(R.uwagi_ogolne) };
    if (R.okres && typeof R.okres === 'object') W.okres = { od: T(R.okres.od), do: T(R.okres.do), dni_aktywnych: L(R.okres.dni_aktywnych) };
    if (R.technika && typeof R.technika === 'object') W.technika = { tryb: T(R.technika.tryb), przegladarka: T(R.technika.przegladarka), system: T(R.technika.system), ekran: T(R.technika.ekran), bledy_strony: tab(R.technika.bledy_strony).map(b => ({ msg: T(b.msg), ile: L(b.ile) })) };
    W.zadania = tab(R.zadania).map(z => ({ id: T(z.id), tytul: T(z.tytul), otwarto: L(z.otwarto), uruchomienia: L(z.uruchomienia), proby: L(z.proby), zaliczone: !!z.zaliczone, czas_do_zaliczenia_min: Lnull(z.czas_do_zaliczenia_min), podgladal_rozwiazanie: !!z.podgladal_rozwiazanie, bledy: L(z.bledy) }));
    W.opinie = tab(R.opinie).map(o => ({ id: T(o.id), tytul: T(o.tytul), kiedy: T(o.kiedy), ocena: o.ocena === '👍' ? '👍' : '👎', komentarz: T(o.komentarz) }));
    W.bledy = tab(R.bledy).map(b => ({ rodzaj: T(b.rodzaj), ile: L(b.ile), zadania: Array.isArray(b.zadania) ? b.zadania.map(T) : [] }));
    W.wyszukiwania = tab(R.wyszukiwania).map(w => ({ q: T(w.q), ile: L(w.ile) }));
    W.przegladane = tab(R.przegladane).map(p => ({ id: T(p.id), ile: L(p.ile) }));
    return W;
  }
  // ===== zestawienie wielu raportów (mentor) =====
  function zestawienie(RR) {
    if (!RR.length) return _L('<div class="rap-pusto">Brak raportów.</div>', '<div class="rap-pusto">No reports.</div>');
    const Z = {}, B = {}, Q = {}, op = [], uw = [];
    RR.forEach(R => {
      const kto = R.pseudonim || 'anonim';
      (R.zadania || []).forEach(z => {
        const a = Z[z.id] || (Z[z.id] = { id: z.id, tytul: z.tytul, osob: 0, zal: 0, proby: 0, czasy: [], podgl: 0, plus: 0, minus: 0 });
        a.osob++; if (z.zaliczone) a.zal++; a.proby += z.proby || 0; if (z.czas_do_zaliczenia_min !== null && z.czas_do_zaliczenia_min !== undefined) a.czasy.push(z.czas_do_zaliczenia_min); if (z.podgladal_rozwiazanie) a.podgl++;
      });
      (R.opinie || []).forEach(o => {
        const a = Z[o.id] || (Z[o.id] = { id: o.id, tytul: o.tytul, osob: 0, zal: 0, proby: 0, czasy: [], podgl: 0, plus: 0, minus: 0 });
        o.ocena === '👍' ? a.plus++ : a.minus++;
        if (o.komentarz || o.ocena === '👎') op.push(Object.assign({ kto }, o));
      });
      (R.bledy || []).forEach(b => { const a = B[b.rodzaj] || (B[b.rodzaj] = { ile: 0, osob: new Set() }); a.ile += b.ile; a.osob.add(kto); });
      (R.wyszukiwania || []).forEach(w => { const a = Q[w.q] || (Q[w.q] = { ile: 0, osob: new Set() }); a.ile += w.ile; a.osob.add(kto); });
      if (R.uwagi_ogolne) uw.push({ kto, t: R.uwagi_ogolne });
    });
    const med = a => { if (!a.length) return '—'; const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)] + ' min'; };
    const zad = Object.values(Z).sort((a, b) => (b.minus - a.minus) || ((b.osob - b.zal) - (a.osob - a.zal)));
    const t = (nag, w) => w.length ? '<table class="rap-tab"><tr>' + nag.map(n => '<th>' + n + '</th>').join('') + '</tr>' + w.join('') + '</table>' : _L('<div class="rap-pusto">— brak —</div>', '<div class="rap-pusto">— none —</div>');
    return _L('<details class="rap-sek" open><summary><h4>Uczestnicy (', '<details class="rap-sek" open><summary><h4>Participants (') + RR.length + ')</h4></summary>' + t([_L('pseudonim', 'nickname'), _L('okres', 'period'), _L('dni aktywnych', 'active days'), _L('tryb', 'mode'), _L('przeglądarka / system', 'browser / system')], RR.map(R => '<tr><td>' + esc(R.pseudonim) + '</td><td>' + esc(R.okres ? R.okres.od + ' – ' + R.okres.do : '—') + '</td><td>' + esc(R.okres ? R.okres.dni_aktywnych : '—') + '</td><td>' + esc(R.technika ? R.technika.tryb : '—') + '</td><td>' + esc(R.technika ? R.technika.przegladarka + ' / ' + R.technika.system : '—') + '</td></tr>')) + '</details>'
      + _L('<details class="rap-sek"><summary><h4>Zadania (najpierw te z 👎 i niezaliczone)</h4></summary>', '<details class="rap-sek"><summary><h4>Tasks (those with 👎 and not passed first)</h4></summary>') + t([_L('zadanie', 'task'), _L('osób', 'people'), _L('zaliczyło', 'passed'), _L('śr. prób', 'avg. attempts'), _L('mediana czasu', 'median time'), _L('podglądało rozw.', 'peeked at sol.'), '👍', '👎'], zad.map(a => '<tr><td>' + esc(a.tytul) + '<br><small>' + esc(a.id) + '</small></td><td>' + a.osob + '</td><td>' + a.zal + '</td><td>' + (a.osob ? (a.proby / a.osob).toFixed(1) : '—') + '</td><td>' + esc(med(a.czasy)) + '</td><td>' + a.podgl + '</td><td>' + a.plus + '</td><td>' + a.minus + '</td></tr>')) + '</details>'
      + _L('<details class="rap-sek"><summary><h4>Opinie z komentarzem i 👎</h4></summary>', '<details class="rap-sek"><summary><h4>Feedback with a comment and 👎</h4></summary>') + t([_L('kto', 'who'), _L('kiedy', 'when'), _L('zadanie', 'task'), _L('ocena', 'rating'), _L('komentarz', 'comment')], op.map(o => '<tr><td>' + esc(o.kto) + '</td><td>' + esc(o.kiedy) + '</td><td>' + esc(o.tytul) + '<br><small>' + esc(o.id) + '</small></td><td>' + esc(o.ocena) + '</td><td>' + esc(o.komentarz) + '</td></tr>')) + '</details>'
      + _L('<details class="rap-sek"><summary><h4>Najczęstsze błędy w kodzie</h4></summary>', '<details class="rap-sek"><summary><h4>Most common code errors</h4></summary>') + t([_L('błąd', 'error'), _L('ile razy', 'how many times'), _L('u ilu osób', 'for how many people')], Object.entries(B).sort((a, b) => b[1].ile - a[1].ile).map(([r, a]) => '<tr><td><code>' + esc(r) + '</code></td><td>' + a.ile + '</td><td>' + a.osob.size + '</td></tr>')) + '</details>'
      + _L('<details class="rap-sek"><summary><h4>Czego szukano</h4></summary>', '<details class="rap-sek"><summary><h4>What was searched for</h4></summary>') + t([_L('szukane', 'searched for'), _L('ile razy', 'how many times'), _L('u ilu osób', 'for how many people')], Object.entries(Q).sort((a, b) => b[1].ile - a[1].ile).slice(0, 60).map(([q, a]) => '<tr><td>' + esc(q) + '</td><td>' + a.ile + '</td><td>' + a.osob.size + '</td></tr>')) + '</details>'
      + _L('<details class="rap-sek"><summary><h4>Uwagi ogólne</h4></summary>', '<details class="rap-sek"><summary><h4>General remarks</h4></summary>') + (uw.length ? uw.map(u => '<div class="rap-uw"><b>' + esc(u.kto) + ':</b> ' + esc(u.t) + '</div>').join('') : _L('<div class="rap-pusto">— brak —</div>', '<div class="rap-pusto">— none —</div>')) + '</details>';
  }
})();
