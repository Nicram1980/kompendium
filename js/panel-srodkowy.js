// PANEL ŚRODKOWY — renderowanie treści komórek (teoria/ćwiczenia/zmienne),
// inicjalizacja edytorów CodeMirror, obsługa przycisku "Pokaż rozwiązanie".
// Zależy od: utils.js (escapeHtml), globalnej tablicy CELLS (app.js), CodeMirror (CDN).

// Mapa id-cwiczenia -> kod sprawdzajacy (checkerCode). Uzupelniana przy renderowaniu,
// NIE jest wyswietlana uzytkownikowi - uzywana tylko przy klikniеciu "Sprawdz rozwiazanie".
const EXERCISE_CHECKERS = {};

// Renderuje POJEDYNCZĄ komórkę koncept/metoda i zwraca jej HTML. Parametr efektywneId
// pozwala wyrenderować tę samą komórkę (dane brane z CELLS) w DRUGIM miejscu — np. w
// Przekroju — pod innym id DOM, bez kolizji id i BEZ duplikowania danych. Domyślnie
// efektywneId === c.id (zwykły widok w dziale). Wszystkie id pochodne (przyklad/code/out)
// wyprowadzane są z efektywneId, więc handler toggle i edytor działają dla obu widoków.
// 3W2 czat 9 cz. 3 (14.11): napis nad wspólnym panelem — z `sterowanie_start` panel porównuje modele;
// bez niego to ten sam panel co w haśle-źródle (np. warstwa PyTorch ↔ jej odpowiednik w Keras).
function napisWspolnegoPanelu(c) {
  // 15.11 (krok „Warstwy CNN”): własny dopisek hasła o wspólnym panelu — „Ten sam panel co w haśle X — <dopisek>”
  if (c.sterowanie_napis) {
    const l = (window.CELLS || []).concat(typeof CELLS !== 'undefined' ? CELLS : []);
    const zz = l.find(x => x.id === c.sterowanie_z);
    const nz = zz ? String(zz.nazwa || zz.title || '').split(' — ')[0] : '';
    return '🎛 Ten sam panel co w haśle <a class="analiza-xlink" data-id="' + escapeHtml(c.sterowanie_z) + '">' + escapeHtml(nz || c.sterowanie_z) + '</a> — ' + escapeHtml(c.sterowanie_napis);
  }
  if (c.sterowanie_start) return '🎛 Wspólny panel — porównuje kilka modeli; startuje od tego z tego hasła, przełącznik „model” zmienia go na inny.';
  const lista = (window.CELLS || []).concat(typeof CELLS !== 'undefined' ? CELLS : []);
  const z = lista.find(x => x.id === c.sterowanie_z);
  const nazwa = z ? String(z.nazwa || z.title || '').split(' — ')[0] : '';
  // 16.11 (cz. 4c): dopisek o Keras / PyTorch tylko przy warstwach PyTorch (nn.…); modele sklearn / innych bibliotek — dopisek ogólny
  const warstwa = /^(nn\.|torch\.)/.test(String(c.nazwa || ''));
  return '🎛 Ten sam panel co w haśle <a class="analiza-xlink" data-id="' + escapeHtml(c.sterowanie_z) + '">' + escapeHtml(nazwa || c.sterowanie_z) + '</a> — '
    + (warstwa ? 'mechanizm warstwy jest taki sam w Keras i PyTorch.' : 'ten sam mechanizm; przełączniki pokazują go na przykładzie z tamtego hasła.');
}
// 22.12: podpis linijki `na_tabeli` mówi, gdzie ją wkleić; polecenia SQL idą do bazy, nie do notatnika
function podpisNaTabeli(kod) {
  const en = window.JEZYK && window.JEZYK.en;
  if (/^(SELECT|WITH|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|EXPLAIN|BEGIN)\b/.test(kod)) return en ? 'In your own database (change the names to yours):' : 'U siebie w bazie (podmień nazwy na swoje):';
  return en ? 'In your own notebook (change the names to yours):' : 'U siebie w notatniku (podmień nazwy na swoje):';
}

function renderujKomorke(c, efektywneId) {
  const eid = efektywneId || c.id;
  if (c.type === 'koncept') {
    const poziom = c.level || 3;
    const rozmiar = poziom <= 3 ? '20px' : (poziom === 4 ? '17px' : '15px');
    return '<div class="cell koncept" id="' + eid + '"' + (c._jezyk === 'pl' ? ' data-jezyk="pl"' : '') + ' style="scroll-margin-top:100px;">'
         + '<div class="koncept-naglowek" style="font-size:' + rozmiar + ';">' + escapeHtml(c.title) + (c._jezyk === 'pl' ? ' <span class="jz-brak">not translated yet</span>' : '')
         + (/^(pojecie|lex)-/.test(c.id) ? ' <button type="button" class="metoda-link widoczny lk-inline" data-link="' + escapeHtml(c.id) + '" title="Skopiuj link do tego pojęcia">🔗</button>' : '') + '</div>'
         + (c.intro ? '<div class="koncept-intro">' + c.intro + '</div>' : '')
         + (c.czytanie_z && window.CZYTANIE && window.CZYTANIE[c.czytanie_z] ? htmlCzytanie(window.CZYTANIE[c.czytanie_z]) : '')
         + (c.warstwy ? htmlWarstwy(c.warstwy) : '')
         + (c.tab === 'kompendium' && /^pojecie-/.test(c.id) ? '<details class="zobacz-tez" data-zt="' + c.id + '"><summary>🔗 Zobacz też — powiązane wpisy Leksykonu, triki i drzewka</summary><div class="zt-lista">…</div></details>' : '')
         + (c.sterowanie && window.CoJesli ? '<details class="koncept-cj"' + (c.sterowanie_otwarte ? ' open' : '') + '><summary>' + escapeHtml(c.sterowanie_tytul || '🎛 Co jeśli… — zmieniaj DANE suwakami i patrz, co się dzieje') + '</summary>'
             // 20.11 (paczka „wygląd hasła” pkt 5, całość): zamiast żółtego „Kod panelu” zwykły blok „jeden kod” (🎛 Pokrętła / ✏ Edycja / ▶ Uruchom)
             + htmlJedenKod(c, eid, true) + '</details>' : '')
         + (window.ZyweWzory && window.ZyweWzory.przycisk ? window.ZyweWzory.przycisk(c) : '')   // 16.10: żywy wzór żyje w Laboratorium — tu tylko przycisk „🔬 Otwórz w Laboratorium”
         + '</div>';
  }
  // metoda (liść): reguła zawsze widoczna, przykład rozwijany inline (accordion)
  const tytul = c.nazwa || c.title || '';
  // 19.11 krok 4: „jeden kod” DOMYŚLNIE dla każdego hasła z kodem albo panelem; `jeden_kod: false` w haśle = stary układ
  const jk = c.jeden_kod !== false && !!(c.przyklad || c.sterowanie || c.sterowanie_z);
  // 20.11 „⤢ Otwórz szeroko”: hasło w szerokim podglądzie (nakładka) — tylko w zwykłym widoku działu (nie w samej nakładce / wynikach)
  const szer = eid === c.id;   // 20.11 całość: przy KAŻDYM haśle w zwykłym widoku działu
  let html = '<div class="cell metoda' + (szer ? ' ma-szeroko' : '') + '" id="' + eid + '"' + (c._jezyk === 'pl' ? ' data-jezyk="pl"' : '') + '>'
    + '<button class="metoda-naglowek" data-toggle-metoda="' + eid + '" aria-expanded="false">'
    + '<span class="metoda-arrow">▶</span>'
    + '<code class="metoda-nazwa">' + escapeHtml(tytul) + '</code>'
    + (c.regula ? '<span class="metoda-regula">' + kodWTekscie(c.regula) + '</span>' : '')
    + (c._jezyk === 'pl' ? '<span class="jz-brak" title="To hasło nie ma jeszcze wersji angielskiej">not translated yet</span>' : '')
    + '</button>'
    + (szer ? '<button class="metoda-szeroko" data-szeroko="' + escapeHtml(c.id) + '" data-szeroko-tab="' + escapeHtml(c.tab || '') + '" title="Otwórz to hasło na prawie cały ekran (Esc albo „← Wróć” — wracasz tu)">⤢ Otwórz szeroko</button>' 
      + '<button class="metoda-link" data-link="' + escapeHtml(c.id) + '" title="Skopiuj link do tego hasła (np. dla uczniów)">🔗</button>' : '')
    + '<div class="metoda-przyklad" id="metoda-przyklad-' + eid + '">'
    + htmlKartaRodziny(c.id)
    // 21.12 (próbka po teście na sucho): jedna linijka „jak to zrobić na swojej tabeli” — widoczna od razu, nad zwiniętym opisem
    + (c.na_tabeli ? '<div class="metoda-na-tabeli">' + podpisNaTabeli(c.na_tabeli) + ' <code>' + escapeHtml(c.na_tabeli) + '</code> <button type="button" class="metoda-link widoczny nt-kopiuj" data-kopiuj="' + escapeHtml(c.na_tabeli).replace(/"/g, '&quot;') + '" title="' + ((window.JEZYK && window.JEZYK.en) ? 'Copy — then change df and the column names to yours' : 'Kopiuj — potem podmień df i nazwy kolumn na swoje') + '">📋</button></div>' : '');   // 17.12 karty modeli 2.0: link do karty rodziny (lista haseł w js/ml-przewodnik-dane.js, pole `hasla`)
  const mpOpis = jk && zwijajHaslo(c);   // 28.11: opis w zwijanej części „📖 Opis” (zwinięta na start)
  if (mpOpis) html += '<!--mp-opis-->';
  if (c.sens) html += '<div class="metoda-sens">' + c.sens + '</div>';   // 3R (29.10): dalsze zdania sensu — po co, jak czytać wynik, wniosek
  if (c.opis && !(jk && c.opis_pod_kodem)) {   // 19.11: przy „jeden kod” opis może zejść pod blok kodu (opis_pod_kodem)
    html += '<div class="metoda-opis">' + c.opis + '</div>';
  }
  // dopiski parametrów (data/dopiski-auto.js) — jako zwykła część wpisu, zaraz pod opisem z parametrami
  if (window.DOPISKI_AUTO && window.DOPISKI_AUTO[c.id] && window.DOPISKI_AUTO[c.id].length) html += '<div class="metoda-opis dopiski-auto"><p><b>Parametry — dopowiedzenia:</b></p><ul>' + window.DOPISKI_AUTO[c.id].map(x => '<li>' + x + '</li>').join('') + '</ul></div>';
  if (window.MODELE_WIDOK_HASLA && window.MODELE_WIDOK_HASLA[c.id] && !(jk && c.uproszczony)) html += htmlModelWidokZwiniety(window.MODELE_WIDOK_HASLA[c.id]);   // 3W (13.11) tabela wszystkich parametrów i atrybutów modelu; 20.11 — zwinięta na start (jeden pasek)
  if (mpOpis) { const i = html.indexOf('<!--mp-opis-->'); const tr = html.slice(i + 14); html = html.slice(0, i) + (tr.trim() ? mpSekcja('opis', '📖 Opis', tr, false) : ''); }
  if (jk) return html + htmlJedenKod(c, eid) + '</div></div>';   // 19.11 „jeden kod” — js/jeden-kod.js
  if (c.przyklad) {
    html += '<div class="code-wrap" data-editor-for="metoda-code-' + eid + '"><div class="cm-placeholder">' + escapeHtml(c.przyklad) + '</div></div>'
          + '<div class="cell-toolbar"><button class="run-btn" data-cell="metoda-code-' + eid + '" data-out="out-metoda-' + eid + '">▶ Uruchom</button>' + (window.przyciskKrok ? przyciskKrok('metoda-code-' + eid, c.przyklad) : '') + (window.przyciskRozbior ? przyciskRozbior('metoda-code-' + eid, c.przyklad) : '') + '</div>'
          + '<div class="output" id="out-metoda-' + eid + '"></div>';
  }
  if (c.wynik) {
    html += String(c.wynik).indexOf('\n') >= 0
      ? '<div class="metoda-wynik"><span class="metoda-wynik-label">Wynik:</span><pre class="metoda-wynik-pre">' + escapeHtml(c.wynik) + '</pre></div>'
      : '<div class="metoda-wynik"><span class="metoda-wynik-label">Wynik:</span> <code>' + escapeHtml(c.wynik) + '</code></div>';
  }
  if (c.na5) html += htmlNa5(c.na5);
  const _cz = c.czytanie || (c.czytanie_z && window.CZYTANIE ? window.CZYTANIE[c.czytanie_z] : null);
  if (_cz) html += htmlCzytanie(_cz);
  if ((c.sterowanie || c.sterowanie_z) && window.CoJesli) html += (c.sterowanie_z ? '<div class="cj-wspolny">' + napisWspolnegoPanelu(c) + '</div>' : '') + window.CoJesli.html(c, eid);
  if (window.ZyweWzory && window.ZyweWzory.przycisk) html += window.ZyweWzory.przycisk(c);   // 16.10: „🔬 Otwórz w Laboratorium” (dawny rozwijany „Żywy wzór”)
  if (c.pod_spodem) html += htmlPodSpodem(c.pod_spodem, eid);   // krok R (05.11): „pod spodem” NA KOŃCU — po panelu „Co jeśli…” (reguła: sens → biblioteka → panel → pod spodem)
  if (c.dalej && c.dalej.length) html += '<div class="metoda-dalej"><span class="md-t">Dalej:</span>' + c.dalej.map(d => '<a class="analiza-xlink" data-id="' + escapeHtml(d[0]) + '">' + escapeHtml(d[1]) + '</a>').join('') + '</div>';   // v92: nowy standard — same odnośniki
  html += '</div></div>';
  return html;
}

// „JEDEN KOD” (Marcin 19.11, próbka): definicja na górze (sens / opis) → panel „Co jeśli…” (pokrętła, pułapki, wyjaśnienie z wydrukiem)
// → jeden rząd przełączników [🎛 Pokrętła] [✏ Edycja] [👣 Krok po kroku] + [📋 Kopiuj] → JEDEN blok kodu → ▶ Uruchom + Wynik → reszta → „Dalej:”.
// Pokrętła: kod tylko do czytania, zmiany z pokręteł w kolorze; Edycja: kod do pisania, pokrętła wyszarzone. Hasło bez panelu: tylko Edycja.
// 20.11: przyciski innych kodów — 1–2 osobno obok 🎛 Pokrętła, 3 i więcej → jeden „Inne ▾” z listą nazw (Marcin 19.11)
function htmlInneKody(kody) {
  const btn = (k, i, kl) => '<button type="button" class="jk-tryb ' + kl + '" data-tryb="inny' + i + '" aria-pressed="false" title="' + escapeHtml(k.opis || '') + '">' + escapeHtml(k.nazwa) + '</button>';
  if (kody.length < 3) return kody.map((k, i) => btn(k, i, 'jk-inny-btn')).join('');
  return '<span class="jk-inne"><button type="button" class="jk-inne-btn" aria-expanded="false" aria-pressed="false" title="kody z bibliotek i inne przykłady tego hasła">Inne ▾</button>'
    + '<span class="jk-inne-lista" hidden>' + kody.map((k, i) => btn(k, i, 'jk-inny-btn jk-inne-poz')).join('') + '</span></span>';
}
// 20.11 (naprawa „komplet pod przyciskiem”): pod przyciskiem CAŁY komplet bloku — kod → (pasek „▶ Uruchom u mnie / Colab” z uruchom-u-mnie.js
// albo „📖 tylko do czytania”) → zapisany „Wynik” → „co z tego wynika” → rozwijany „Pełny przykład (cały program)” z tym samym kompletem.
function htmlKompletKodu(k, wPelnym) {
  let h = (wPelnym && k.opis_html ? '<p class="blok-opis">' + k.opis_html + '</p>' : '')
    + '<pre class="kod-statyczny' + (k.uruchamialny ? ' uruchamialny' : '') + '">' + escapeHtml(k.kod) + '</pre>';
  if (!k.uruchamialny) h += '<div class="jk-lok-czyt">' + _mwL('📖 Tylko do czytania — fragment, nie uruchomisz', '📖 Read only — a fragment, you cannot run it') + (k.nie_uruchomisz ? ': ' + k.nie_uruchomisz : '') + '.</div>';
  if (k.wynik) h += '<div class="blok-wynik jk-lok-wynik"><span class="blok-wynik-label">' + (k.uruchamialny ? _mwL('Wynik (zapisany — tyle wychodzi po uruchomieniu u siebie albo w Colab):', 'Result (saved — this is what you get when you run it yourself or in Colab):') : _mwL('Wynik:', 'Result:')) + '</span><pre class="blok-wynik-pre">' + escapeHtml(k.wynik) + '</pre></div>';
  if (k.znaczy || k.opis_pod) h += '<div class="jk-lok-opis">' + (k.znaczy ? '<p><b>' + _mwL('Co z tego wynika:', 'What follows from it:') + '</b> ' + k.znaczy + '</p>' : '') + (k.opis_pod || '') + '</div>';
  if (k.pelny && k.pelny.kod) h += '<details class="pelny-przyklad jk-lok-pelny"><summary>Pełny przykład (cały program)</summary>' + htmlKompletKodu(k.pelny, true) + '</details>';
  return h;
}
// 13.12 P2 (Marcin): linijki „z tematu hasła” nie chowają się w zwiniętym bloku danych — nazwy z tytułu hasła
// (bez ogólnych: keras, layers…) i początki linijek szablonu z pokrętłem ({param}).
const TEMAT_POMIN = new Set(['keras', 'layers', 'sklearn', 'torch', 'applications', 'model', 'models', 'numpy', 'pandas', 'metrics', 'datasets', 'preprocessing', 'linear_model', 'ensemble', 'tree', 'cluster', 'utils', 'data', 'warstwa', 'losowe', 'augmentacja', 'losowy']);
function tematKodu(c, szablon) {
  const slowa = [...new Set(((c.nazwa || '').match(/[A-Za-z_][\w]*/g) || []).map(s => s.toLowerCase().replace(/_/g, ''))
    .filter(s => s.length >= 4 && !TEMAT_POMIN.has(s)))];
  const pokretla = [...new Set(String(szablon || '').split('\n').filter(l => /\{\w+\}/.test(l)).map(l => l.split('{')[0].trim()).filter(p => p.length >= 3 && !/^[\w, ]+=$/.test(p)))];   // samo „X =” pasuje do każdej linijki
  return { s: slowa, p: pokretla };
}
function htmlJedenKod(c, eid, tylkoBlok) {   // tylkoBlok: panel + blok kodu, bez dodatków hasła (pojęcie / wpis Słownika)
  const panel = !!((c.sterowanie || c.sterowanie_z) && window.CoJesli);
  const st = panel && window.CoJesli.sterowanieDla ? window.CoJesli.sterowanieDla(c) : null;
  const kodStart = panel ? '' : (c.przyklad || '');
  const kodKrok = (st && st.szablon) || c.przyklad || '';
  const cid = 'metoda-code-' + eid;
  let h = '';
  const mp = zwijajHaslo(c) && !tylkoBlok;   // 28.11: zwijane „🎛 Pokrętła…”, „💻 Kod”, „📚 Więcej”
  if (panel) h += (c.sterowanie_z ? '<div class="cj-wspolny">' + napisWspolnegoPanelu(c) + '</div>' : '') + window.CoJesli.html(c, eid, true);
  if (mp && panel) h = mpSekcja('panel', c.uproszczony ? '🎛 Pokrętła i wykres' : '🎛 Pokrętła', h, true);
  const hKodStart = h.length;
  h += '<div class="jk" data-eid="' + eid + '" data-cid="' + cid + '" data-tryb="' + (panel ? 'pokretla' : 'edycja') + '"' + (panel ? ' data-panel="1"' : '') + (c.uproszczony && !tylkoBlok ? ' data-mp="1"' : '') + '>'
    + '<div class="jk-pasek">'
    + (panel ? '<button type="button" class="jk-tryb" data-tryb="pokretla" aria-pressed="true" title="kod zmieniasz pokrętłami w panelu wyżej">🎛 Pokrętła</button>' : '')
    // 19.11: inne kody hasła (inne_kody: [{nazwa, opis, kod}]) — własny przycisk; kod podmienia się w tym samym bloku
    + (panel ? htmlInneKody(c.inne_kody || []) : '')
    + '<button type="button" class="jk-tryb" data-tryb="edycja" aria-pressed="' + !panel + '" title="piszesz w kodzie sam — pokrętła się wyłączają">✏ Edycja</button>'
    + (window.przyciskKrok ? przyciskKrok(cid, kodKrok).replace('class="krok-btn"', 'class="krok-btn jk-krok" aria-pressed="false"') : '')
    + '<span class="jk-leg"></span>'
    + '<button type="button" class="jk-kopiuj">📋 Kopiuj</button>'
    + '</div>'
    + '<div class="jk-potw" hidden></div>'
    + (panel ? (c.inne_kody || []).map((k, i) => k.lokalny
        // 20.11: kod spoza przeglądarki (Keras / PyTorch…) — własny ciemny blok z „▶ Uruchom u mnie” / Colab / .ipynb (uruchom-u-mnie.js) i opisem pod kodem
        ? '<div class="jk-lokalny" hidden data-i="' + i + '" data-opis="' + escapeHtml(k.opis || '') + '"' + (k.opis_html ? ' data-opis-html="' + escapeHtml(k.opis_html) + '"' : '') + (k.w_przegladarce ? ' data-wp="1"' : '') + '>' + htmlKompletKodu(k) + '</div>'
        : '<pre class="jk-inny-kod" hidden data-i="' + i + '" data-opis="' + escapeHtml(k.opis || '') + '">' + escapeHtml(k.kod) + '</pre>').join('') : '')
    + '<div class="code-wrap jk-kod" data-editor-for="' + cid + '" data-temat="' + escapeHtml(JSON.stringify(tematKodu(c, kodKrok))).replace(/"/g, '&quot;') + '"><div class="cm-placeholder">' + escapeHtml(kodStart) + '</div></div>'
    + '<div class="cell-toolbar jk-toolbar"><button class="run-btn" data-cell="' + cid + '" data-out="out-metoda-' + eid + '">▶ Uruchom</button>'
    + '<button type="button" class="jk-uum" hidden title="kod z Keras / PyTorch liczy Python na Twoim komputerze">▶ Uruchom u mnie</button>'
    + (window.przyciskRozbior ? przyciskRozbior(cid, kodKrok) : '') + '</div>'
    + '<div class="output" id="out-metoda-' + eid + '"></div>';
  if (c.wynik && !panel) {
    h += String(c.wynik).indexOf('\n') >= 0
      ? '<div class="metoda-wynik"><span class="metoda-wynik-label">Wynik:</span><pre class="metoda-wynik-pre">' + escapeHtml(c.wynik) + '</pre></div>'
      : '<div class="metoda-wynik"><span class="metoda-wynik-label">Wynik:</span> <code>' + escapeHtml(c.wynik) + '</code></div>';
  }
  h += '</div>';
  if (mp) h = h.slice(0, hKodStart) + mpSekcja('kod', '💻 Kod — ✏ Edycja, ▶ Uruchom', h.slice(hKodStart), false)   /* 28.11 (Marcin): kod zwinięty na start, pokrętła z wykresem na wierzchu */;
  if (tylkoBlok) return h;
  // 28.11 PRÓBKA „uproszczone hasło modelu” (js/model-prosty.js): tabela parametrów / atrybutów POD kodem, ➕ dopisuje do kodu
  if (c.uproszczony && window.MODELE_WIDOK_HASLA && window.MODELE_WIDOK_HASLA[c.id]) h += htmlModelWidokZwiniety(window.MODELE_WIDOK_HASLA[c.id], true);
  let r = '', co = [];   // 28.11: reszta hasła — przy zwijaniu w jednej części „📚 Więcej”
  if (c.opis && c.opis_pod_kodem) { r += '<div class="metoda-opis jk-opis-pod">' + c.opis + '</div>'; co.push('opis'); }
  if (c.na5) { r += htmlNa5(c.na5); co.push('na 5 liczbach'); }
  const _cz = c.czytanie || (c.czytanie_z && window.CZYTANIE ? window.CZYTANIE[c.czytanie_z] : null);
  if (_cz) { r += htmlCzytanie(_cz); co.push('jak czytać wynik'); }
  if (window.ZyweWzory && window.ZyweWzory.przycisk) { const z = window.ZyweWzory.przycisk(c); if (z) { r += z; co.push('Laboratorium'); } }
  if (c.pod_spodem) { r += htmlPodSpodem(c.pod_spodem, eid); co.push('pod spodem'); }
  if (c.dalej && c.dalej.length) { r += '<div class="metoda-dalej"><span class="md-t">Dalej:</span>' + c.dalej.map(d => '<a class="analiza-xlink" data-id="' + escapeHtml(d[0]) + '">' + escapeHtml(d[1]) + '</a>').join('') + '</div>'; co.push('Dalej'); }
  if (mp && r) r = mpSekcja('wiecej', '📚 Więcej — ' + co.join(', '), r, false);
  return h + r;
}

// 28.11 (Marcin, pkt 0c): „na wierzchu tylko wizytówka i pokrętła” — KAŻDE hasło „jeden kod” (z kodem albo panelem) ma zwijane części
function zwijajHaslo(c) { return c.jeden_kod !== false && !!(c.przyklad || c.sterowanie || c.sterowanie_z); }
// 28.11 PRÓBKA „uproszczone hasło modelu”: zwijana część hasła.
// 13.12 (Marcin): bez zapamiętywania — każde hasło startuje tak samo (wizytówka + pokrętła, reszta zwinięta).
function mpSekcja(klucz, tytul, tresc, domOtwarte) {
  const otw = domOtwarte;
  return '<details class="mp-sek" data-mp-sek="' + klucz + '"' + (otw ? ' open' : '') + '><summary>' + tytul
    + '<span class="mw-zw-k"><span class="mw-zw-r">rozwiń ▾</span><span class="mw-zw-z">zwiń ▴</span></span></summary><div class="mp-sek-b">' + tresc + '</div></details>';
}

// NOWY WIDOK MODELI ML — poziom 1 (krok 3W, 13.11.2026): tabela WSZYSTKICH parametrów i atrybutów modelu z wartościami domyślnymi
// z biblioteki (data/modele-widok.js, generator _radar/modele_widok.py). ★ ważne — widoczne od razu, nazwa prowadzi do osobnego
// wpisu w Słowniku parametrów z suwakiem tylko tego parametru (poziom 2); „czasem” i „rzadkie” — zwinięte.
function htmlModelWidok(nazwa, bezTytulu, plus) {   // bezTytulu: tytuł stoi w pasku zwijania (htmlModelWidokZwiniety); plus: przyciski ➕ (hasło uproszczone, 28.11)
  // 3W2 czat 6: w jednym haśle może być kilka tabel (np. Keras layers.Dense + PyTorch nn.Linear) — MODELE_WIDOK_HASLA[id] = lista
  if (Array.isArray(nazwa)) return nazwa.map(n => htmlModelWidok(n, bezTytulu, plus)).join('');
  const m = window.MODELE_WIDOK && window.MODELE_WIDOK[nazwa];
  if (!m) return '';
  const mwT = _mwT;   // EN (runda 15): opisy z tabeli po angielsku (data/en/modele-widok.js), logika na polskich
  const nazwaKom = r => {
    if (r.wiele) return r.n.split(', ').map(x => '<code>' + escapeHtml(x) + '</code>').join(' ');
    const kod = '<code>' + escapeHtml(r.n) + '</code>';
    return r.id ? '<a class="analiza-xlink mw-link" data-id="' + r.id + '"' + (r.suwak ? ' data-do-panelu="1"' : '') + '>' + kod + '</a>' : kod;
  };
  const klasa = (m.wywolanie || nazwa).replace(/\(.*$/, '').split('.').pop();
  const escA = t => escapeHtml(String(t)).replace(/"/g, '&quot;');   // 28.11: wartości z cudzysłowem ("sqrt") w atrybucie data-dom
  // 29.11: XGBoost / CatBoost mają w podpisie None, a prawdziwa wartość stoi w opisie („(None = 0.3)”) — ➕ wstawia tę prawdziwą
  const domEN = d => _mwL(d, d === '(wymagany)' ? '(required)' : d);   // EN (runda 16): tylko napis; data-dom zostaje polski (model-prosty.js)
  const domPlus = r => { const m = r.dom === 'None' && /\(None = (-?[\d.]+|"[^"]*")/.exec(r.co || ''); return m ? m[1] : r.dom; };
  const plusBtn = (r, zDom) => (!plus || r.wiele || r.g === 'd') ? '' : '<button type="button" class="mp-plus" data-klasa="' + escA(klasa) + '" data-n="' + escA(r.n) + '" data-r="' + (zDom ? 'p' : 'a') + '"'
    + (zDom ? ' data-dom="' + escA(domPlus(r)) + '" title="' + _mwL('dopisz do kodu: ', 'add to the code: ') + escA(r.n + '=' + domEN(domPlus(r))) + '"' : ' title="' + _mwL('dopisz na końcu kodu: print(… .', 'add at the end of the code: print(… .') + escA(r.n) + ')"') + '>➕</button>';
  const znak = r => r.g === 'w' ? '<span class="mw-gw" title="' + _mwL('ważne', 'important') + '">★</span>' : r.g === 'd' ? '<span class="mw-gw" title="' + _mwL('dane — podajesz zawsze', 'data — always given') + '">📥</span>' : '';
  const tabela = (wiersze, zDom) => '<table class="mw-tab"><tr><th>' + (zDom ? _mwL('parametr', 'parameter') : _mwL('atrybut', 'attribute')) + '</th>' + (zDom ? '<th>' + _mwL('gdy nie ustawisz', 'if not set') + '</th>' : '') + '<th>' + _mwL('co robi', 'what it does') + '</th></tr>'
    + wiersze.map(r => '<tr class="mw-' + r.g + '" data-n="' + escapeHtml(r.n) + '"><td class="mw-n' + (r.wiele ? ' mw-wiele' : '') + '">' + plusBtn(r, zDom) + znak(r) + nazwaKom(r) + (r.suwak ? ' <span class="mw-s" title="' + _mwL('osobny wpis z suwakiem', 'separate entry with a slider') + '">🎛</span>' : '') + '</td>'
      + (zDom ? '<td class="mw-d"><code>' + escapeHtml(domEN(r.dom)) + '</code></td>' : '') + '<td>' + escapeHtml(mwT(r.co || '')) + '</td></tr>').join('') + '</table>';
  // Krok „Grupowanie długich tabel parametrów” (16.11.2026): grupa z > 10 wierszami, których parametry mają temat (pole `t`,
  // _radar/modele_tematy.py) → zwijane podgrupy tematyczne z licznikiem; „Nazwy zastępcze” zawsze osobno i zwinięte.
  // W podgrupie wiersze z identycznym opisem (≥ 3, bez własnego wpisu) łączą się w jeden wiersz z listą nazw.
  const TEM = window.MODELE_WIDOK_TEMATY || { kolejnosc: [], alias: '' };
  const scal = wiersze => {
    const ile = {};
    wiersze.forEach(r => { if (!r.id) ile[r.co] = (ile[r.co] || 0) + 1; });
    const out = [], zrobione = {};
    wiersze.forEach(r => {
      if (r.id || ile[r.co] < 3) { out.push(r); return; }
      if (zrobione[r.co]) return;
      const gr = wiersze.filter(x => !x.id && x.co === r.co);
      zrobione[r.co] = 1;
      out.push({ n: gr.map(x => x.n).join(', '), g: r.g, co: r.co, dom: gr.every(x => x.dom === r.dom) ? r.dom : '…', wiele: gr.length });
    });
    return out;
  };
  const tabelaGrupy = (wiersze, zDom, otwarte) => {
    if (wiersze.length <= 10 || !wiersze.every(r => r.t)) return tabela(wiersze, zDom);
    const kol = TEM.kolejnosc.concat(wiersze.map(r => r.t).filter(t => TEM.kolejnosc.indexOf(t) < 0));
    return '<div class="mw-tematy">' + kol.filter((t, i) => kol.indexOf(t) === i).map(t => {
      const tw = wiersze.filter(r => r.t === t);
      if (!tw.length) return '';
      // podgrupy „czasem używane” / „rzadkie” zawsze zwinięte — po kliknięciu grupy widać listę tematów (Marcin 16.11);
      // otwarte tylko w grupie ★ ważne (pokazanej od razu)
      const otw = otwarte && t !== TEM.alias;
      return '<details class="mw-temat' + (t === TEM.alias ? ' mw-alias' : '') + '"' + (otw ? ' open' : '') + '><summary>＋ ' + escapeHtml(mwT(t)) + ' (' + tw.length + ')</summary>'
        + tabela(scal(tw), zDom) + '</details>';
    }).join('') + '</div>';
  };
  const czesc = (lista, zDom, tytul) => {
    const w = lista.filter(r => r.g === 'd' || r.g === 'w'), c = lista.filter(r => r.g === 'c'), r = lista.filter(r => r.g === 'r');
    const szukaj = zDom && lista.length > 30
      ? '<input type="search" class="mw-szukaj" placeholder="' + _mwL('🔎 szukaj parametru wśród ' + lista.length + '… (np. seed, gpu, leaf)', '🔎 search among ' + lista.length + ' parameters… (e.g. seed, gpu, leaf)') + '" aria-label="' + _mwL('szukaj parametru', 'search for a parameter') + '">' : '';
    return '<div class="mw-cz">' + tytul + '</div>' + szukaj + (w.length ? tabelaGrupy(w, zDom, true) : '')
      + (c.length ? '<details class="mw-wiecej"><summary>＋ ' + _mwL('czasem używane', 'sometimes used') + ' (' + c.length + ')</summary>' + tabelaGrupy(c, zDom, false) + '</details>' : '')
      + (r.length ? '<details class="mw-wiecej mw-rzadkie"><summary>＋ ' + _mwL('rzadkie', 'rare') + ' (' + r.length + ')</summary>' + tabelaGrupy(r, zDom, false) + '</details>' : '');
  };
  const wyw = _mwT(m.wywolanie || (nazwa + '(…)')), po = m.po || 'fit';
  const maDane = m.parametry.some(r => r.g === 'd');
  return '<div class="mw">'
    + (bezTytulu ? '' : htmlModelTytul(nazwa, m))
    + (m.opis_tabeli ? '<p class="mw-legenda">' + escapeHtml(mwT(m.opis_tabeli)) + '</p>' : '')
    + czesc(m.parametry, true, _mwL('Parametry — ', 'Parameters — ') + escapeHtml(wyw))
    + (m.atrybuty.length ? czesc(m.atrybuty, false, _mwL('Atrybuty — dostępne po ', 'Attributes — available after ') + (/\s/.test(po) ? escapeHtml(mwT(po)) : '<code>' + escapeHtml(po) + '</code>')) : '')
    + '<p class="mw-legenda">' + (window.JEZYK && window.JEZYK.en
      ? (plus ? '<b>➕ adds it to the code above</b>: a parameter with its default value (change it and ▶ Run), an attribute as print at the end · ' : '') + '★ important' + (maDane ? ' · 📥 data you always give' : '') + ' · click a name with 🎛 → its own entry: what it does, what happens if you leave it out, where else it appears, and a slider for <b>just this one</b> parameter.'
      : (plus ? '<b>➕ dopisuje do kodu wyżej</b>: parametr z wartością domyślną (zmień ją i ▶ Uruchom), atrybut jako print na końcu · ' : '') + '★ ważne' + (maDane ? ' · 📥 dane, które podajesz zawsze' : '') + ' · kliknij nazwę z 🎛 → osobny wpis: co robi, co gdy nie ustawisz, gdzie jeszcze występuje i suwak <b>tylko tego jednego</b> parametru.') + (plus ? '' : ' Poniżej — przykład i panel całego hasła.') + '</p>'
    + '</div>';
}

function _mwT(s) { return (window.JEZYK && window.JEZYK.en && window.EN_MODELE_WIDOK && Object.prototype.hasOwnProperty.call(window.EN_MODELE_WIDOK, s)) ? window.EN_MODELE_WIDOK[s] : s; }
function _mwL(pl, en) { return (window.JEZYK && window.JEZYK.en) ? en : pl; }   // EN (runda 15): napisy tabeli modelu
// Tytuł tabeli modelu: „📋 X — wszystkie parametry i atrybuty · wartości domyślne: …”
function htmlModelTytul(nazwa, m, plus) {
  const wyw = _mwT((m.wywolanie || (nazwa + '(…)')).replace(/\(…\)$/, ''));
  return '<div class="mw-tyt">' + (plus ? '➕ ' : '📋 ') + escapeHtml(wyw) + ' — ' + (plus ? _mwL('dodaj do kodu parametr' + (m.atrybuty.length ? ' albo atrybut' : '') + ' z tabeli', 'add a parameter' + (m.atrybuty.length ? ' or an attribute' : '') + ' from the table to the code') : _mwL('wszystkie parametry' + (m.atrybuty.length ? ' i atrybuty' : ''), 'all parameters' + (m.atrybuty.length ? ' and attributes' : '')))
    + ' <span class="mw-wer">' + _mwL('wartości domyślne: ', 'default values: ') + escapeHtml(_mwT(m.wersja)) + '</span></div>';
}
// 20.11 PRÓBKA (paczka „wygląd hasła” pkt 4, wersja 2): tabela modelu ZWINIĘTA na start — JEDEN tytuł, który sam jest paskiem
// zwijania („rozwiń ▾” / „zwiń ▴” po prawej). Po akceptacji: wszystkie hasła z tabelą.
function htmlModelWidokZwiniety(nazwa, plus) {
  if (Array.isArray(nazwa)) return nazwa.map(n => htmlModelWidokZwiniety(n, plus)).join('');
  const m = window.MODELE_WIDOK && window.MODELE_WIDOK[nazwa];
  if (!m) return '';
  // 28.11 (Marcin): w uproszczonym haśle tabela ➕ to taki sam pasek jak 📖 Opis / 💻 Kod
  const tyt = plus ? '<span class="mp-tab-tyt">' + _mwL('➕ Tabela parametrów', '➕ Parameter table') + '</span> <span class="mw-wer">' + escapeHtml(_mwT((m.wywolanie || nazwa).replace(/\(…\)$/, ''))) + _mwL(' · domyślne: ', ' · defaults: ') + escapeHtml(_mwT(m.wersja)) + '</span>' : htmlModelTytul(nazwa, m, plus);
  const kl = (m.wywolanie || nazwa).replace(/\(.*$/, '').split('.').pop();   // 20.12: klasa z kodu — gdy hasło ma kilka tabel, model-prosty.js pokazuje tylko te, których klasa jest w kodzie (PPO / DQN)
  return '<details class="mw-zwin' + (plus ? ' mp-tabela' : '') + '" data-klasa="' + escapeHtml(kl) + '"><summary>' + tyt
    + '<span class="mw-zw-k"><span class="mw-zw-r">' + _mwL('rozwiń ▾', 'expand ▾') + '</span><span class="mw-zw-z">' + _mwL('zwiń ▴', 'collapse ▴') + '</span></span></summary>'
    + htmlModelWidok(nazwa, true, plus) + '</details>';
}

// Pole „szukaj parametru” w tabeli modelu (> 30 parametrów): ukrywa niepasujące wiersze, otwiera zwinięte grupy z trafieniem;
// puste pole → wszystko wraca (zwinięcia jak przed szukaniem).
document.addEventListener('input', e => {
  const pole = e.target;
  if (!pole.classList || !pole.classList.contains('mw-szukaj')) return;
  const mw = pole.closest('.mw');
  const q = pole.value.trim().toLowerCase();
  let blok = pole.nextElementSibling;
  const bloki = [];
  while (blok && !blok.classList.contains('mw-cz') && !blok.classList.contains('mw-legenda')) { bloki.push(blok); blok = blok.nextElementSibling; }
  bloki.forEach(b => {
    b.querySelectorAll('tr[data-n]').forEach(tr => { tr.hidden = !!q && tr.dataset.n.toLowerCase().indexOf(q) < 0; });
    const det = (b.matches('details') ? [b] : []).concat(Array.from(b.querySelectorAll('details')));
    det.forEach(d => {
      if (q) {
        if (!('przedSzukaniem' in d.dataset)) d.dataset.przedSzukaniem = d.open ? '1' : '';
        const traf = d.querySelector('tr[data-n]:not([hidden])');
        d.open = !!traf; d.hidden = !traf;
      } else if ('przedSzukaniem' in d.dataset) {
        d.open = !!d.dataset.przedSzukaniem; d.hidden = false; delete d.dataset.przedSzukaniem;
      }
    });
    b.querySelectorAll('table.mw-tab').forEach(t => { if (!b.matches('details')) t.hidden = !!q && !t.querySelector('tr[data-n]:not([hidden])'); });
  });
  let info = mw.querySelector('.mw-szukaj-info');
  const ile = q ? bloki.reduce((s, b) => s + b.querySelectorAll('tr[data-n]:not([hidden])').length, 0) : -1;
  if (!info) { info = document.createElement('span'); info.className = 'mw-szukaj-info'; pole.after(info); }
  info.textContent = ile < 0 ? '' : ile ? 'znaleziono: ' + ile : 'brak parametru o takiej nazwie';
});

// 21.12 runda 5: tekst ze znacznikami <code> (EN) — reszta escapowana, same <code>…</code> zostają jako HTML
function kodWTekscie(t) { return escapeHtml(t).replace(/&lt;(\/?)code&gt;/g, '<$1code>'); }
// „⇄ To samo w każdej warstwie” (dawny dział Porównania, 1.10): zakładki Python | NumPy | pandas | SQL przy haśle Słownika.
function htmlWarstwy(lista) {
  let h = '<details class="koncept-warstwy"><summary>⇄ To samo w kolejnych warstwach: Python → NumPy → pandas → SQL</summary>';
  lista.forEach((g, gi) => {
    h += '<div class="kw-grupa"><div class="kw-tytul">' + escapeHtml(g.tytul) + '</div>' + (g.intro ? '<div class="kw-intro">' + g.intro + '</div>' : '');
    h += '<div class="kw-zakladki">' + g.kroki.map((k, i) => '<button class="kw-tab" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + escapeHtml(k.nazwa.replace(/^\d+\.\s*/, '').split(' — ')[0]) + '</button>').join('') + '</div>';
    g.kroki.forEach((k, i) => {
      h += '<div class="kw-pane"' + (i ? ' hidden' : '') + '><div class="kw-nazwa">' + escapeHtml(k.nazwa) + '</div>'
         + (k.regula ? '<div class="kw-regula">' + kodWTekscie(k.regula) + '</div>' : '')
         + '<pre class="kw-kod">' + escapeHtml(k.kod) + '</pre>'
         + (k.wynik ? '<div class="metoda-wynik"><span class="metoda-wynik-label">Wynik:</span><pre class="metoda-wynik-pre">' + escapeHtml(k.wynik) + '</pre></div>' : '')
         + (k.opis ? '<div class="kw-opis">' + k.opis + '</div>' : '') + '</div>';
    });
    h += '</div>';
  });
  return h + '</details>';
}
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('.kw-tab');
  if (!b) return;
  const g = b.closest('.kw-grupa');
  g.querySelectorAll('.kw-tab').forEach(x => x.setAttribute('aria-pressed', x === b));
  g.querySelectorAll('.kw-pane').forEach((p, i) => { p.hidden = String(i) !== b.dataset.i; });
});

// Przepis (koniec drzewka): po ludzku → kroki (1 linijka + 🔍 link do wpisu) → co znaczy wynik → gotowy wniosek.
function htmlPrzepis(p) {
  let h = '<div class="przepis"><div class="pz-tytul">📋 Przepis: ' + escapeHtml(p.tytul) + (p.podstawa ? ' <span class="pz-znak">📘 podstawa</span>' : ' <span class="pz-znak">🧰 praktyka DA</span>') + '</div>'
        + '<p class="pz-ludzku">' + escapeHtml(p.po_ludzku) + '</p><div class="pz-sek">Kroki</div><ol class="pz-kroki">';
  p.kroki.forEach(k => { h += '<li>' + escapeHtml(k[0]) + '<pre>' + escapeHtml(k[1]) + '</pre>' + (k[2] ? '<a class="analiza-xlink pz-link" data-id="' + k[2] + '">🔍 wpis, jak to liczy pod spodem</a>' : '') + '</li>'; });
  h += '</ol><div class="pz-sek">Co znaczy wynik i co robisz</div><div class="mc-wrap"><table class="mc-tab mc-strefy3"><tr><th>wynik</th><th>co znaczy</th><th>co robisz</th></tr>'
     + p.scenariusze.map(r => '<tr>' + r.map(x => '<td>' + escapeHtml(x) + '</td>').join('') + '</tr>').join('') + '</table></div>'
     + '<div class="pz-sek">✍️ Gotowy wniosek (wstaw swoje liczby w [ ])</div><div class="pz-wniosek">' + escapeHtml(p.wniosek) + '</div></div>';
  return h;
}

// Drzewko decyzyjne (Triki, 1.10): pytanie → odpowiedzi → kolejne pytanie albo wynik z linkiem do wpisu.
function htmlDrzewkoKrok(c, wezel, sciezka) {
  const D = c.drzewo, W = c.wyniki;
  let h = sciezka.length ? '<div class="dz-sciezka">' + sciezka.map(x => escapeHtml(x)).join(' → ') + '</div>' : '';
  if (wezel.startsWith('W:')) {
    const w = W[wezel.slice(2)];
    const klucz = wezel.slice(2), pk = c.mapa_przepisow && c.mapa_przepisow[klucz];
    return h + '<div class="dz-wynik">➜ <b>' + escapeHtml(w[0]) + '</b> — <code>' + escapeHtml(w[2]) + '</code><br><a class="analiza-xlink" data-id="' + w[1] + '">otwórz wpis</a> · <button class="dz-reset">⟲ od początku</button></div>'
         + (pk && c.przepisy && c.przepisy[pk] ? htmlPrzepis(c.przepisy[pk]) : '');
  }
  const n = D[wezel];
  return h + '<div class="dz-pytanie">' + escapeHtml(n.q) + '</div><div class="dz-odp">'
       + n.a.map(a => '<button class="dz-btn" data-next="' + a[1] + '" data-txt="' + escapeHtml(a[0]) + '">' + escapeHtml(a[0]) + '</button>').join('') + '</div>'
       + (sciezka.length ? '<button class="dz-reset">⟲ od początku</button>' : '');
}
document.addEventListener('click', (e) => {
  const t = e.target.closest && e.target.closest('.dz-btn, .dz-reset');
  if (!t) return;
  const box = t.closest('.dz-box');
  const c = (typeof CELLS !== 'undefined' ? CELLS : []).find(x => x.id === box.dataset.dz);
  if (!c) return;
  const sc = box._sciezka || [];
  if (t.classList.contains('dz-reset')) { box._sciezka = []; box.innerHTML = htmlDrzewkoKrok(c, 'start', []); return; }
  box._sciezka = sc.concat([t.dataset.txt]);
  box.innerHTML = htmlDrzewkoKrok(c, t.dataset.next, box._sciezka);
});

// „🧒 Na 5 liczbach” (2.10): ten sam rachunek na kilku liczbach — krok | kod | wynik | po ludzku.
function htmlNa5(d) {
  let h = '<details class="metoda-na5"><summary>🧒 Na 5 liczbach — co tu się naprawdę liczy, krok po kroku</summary>'
        + '<pre class="na5-dane">' + escapeHtml(d.dane) + '</pre><div class="mc-wrap"><table class="mc-tab na5-tab"><tr><th>#</th><th>kod</th><th>wynik</th><th>po ludzku</th></tr>';
  d.kroki.forEach((k, i) => { h += '<tr><td>' + (i + 1) + '</td><td><code>' + escapeHtml(k[0]) + '</code></td><td><pre>' + escapeHtml(k[1]) + '</pre></td><td>' + escapeHtml(k[2]) + '</td></tr>'; });
  return h + '</table></div>' + (d.wniosek ? '<p class="na5-wniosek">➜ ' + escapeHtml(d.wniosek) + '</p>' : '') + '</details>';
}

// Piętro „Jak czytać wynik”: co pokazuje liczba + strefy (zakres | znaczenie | przykład | co robisz).
function htmlCzytanie(cz) {
  let h = '<details class="metoda-czytanie"><summary class="mc-tytul">📏 Jak czytać wynik — co znaczy liczba i co z nią zrobić</summary>';
  if (cz.co) h += '<p class="mc-co">' + cz.co + '</p>';
  if (cz.strefy && cz.strefy.length) {
    h += '<div class="mc-wrap"><table class="mc-tab mc-strefy"><tr><th>wynik</th><th>co znaczy</th><th>przykład</th><th>co robisz</th></tr>';
    cz.strefy.forEach(r => { h += '<tr>' + [0, 1, 2, 3].map(i => '<td>' + (r[i] || '') + '</td>').join('') + '</tr>'; });
    h += '</table></div>';
  }
  if (cz.uwaga) h += '<p class="mc-uwaga">' + cz.uwaga + '</p>';
  return h + '</details>';
}

// Piętro „Co się kryje pod spodem”: krok słowami | linijka Pythona + pełny kod do uruchomienia (ręcznie = biblioteka).
function htmlPodSpodem(ps, eid) {
  let h = '<details class="metoda-pod"><summary>🔍 Co się kryje pod spodem — krok po kroku</summary><table class="mp-tab">';
  (ps.kroki || []).forEach((k, i) => { h += '<tr><td class="mp-nr">' + (i + 1) + '</td><td>' + k[0] + '</td><td><code>' + escapeHtml(k[1]) + '</code></td></tr>'; });
  h += '</table>';
  if (ps.kod) {
    const id = 'metoda-pod-' + eid;
    h += '<div class="code-wrap" data-editor-for="' + id + '"><div class="cm-placeholder">' + escapeHtml(ps.kod) + '</div></div>'
       + '<div class="cell-toolbar"><button class="run-btn" data-cell="' + id + '" data-out="out-' + id + '">▶ Uruchom: ręcznie = biblioteka</button></div>'
       + '<div class="output" id="out-' + id + '"></div>';
    if (ps.wynik) h += '<div class="metoda-wynik"><span class="metoda-wynik-label">Wynik:</span><pre class="metoda-wynik-pre">' + escapeHtml(ps.wynik) + '</pre></div>';
  }
  return h + '</details>';
}

// Buduje HTML wszystkich PRZEKROJÓW (widoki poprzeczne, następca funkcji przekrojowej
// Ściągi). Przekrój to WIDOK, nie kopia: POKAZUJE te same rozwijane pojęcia (koncept/
// metoda) co działy, przez REFERENCJĘ do id z CELLS (jedno źródło danych). Każdy element
// renderuje się pod prefiksowanym id widoku 'px-{przekroj}-{cell}', więc to samo pojęcie
// może stać w dwóch miejscach naraz bez kolizji id. Zero przenoszenia — wszystko inline.
function budujPrzekrojeHtml() {
  if (typeof PRZEKROJE === 'undefined' || !PRZEKROJE || !PRZEKROJE.length) return '';
  // Renderuje pojedynczy element przekroju (referencję do id z CELLS) pod prefiksowanym id.
  const elementHtml = function (pxId, cid) {
    const c = (typeof CELLS !== 'undefined') ? CELLS.find(x => x.id === cid) : null;
    if (!c || (c.type !== 'koncept' && c.type !== 'metoda')) {
      return '<div class="cell metoda"><em style="color:var(--muted);">[przekrój: nie znaleziono pojęcia „' + escapeHtml(cid) + '”]</em></div>';
    }
    return renderujKomorke(c, 'px-' + pxId + '-' + c.id);
  };
  let html = '';
  for (const px of PRZEKROJE) {
    html += '<div class="czesc-wrapper przekroj-wrapper" id="px-wrapper-' + px.id + '">'
          + '<div id="px-' + px.id + '" style="scroll-margin-top:100px; margin:36px 0 14px 0;">'
          + '<h1 style="font-family:\'Fraunces\',serif; color:var(--paper); font-weight:700;">' + escapeHtml(px.tytul) + '</h1>'
          + '</div>';
    if (px.opis) html += '<div class="cell theory"><div class="cell-body">' + px.opis + '</div></div>';
    if (px.sekcje && px.sekcje.length) {
      // Dwa poziomy: sekcja = nagłówek, pod nim rozwijane metody.
      px.sekcje.forEach((sek, i) => {
        html += '<div class="przekroj-sekcja-naglowek" id="px-' + px.id + '-sek-' + i + '" style="scroll-margin-top:100px;">' + escapeHtml(sek.tytul) + '</div>';
        for (const cid of (sek.elementy || [])) html += elementHtml(px.id, cid);
      });
    } else {
      // Wariant płaski: sama lista elementów bez podnagłówków.
      for (const cid of (px.elementy || [])) html += elementHtml(px.id, cid);
    }
    html += '</div>';
  }
  return html;
}

function renderCellsForTab(tabName, containerId) {
  const container = document.getElementById(containerId);
  let html = '';
  // PRZEKROJE (widoki poprzeczne) renderują się na samej górze Kompendium, nad działami.
  if (tabName === 'kompendium') html += budujPrzekrojeHtml();
  let otwartyWrapperCzesci = false;
  let _ostatniaPodgrupa = null;   // 19.11 nagłówki podgrup (przynależność)
  // Bramkowanie sekwencyjne: w obrębie jednej sekcji/podsekcji komorki KODU odblokowuja
  // sie po kolei (kazda nastepna dopiero gdy poprzednia wykona sie bez bledu). Sledzimy id
  // poprzedniej komorki kodu; nowa sekcja/podsekcja zaczyna lancuch od nowa. Metody (kolumna
  // 'koncept'/'metoda') sa samodzielne i NIE uczestnicza w lancuchu (nie ruszaja poprzedniKod).
  let poprzedniKod = null;
  for (const c of CELLS) {
    if (c.tab !== tabName) continue;

    if (c.type === 'section' || c.type === 'subsection') {
      poprzedniKod = null;   // nowa sekcja/podsekcja = swiezy lancuch bramkowania
      // Dla Kompendium: kazda sekcja poziomu 1 (Czesc) dostaje wlasny kontener
      // (position:relative), zeby elementy "przyklejone" (position:sticky) wewnatrz
      // niej (np. widget podgladu tabeli) przestawaly byc widoczne dokladnie wtedy,
      // gdy user przewinie do NASTEPNEJ Czesci (a nie podazaly przez cale Kompendium).
      if ((tabName === 'kompendium' || tabName === 'analiza') && c.type === 'section' && c.level === 1) {
        if (otwartyWrapperCzesci) html += '</div>';
        html += '<div class="czesc-wrapper" id="czesc-wrapper-' + c.id + '">';
        otwartyWrapperCzesci = true;
      }
      const tag = c.level === 1 ? 'h1' : (c.level === 2 ? 'h2' : 'h3');
      html += '<div id="' + c.id + '" style="scroll-margin-top:100px; margin: ' + (c.level === 1 ? '36px' : '18px') + ' 0 14px 0;">'
            + '<' + tag + ' style="font-family:\'Fraunces\',serif; color:var(--paper); font-weight:700;">' + escapeHtml(c.title) + '</' + tag + '>'
            + '</div>';
      if (c.html && c.html.trim()) {
        html += '<div class="cell theory"><div class="cell-body">' + c.html + '</div></div>';
      }
    } else if (c.type === 'drzewko') {
      html += '<div class="cell theory drzewko" id="' + c.id + '"><div class="cell-label">Drzewko decyzyjne</div><div class="cell-body"><h3>' + escapeHtml(c.title) + '</h3>'
            + (c.html || '') + '<div class="dz-box" data-dz="' + c.id + '">' + htmlDrzewkoKrok(c, 'start', []) + '</div></div></div>';
    } else if (c.type === 'theory') {
      html += '<div class="cell theory" id="' + c.id + '"' + (c.przewodnik ? ' data-pw="' + escapeHtml(c.przewodnik) + '"' : '') + '>'   // 18.12: przewodnik — js/przewodnik.js
            + '<div class="cell-label">' + (c.przewodnik ? 'Przewodnik' : 'Teoria') + '</div>'
            + '<div class="cell-body"><h3>' + escapeHtml(c.title) + '</h3>' + c.html + '</div></div>';
    } else if (c.type === 'code') {
      // Bramkowanie: przycisk Uruchom jest zablokowany, dopoki POPRZEDNIA komorka kodu tej
      // sekcji nie zostala uruchomiona bez bledu (window.uruchomioneKomorki). Pierwsza komorka
      // sekcji (poprzedniKod === null) jest zawsze aktywna.
      const poprzednik = poprzedniKod;
      const juzUruchomiony = poprzednik && typeof window !== 'undefined'
        && window.uruchomioneKomorki && window.uruchomioneKomorki.has(poprzednik);
      const zablokowana = poprzednik && !juzUruchomiony;
      html += '<div class="cell code" id="' + c.id + '">'
            + (c.krok_tytul ? '<details class="kod-zwijany"><summary>' + escapeHtml(String(c.krok_tytul).replace(/^▶\s*/, '')) + '</summary>' : '<div class="cell-label">Przykład kodu — uruchamialny i edytowalny</div>')
            + '<div class="cell-body">'
            + '<div class="code-wrap" data-editor-for="' + c.id + '"><div class="cm-placeholder">' + escapeHtml(c.code) + '</div></div>'
            + '<div class="cell-toolbar"><button class="run-btn" data-cell="' + c.id + '" data-out="out-' + c.id + '" data-poprzednik="' + (poprzednik || '') + '"' + (zablokowana ? ' disabled' : '') + '>▶ Uruchom</button>' + (window.przyciskKrok ? przyciskKrok(c.id, c.code) : '') + (window.przyciskRozbior ? przyciskRozbior(c.id, c.code) : '')
            + (zablokowana ? '<span class="run-locked-hint">Uruchom najpierw poprzednią komórkę tej sekcji ↑</span>' : '')
            + '</div>'
            + '<div class="output" id="out-' + c.id + '"></div>'
            + '</div>' + (c.krok_tytul ? '</details>' : '') + '</div>';
      poprzedniKod = c.id;
    } else if (c.type === 'tabela-podgladowa') {
      // Widget NIE jest komorka kodu - nie ma przycisku Uruchom, pojawia sie i
      // wypelnia sie SAM automatycznie po zaladowaniu Pyodide (patrz python-runtime.js).
      // Jedyne interakcje: zwijanie/rozwijanie (reczne) i zmiana liczby wierszy (head()).
      html += '<div class="cell tabela-podgladowa" id="' + c.id + '">'
            + '<div class="podglad-naglowek">'
            + '<button class="podglad-toggle" data-target="podglad-tresc-' + c.id + '" title="Zwiń/rozwiń">▼</button>'
            + '<span class="podglad-tytul">' + escapeHtml(c.tytul) + '</span>'
            + '<span class="podglad-presety">Pokaż: '
            +   '<button class="podglad-preset" data-cell="' + c.id + '" data-n="1">1</button>'
            +   '<button class="podglad-preset" data-cell="' + c.id + '" data-n="10">10</button>'
            +   '<button class="podglad-preset" data-cell="' + c.id + '" data-n="50">50</button>'
            + '</span>'
            + '<label class="podglad-head-label">Wierszy: <input type="number" class="podglad-head-input" '
            + 'id="podglad-head-' + c.id + '" data-cell="' + c.id + '" value="' + c.domyslnaLiczbaWierszy + '" min="1" max="16598"></label>'
            + '</div>'
            + '<div class="podglad-narzedzia">'
            + '<input type="search" class="podglad-szukaj" id="podglad-szukaj-' + c.id + '" data-cell="' + c.id + '" placeholder="Szukaj w Name / Platform / Genre / Publisher…">'
            + '<span class="podglad-licznik" id="podglad-licznik-' + c.id + '"></span>'
            + '</div>'
            + '<div class="podglad-tresc" id="podglad-tresc-' + c.id + '"><i>Wczytywanie…</i></div>'
            + '</div>';
    } else if (c.type === 'exercise') {
      const badge = c.difficulty === 'easy' ? '🟢 łatwe' : (c.difficulty === 'medium' ? '🟡 średnie' : '🔴 trudne');
      html += '<div class="cell exercise" id="' + c.id + '">'
            + '<div class="cell-label">Ćwiczenie — ' + badge + '</div>'
            + '<div class="cell-body">'
            + '<h3>' + escapeHtml(c.title) + '</h3>' + c.html
            + '<div class="code-wrap" data-editor-for="' + c.id + '"><div class="cm-placeholder">' + escapeHtml(c.starter) + '</div></div>'
            + '<div class="cell-toolbar"><button class="run-btn" data-cell="' + c.id + '" data-out="out-' + c.id + '">▶ Uruchom</button> <button class="krok-btn" data-krok="' + c.id + '" title="przewiń wykonanie linijka po linijce">👣 Krok po kroku</button></div>'
            + '<div class="output" id="out-' + c.id + '"></div>'
            + '</div></div>';
      if (c.checkerCode) {
        // Kod sprawdzajacy NIE jest pokazywany uzytkownikowi - tylko przycisk + wynik.
        EXERCISE_CHECKERS[c.id] = c.checkerCode;
        html += '<div class="cell checker-simple" id="' + c.id + '-checker">'
              + '<div class="cell-toolbar"><button class="check-btn" data-checker="' + c.id + '">✅ Sprawdź rozwiązanie</button></div>'
              + '<div class="check-result" id="check-' + c.id + '"></div>'
              + '</div>';
      }
      if (c.solution) {
        html += '<div class="cell solution" id="' + c.id + '-solution">'
              + '<button class="solution-toggle" data-toggle-solution="' + c.id + '">👁 Pokaż rozwiązanie</button>'
              + '<div class="solution-body" id="solbody-' + c.id + '">'
              + '<div class="code-wrap" data-editor-for="' + c.id + '-solution"><div class="cm-placeholder">' + escapeHtml(c.solution) + '</div></div>'
              + '<div class="cell-toolbar"><button class="run-btn" data-cell="' + c.id + '-solution" data-out="out-' + c.id + '-solution">▶ Uruchom rozwiązanie</button></div>'
              + '<div class="output" id="out-' + c.id + '-solution"></div>'
              + '</div></div>';
      }
    } else if (c.type === 'koncept' || c.type === 'metoda') {
      // 19.11 przynależność: nagłówek podgrupy (np. „Drzewo decyzyjne”) przed jej pierwszym hasłem
      // (cz. 6: także hasła-koncepty Słownika parametrów z polem `podgrupa`)
      const _pg = c.podgrupa || null;
      if (_pg && _pg !== _ostatniaPodgrupa) html += '<div class="podgrupa-naglowek">' + escapeHtml(_pg) + '</div>';
      _ostatniaPodgrupa = (c.type === 'metoda' || _pg) ? _pg : null;
      html += renderujKomorke(c, c.id);
    } else if (c.type === 'sciaga-category') {
      let itemsHtml = '<ul>';
      for (const item of c.items) itemsHtml += '<li>' + item.tekst + ' <a href="#' + item.link + '" class="sciaga-link">→ przykład</a></li>';
      itemsHtml += '</ul>';
      html += '<div class="cell syntax" id="' + c.id + '">'
            + '<div class="cell-label">📖 Ściąga</div>'
            + '<div class="cell-body"><h3>' + escapeHtml(c.title) + '</h3>' + itemsHtml + '</div></div>';
    }
  }
  if (otwartyWrapperCzesci) html += '</div>';
  container.innerHTML = html;
  if (window.aktualizujAktywny) requestAnimationFrame(window.aktualizujAktywny);
}

function initEditorIfNeeded(cellId) {
  if (editors[cellId]) {
    // edytor z poprzedniego wyrenderowania tej samej komórki (np. „Kolejne →” wróciło do tego zadania) — już nie w DOM
    const w = editors[cellId].getWrapperElement && editors[cellId].getWrapperElement();
    if (!w || w.isConnected) return;
    delete editors[cellId];
  }
  const wrap = document.querySelector('.code-wrap[data-editor-for="' + cellId + '"]');
  if (!wrap) return;
  const placeholder = wrap.querySelector('.cm-placeholder');
  if (!placeholder) return;
  const initialCode = placeholder.textContent;
  wrap.innerHTML = '';
  const ta = document.createElement('textarea');
  wrap.appendChild(ta);
  // edytory zadań w generatorze (gen-…) zawijają długie linie — bez przewijania w bok
  const zawijaj = cellId.indexOf('gen-') === 0;
  // 21.12 (Marcin): rozwiązanie wzorcowe zadania tylko do odczytu — myliło się z edytorem zadania
  const tylkoOdczyt = zawijaj && /-solution$/.test(cellId);
  editors[cellId] = CodeMirror.fromTextArea(ta, { mode: 'python', theme: 'monokai', lineNumbers: true, indentUnit: 4, viewportMargin: Infinity, lineWrapping: zawijaj, readOnly: tylkoOdczyt });
  editors[cellId].setValue(initialCode);
  zwinDaneWEdytorze(editors[cellId]);
  zwinPomocnicze(editors[cellId]);
}

// 12.12 (Marcin): długi blok „# --- DANE (gotowe)” w edytorze zadania zwinięty do jednej linijki;
// klik rozwija, „▴ zwiń dane” przy komentarzu zwija. Treść kodu bez zmian (Uruchom / Kopiuj / Colab widzą całość).
function zakresDanych(cm) {
  const n = cm.lineCount();
  let k = -1;
  for (let i = 0; i < n; i++) if (/^#\s*---\s*(DANE|DATA)\b/.test(cm.getLine(i))) { k = i; break; }
  if (k < 0) return null;
  let koniec = -1, wiersze = 0;
  const otw = [k + 1, k + 2, k + 3, k + 4, k + 5].find(i => i < n && /=\s*(\"\"\"|''')/.test(cm.getLine(i)));
  if (otw !== undefined) {
    const q = /\"\"\"/.test(cm.getLine(otw)) ? '"""' : "'''";
    for (let i = otw + 1; i < n; i++) if (cm.getLine(i).indexOf(q) >= 0) { koniec = i; break; }
    if (koniec > 0) for (let i = otw + 1; i < koniec; i++) if (cm.getLine(i).trim()) wiersze++;
    if (wiersze > 0) wiersze--;   // pierwsza linijka tekstu CSV = nagłówek kolumn
  } else {
    for (let i = k + 1; i < n; i++) { const l = cm.getLine(i); if (!l.trim() || /^#/.test(l)) break; koniec = i; }
  }
  if (koniec < 0 || koniec - k < 9) return null;   // krótkie dane zostają widoczne
  if (otw !== undefined) return { k: otw, od: otw + 1, do: koniec - 1, wiersze: wiersze, csv: true };   // widać „EKSPORT = """” i zamykające """
  return { k: k, od: k + 1, do: koniec, wiersze: koniec - k };
}

// 12.12 (Marcin): „🔍 tabela” — dane CSV z edytora w osobnym oknie, dokładnie jak w tekście (bez sprzątania i bez podpowiedzi).
function przyciskTabeli(cm, z) {
  const b = document.createElement('span');
  b.className = 'cm-dane-tabela';
  b.textContent = '🔍 tabela';
  b.title = 'Pokaż dane w osobnym oknie jako tabelę';
  b.addEventListener('mousedown', ev => {
    ev.preventDefault(); ev.stopPropagation();
    const linie = [];
    for (let i = z.od; i <= z.do; i++) linie.push(cm.getLine(i));
    pokazDaneTabela(linie.join('\n'));
  });
  return b;
}

// EN (runda 8): napisy zwiniętych linijek w edytorze — jezyk.js nie tłumaczy wnętrza CodeMirror
function _jT(s) { return (window.JEZYK && window.JEZYK.en) ? window.JEZYK.T(s) : s; }
function odmiana(n, j1, j2, j5) {
  const r10 = n % 10, r100 = n % 100;
  return n + ' ' + (n === 1 ? j1 : (r10 >= 2 && r10 <= 4 && (r100 < 12 || r100 > 14)) ? j2 : j5);
}

function wierszCSV(l) {
  const out = []; let pole = '', cudz = false;
  for (let i = 0; i < l.length; i++) {
    const c = l[i];
    if (cudz) { if (c === '"' && l[i + 1] === '"') { pole += '"'; i++; } else if (c === '"') cudz = false; else pole += c; }
    else if (c === '"') cudz = true;
    else if (c === ',') { out.push(pole); pole = ''; }
    else pole += c;
  }
  out.push(pole);
  return out;
}

function pokazDaneTabela(tekst) {
  const stare = document.getElementById('dane-okno-tlo');
  if (stare) stare.remove();
  const linie = tekst.split('\n').filter(l => l.trim());
  if (!linie.length) return;
  const nag = wierszCSV(linie[0]);
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let html = '<table class="dane-okno-tab"><thead><tr><th>#</th>' + nag.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>';
  linie.slice(1).forEach((l, i) => {
    const w = wierszCSV(l);
    html += '<tr><td class="dane-okno-nr">' + (i + 1) + '</td>' + nag.map((_, j) => '<td>' + esc(w[j] !== undefined ? w[j] : '') + '</td>').join('') + '</tr>';
  });
  html += '</tbody></table>';
  const tlo = document.createElement('div');
  tlo.id = 'dane-okno-tlo';
  tlo.innerHTML = '<div id="dane-okno" role="dialog" aria-label="Dane zadania"><div class="dane-okno-nag"><b>📄 Dane zadania</b> — ' + odmiana(linie.length - 1, 'wiersz', 'wiersze', 'wierszy') + ', ' + odmiana(nag.length, 'kolumna', 'kolumny', 'kolumn')
    + ', dokładnie jak w tekście <span class="dane-okno-zamknij" title="Zamknij (Esc)">✕</span></div><div class="dane-okno-tresc">' + html + '</div></div>';
  document.body.appendChild(tlo);
  const zamknij = () => { tlo.remove(); document.removeEventListener('keydown', klaw); };
  const klaw = e => { if (e.key === 'Escape') zamknij(); };
  document.addEventListener('keydown', klaw);
  tlo.addEventListener('click', e => { if (e.target === tlo || e.target.closest('.dane-okno-zamknij')) zamknij(); });
}

function zwinDaneWEdytorze(cm) {
  if (!cm) return;
  if (!cm._daneHak) {
    cm._daneHak = true;
    cm.on('change', (ed, zm) => { if (zm.origin === 'setValue') setTimeout(() => { zwinDaneWEdytorze(ed); zwinPomocnicze(ed); }, 0); });
  }
  if (cm._daneZnaczniki) cm._daneZnaczniki.forEach(m => m.clear());
  cm._daneZnaczniki = [];
  const z = zakresDanych(cm);
  if (!z) return;
  const zwin = () => {
    cm._daneZnaczniki.forEach(m => m.clear());
    const el = document.createElement('span');
    el.className = 'cm-dane-zwiniete';
    el.textContent = _jT('▸ Dane: ' + odmiana(z.wiersze, 'wiersz', 'wiersze', 'wierszy') + ' (linijki ' + (z.od + 1) + '–' + (z.do + 1) + ') — kliknij, aby rozwinąć');
    el.title = _jT('Rozwiń dane');
    const box = document.createElement('span');
    box.appendChild(el);
    if (z.csv) box.appendChild(przyciskTabeli(cm, z));
    const m = cm.markText({ line: z.od, ch: 0 }, { line: z.do, ch: cm.getLine(z.do).length }, { replacedWith: box, clearOnEnter: false });
    el.addEventListener('mousedown', ev => { ev.preventDefault(); ev.stopPropagation(); rozwin(); });
    cm._daneZnaczniki = [m];
  };
  const rozwin = () => {
    cm._daneZnaczniki.forEach(m => m.clear());
    const el = document.createElement('span');
    el.className = 'cm-dane-zwin';
    el.textContent = '▴ zwiń dane';
    el.addEventListener('mousedown', ev => { ev.preventDefault(); ev.stopPropagation(); zwin(); });
    const box = document.createElement('span');
    box.appendChild(el);
    if (z.csv) box.appendChild(przyciskTabeli(cm, z));
    cm._daneZnaczniki = [cm.setBookmark({ line: z.k, ch: cm.getLine(z.k).length }, { widget: box })];
  };
  zwin();
}

// 13.12 P2 (Marcin, kontrola przejrzystości): w długim kodzie panelu (> 25 linijek) importy i rysowanie zwinięte do jednej linijki,
// żeby na wierzchu był sam temat hasła. Klik rozwija, „▴ zwiń” zwija. Treść kodu bez zmian (Uruchom / Kopiuj / Colab widzą całość).
// Część zmieniona pokrętłem nigdy nie jest zwinięta. Stan „rozwinięte” pamiętany do przeładowania strony.
const PROG_ZWIJANIA = 25;
function zakresyPomocnicze(cm) {
  const n = cm.lineCount(), L = i => cm.getLine(i), out = [];
  let zn = 0; for (let i = 0; i < n; i++) if (L(i).trim()) zn++;
  if (zn <= PROG_ZWIJANIA) return out;
  let i0 = 0; while (i0 < n && !L(i0).trim()) i0++;
  let k = i0 - 1;
  while (k + 1 < n && /^(import |from \S+ import )/.test(L(k + 1))) k++;
  const imp = k - i0 + 1;
  if (imp >= 2) out.push({ typ: 'importy', od: i0, do: k, etykieta: 'importy: ' + odmiana(imp, 'linijka', 'linijki', 'linijek') });
  // dane: pierwszy blok bez pustych linijek po importach, gdy wczytuje / losuje / dzieli dane (load_digits, train_test_split, torch.tensor…)
  let j = k + 1; while (j < n && !L(j).trim()) j++;
  const b0 = j; while (j < n && L(j).trim()) j++;
  let temat = { s: [], p: [] };
  try { const w = cm.getWrapperElement().closest('.jk-kod'); if (w && w.dataset.temat) temat = JSON.parse(w.dataset.temat); } catch (e) { }
  const zTematu = l => { const n = l.toLowerCase().replace(/_/g, ''); return temat.s.some(s => n.indexOf(s) >= 0) || temat.p.some(p => l.trim().indexOf(p) === 0); };
  let jt = b0; while (jt < j && !zTematu(L(jt))) jt++;   // blok danych kończy się przed pierwszą linijką z tematu hasła
  const blok = []; for (let i = b0; i < j; i++) blok.push(L(i));
  if (blok.length >= 3 && jt - b0 >= 2 && blok.some(l => /load_|make_|read_csv|train_test_split|np\.random|rng|torch\.tensor|DataLoader|datasets\./.test(l))
      && !blok.some(l => /^(print\(|fig\b|fig\s*,|plt\.)/.test(l)))
    out.push({ typ: 'dane', od: b0, do: jt - 1, etykieta: 'dane: ' + odmiana(jt - b0, 'linijka', 'linijki', 'linijek') + ' (linijki ' + (b0 + 1) + '–' + jt + ')' });
  let s = -1;
  for (let i = k + 1; i < n; i++) if (/^(fig\b|fig\s*,|_\s*,\s*ax|plt\.(figure|subplots)\b)/.test(L(i))) { s = i; break; }
  if (s < 0) return out;
  let e = -1;
  for (let i = n - 1; i > s; i--) if (/^plt\.show\(\)/.test(L(i))) { e = i; break; }
  if (e < 0) return out;
  for (let i = s; i <= e; i++) if (/^print\(/.test(L(i))) return out;   // wynik w środku rysowania — zostaje na wierzchu
  if (e - s + 1 >= 5) out.push({ typ: 'rysunek', od: s, do: e, etykieta: 'rysunek: ' + odmiana(e - s + 1, 'linijka', 'linijki', 'linijek') + ' (linijki ' + (s + 1) + '–' + (e + 1) + ')' });
  return out;
}
function zwinPomocnicze(cm) {
  if (!cm) return;
  if (cm._pomZnaczniki) cm._pomZnaczniki.forEach(m => m.clear());
  cm._pomZnaczniki = [];
  if (!cm._pomRozwiniete) cm._pomRozwiniete = {};
  const w = cm.getWrapperElement && cm.getWrapperElement();
  if (!w || !w.closest('.jk-kod')) return;   // tylko blok kodu pod panelem „Co jeśli…”
  const zmienione = new Set();
  if (cm._jk) {
    cm._jk.linie.forEach(([h]) => { const nr = cm.getLineNumber(h); if (nr != null) zmienione.add(nr); });
    cm._jk.widzety.forEach(wd => { const nr = wd.line && cm.getLineNumber(wd.line); if (nr != null) zmienione.add(nr); });
  }
  zakresyPomocnicze(cm).forEach(z => {
    if (z.typ === 'dane' && cm._daneZnaczniki && cm._daneZnaczniki.length) return;   // blok „# --- DANE” zwija już zwinDaneWEdytorze
    for (let i = z.od; i <= z.do; i++) if (zmienione.has(i)) return;
    const przycisk = (klasa, tekst, fn) => {
      const el = document.createElement('span');
      el.className = klasa; el.textContent = tekst;
      el.addEventListener('mousedown', ev => { ev.preventDefault(); ev.stopPropagation(); fn(); });
      return el;
    };
    let m = [];
    const zdejmij = () => { m.forEach(x => x.clear()); cm._pomZnaczniki = cm._pomZnaczniki.filter(x => m.indexOf(x) < 0); m = []; };
    const zwin = () => {
      zdejmij();
      cm._pomRozwiniete[z.typ] = false;
      const el = przycisk('cm-dane-zwiniete', _jT('▸ ' + z.etykieta + ' — kliknij, aby rozwinąć'), rozwin);
      el.title = _jT('Rozwiń');
      m = [cm.markText({ line: z.od, ch: 0 }, { line: z.do, ch: cm.getLine(z.do).length }, { replacedWith: el, clearOnEnter: false })];
      cm._pomZnaczniki.push(...m);
    };
    const rozwin = () => {
      zdejmij();
      cm._pomRozwiniete[z.typ] = true;
      const tekst = '▴ zwiń ' + z.typ;
      m = [cm.setBookmark({ line: z.od, ch: cm.getLine(z.od).length }, { widget: przycisk('cm-dane-zwin', tekst, zwin) })];
      if (z.do - z.od >= 4) m.push(cm.setBookmark({ line: z.do, ch: cm.getLine(z.do).length }, { widget: przycisk('cm-dane-zwin', tekst, zwin) }));   // drugi „zwiń” na końcu długiego bloku
      cm._pomZnaczniki.push(...m);
    };
    if (cm._pomRozwiniete[z.typ]) rozwin(); else zwin();
  });
}

function initLazyEditors() {
  const wraps = document.querySelectorAll('.code-wrap[data-editor-for]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const cellId = entry.target.dataset.editorFor;
      initEditorIfNeeded(cellId);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '200px' });
  wraps.forEach(w => observer.observe(w));
}

// 20.11 „⤢ Otwórz szeroko” — przycisk przy każdym haśle (warunek w renderujKomorke)
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('.metoda-szeroko[data-szeroko]');
  if (!b || !window.Nakladka) return;
  window.Nakladka.otworz(b.dataset.szeroko, b.dataset.szerokoTab || undefined, { szeroko: true });
});

document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('.metoda-link[data-link], .metoda-link[data-hash], .metoda-link[data-kopiuj]');
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const kop = b.dataset.kopiuj, url = kop || location.origin + location.pathname + location.search + (b.dataset.hash || '#h/' + encodeURIComponent(b.dataset.link));
  // 21.12 runda 5: potwierdzenie także jako dymek obok (napis na małym przycisku bywał niewidoczny); bez schowka — kopiowanie przez zaznaczenie
  const ok = () => {
    const en = window.JEZYK && window.JEZYK.en, t = b.textContent;
    b.textContent = '✓'; setTimeout(() => { b.textContent = t; }, 1600);
    const d = document.createElement('div'); d.className = 'link-dymek'; d.textContent = kop ? (en ? '✓ Copied' : '✓ Skopiowano') : en ? '✓ Link copied' : '✓ Skopiowano link';
    const r = b.getBoundingClientRect(); d.style.left = Math.max(8, Math.min(innerWidth - 180, r.left - 40)) + 'px'; d.style.top = (r.bottom + 6) + 'px';
    document.body.appendChild(d); setTimeout(() => d.remove(), 1800);
  };
  const zapas = () => {
    const ta = document.createElement('textarea'); ta.value = url; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px';
    document.body.appendChild(ta); ta.select(); let poszlo = false; try { poszlo = document.execCommand('copy'); } catch (_) { } ta.remove();
    if (poszlo) ok(); else prompt('Link:', url);
  };
  try { navigator.clipboard.writeText(url).then(ok, zapas); } catch (_) { zapas(); }
});

document.addEventListener('click', (e) => {
  const metodaToggle = e.target.closest('.metoda-naglowek[data-toggle-metoda]');
  if (!metodaToggle) return;
  const id = metodaToggle.dataset.toggleMetoda;
  const przyklad = document.getElementById('metoda-przyklad-' + id);
  const otwarte = przyklad.classList.toggle('open');
  metodaToggle.setAttribute('aria-expanded', otwarte ? 'true' : 'false');
  metodaToggle.classList.toggle('open', otwarte);
  const sz = document.querySelector('.metoda-szeroko[data-szeroko="' + CSS.escape(id) + '"]');   // 20.11: „⤢ Otwórz szeroko” widoczny po rozwinięciu
  if (sz) sz.classList.toggle('widoczny', otwarte);
  // 21.12 runda 4 (nauczyciel): rozwinięte hasło = jego adres w pasku (#h/<id>), także po kliknięciu myszą; 🔗 kopiuje link
  const ln = document.querySelector('.metoda-link[data-link="' + CSS.escape(id) + '"]');
  if (ln) ln.classList.toggle('widoczny', otwarte);
  if (otwarte && ln && !metodaToggle.closest('.nakladka, #nakladka, .nk-tresc')) { try { history.replaceState(null, '', '#h/' + encodeURIComponent(id)); } catch (_) { } }
  if (otwarte) initEditorIfNeeded('metoda-code-' + id);   // edytor tworzony dopiero przy rozwinięciu
});

document.addEventListener('click', (e) => {
  const solutionToggle = e.target.closest('.solution-toggle[data-toggle-solution]');
  if (!solutionToggle) return;
  const id = solutionToggle.dataset.toggleSolution;
  const cellWrap = document.getElementById(id + '-solution');
  cellWrap.classList.toggle('open');
  if (cellWrap.classList.contains('open')) {
    solutionToggle.textContent = '👁 Ukryj rozwiązanie';
    initEditorIfNeeded(id + '-solution');
  } else {
    solutionToggle.textContent = '👁 Pokaż rozwiązanie';
  }
});

// „Pod spodem” to <details> — edytor tworzymy dopiero przy otwarciu (CodeMirror w ukrytym elemencie źle się mierzy).
document.addEventListener('toggle', (e) => {
  const d = e.target;
  if (!d.classList || !d.classList.contains('metoda-pod') || !d.open) return;
  const w = d.querySelector('.code-wrap[data-editor-for]');
  if (w) { initEditorIfNeeded(w.dataset.editorFor); if (editors[w.dataset.editorFor]) editors[w.dataset.editorFor].refresh(); }
}, true);

// Po ▶ Uruchom zapisany „Wynik:” to już tylko powtórzenie — zwijamy go (klik w „Wynik:” rozwija z powrotem).
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('.run-btn');
  if (b) {
    const box = b.closest('.metoda-przyklad') || b.closest('.metoda-pod');
    const w = box && box.querySelector('.metoda-wynik');
    if (w && !w.dataset.zw) { w.dataset.zw = '1'; w.classList.add('mw-zwiniety'); }
    return;
  }
  const lab = e.target.closest && e.target.closest('.mw-zwiniety .metoda-wynik-label, .mw-rozwiniety .metoda-wynik-label');
  if (lab) { const w = lab.closest('.metoda-wynik'); w.classList.toggle('mw-zwiniety'); w.classList.toggle('mw-rozwiniety'); }
}, true);

// 17.12 (karty modeli 2.0): hasło z rodziny modelu → „🃏 Karta rodziny” (karta = czy to model dla mnie i jak myśli; hasło = jak ustawić w kodzie).
// Jedno źródło: karta.hasla w window.ML_PRZEWODNIK; test CI (_radar/karty_modeli.py) pilnuje, by hasło modelu z kartą było na liście.
function htmlKartaRodziny(id) {
  const D = window.ML_PRZEWODNIK;
  const k = D && Array.isArray(D.karty) ? D.karty.find(x => x.gotowa && Array.isArray(x.hasla) && x.hasla.some(h => h[0] === id)) : null;
  if (!k) return '';
  const T = s => (window.JEZYK && window.JEZYK.en && window.JEZYK.T) ? window.JEZYK.T(s, true) : s;
  return '<div class="metoda-karta">🃏 ' + T('Karta rodziny:') + ' <a href="#ml/karta/' + escapeHtml(k.id) + '">' + escapeHtml(k.nazwa) + '</a> — ' + T('czy to model dla Ciebie i jak myśli') + '</div>';
}
