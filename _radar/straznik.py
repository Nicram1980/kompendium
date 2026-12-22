#!/usr/bin/env python3
# STRAŻNIK LINKÓW: każdy odnośnik na stronie musi prowadzić do istniejącego wpisu
# (bezpośrednio albo przez data/przekierowania.js). Paczka nie wychodzi, jeśli coś jest martwe.
import json,glob,re,os,subprocess,sys,collections
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
def cells(p):
    t=open(p,encoding='utf-8').read()
    try: i=t.index('push('); return json.loads(t[t.index('[',i):t.rindex(']')+1])
    except Exception: return []
ID=set(); klucze=collections.Counter(); wszystkie=[]
for f in glob.glob('data/**/*.js',recursive=True):
    if '/bazy/' in f: continue
    for c in cells(f):
        if 'id' in c: ID.add(c['id']); klucze[(c.get('tab'),c['id'])]+=1; wszystkie.append((f,c))
R=json.loads(open('data/przekierowania.js',encoding='utf-8').read().split('=',1)[1].strip().rstrip(';'))
def ok(i): return i in ID or (i in R and R[i] in ID)
martwe=[]
for f,c in wszystkie:
    for k,v in c.items():
        if isinstance(v,str):
            for m in re.findall(r'data-id=\\?["\']([^"\'\\]+)',v):
                if not ok(m): martwe.append(('⟳ '+f.split('/')[-1],c['id'],m))
js=json.loads(subprocess.run(['node','-e','''
global.window={};global.document={addEventListener(){}};
require("./js/graf.js");require("./data/przekroje.js");
const G=window.GRAF,o={narz:[],graf:[],px:[]};
for(const k in G.NARZEDZIA)G.NARZEDZIA[k].forEach(x=>o.narz.push(x[0]));
(G.KRAWEDZIE||[]).forEach(e=>{o.graf.push(e[0]);o.graf.push(e[1]);});
window.PRZEKROJE.forEach(p=>{(p.elementy||[]).forEach(x=>o.px.push(x));(p.sekcje||[]).forEach(s=>(s.elementy||[]).forEach(x=>o.px.push(x)));});
console.log(JSON.stringify(o));'''],capture_output=True,text=True).stdout)
for rodzaj,lst in js.items():
    for i in lst:
        if not ok(i): martwe.append((rodzaj,'',i))
for a,b in R.items():
    if b not in ID: martwe.append(('przekierowanie',a,b))
# łańcuch: id pojęć w lancuch.js (SL)
t=open('js/lancuch.js',encoding='utf-8').read()
for i in set(re.findall(r"'(pojecie-[a-z0-9-]+)'",t)):
    if not ok(i): martwe.append(('łańcuch','',i))
dup=[k for k,n in klucze.items() if n>1]
print(f'wpisów: {len(ID)} | odnośników sprawdzonych: ⟳ + {sum(len(v) for v in js.values())} (graf/przekroje) | przekierowań: {len(R)}')
print('DUPLIKATY (tab,id):',dup[:10])
print('MARTWE:',len(martwe)); [print('  ',m) for m in martwe[:40]]
sys.exit(1 if martwe or dup else 0)
