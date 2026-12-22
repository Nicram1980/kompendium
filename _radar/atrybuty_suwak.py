#!/usr/bin/env python3
# 3W2 czat 3 (14.11.2026): czy przełączniki panelu NAPRAWDĘ zmieniają wartość atrybutu (reguła Marcina: „🎛 Pokaż na suwaku” tylko wtedy).
# Dla każdego atrybutu ze Słownika (parametry_opisy.A) i każdego panelu Leksykonu, w którego WIDOCZNYM kodzie stoi atrybut:
# uruchamia panel w stanie domyślnym i po zmianie każdej kontrolki (przełącznik: każda opcja; suwak: min i max), porównuje wartość atrybutu
# na obiektach z przestrzeni nazw. Wynik → _radar/atrybuty_suwak.json: ZMIENIA / STALY / BRAK_OBIEKTU (atrybut na wyrażeniu, np. df["x"].dt —
# nie da się sprawdzić, zostaje 🎛) / BLAD / TIMEOUT. Generator Słownika (slownik_parametrow.py) czyta plik — bez sklearn.
# Uruchomienie (sklearn 1.4.2 jak w Pyodide): /tmp/sk14/bin/python _radar/atrybuty_suwak.py   (opcjonalnie nazwy atrybutów)
import sys, re, glob, io, contextlib, warnings, signal, json, hashlib
sys.path.insert(0,'_radar')
import slownik_parametrow as S
from parametry_opisy import A
import numpy as np, pandas as pd, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
warnings.simplefilter('ignore')
wpisy={}
for f in sorted(glob.glob('data/kompendium/**/*.js',recursive=True)):
    if 'slownik-parametrow' in f: continue
    for c in S.komorki(f): wpisy[c.get('id')]=c
def sig(v):
    try:
        if callable(v): return None
        if isinstance(v,(np.ndarray,pd.DataFrame,pd.Series,pd.Index)): return hashlib.md5(repr(v).encode()).hexdigest()+str(getattr(v,'shape',''))
        return hashlib.md5(repr(v).encode()).hexdigest()
    except Exception: return None
class TO(Exception): pass
def h(*a): raise TO()
signal.signal(signal.SIGALRM,h)
def run(st,stan,toks):
    kod=st['szablon']; dane=st.get('dane','')
    for k,v in stan.items(): kod=kod.replace('{'+k+'}',str(v)); dane=dane.replace('{'+k+'}',str(v))
    ns={'np':np,'pd':pd}
    signal.alarm(40)
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            exec(kod,ns)
            try: exec(dane,ns)
            except Exception: pass
    finally: signal.alarm(0); plt.close('all')
    r={}
    for n,v in ns.items():
        if n.startswith('_') or n in('np','pd'): continue
        for t in toks:
            try: x=getattr(v,t)
            except Exception: continue
            s=sig(x)
            if s is not None: r[(n,t)]=s
    return r
wyn={}
only=sys.argv[1:] 
for a,o in sorted(A.items()):
    if only and a not in only: continue
    toks=[t.strip().lstrip('.').replace('()','') for t in a.split('/')]
    rx=lambda s: any(re.search(r'\.'+re.escape(t)+r'(?![A-Za-z0-9_])',s) for t in toks)
    for i,c in wpisy.items():
        st=c.get('sterowanie')
        if c.get('tab')!='leksykon' or not st: continue
        vis=(st.get('szablon') or '')+'\n'+'\n'.join(str(x[1]) for k in st.get('kontrolki',[]) for x in k.get('opcje',[]))
        if not rx(vis): continue
        dom={k['param']:k['wartosc'] for k in st.get('kontrolki',[])}
        try:
            r0=run(st,dom,toks); zm=False
            if not r0: wyn.setdefault(a,[]).append((i,'BRAK_OBIEKTU')); continue
            for k in st.get('kontrolki',[]):
                ops=[o[1] if isinstance(o,(list,tuple)) else o for o in k.get('opcje',[])]
                if k.get('typ')=='suwak': ops=[k.get('min'),k.get('max')]
                for v in ops:
                    if v is None or str(v)==str(k['wartosc']): continue
                    try: r=run(st,{**dom,k['param']:v},toks)
                    except TO: raise
                    except Exception: continue
                    if any(r.get(key)!=val for key,val in r0.items() if key in r): zm=True; break
                if zm: break
            wyn.setdefault(a,[]).append((i,'ZMIENIA' if zm else 'STALY'))
        except TO: wyn.setdefault(a,[]).append((i,'TIMEOUT'))
        except Exception as e: wyn.setdefault(a,[]).append((i,'BLAD '+type(e).__name__))
json.dump({a:{i:s for i,s in l} for a,l in wyn.items()},open('_radar/atrybuty_suwak.json','w'),ensure_ascii=False,indent=1,sort_keys=True)
for a,l in wyn.items():
    z=sum(1 for _,s in l if s=='ZMIENIA'); print(f'{a} | zmienia {z}/{len(l)} |', ' '.join(f'{i}:{s}' for i,s in l if s!='ZMIENIA')[:300])
