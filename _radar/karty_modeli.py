# Test CI (17.12, karty modeli 2.0): karta modelu ↔ hasła jej rodziny (js/ml-przewodnik-dane.js).
#   • każde id w karta.hasla / karta.sciezka istnieje (hasło, pojęcie, Słownik, żywy wzór, zadanie z puli);
#   • karta z polem `klasy`: każde hasło, którego `opisuje` zawiera klasę z `klasy`, jest na liście karta.hasla
#     (wtedy hasło samo dostaje „🃏 Karta rodziny” — js/panel-srodkowy.js htmlKartaRodziny);
#   • jedno hasło = najwyżej jedna karta rodziny.
# Wyjście: „KARTY OK n” (n = kart z listą rodziny) albo „KARTY BŁĄD n” + lista (max 10).
import glob, json, os, subprocess, sys

R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
os.chdir(R)

ZRZUT = r'''
global.window = {}; const fs = require('fs'), path = require('path');
eval(fs.readFileSync('js/ml-przewodnik-dane.js', 'utf8'));
for (const f of ['js/lab-kolory.js', 'js/zywe-wzory.js', 'js/zywe-wzory-rejestr.js', 'js/zywe-wzory-2.js', 'js/zywe-wzory-3.js', 'js/zywe-wzory-4.js', 'js/zywe-wzory-5.js', 'js/zywe-wzory-6.js', 'js/zywe-wzory-7.js', 'js/zywe-wzory-8.js', 'js/zywe-wzory-9.js', 'js/zywe-wzory-10.js', 'js/zywe-wzory-11.js'])
  try { eval(fs.readFileSync(f, 'utf8')); } catch (e) { }
function walk(d) { for (const f of fs.readdirSync(d).sort()) { const p = path.join(d, f);
  if (fs.statSync(p).isDirectory()) walk(p); else if (p.endsWith('.js')) eval(fs.readFileSync(p, 'utf8')); } }
walk('data/kompendium'); walk('data/pula-zadan');
const cells = [];
for (const k in window) if (Array.isArray(window[k]) && k !== 'PULA_ZADAN') for (const c of window[k]) if (c && c.id) cells.push({ id: c.id, tab: c.tab, opisuje: c.opisuje || [] });
console.log(JSON.stringify({ karty: window.ML_PRZEWODNIK.karty, cells, zywe: Object.keys(window.ZYWE_WZORY || {}),
  pula: (window.PULA_ZADAN || []).map(z => [z.temat, z.id]) }));
'''

d = json.loads(subprocess.check_output(['node', '-e', ZRZUT], cwd=R))
ids = {c['id'] for c in d['cells']}
zywe, pula = set(d['zywe']), {f'{t}/{i}' for t, i in d['pula']}
bledy, wlasciciel, n = [], {}, 0
for k in d['karty']:
    if not k.get('hasla'):
        continue
    n += 1
    lista = [h[0] for h in k['hasla']]
    for h in lista:
        if h not in ids: bledy.append(f'{k["id"]}: hasło rodziny {h} nie istnieje')
        if h in wlasciciel: bledy.append(f'{h}: na dwóch kartach ({wlasciciel[h]}, {k["id"]})')
        wlasciciel[h] = k['id']
    s = k.get('sciezka') or {}
    for pole in ('pojecie', 'haslo'):
        if s.get(pole) and s[pole] not in ids: bledy.append(f'{k["id"]}: ścieżka {pole} {s[pole]} nie istnieje')
    for h in s.get('hasla') or []:   # 18.12 dział RL: kilka haseł po kolei w ścieżce karty rodziny
        if h[0] not in ids: bledy.append(f'{k["id"]}: ścieżka hasla {h[0]} nie istnieje')
    if s.get('zywy') and s['zywy'] not in zywe: bledy.append(f'{k["id"]}: żywy wzór {s["zywy"]} nie istnieje')
    if s.get('zadanie') and s['zadanie'] not in pula: bledy.append(f'{k["id"]}: zadanie {s["zadanie"]} nie istnieje')
    klasy = set(k.get('klasy') or [])
    for c in d['cells']:
        if c.get('tab') == 'leksykon' and klasy & set(c['opisuje']) and c['id'] not in lista:
            bledy.append(f'{k["id"]}: hasło {c["id"]} ({", ".join(sorted(klasy & set(c["opisuje"])))}) bez linku do karty — dopisz do hasla')

print(f'KARTY {"OK" if not bledy else "BŁĄD"} {n if not bledy else len(bledy)}')
for b in bledy[:10]: print('  ' + b)
sys.exit(1 if bledy else 0)
