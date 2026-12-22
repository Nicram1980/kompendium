// ============================================================================
//  BRIDGE Kompendium — lokalny pośrednik między stroną a Claude Code.
//  Etap 3 (fundament): strona (file://) woła http://localhost:4319, a ten serwer
//  uruchamia `claude -p "<prompt>"` (Claude Code headless, subskrypcja Pro,
//  BEZ klucza API) i zwraca odpowiedź. Wiąże się TYLKO z 127.0.0.1 (prywatnie).
//
//  URUCHOMIENIE:
//    1. Zainstaluj i zaloguj Claude Code (polecenie `claude` w terminalu).
//    2. W katalogu strony:  node bridge/bridge.js
//    3. W przeglądarce (strona) wejdź: Pracownia → Generuj zadanie —
//       status pokaże „Claude Code połączony". Przełącz tryb na „Claude Code".
//
//  OPCJE (zmienne środowiskowe):
//    PORT=4319                 port nasłuchu
//    CLAUDE_CMD=claude         nazwa/ścieżka polecenia Claude Code
//    CLAUDE_MODEL=             (opcjonalnie) model, np. opus / sonnet
//    CLAUDE_MODEL_ZADANIA=sonnet  (3Z) lżejszy model do „Generuj zadanie” i oceny rozwiązania
//                              (rodzaj: 'zadanie'; „Pomóż z kodem” i auto-autor zostają na CLAUDE_MODEL)
//    CLAUDE_TIMEOUT_MS=120000  limit czasu jednego wywołania
// ============================================================================

const http = require('http');
const { execFile } = require('child_process');
const _fs = require('fs'), _path = require('path');

const PORT = parseInt(process.env.PORT || '4319', 10);
const CLAUDE_CMD = process.env.CLAUDE_CMD || 'claude';
const CLAUDE_MODEL = process.env.CLAUDE_MODEL || '';
const CLAUDE_MODEL_ZADANIA = process.env.CLAUDE_MODEL_ZADANIA || 'sonnet';
// Zadania: bez narzędzi i z niskim wysiłkiem — krótszy start i szybsza odpowiedź (opcje z `claude --help`).
// Gdy zainstalowana wersja ich nie zna („unknown option”), bridge raz ponawia bez nich i dalej ich nie używa.
let _lekkieOpcjeOk = true;
// wersja = skrót tego pliku; START-Kompendium porównuje go z plikiem na dysku i zamyka starą wersję bridge
const WERSJA = require('crypto').createHash('sha1').update(_fs.readFileSync(__filename)).digest('hex').slice(0, 12);
const TIMEOUT_MS = parseInt(process.env.CLAUDE_TIMEOUT_MS || '180000', 10);

// Tylko strona Kompendium: serwer START (porty 8000) albo plik otwarty z dysku (file:// → Origin „null”).
// Obca strona nie wyśle nagłówka X-Kompendium bez preflight, a preflight dostaje odmowę.
const DOZWOLONE_ORIGIN = new Set(['http://localhost:8000', 'http://127.0.0.1:8000', 'null']);
function cors(req, res) {
  const o = req.headers.origin;
  if (o !== undefined && !DOZWOLONE_ORIGIN.has(o)) return false;
  if (o !== undefined) { res.setHeader('Access-Control-Allow-Origin', o); res.setHeader('Vary', 'Origin'); }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Kompendium');
  return true;
}

function json(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

// ===== POCZEKALNIA (4.10): wpisy auto-autora czekają na recenzję Claude W TLE, trwale (data/auto/poczekalnia.json) =====
// Strona robi kontrolę automatyczną (Pyodide) i wysyła wpis tutaj; bridge sam prowadzi recenzję/poprawkę
// (kolejka — jedno wywołanie claude naraz), stan przetrwa odświeżenie strony i restart bridge.
const POCZ = (() => {
  const path = require('path'), fs = require('fs');
  const plik = path.join(__dirname, '..', 'data', 'auto', 'poczekalnia.json');
  let dane = { pozycje: {} };
  try { dane = JSON.parse(fs.readFileSync(plik, 'utf8')); dane.pozycje = dane.pozycje || {}; } catch (_) {}
  const zapisz = () => { fs.mkdirSync(path.dirname(plik), { recursive: true }); fs.writeFileSync(plik, JSON.stringify(dane, null, 1)); };
  const kolejka = []; let pracuje = false;
  const parsuj = t => {
    let s = String(t || '').replace(/```[a-zA-Z]*\s*/g, '').replace(/```/g, ''); const a = s.indexOf('{'), b = s.lastIndexOf('}'); if (a < 0 || b < 0) return null;
    s = s.slice(a, b + 1);
    try { return JSON.parse(s); } catch (_) {}
    try { return JSON.parse(s.replace(/,\s*([}\]])/g, '$1').replace(/[\u201C\u201D]/g, '\\"')); } catch (_) {}   // przecinek na końcu / „” zamiast \"
    const ok = /"ok"\s*:\s*(true|false)/.exec(s);                                                                  // ostatnia deska: samo ok + uwagi jako tekst
    if (ok) { const uw = []; s.replace(/"tekst"\s*:\s*"([\s\S]*?)"\s*(?=,\s*"(?:dowod|miejsce)"|\})(?:\s*,\s*"miejsce"\s*:\s*"([^"]{0,40})")?/g, (m, x, mi) => uw.push({ tekst: x.replace(/\\"/g, '"'), miejsce: mi || 'glowny' })); return { ok: ok[1] === 'true', uwagi: uw }; }
    return null;
  };
  function nastepne() {
    if (pracuje || !kolejka.length) return;
    const { id, rodzaj } = kolejka.shift();
    const p = dane.pozycje[id];
    if (!p) return nastepne();
    pracuje = true;
    const prompt = rodzaj === 'popraw' ? p.prompt_poprawki : rodzaj === 'gen' ? p.prompt_generowania : p.prompt_recenzji;
    const args = ['-p']; if (CLAUDE_MODEL) args.push('--model', CLAUDE_MODEL); args.push(prompt);
    const start = Date.now();
    const child = execFile(CLAUDE_CMD, args, { maxBuffer: 10 * 1024 * 1024, timeout: TIMEOUT_MS }, (err, stdout, stderr) => {
      pracuje = false;
      const q = dane.pozycje[id];
      if (q) {
        q.czas_s = Math.round((Date.now() - start) / 1000); q.zmieniono = Date.now();
        if (err) { q.stan = 'blad'; q.blad = String(stderr || err.message).slice(0, 500); }
        else if (rodzaj === 'gen') { q.stan = 'wygenerowany'; q.wynik = stdout; q.runda = 1; }
        else if (rodzaj === 'popraw') { q.stan = 'poprawiony'; q.wynik = stdout; q.runda = (q.runda || 1) + 1; q.recenzja = null; }
        else {
          const r = parsuj(stdout);
          if (!r && !(q.proby_rec >= 1)) {        // nieczytelna odpowiedź → jedna automatyczna powtórka z przypomnieniem o formacie
            q.proby_rec = (q.proby_rec || 0) + 1; q.stan = 'recenzja';
            q.prompt_recenzji = String(q.prompt_recenzji || '') + '\nUWAGA: poprzednia odpowiedź nie była poprawnym JSON. Odpowiedz WYŁĄCZNIE jednym obiektem JSON w formacie {"ok": true/false, "uwagi": [{"tekst": "...", "miejsce": "glowny", "dowod": null}]} — bez ``` i bez żadnego tekstu przed ani po.';
            zapisz(); kolejka.push({ id, rodzaj: 'recenzja' }); return nastepne();
          }
          q.proby_rec = 0;
          if (!r) q.recenzja_surowa = String(stdout || '').slice(0, 3000);
          q.recenzja = r ? { ok: r.ok === true, uwagi: (Array.isArray(r.uwagi) ? r.uwagi : []).map(u => typeof u === 'string' ? { tekst: u, dowod: null, miejsce: 'glowny' } : (u && u.tekst ? { tekst: String(u.tekst), dowod: u.dowod || null, miejsce: u.miejsce ? String(u.miejsce).slice(0, 40) : 'glowny' } : null)).filter(Boolean) } : { ok: false, uwagi: [], nieczytelna: true };
          q.stan = (q.recenzja.ok && !q.recenzja.uwagi.length && !(q.uwagi_auto || []).length) ? 'gotowy' : 'uwagi';
        }
        zapisz();
      }
      nastepne();
    });
    if (child.stdin) child.stdin.end();
  }
  // po restarcie bridge: dokończ przerwane
  Object.values(dane.pozycje).forEach(p => {
    if (p.stan === 'recenzja') kolejka.push({ id: p.id, rodzaj: 'recenzja' });
    if (p.stan === 'poprawianie') kolejka.push({ id: p.id, rodzaj: 'popraw' });
    if (p.stan === 'generowanie') kolejka.push({ id: p.id, rodzaj: 'gen' });
  });
  setTimeout(nastepne, 500);
  return {
    lista: () => Object.values(dane.pozycje).sort((a, b) => b.utworzono - a.utworzono)
      .map(p => ({ id: p.id, q: p.q, nazwa: p.nazwa, rodzaj: p.rodzaj, stan: p.stan, runda: p.runda || 1, utworzono: p.utworzono, zmieniono: p.zmieniono, czas_s: p.czas_s, podnies: p.ctx && p.ctx.podnies ? p.ctx.podnies.id : null })),
    pobierz: id => dane.pozycje[id] || null,
    dodaj(w) {   // nowa pozycja albo nowa wersja istniejącej (po poprawce) → recenzja w tle
      const id = w.id && dane.pozycje[w.id] ? w.id : 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const stara = dane.pozycje[id] || {};
      dane.pozycje[id] = Object.assign({}, stara, w, { id, stan: 'recenzja', recenzja: null, utworzono: stara.utworzono || Date.now(), zmieniono: Date.now() });
      zapisz(); kolejka.push({ id, rodzaj: 'recenzja' }); nastepne();
      return id;
    },
    generuj(w) {   // nowe zgłoszenie: Claude pisze wpis w tle
      const id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      dane.pozycje[id] = { id, q: w.q, nazwa: w.q, rodzaj: w.rodzaj, ctx: w.ctx || {}, prompt_generowania: String(w.prompt_generowania || ''), stan: 'generowanie', runda: 1, utworzono: Date.now(), zmieniono: Date.now() };
      zapisz(); kolejka.push({ id, rodzaj: 'gen' }); nastepne();
      return id;
    },
    blad(id, txt) { const p = dane.pozycje[id]; if (!p) return false; p.stan = 'blad'; p.blad = String(txt || '').slice(0, 500); p.zmieniono = Date.now(); zapisz(); return true; },
    popraw(id, prompt) {
      const p = dane.pozycje[id]; if (!p) return false;
      p.prompt_poprawki = prompt; p.stan = 'poprawianie'; p.zmieniono = Date.now();
      zapisz(); kolejka.push({ id, rodzaj: 'popraw' }); nastepne();
      return true;
    },
    usun(id) { delete dane.pozycje[id]; zapisz(); }
  };
})();
// Czytelny opis błędu `claude -p` — BEZ całego promptu (err.message go zawiera), z podpowiedzią co zrobić.
function opisBleduClaude(err, stderr, stdout) {
  const tekst = String(stderr || '').trim() || String(stdout || '').trim();
  const kod = err && err.code;
  let s;
  if (kod === 'ENOENT') s = 'nie znaleziono programu „' + CLAUDE_CMD + '”. Zainstaluj Claude Code i uruchom START-Kompendium ponownie (bridge musi wystartować PO instalacji).';
  else if (err && err.killed) s = 'przekroczono czas (' + Math.round(TIMEOUT_MS / 1000) + ' s) — spróbuj ponownie.';
  else s = 'kod wyjścia ' + (kod === undefined ? '?' : kod) + (tekst ? ': ' + tekst.slice(0, 600) : ' (brak komunikatu)');
  if (/log ?in|auth|credential|api key|401|403/i.test(tekst) || (!tekst && kod !== 'ENOENT' && !(err && err.killed)))
    s += ' — Najczęstsza przyczyna: Claude Code nie jest zalogowany. Otwórz terminal, wpisz: claude  → zaloguj się, potem /exit i uruchom START-Kompendium ponownie. Test: claude -p "napisz OK"';
  return s;
}

// Dziennik aktywności (opcjonalny): strona dopisuje zdarzenia nauki do logi/aktywnosc.jsonl.
// Tylko lokalnie, na tym komputerze. Uczestnik może go wyczyścić w Pracowni → „Raport i moje dane”.
const AKT_PLIK = _path.join(__dirname, '..', 'logi', 'aktywnosc.jsonl');

function czytajBody(req, cb) {
  let body = '';
  req.on('data', c => { body += c; if (body.length > 4e6) req.destroy(); });
  req.on('end', () => { let d = {}; try { d = JSON.parse(body || '{}'); } catch (_) {} cb(d); });
}

const server = http.createServer((req, res) => {
  if (!cors(req, res)) return json(res, 403, { error: 'tylko ze strony kompendium' });
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }
  // /health bez nagłówka (sprawdza go też START-Kompendium); reszta tylko z X-Kompendium: 1
  if (!(req.method === 'GET' && req.url === '/health') && req.headers['x-kompendium'] !== '1') return json(res, 403, { error: 'brak nagłówka X-Kompendium' });

  // Health-check — strona sprawdza, czy bridge żyje (włącza tryb Claude Code).
  if (req.method === 'GET' && req.url === '/health') {
    return json(res, 200, { ok: true, silnik: 'claude-code', model: CLAUDE_MODEL || 'domyślny', model_zadania: CLAUDE_MODEL_ZADANIA || 'domyślny', wersja: WERSJA, pid: process.pid });
  }

  if (req.method === 'POST' && (req.url === '/aktywnosc' || req.url === '/aktywnosc/wyczysc')) return czytajBody(req, d => {
    try {
      _fs.mkdirSync(_path.dirname(AKT_PLIK), { recursive: true });
      if (req.url === '/aktywnosc/wyczysc') { try { _fs.unlinkSync(AKT_PLIK); } catch (_) {} return json(res, 200, { ok: true }); }
      const zd = (Array.isArray(d.zdarzenia) ? d.zdarzenia : [d]).slice(0, 200);
      _fs.appendFileSync(AKT_PLIK, zd.map(z => JSON.stringify(z).slice(0, 2000)).join('\n') + '\n', 'utf8');
      json(res, 200, { ok: true });
    } catch (e) { json(res, 500, { error: String(e.message || e) }); }
  });

  // Generowanie — odbiera { prompt }, woła claude -p, zwraca { wynik }.
  if (req.method === 'POST' && req.url === '/generuj') {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 1e6) req.destroy(); });
    req.on('end', () => {
      let dane = {};
      try { dane = JSON.parse(body || '{}'); } catch (_) {}
      const prompt = String(dane.prompt || '').slice(0, 20000);
      if (!prompt) return json(res, 400, { error: 'brak pola prompt' });

      const zadanie = dane.rodzaj === 'zadanie';
      const model = zadanie ? CLAUDE_MODEL_ZADANIA : CLAUDE_MODEL;
      const start = Date.now();
      const uruchom = (lekkie) => {
        const args = ['-p'];
        if (model) args.push('--model', model);
        if (lekkie) args.push('--tools', '', '--effort', 'low');
        args.push(prompt);
        const child = execFile(CLAUDE_CMD, args, { maxBuffer: 10 * 1024 * 1024, timeout: TIMEOUT_MS },
          (err, stdout, stderr) => {
            if (err && lekkie && /unknown option|unknown argument|nieznana opcja/i.test(String(stderr || '') + String(err.message || ''))) {
              _lekkieOpcjeOk = false;
              return uruchom(false);
            }
            const czas = Date.now() - start;
            if (zadanie) console.log(' [zadanie] ' + (model || 'domyślny') + (lekkie ? ' (bez narzędzi)' : '') + ' — ' + (czas / 1000).toFixed(1) + ' s' + (err ? ' — BŁĄD' : ''));
            if (err) {
              return json(res, 500, {
                error: 'wywołanie „' + CLAUDE_CMD + ' -p" nie powiodło się',
                szczegoly: opisBleduClaude(err, stderr, stdout)
              });
            }
            json(res, 200, { wynik: stdout, czas_ms: czas, model: model || 'domyślny' });
          });
        // Zamknij stdin od razu — inaczej `claude -p` czeka ~3s na dane z wejścia
        // („no stdin data received in 3s") i bywa, że kończy się błędem.
        if (child.stdin) child.stdin.end();
      };
      uruchom(zadanie && _lekkieOpcjeOk);
    });
    return;
  }

  // Audyt (Pracownia): zmiana / usunięcie zapisanego „Wyniku” wskazanych wpisów + przeliczenie manifestu.
  if (req.method === 'POST' && req.url === '/popraw-wyniki') return czytajBody(req, d => {
    const path = require('path'), fs = require('fs'), os = require('os');
    const root = path.join(__dirname, '..');
    const zm = (Array.isArray(d.zmiany) ? d.zmiany : []).filter(z => z && typeof z.id === 'string' && typeof z.tab === 'string' && (z.wynik === null || typeof z.wynik === 'string'));
    if (!zm.length) return json(res, 400, { error: 'brak zmian' });
    const tmp = path.join(os.tmpdir(), 'popraw-wyniki-' + Date.now() + '.json');
    fs.writeFileSync(tmp, JSON.stringify(zm));
    execFile('python', [path.join(root, '_radar', 'popraw_wyniki.py'), tmp], { cwd: root, maxBuffer: 4 * 1024 * 1024 }, (e, out, err) => {
      try { fs.unlinkSync(tmp); } catch (_) {}
      if (e) return json(res, 500, { error: 'popraw_wyniki.py: ' + String(err || e.message).slice(0, 800) });
      let wyn = {}; try { wyn = JSON.parse(String(out).trim().split('\n').pop()); } catch (_) {}
      execFile('python', ['generuj_manifest.py'], { cwd: root }, (e2, o2, s2) => json(res, 200, { ok: true, zmieniono: wyn.zmieniono || 0, brak: wyn.brak || [], manifest: e2 ? 'nie przegenerowano: ' + String(s2 || e2.message).slice(0, 200) : 'przegenerowany' }));
    });
  });

  // Auto-autor „⇧ Podnieś istniejący”: PODMIANA obiektu o danym id w data/kompendium/** (kopia zapasowa + manifest).
  if (req.method === 'POST' && req.url === '/podmien-wpis') return czytajBody(req, d => {
    const root = _path.join(__dirname, '..');
    let wyn;
    try { wyn = podmienWpis(root, d); }
    catch (e) { return json(res, e.kod || 500, { error: String(e.message || e) }); }
    const komunikat = 'Podmieniono wpis „' + (wyn.nazwa || wyn.id) + '” (' + wyn.plik + '). Kopia starej wersji: ' + wyn.kopia + '.';
    if (d.bez_manifestu) return json(res, 200, { ok: true, id: wyn.id, komunikat, plik: wyn.plik, kopia: wyn.kopia, manifest: 'po ostatnim zapisie' });
    execFile('python', ['generuj_manifest.py'], { cwd: root }, (e2, o2, s2) => json(res, 200, {
      ok: true, id: wyn.id, plik: wyn.plik, kopia: wyn.kopia, komunikat: komunikat + ' Odśwież stronę (Ctrl+F5).',
      manifest: e2 ? 'nie przegenerowano automatycznie (odśwież ręcznie python generuj_manifest.py): ' + String(s2 || e2.message).slice(0, 200) : 'przegenerowany'
    }));
  });

  // Poczekalnia auto-autora (recenzja w tle, trwała).
  if (req.url.startsWith('/poczekalnia')) {
    if (req.method === 'GET' && req.url === '/poczekalnia') return json(res, 200, { pozycje: POCZ.lista() });
    const m = req.url.match(/^\/poczekalnia\/([a-z0-9]+)$/);
    if (req.method === 'GET' && m) { const p = POCZ.pobierz(m[1]); return p ? json(res, 200, p) : json(res, 404, { error: 'brak pozycji' }); }
    if (req.method === 'POST') return czytajBody(req, d => {
      if (req.url === '/poczekalnia/dodaj') {
        if (!d.prompt_recenzji || !d.wynik) return json(res, 400, { error: 'brak prompt_recenzji / wynik' });
        return json(res, 200, { ok: true, id: POCZ.dodaj(d) });
      }
      if (req.url === '/poczekalnia/generuj') {
        if (!d.prompt_generowania || !d.q) return json(res, 400, { error: 'brak q / prompt_generowania' });
        return json(res, 200, { ok: true, id: POCZ.generuj(d) });
      }
      if (req.url === '/poczekalnia/blad') return POCZ.blad(d.id, d.blad) ? json(res, 200, { ok: true }) : json(res, 404, { error: 'brak pozycji' });
      if (req.url === '/poczekalnia/popraw') return POCZ.popraw(d.id, String(d.prompt || '')) ? json(res, 200, { ok: true }) : json(res, 404, { error: 'brak pozycji' });
      if (req.url === '/poczekalnia/usun') { POCZ.usun(d.id); return json(res, 200, { ok: true }); }
      json(res, 404, { error: 'nieznana akcja' });
    });
  }

  // Auto-autor: TRWAŁY ZAPIS zatwierdzonego wpisu (bramka akceptacji po stronie usera).
  // Waliduje, dopisuje do data/kompendium/dzial-auto, node --check, regeneruje manifest; wycofuje gdy błąd.
  if (req.method === 'POST' && req.url === '/zapisz-wpis') {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 1e6) req.destroy(); });
    req.on('end', () => {
      let dane = {};
      try { dane = JSON.parse(body || '{}'); } catch (_) {}
      const w = dane.wpis;
      if (w && w.type && w.type !== 'metoda') return zapiszRodzaj(w, res, !!dane.bez_manifestu);   // auto-autor v2: parametr / atrybut / pojecie / trik
      if (!w || w.type !== 'metoda' || !w.id || !w.nazwa || !w.regula) {
        return json(res, 400, { error: 'niepełny wpis (wymagane: type=metoda, id, nazwa, regula)' });
      }
      const path = require('path');
      const fs = require('fs');
      const root = path.join(__dirname, '..');
      const jsonPath = path.join(root, 'data', 'kompendium', 'dzial-auto', 'auto-wpisy.json');
      const jsPath = path.join(root, 'data', 'kompendium', 'dzial-auto', 'auto-wpisy.js');
      let entries = [];
      try { entries = JSON.parse(fs.readFileSync(jsonPath, 'utf8') || '[]'); } catch (_) {}
      if (entries.some(e => e.id === w.id)) {
        return json(res, 409, { error: 'wpis o tym id już istnieje w „Dopisanych": ' + w.id });
      }
      const miejsce = normMiejsce(w.miejsce);   // 9.10: gdzie wpis STANIE (za najbliższą podobną metodą w Leksykonie)
      const cell = {
        tab: (miejsce && miejsce.tab) || 'kompendium', type: 'metoda', id: w.id, koncept: (miejsce && miejsce.koncept) || 'auto-dopisane',
        nazwa: w.nazwa, regula: w.regula, opis: w.opis || '', przyklad: w.przyklad || '', wynik: w.wynik || ''
      };
      if (miejsce) cell.miejsce = miejsce;
      if (w.fraza) cell.fraza = String(w.fraza).slice(0, 300);   // zgłoszenie, z którego powstał (chip BRAKI → link)
      const prefix = [
        { tab: 'kompendium', type: 'section', level: 1, id: 'dopisane-auto', title: 'Dopisane (auto-autor)' },
        { tab: 'kompendium', type: 'koncept', id: 'auto-dopisane', title: 'Wpisy dopisane automatycznie', intro: '<p>Wpisy zaproponowane przez auto-autora i zatwierdzone przez Ciebie. Każdy przeszedł walidację (poprawność JS, brak duplikatu id) przed zapisem.</p>' }
      ];
      const tresc = trescPlikuAuto('Dopisane przez auto-autora (z bramką akceptacji). Auto-generowane z auto-wpisy.json.', prefix, entries.concat([cell]));
      try {
        fs.writeFileSync(jsPath, tresc);
      } catch (e) { return json(res, 500, { error: 'zapis pliku nie powiódł się: ' + e.message }); }
      // Walidacja składni wygenerowanego pliku.
      execFile(process.execPath, ['--check', jsPath], (err, so, se) => {
        if (err) {
          // Wycofaj: przywróć plik bez nowego wpisu.
          try { fs.writeFileSync(jsPath, trescPlikuAuto('Dopisane przez auto-autora.', prefix, entries)); } catch (_) {}
          return json(res, 500, { error: 'walidacja JS nie przeszła — wpis wycofany', szczegoly: String(se || err.message).slice(0, 1000) });
        }
        // Zapisz stan entries i przegeneruj manifest.
        try { fs.writeFileSync(jsonPath, JSON.stringify(entries.concat([cell]), null, 1)); } catch (_) {}
        const gdzie = miejsce ? (typeof w.miejsce.opis === 'string' && w.miejsce.opis ? ' — ' + w.miejsce.opis.slice(0, 200) : ' — obok podobnych wpisów') : '';
        if (dane.bez_manifestu) return json(res, 200, { ok: true, id: w.id, komunikat: 'Zapisano wpis „' + w.nazwa + '"' + gdzie + '.', manifest: 'po ostatnim zapisie' });
        execFile('python', ['generuj_manifest.py'], { cwd: root }, (e2, o2, s2) => {
          json(res, 200, {
            ok: true, id: w.id,
            komunikat: 'Zapisano wpis „' + w.nazwa + '"' + gdzie + '. Odśwież stronę — ' + (miejsce ? 'stanie obok podobnych wpisów.' : 'pojawi się w dziale „Dopisane (auto-autor)".'),
            manifest: e2 ? ('nie przegenerowano automatycznie (odśwież ręcznie python generuj_manifest.py): ' + String(s2 || e2.message).slice(0, 200)) : 'przegenerowany'
          });
        });
      });
    });
    return;
  }

  json(res, 404, { error: 'nieznana ścieżka: ' + req.url });
});

if (require.main === module) server.listen(PORT, '127.0.0.1', () => {
  console.log('─────────────────────────────────────────────');
  console.log(' Bridge Kompendium działa: http://localhost:' + PORT);
  console.log(' Health:  http://localhost:' + PORT + '/health');
  console.log(' Silnik:  ' + CLAUDE_CMD + ' -p' + (CLAUDE_MODEL ? ' --model ' + CLAUDE_MODEL : '') + '  (Pro, bez klucza API)');
  console.log(' Zadania: --model ' + (CLAUDE_MODEL_ZADANIA || 'domyślny') + ' (lżejszy, bez narzędzi)');
  console.log(' Zatrzymanie: Ctrl+C');
  console.log('─────────────────────────────────────────────');
});

// ===== ⇧ PODNIEŚ ISTNIEJĄCY (8.10): podmiana jednego obiektu w pliku danych, BEZ zmiany reszty pliku =====
// Pliki data/kompendium/**.js: `(window.CELLS_… = … || []).push(\n  ...[ … ]\n);` — elementy jednoliniowe
// (Python json.dumps: `{"tab": "…", …}` albo zwarty JSON.stringify w plikach auto) albo wieloliniowe (indent=2).
// Podmieniamy TYLKO tekst tego jednego obiektu, w tym samym stylu; plik przed zapisem sprawdzany przez wykonanie.
const POLA_PODMIANY = ['nazwa', 'regula', 'opis', 'przyklad', 'wynik', 'title', 'intro'];
function pyDumps(v) {   // jak Python json.dumps(ensure_ascii=False): separatory ", " i ": "
  if (Array.isArray(v)) return '[' + v.map(pyDumps).join(', ') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).filter(k => v[k] !== undefined).map(k => JSON.stringify(k) + ': ' + pyDumps(v[k])).join(', ') + '}';
  return JSON.stringify(v);
}
// Zakresy [a, b) obiektów najwyższego poziomu w tablicy zaczynającej się od '[' na pozycji `start` (pomija napisy i komentarze).
function spanyTablicy(t, start) {
  const spany = []; let glab = 0, a = -1;
  for (let i = start + 1; i < t.length; i++) {
    const ch = t[i];
    if (ch === '"') { for (i++; i < t.length && t[i] !== '"'; i++) if (t[i] === '\\') i++; continue; }
    if (ch === '/' && t[i + 1] === '/') { while (i < t.length && t[i] !== '\n') i++; continue; }
    if (ch === '/' && t[i + 1] === '*') { const k = t.indexOf('*/', i + 2); i = k < 0 ? t.length : k + 1; continue; }
    if (ch === '{' || ch === '[') { if (glab === 0) a = i; glab++; }
    else if (ch === '}' || ch === ']') {
      if (glab === 0) return { spany, koniec: i };
      glab--; if (glab === 0) { spany.push({ a, b: i + 1 }); a = -1; }
    }
  }
  return null;
}
function obiektyWPliku(tekst) {
  const wyn = []; let od = 0;
  for (;;) {
    const k = tekst.indexOf('...[', od); if (k < 0) break;
    const r = spanyTablicy(tekst, k + 3); if (!r) break;
    r.spany.forEach(s => { try { wyn.push(Object.assign({ obj: JSON.parse(tekst.slice(s.a, s.b)) }, s)); } catch (_) {} });
    od = r.koniec + 1;
  }
  return wyn;
}
function wStylu(stary, obj, tekst, a) {
  if (!stary.includes('\n')) return /^\{"[^"]*": /.test(stary) ? pyDumps(obj) : JSON.stringify(obj);
  const pocz = tekst.lastIndexOf('\n', a - 1) + 1;
  const baza = tekst.slice(pocz, a).replace(/\S.*$/, '');
  const m = /\n([ \t]+)\S/.exec(stary);
  const krok = m ? Math.max(1, m[1].length - baza.length) : 2;
  return JSON.stringify(obj, null, krok).split('\n').join('\n' + baza);
}
function liczKomorki(tekst) {
  const sandbox = { window: {} };
  require('vm').runInNewContext(tekst, sandbox, { timeout: 5000 });
  return Object.keys(sandbox.window).filter(k => /^CELLS_/.test(k)).reduce((s, k) => s.concat(sandbox.window[k] || []), []);
}
function podmienWpis(root, d) {
  const blad = (kod, msg) => { const e = new Error(msg); e.kod = kod; return e; };
  const id = typeof d.id === 'string' ? d.id.trim() : '', tab = typeof d.tab === 'string' && d.tab ? d.tab : null, w = d.wpis;
  if (!id || !w || typeof w !== 'object') throw blad(400, 'wymagane: id i wpis');
  const zmiany = {};
  POLA_PODMIANY.forEach(k => { if (typeof w[k] === 'string') zmiany[k] = w[k]; });
  if (!Object.keys(zmiany).length) throw blad(400, 'wpis bez pól do podmiany (' + POLA_PODMIANY.join(', ') + ')');
  const katalog = _path.join(root, 'data', 'kompendium');
  const pliki = [];
  (function chodz(dir) { for (const e of _fs.readdirSync(dir, { withFileTypes: true })) { const p = _path.join(dir, e.name); if (e.isDirectory()) chodz(p); else if (/\.js$/.test(e.name)) pliki.push(p); } })(katalog);
  const igla = [JSON.stringify(id)];
  const trafienia = [];
  for (const p of pliki) {
    const tekst = _fs.readFileSync(p, 'utf8');
    if (!igla.some(x => tekst.includes(x))) continue;
    obiektyWPliku(tekst).forEach(o => { if (o.obj && o.obj.id === id && (!tab || o.obj.tab === tab)) trafienia.push(Object.assign({ plik: p, tekst }, o)); });
  }
  // wpis auto-autora pokazywany w innej zakładce niż zapisana w magazynie (np. stara funkcja z „Dopisanych” → Leksykon)
  if (!trafienia.length && tab) for (const p of pliki) {
    if (!/(-auto|auto-wpisy)\.js$/.test(p)) continue;
    const tekst = _fs.readFileSync(p, 'utf8');
    if (!tekst.includes(igla[0])) continue;
    obiektyWPliku(tekst).forEach(o => { if (o.obj && o.obj.id === id) trafienia.push(Object.assign({ plik: p, tekst }, o)); });
  }
  if (!trafienia.length) throw blad(404, 'nie znaleziono wpisu o id „' + id + '”' + (tab ? ' w zakładce ' + tab : '') + ' w data/kompendium');
  if (trafienia.length > 1) throw blad(409, 'id „' + id + '” występuje ' + trafienia.length + '× (' + trafienia.map(t => _path.relative(root, t.plik)).join(', ') + ') — podaj zakładkę (tab)');
  const t = trafienia[0], rel = _path.relative(root, t.plik).replace(/\\/g, '/');
  if (/^\/\/ AUTOGENEROWANE/.test(t.tekst)) throw blad(409, 'plik ' + rel + ' jest generowany automatycznie — tego wpisu nie podmienia się ręcznie');
  const stary = t.obj;
  if (stary.type !== 'metoda' && stary.type !== 'koncept') throw blad(409, 'podmiana tylko dla wpisów typu metoda / koncept (ten: ' + stary.type + ')');
  if (stary.type === 'metoda' && !(zmiany.nazwa || stary.nazwa) || stary.type === 'metoda' && 'regula' in zmiany && !zmiany.regula) throw blad(400, 'wpis metody musi mieć nazwę i regułę');
  if (stary.type === 'koncept' && (('title' in zmiany && !zmiany.title) || ('intro' in zmiany && !zmiany.intro))) throw blad(400, 'hasło musi mieć tytuł i treść');
  const nowy = Object.assign({}, stary);
  Object.keys(zmiany).forEach(k => { if (k === 'wynik' && zmiany[k] === '') delete nowy[k]; else nowy[k] = zmiany[k]; });
  // id / tab / type / koncept / level zostają stare (Object.assign ze starego + tylko POLA_PODMIANY)
  const nowyTekstObj = wStylu(t.tekst.slice(t.a, t.b), nowy, t.tekst, t.a);
  const nowyTekst = t.tekst.slice(0, t.a) + nowyTekstObj + t.tekst.slice(t.b);
  // walidacja PRZED zapisem: plik się wykonuje, liczba komórek bez zmian, nowy obiekt jest na miejscu
  let przed, po;
  try { przed = liczKomorki(t.tekst); po = liczKomorki(nowyTekst); } catch (e) { throw blad(500, 'walidacja JS nie przeszła — nic nie zapisano: ' + e.message); }
  const znal = po.filter(c => c && c.id === id && (!tab || c.tab === tab || c.tab === stary.tab));
  if (po.length !== przed.length || znal.length !== 1 || JSON.stringify(znal[0]) !== JSON.stringify(nowy)) throw blad(500, 'walidacja nie przeszła (liczba wpisów ' + przed.length + ' → ' + po.length + ') — nic nie zapisano');
  // kopia zapasowa starej wersji
  const czas = new Date().toISOString().replace(/[:.]/g, '-').replace('T', '_').slice(0, 19);
  const kopiaDir = _path.join(root, 'data', 'auto', 'kopie');
  _fs.mkdirSync(kopiaDir, { recursive: true });
  const kopia = _path.join(kopiaDir, id.replace(/[^A-Za-z0-9_-]+/g, '_').slice(0, 80) + '-' + czas + '.json');
  _fs.writeFileSync(kopia, JSON.stringify({ id, tab: stary.tab, plik: rel, czas: new Date().toISOString(), stary, nowy }, null, 1));
  _fs.writeFileSync(t.plik, nowyTekst);
  // pliki auto-autora (triki-auto.js, slownik-auto.js, auto-wpisy.js) są generowane z bliźniaczego .json — popraw i tam
  const blizniak = t.plik.replace(/\.js$/, '.json');
  if (_fs.existsSync(blizniak)) {
    try {
      const lista = JSON.parse(_fs.readFileSync(blizniak, 'utf8'));
      if (Array.isArray(lista)) {
        let zm = false;
        const nowaLista = lista.map(c => (c && c.id === id && (!tab || !c.tab || c.tab === tab || c.tab === stary.tab)) ? (zm = true, nowy) : c);
        if (zm) _fs.writeFileSync(blizniak, JSON.stringify(nowaLista, null, 1));
      }
    } catch (_) {}
  }
  return { id, nazwa: nowy.nazwa || nowy.title, plik: rel, kopia: _path.relative(root, kopia).replace(/\\/g, '/') };
}
module.exports = { podmienWpis, obiektyWPliku, pyDumps };

// ===== 9.10: podniesienie hasła Słownika parametrów, które ma OPIS RĘCZNY w _radar/parametry_opisy.py =====
// slownik_parametrow.py bierze opis ręczny przed slownik-auto.json (setdefault), więc nowy opis musi trafić do parametry_opisy.py.
// Nie edytujemy słowników w środku pliku — dopisujemy na końcu nadpisanie P["…"] = {**P.get("…", {}), …} (zachowuje pola spoza formatu),
// z kopią zapasową w data/auto/kopie/ i walidacją (import modułu); błąd → przywrócenie starego pliku.
function pyLit(v) {
  if (v === null || v === undefined) return 'None';
  if (v === true) return 'True';
  if (v === false) return 'False';
  if (typeof v === 'number') return isFinite(v) ? String(v) : 'None';
  if (typeof v === 'string') return JSON.stringify(v);   // ucieczki JSON (\" \\ \n \uXXXX) są poprawne w Pythonie
  if (Array.isArray(v)) return '[' + v.map(pyLit).join(', ') + ']';
  if (typeof v === 'object') return '{' + Object.keys(v).filter(k => v[k] !== undefined).map(k => JSON.stringify(k) + ': ' + pyLit(v[k])).join(', ') + '}';
  return 'None';
}
function opisyReczne(radar, nazwa) {   // [czy w P, czy w A] — przez import modułu; bez Pythona: wyszukanie klucza w tekście
  const { execFileSync } = require('child_process');
  try {
    const out = execFileSync('python', ['-c', 'import sys, json; sys.path.insert(0, sys.argv[1]); import parametry_opisy as m; print(json.dumps([sys.argv[2] in m.P, sys.argv[2] in m.A]))', radar, nazwa], { encoding: 'utf8', timeout: 20000 });
    return JSON.parse(String(out).trim().split('\n').pop());
  } catch (e) {
    if (e && e.code !== 'ENOENT') throw new Error('parametry_opisy.py nie importuje się: ' + String(e.stderr || e.message).slice(0, 300));
    const t = _fs.readFileSync(_path.join(radar, 'parametry_opisy.py'), 'utf8');
    const k = nazwa.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const jest = new RegExp("(^|[\\s{,(])['\"]" + k + "['\"]\\s*:|\\[['\"]" + k + "['\"]\\]\\s*=", 'm').test(t);
    return [jest, jest];
  }
}
function nadpiszOpisReczny(root, w) {
  // 9.10: nadpisanie opisu ręcznego trafia do data/auto/nadpisania-opisow.json (czyta je _radar/slownik_parametrow.py).
  // Nie dopisujemy już do _radar/parametry_opisy.py — ten plik przychodzi w każdej paczce i nadpisanie by przepadło.
  const radar = _path.join(root, '_radar');
  if (!_fs.existsSync(_path.join(radar, 'parametry_opisy.py'))) return { reczny: false };
  const nazwa = String(w.nazwa || '').trim();
  const [wP, wA] = opisyReczne(radar, nazwa);
  const czyP = w.type === 'parametr';
  if (czyP ? !wP : !wA) return { reczny: false };
  const plik = _path.join(root, 'data', 'auto', 'nadpisania-opisow.json');
  _fs.mkdirSync(_path.dirname(plik), { recursive: true });
  let d = { P: {}, A: {}, U: {} };
  try { d = Object.assign(d, JSON.parse(_fs.readFileSync(plik, 'utf8'))); } catch (_) {}
  const czas = new Date().toISOString().replace(/[:.]/g, '-').replace('T', '_').slice(0, 19);
  const kopiaDir = _path.join(root, 'data', 'auto', 'kopie');
  _fs.mkdirSync(kopiaDir, { recursive: true });
  const kopia = _path.join(kopiaDir, 'nadpisania-opisow-' + czas + '.json');
  _fs.writeFileSync(kopia, JSON.stringify(d, null, 1));
  if (czyP) {
    d.P[nazwa] = { co: w.co || '', tabela: Array.isArray(w.tabela) ? w.tabela : [], pulapka: w.pulapka || '', podobne: Array.isArray(w.podobne) ? w.podobne : [] };
    if (w.uzycie) d.U[nazwa] = String(w.uzycie);
  } else d.A[nazwa] = { co: w.co || '', kiedy: w.kiedy || '', ma: w.ma || '', pulapka: w.pulapka || '' };
  _fs.writeFileSync(plik, JSON.stringify(d, null, 1));
  return { reczny: true, kopia: _path.relative(root, kopia).replace(/\\/g, '/') };
}

// ===== MIEJSCE wpisu auto-autora (9.10) =====
// Strona (auto-autor) sama ustala, gdzie wpis ma STANĄĆ: {po: "<id istniejącej komórki>"} albo {w: "<id (pod)sekcji>"},
// opcjonalnie tab (np. "leksykon") i koncept (funkcja w Leksykonie → koncept sąsiada). Magazyn zostaje w plikach *-auto / dzial-auto
// (poza paczką zip) — o wyświetleniu we właściwym miejscu decyduje generuj_manifest.py (relokuj_auto) + app.js.
const _ID_OK = /^[A-Za-z0-9_.:-]{1,160}$/;
function normMiejsce(m) {
  if (!m || typeof m !== 'object') return null;
  const o = {};
  if (typeof m.po === 'string' && _ID_OK.test(m.po)) o.po = m.po;
  else if (typeof m.w === 'string' && _ID_OK.test(m.w)) o.w = m.w;
  else return null;
  if (typeof m.tab === 'string' && /^(kompendium|leksykon|analiza)$/.test(m.tab)) o.tab = m.tab;
  if (typeof m.koncept === 'string' && _ID_OK.test(m.koncept)) o.koncept = m.koncept;
  return o;
}
// Treść pliku-magazynu: nagłówki „Dopisane” TYLKO gdy jest rezerwa (wpisy bez miejsca) — inaczej sekcja nie ma czego pokazać.
function trescPlikuAuto(komentarz, naglowki, komorki) {
  const rezerwa = komorki.some(c => !(c && c.miejsce));
  return '// ' + komentarz + '\n(window.CELLS_KOMPENDIUM = window.CELLS_KOMPENDIUM || []).push(\n  ...[\n'
    + (rezerwa ? naglowki : []).concat(komorki).map(c => '  ' + JSON.stringify(c)).join(',\n') + '\n]\n);\n';
}

// ===== AUTO-AUTOR v2 (3.10): zapis parametru / atrybutu / pojęcia / triku we WŁAŚCIWYM miejscu =====
// parametr / atrybut → data/auto/slownik-auto.json (czyta go _radar/slownik_parametrow.py) + dopiski we wpisach funkcji (data/dopiski-auto.js);
// pojęcie → data/kompendium/dzial-slownik/slownik-auto.js; trik → data/kompendium/dzial-triki/triki-auto.js — z polem `miejsce`
// pokazywane obok najbliższego podobnego hasła / triku; bez `miejsce` → rezerwa „Dopisane”.
function zapiszRodzaj(w, res, bezManifestu) {
  const path = require('path'), fs = require('fs');
  const root = path.join(__dirname, '..');
  const esc = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const slug = String(w.nazwa || 'wpis').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  const czytaj = (p, d) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (_) { return d; } };
  const koniec = (komunikat, id) => bezManifestu
    ? json(res, 200, { ok: true, id, komunikat, manifest: 'po ostatnim zapisie' })
    : execFile('python', ['generuj_manifest.py'], { cwd: root }, (e2, o2, s2) =>
      json(res, 200, { ok: true, id, komunikat: komunikat + ' Odśwież stronę (Ctrl+F5).', manifest: e2 ? 'nie przegenerowano: ' + String(s2 || e2.message).slice(0, 200) : 'przegenerowany' }));
  // v3: odesłanie z miejsca „także” do głównego wpisu (nie kopia)
  const zob = w.zobacz && w.zobacz.id ? '<p>→ Pełny wpis: <a class="analiza-xlink" data-id="' + esc(w.zobacz.id) + '">' + esc(w.zobacz.nazwa || w.zobacz.id) + '</a></p>' : '';
  const zapiszDopiski = d => fs.writeFileSync(path.join(root, 'data', 'dopiski-auto.js'), '// AUTOGENEROWANE przez auto-autora (bridge) — dopiski parametrów we wpisach funkcji.\nwindow.DOPISKI_AUTO = ' + JSON.stringify(d.dopiski) + ';\n');
  try {
    if (w.type === 'dopisek') {
      fs.mkdirSync(path.join(root, 'data', 'auto'), { recursive: true });
      const plik = path.join(root, 'data', 'auto', 'slownik-auto.json');
      const d = czytaj(plik, { parametry: {}, atrybuty: {}, dopiski: {} });
      d.dopiski = d.dopiski || {};
      const cele = (Array.isArray(w.cele) ? w.cele : []).filter(x => typeof x === 'string' && x);
      if (!cele.length || !w.tekst) return json(res, 400, { error: 'dopisek bez celów albo tekstu' });
      const znak = w.zobacz && w.zobacz.id ? 'data-id="' + esc(w.zobacz.id) + '"' : '<code>' + esc(w.nazwa) + '</code>';
      const li = '<code>' + esc(w.nazwa) + '</code> — ' + esc(w.tekst) + (w.zobacz && w.zobacz.id ? ' (<a class="analiza-xlink" data-id="' + esc(w.zobacz.id) + '">pełny wpis</a>)' : '');
      cele.forEach(id => { d.dopiski[id] = (d.dopiski[id] || []).filter(x => x.indexOf(znak) < 0).concat([li]); });
      fs.writeFileSync(plik, JSON.stringify(d, null, 1));
      zapiszDopiski(d);
      return koniec('Dopisek „' + w.nazwa + '” w ' + cele.length + ' wpisach funkcji.', null);
    }
    if (w.type === 'parametr' || w.type === 'atrybut') {
      fs.mkdirSync(path.join(root, 'data', 'auto'), { recursive: true });
      const plik = path.join(root, 'data', 'auto', 'slownik-auto.json');
      const d = czytaj(plik, { parametry: {}, atrybuty: {}, dopiski: {} });
      d.parametry = d.parametry || {}; d.atrybuty = d.atrybuty || {}; d.dopiski = d.dopiski || {};
      // 9.10: „⇧ podnieś” istniejące hasło Słownika parametrów. Opis ręczny (_radar/parametry_opisy.py) ma pierwszeństwo przed
      // slownik-auto.json (setdefault), więc wtedy dopisujemy na końcu parametry_opisy.py nadpisanie P[…]/A[…]/U[…] (kopia zapasowa + walidacja).
      let podniesInfo = '';
      if (w.podnies) {
        const r = nadpiszOpisReczny(root, w);
        podniesInfo = r.reczny ? ' Hasło miało opis ręczny — nadpisany (data/auto/nadpisania-opisow.json, kopia: ' + r.kopia + ').' : '';
        const czas = new Date().toISOString().replace(/[:.]/g, '-').replace('T', '_').slice(0, 19);
        try {
          fs.mkdirSync(path.join(root, 'data', 'auto', 'kopie'), { recursive: true });
          const kl = w.type === 'parametr' ? 'parametry' : 'atrybuty';
          fs.writeFileSync(path.join(root, 'data', 'auto', 'kopie', (w.type === 'parametr' ? 'sp-' : 'sa-') + slug + '-' + czas + '.json'),
            JSON.stringify({ nazwa: w.nazwa, typ: w.type, czas: new Date().toISOString(), stary_auto: d[kl][w.nazwa] || null, opis_reczny_nadpisany: !!r.reczny }, null, 1));
        } catch (_) {}
      }
      if (w.type === 'parametr') {
        d.parametry[w.nazwa] = { co: w.co || '', tabela: Array.isArray(w.tabela) ? w.tabela : [], pulapka: w.pulapka || '', podobne: Array.isArray(w.podobne) ? w.podobne : [], uzycie: w.uzycie || '' };
        (w.funkcje_spis || []).forEach(id => {
          const li = '<code>' + esc(w.nazwa) + '</code> — ' + esc(w.dopisek || w.co) + ' (<a class="analiza-xlink" data-id="sp-' + slug + '">Słownik parametrów</a>)';
          d.dopiski[id] = (d.dopiski[id] || []).filter(x => x.indexOf('<code>' + esc(w.nazwa) + '</code>') !== 0).concat([li]);
        });
      } else {
        d.atrybuty[w.nazwa] = { co: w.co || '', kiedy: w.kiedy || '', ma: w.ma || '', pulapka: w.pulapka || '' };
      }
      fs.writeFileSync(plik, JSON.stringify(d, null, 1));
      zapiszDopiski(d);
      return koniec((w.podnies ? 'Podniesiono hasło ' + (w.type === 'parametr' ? 'parametru' : 'atrybutu') : 'Zapisano ' + (w.type === 'parametr' ? 'parametr' : 'atrybut')) + ' „' + w.nazwa + '” w Słowniku parametrów' + ((w.funkcje_spis || []).length ? ' + dopisek w ' + w.funkcje_spis.length + ' wpisach funkcji.' : '.') + podniesInfo,(w.type === 'parametr' ? 'sp-' : 'sa-') + String(w.nazwa).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
    }
    const cel = w.type === 'pojecie'
      ? { plik: path.join(root, 'data', 'kompendium', 'dzial-slownik', 'slownik-auto.js'), naglowek: { tab: 'kompendium', type: 'subsection', level: 2, id: 'slownik-g-dopisane', title: 'Dopisane (auto-autor)' } }
      : { plik: path.join(root, 'data', 'kompendium', 'dzial-triki', 'triki-auto.js'), naglowek: { tab: 'kompendium', type: 'subsection', level: 2, id: 'triki-dopisane', title: 'Dopisane (auto-autor)' } };
    const jsonPlik = cel.plik.replace(/\.js$/, '.json');
    const lista = czytaj(jsonPlik, []);
    const id = (w.type === 'pojecie' ? 'pojecie-auto-' : 'trik-auto-') + slug;
    if (lista.some(c => c.id === id)) return json(res, 409, { error: 'już jest: ' + id });
    const komorka = w.type === 'pojecie'
      ? { tab: 'kompendium', type: 'koncept', id, title: w.nazwa, intro: (w.intro || '') + zob }
      : { tab: 'kompendium', type: 'koncept', id, title: w.nazwa, intro: '<p><b>Problem:</b> ' + esc(w.problem) + '</p><p><b>Reguła:</b> ' + esc(w.regula) + '</p>' + (w.przyklad ? '<pre class="kod-statyczny">' + esc(w.przyklad) + '</pre>' : '') + zob };
    const miejsce = normMiejsce(w.miejsce);   // 9.10: za najbliższym podobnym hasłem / trikiem (bez etykiety „Dopisane”)
    if (miejsce) { delete miejsce.koncept; komorka.miejsce = miejsce; }
    const nowa = lista.concat([komorka]);
    fs.writeFileSync(jsonPlik, JSON.stringify(nowa, null, 1));
    fs.writeFileSync(cel.plik, trescPlikuAuto('Dopisane przez auto-autora (z bramką akceptacji). Generowane z ' + path.basename(jsonPlik) + '.', [cel.naglowek], nowa));
    const gdzie = miejsce && typeof w.miejsce.opis === 'string' && w.miejsce.opis ? ' — ' + w.miejsce.opis.slice(0, 200) : '';
    return koniec('Zapisano ' + (w.type === 'pojecie' ? 'hasło w Słowniku pojęć' : 'trik') + ' „' + w.nazwa + '”' + gdzie + '.', id);
  } catch (e) { return json(res, 500, { error: 'zapis nie powiódł się: ' + e.message }); }
}
