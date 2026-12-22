#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# „ZOBACZ TEŻ” (2.10): dla KAŻDEGO hasła Słownika pojęć — powiązane wpisy Leksykonu, triki i drzewka.
# Prosty TF-IDF w czystym Pythonie (bez sklearn — działa na każdym komputerze przy generuj_manifest).
# Wynik: data/zobacz-tez.js (window.ZOBACZ = {id_hasła: [[id, etykieta, rodzaj], …]}).
import os, re, json, glob, math, html, collections

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
STOP = set('oraz albo jest są się nie dla przy który która które jako tak jak też lub czyli tego tej tym ten ta to te na do od po za ze z w i a o u że czy gdy już jeszcze bez nad pod przez między więc tylko także można np itd kolumny kolumna wartości wartość danych dane'.split())


def komorki(f):
    t = open(f, encoding='utf-8').read()
    try:
        i = t.index('push('); return json.loads(t[t.index('[', i):t.rindex(']') + 1])
    except Exception:
        return []


def tokeny(t):
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t or '')).lower()
    return [w[:6] for w in re.findall(r'[a-ząćęłńóśźż_][a-ząćęłńóśźż0-9_]{2,}', t) if w not in STOP]   # w[:6] — prymitywny „rdzeń” (lista/listy/listę)


# hasło Słownika → ręczna lista „Zobacz też” (id haseł Leksykonu)
RECZNE = {
    'pojecie-wyciek-danych': ['metoda-ml-generalizacja-cv-leakage-api-1', 'metoda-ml-time-series-split', 'metoda-ml-n-cross-val-predict'],
}


def zbuduj():
    hasla, kand = [], []
    for f in glob.glob(os.path.join(ROOT, 'data', 'kompendium', '**', '*.js'), recursive=True):
        for c in komorki(f):
            if 'dzial-slownik' in f and 'parametrow' not in f and c.get('type') == 'koncept':
                hasla.append(c)
            elif (c.get('tab') == 'leksykon' or 'dzial-auto' in f) and c.get('type') == 'metoda':   # + funkcje auto-autora (także stare, zapisane z tab kompendium)
                kand.append((c['id'], c.get('nazwa', ''), 'Leksykon', (c.get('nazwa', '') + ' ') * 3 + (c.get('regula', '') + ' ') * 2 + re.split(r'<p><strong>(?:⟳|Parametry)', c.get('opis') or '')[0]))
            elif c.get('type') == 'drzewko' or ('dzial-triki' in f and c.get('type') == 'koncept'):   # 3g-T: drzewka w Leksykonie (Statystyka)
                kand.append((c['id'], c.get('title', ''), 'Trik' if c['type'] == 'koncept' else 'Drzewko', (c.get('title', '') + ' ') * 3 + (c.get('intro') or c.get('html') or '')))
    df = collections.Counter()
    wek_k = []
    for k in kand:
        tf = collections.Counter(tokeny(k[3])); wek_k.append(tf); df.update(tf.keys())
    N = len(kand) + 1
    idf = {w: math.log(N / (1 + n)) + 1 for w, n in df.items()}
    def norm(tf):
        v = {w: (1 + math.log(c)) * idf.get(w, math.log(N) + 1) for w, c in tf.items()}
        d = math.sqrt(sum(x * x for x in v.values())) or 1
        return {w: x / d for w, x in v.items()}
    wek_k = [norm(tf) for tf in wek_k]
    wynik = {}
    for h in hasla:
        juz = set(re.findall(r'data-id="([^"]+)"', h.get('intro') or ''))
        q = norm(collections.Counter(tokeny((h['title'] + ' ') * 3 + (h.get('intro') or ''))))
        tyt = set(tokeny(h['title']))
        oceny = []
        for k, v in zip(kand, wek_k):
            if k[0] in juz: continue
            s = sum(x * v.get(w, 0) for w, x in q.items())
            wspolny = bool(tyt & set(tokeny(k[1] + ' ' + k[3][:400])))   # słowo z tytułu hasła w nazwie / regule kandydata
            if (wspolny and s > 0.06) or s > 0.18: oceny.append((s, k))
        oceny.sort(key=lambda x: -x[0])
        lex = [k for s, k in oceny if k[2] == 'Leksykon'][:5]
        tr = [k for s, k in oceny if k[2] != 'Leksykon'][:2]
        if h['id'] in RECZNE:   # 21.12 runda 4: ręcznie, gdy podobieństwo słów daje przypadkowe hasła
            po_id = {k[0]: k for k in kand}
            lex = [po_id[x] for x in RECZNE[h['id']] if x in po_id]; tr = []
        if lex or tr:
            wynik[h['id']] = [[k[0], k[1][:50], k[2]] for k in lex + tr]
    with open(os.path.join(ROOT, 'data', 'zobacz-tez.js'), 'w', encoding='utf-8') as f:
        f.write('// AUTOGENEROWANE przez _radar/zobacz_tez.py (wołane z generuj_manifest.py) — NIE edytować.\nwindow.ZOBACZ = ' + json.dumps(wynik, ensure_ascii=False) + ';\n')
    print(f'zobacz też: {len(wynik)} z {len(hasla)} haseł Słownika ma powiązania')


if __name__ == '__main__':
    zbuduj()
