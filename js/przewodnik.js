// Przewodnik (18.12, START 11e „Warsztat”): komórki teorii z polem `przewodnik` (np. "git") tworzą jeden przewodnik —
// na ekranie zawsze JEDEN temat, nad nim spis tematów, pod nim „← Wstecz / Dalej →” (zamiast planszy pod planszą).
// Komórki zostają osobnymi hasłami (lewy panel, wyszukiwarka, #h/<id>, EN) — skrypt tylko chowa nieaktywne.
(function () {
  const T = (pl, en) => (window.JEZYK && window.JEZYK.en) ? en : pl;
  const grupy = {};
  let zewn = { id: null, t: 0 }, ostatniKlik = 0;   // wejście z zewnątrz (link, lewy panel) i ostatni klik w przewodniku   // nazwa → { komorki: [el…], nav: el, akt: indeks }

  function tytul(el) { const h = el.querySelector('.cell-body > h3'); return h ? h.textContent : el.id; }
  function krotki(el) { return tytul(el).split(':')[0]; }

  function pokaz(nazwa, i, przewin, cicho) {
    const g = grupy[nazwa]; if (!g) return;
    g.akt = Math.max(0, Math.min(i, g.komorki.length - 1));
    g.komorki.forEach((el, k) => el.classList.toggle('pw-ukryty', k !== g.akt));
    g.nav.querySelectorAll('.pw-temat').forEach((b, k) => {
      b.classList.toggle('pw-akt', k === g.akt);
      b.setAttribute('aria-current', k === g.akt ? 'step' : 'false');
    });
    const licz = g.nav.querySelector('.pw-licz');
    if (licz) licz.textContent = T('Temat ', 'Topic ') + (g.akt + 1) + T(' z ', ' of ') + g.komorki.length;
    ustawGore();
    if (przewin) {   // 18.12 (Marcin): początek tematu tuż POD przypiętym paskiem, nic nie ucięte
      const el = g.komorki[g.akt];
      const y = window.scrollY + el.getBoundingClientRect().top - goraPaska() - g.nav.offsetHeight - 10;
      window.scrollTo(0, Math.max(0, y));
    }
    if (cicho) return;
    try { history.replaceState(null, '', '#h/' + g.komorki[g.akt].id); } catch (e) {}   // adres = bieżący temat
    if (window.pokazHasloWPanelu) window.pokazHasloWPanelu(g.komorki[g.akt].id);   // lewy panel: podświetlenie bieżącego tematu
    if (window.aktualizujAktywny) { requestAnimationFrame(window.aktualizujAktywny); setTimeout(window.aktualizujAktywny, 300); }
  }

  // Pasek przyklejony dokładnie pod paskami strony (zakładki + pasek stanu) — bez szpary, przez którą prześwituje tekst.
  function goraPaska() {
    const sb = document.getElementById('status-bar');
    const d = sb ? sb.getBoundingClientRect().bottom : 0;
    return Math.max(0, Math.round(d > 0 ? d : 0));
  }
  function ustawGore() {
    const top = goraPaska() + 'px';
    Object.values(grupy).forEach(g => { if (g.nav.style.top !== top) g.nav.style.top = top; });
  }
  if (typeof window !== 'undefined') window.addEventListener('resize', () => ustawGore());

  function stopka(nazwa, k, n, el) {
    const s = document.createElement('div'); s.className = 'pw-stopka';
    const g = grupy[nazwa];
    const wstecz = k > 0 ? '<button class="pw-wstecz">← ' + T('Wstecz', 'Back') + ': ' + krotki(g.komorki[k - 1]) + '</button>' : '<span></span>';
    const dalej = k < n - 1 ? '<button class="pw-dalej">' + T('Dalej', 'Next') + ': ' + krotki(g.komorki[k + 1]) + ' →</button>' : '<span class="pw-koniec">' + T('Koniec przewodnika', 'End of the guide') + '</span>';
    s.innerHTML = wstecz + dalej;
    s.addEventListener('click', e => {
      ostatniKlik = Date.now();
      if (e.target.closest('.pw-wstecz')) pokaz(nazwa, k - 1, true);
      if (e.target.closest('.pw-dalej')) pokaz(nazwa, k + 1, true);
    });
    el.querySelector('.cell-body').appendChild(s);
  }

  function zbuduj(nazwa, komorki) {
    const nav = document.createElement('nav'); nav.className = 'pw-nav'; nav.dataset.pw = nazwa;
    nav.innerHTML = '<div class="pw-spis">' + komorki.map((el, k) =>
      '<button class="pw-temat" data-k="' + k + '"><span class="pw-nr">' + (k + 1) + '</span>' + krotki(el) + '</button>').join('') + '</div>'
      + '<div class="pw-licz"></div>';
    nav.addEventListener('click', e => { const b = e.target.closest('.pw-temat'); if (b) { ostatniKlik = Date.now(); pokaz(nazwa, +b.dataset.k, true); } });
    komorki[0].parentNode.insertBefore(nav, komorki[0]);
    grupy[nazwa] = { komorki, nav, akt: 0 };
    komorki.forEach((el, k) => { el.classList.add('pw-komorka'); stopka(nazwa, k, komorki.length, el); });
    pokaz(nazwa, 0, false, true);
  }

  function skanuj() {
    const nowe = {};
    document.querySelectorAll('.cell.theory[data-pw]:not(.pw-komorka)').forEach(el => (nowe[el.dataset.pw] = nowe[el.dataset.pw] || []).push(el));
    Object.keys(nowe).forEach(n => { if (!grupy[n] || !document.body.contains(grupy[n].nav)) zbuduj(n, nowe[n]); });
  }

  // Przejście do tematu z zewnątrz (lewy panel, wyszukiwarka, link #h/<id>, „Dalej:” w innym haśle) — nawigujDoKomorki woła rozwinHaslo.
  function aktywujDla(el) {
    const c = el && el.closest && el.closest('.pw-komorka'); if (!c) return;
    const g = grupy[c.dataset.pw]; if (!g) return;
    // nawigujDoKomorki woła rozwinHaslo kilka razy przez parę sekund — gdy w tym czasie użytkownik kliknął Dalej/spis, nie cofamy go
    const teraz = Date.now();
    if (zewn.id === c.id && teraz - zewn.t < 8000) { if (ostatniKlik > zewn.t) return; }
    else zewn = { id: c.id, t: teraz };
    const k = g.komorki.indexOf(c);
    pokaz(c.dataset.pw, k, false);
    // 18.12: strona przewija hasło pod same paski — po niej dosuwamy temat pod przypięty spis (inaczej początek ucięty)
    [700, 1300].forEach(ms => setTimeout(() => { if (g.akt === k && ostatniKlik < zewn.t) pokaz(c.dataset.pw, k, true); }, ms));
  }
  function podepnij() {
    const stare = window.rozwinHaslo;
    if (stare && stare._pw) return;
    const nowa = function (el) { aktywujDla(el); return stare ? stare.apply(this, arguments) : undefined; };
    nowa._pw = true; window.rozwinHaslo = nowa;
  }

  if (typeof document === 'undefined') return;
  const start = () => {
    podepnij(); skanuj();
    new MutationObserver(() => { skanuj(); podepnij(); }).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.Przewodnik = { pokaz, skanuj };
})();
