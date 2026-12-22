// ŁAŃCUCH POJĘĆ (z prototypu v6): prawy panel, pojęcia doklejane w górę/dół wg logiki grafu,
// wszystkie liczone na WSPÓLNYCH danych (przypięta belka 🧪), wykresy opcjonalne, auto-analiza.
// Nakładka (podgląd Słownika/Leksykonu) otwiera się NAD łańcuchem; „← Wróć” wraca do łańcucha.
(function () {
// EN (runda 10): napisy składane z kilku tytułów (ścieżka, „korzysta z:”) tłumaczymy tu — reszta w DOM (data/en/ui-lancuch.js)
const _T=s=>(window.JEZYK&&window.JEZYK.en)?window.JEZYK.T(s):s;

const BAZA=[[10,15,5],[20,25,10],[30,35,15],[40,45,20]];
let X=BAZA.map(r=>r.slice());
const C=["wzrost","waga","szerokość"], R=["Robot 1","Robot 2","Robot 3","Robot 4"];
let lancuch=[]; const otwarteKody=new Set();

// ---------- matematyka na wspólnych danych ----------
const n=()=>X.length, r2=v=>Math.round(v*100)/100;
const srednie=()=>C.map((_,j)=>X.reduce((s,r)=>s+r[j],0)/n());
const Xc=()=>{const m=srednie();return X.map(r=>r.map((v,j)=>v-m[j]));};
const wariancje=()=>{const c=Xc();return C.map((_,j)=>c.reduce((s,r)=>s+r[j]*r[j],0)/(n()-1));};
const odchylenia=()=>wariancje().map(Math.sqrt);
const kow=()=>{const c=Xc();return C.map((_,i)=>C.map((_,j)=>c.reduce((s,r)=>s+r[i]*r[j],0)/(n()-1)));};
const kor=()=>{const K=kow(),s=odchylenia();return K.map((r,i)=>r.map((v,j)=>v/((s[i]*s[j])||1)));};
const zscore=()=>{const c=Xc(),s=odchylenia();return c.map(r=>r.map((v,j)=>v/(s[j]||1)));};
function pca(){const K=kow();let v=[1,1,1];for(let k=0;k<60;k++){const w=K.map(r=>r.reduce((s,x,j)=>s+x*v[j],0));const nn=Math.hypot(...w)||1;v=w.map(x=>x/nn);}
  const lam=K.map(r=>r.reduce((s,x,j)=>s+x*v[j],0)).reduce((s,x,i)=>s+x*v[i],0);const tr=K[0][0]+K[1][1]+K[2][2];return{v,udzial:tr?lam/tr:0};}
function tab(M,wiersze,kol){let h='<table><tr><th class="l"></th>'+kol.map(c=>'<th>'+c+'</th>').join('')+'</tr>';
  M.forEach((r,i)=>h+='<tr><td class="l">'+wiersze[i]+'</td>'+r.map(v=>'<td>'+r2(v)+'</td>').join('')+'</tr>');return h+'</table>';}
function opisZw(v){return v>0.7?'silny dodatni (rosną razem)':v>0.3?'umiarkowany dodatni':v>-0.3?'słaby / brak':v>-0.7?'umiarkowany ujemny':'silny ujemny (jedno rośnie, drugie maleje)';}
function scatter(){const c=Xc();const mx=Math.max(...c.map(r=>Math.abs(r[0])),1),my=Math.max(...c.map(r=>Math.abs(r[1])),1);
  const W=300,H=220,px=x=>30+(x/mx*.5+.5)*(W-50),py=y=>H-25-((y/my*.5+.5)*(H-45));
  let s='<svg width="'+W+'" height="'+H+'"><line x1="30" y1="'+py(0)+'" x2="'+(W-20)+'" y2="'+py(0)+'" stroke="#ccc"/><line x1="'+px(0)+'" y1="15" x2="'+px(0)+'" y2="'+(H-25)+'" stroke="#ccc"/>';
  c.forEach((r,i)=>s+='<circle cx="'+px(r[0])+'" cy="'+py(r[1])+'" r="6" fill="#185fa5"/><text x="'+(px(r[0])+8)+'" y="'+(py(r[1])+4)+'" font-size="10" fill="#6b6558">R'+(i+1)+'</text>');
  return s+'<text x="'+W/2+'" y="'+(H-6)+'" font-size="11" fill="#6b6558" text-anchor="middle">wzrost (wyc.) × waga (wyc.)</text></svg>';}

// ---------- węzły grafu: każdy liczy się na TYCH SAMYCH X ----------
const W={
 srednia:{t:"Średnia",
  reg:"Średnia to „przeciętny robot” — suma wszystkich wartości podzielona przez ich liczbę. Bierze się ze WSZYSTKICH robotów naraz, nie z jednego.",
  tu:()=>{const m=srednie();return 'Tu: przeciętny robot ma wzrost <b>'+r2(m[0])+'</b>, wagę <b>'+r2(m[1])+'</b>, szerokość <b>'+r2(m[2])+'</b>.';},
  kod:"srednie = X.mean(axis=0)   # axis=0 = w dół, po robotach",pokaz:"srednie",spr:()=>srednie(),wynik:()=>tab([srednie()],["średnia"],C)},
 wariancja:{t:"Wariancja",
  reg:"Wariancja mówi, jak bardzo roboty ROZRZUCAJĄ się wokół średniej: odejmujemy średnią, podnosimy do kwadratu (norma L2), uśredniamy przez n−1.",
  tu:()=>{const w=wariancje();return 'Tu: najbardziej rozrzucony jest <b>'+C[w.indexOf(Math.max(...w))]+'</b> ('+r2(Math.max(...w))+').';},
  kod:"wariancja = X.var(axis=0, ddof=1)   # var = variance (wariancja); ddof = delta degrees of freedom, 1 → dzielimy przez n-1",pokaz:"wariancja",spr:()=>wariancje(),wynik:()=>tab([wariancje()],["wariancja"],C)},
 odchylenie:{t:"Odchylenie standardowe",
  reg:"Odchylenie standardowe to pierwiastek z wariancji — ten sam rozrzut, ale znów w normalnych jednostkach (cm, kg).",
  tu:()=>{const s=odchylenia();return 'Tu: typowo wzrost robota różni się od średniej o ok. <b>'+r2(s[0])+'</b>.';},
  kod:"odchylenie = X.std(axis=0, ddof=1)   # std = standard deviation (odchylenie standardowe)",pokaz:"odchylenie",spr:()=>odchylenia(),wynik:()=>tab([odchylenia()],["odchylenie"],C)},
 transpozycja:{t:"Transpozycja",
  reg:"Transpozycja (.T) kładzie tabelę na boku: wiersze stają się kolumnami. Tu kładziemy na boku tabelę WYCENTROWANĄ (po odjęciu średnich) — to przygotowanie do mnożenia „cechy razy cechy” w kowariancji.",
  tu:()=>'Tu: tabela 4 roboty × 3 cechy po .T ma kształt 3 × 4.',
  kod:"Xc = X - X.mean(axis=0)   # wycentrowane: od każdej cechy odjęta jej średnia",pokaz:"Xc.T   # .T = transpozycja",spr:()=>C.map((_,j)=>Xc().map(r=>r[j])),wynik:()=>tab(C.map((_,j)=>Xc().map(r=>r[j])),C,R)},
 kowariancja:{t:"Kowariancja",
  grupy:[{g:"Zmierzyć związek dwóch cech",ids:["pojecie-korelacja","pojecie-wykres-rozrzutu"]},
         {g:"Przewidywać jedną cechę z drugiej",ids:["pojecie-regresja"]},
         {g:"Uprościć dane (mniej cech)",ids:["pojecie-redukcja-wymiarow"]},
         {g:"Wykryć nietypowe obserwacje",ids:[],braki:["odległość Mahalanobisa"]},
         {g:"Opisać niepewność wielu cech naraz",ids:[],braki:["rozkład normalny wielowymiarowy"]}],
  reg:"Kowariancja mówi, czy dwie cechy odchylają się od swoich średnich w tę samą stronę (+) czy w przeciwną (−). Liczymy: wycentruj → Xc.T @ Xc (mnożenie przez transpozycję) → ÷ (n−1).",
  tu:()=>{const K=kow();return 'Tu: wzrost–waga = <b>'+r2(K[0][1])+'</b> → '+(K[0][1]>0?'dodatnia: wyższy robot zwykle cięższy.':'ujemna: wyższy robot zwykle lżejszy.')+' Liczba zależy od jednostek, więc trudno ją ocenić „na oko” → patrz korelacja ⬇.';},
  kod:"Xc = X - X.mean(axis=0)\nkowariancja = (Xc.T @ Xc) / (len(X) - 1)   # = np.cov(X, rowvar=False); cov = covariance, rowvar=False → cechy są w KOLUMNACH",pokaz:"kowariancja",spr:()=>kow(),wynik:()=>tab(kow(),C,C)},
 korelacja:{t:"Korelacja",
  reg:"Korelacja to kowariancja podzielona przez oba odchylenia — ściśnięta do skali −1…+1. +1 rosną razem, 0 brak związku, −1 jedno rośnie a drugie maleje.",
  tu:()=>{const Q=kor();return 'Tu: wzrost–waga = <b>'+r2(Q[0][1])+'</b> → '+opisZw(Q[0][1])+'.';},
  kod:"korelacja = kowariancja / np.outer(odchylenie, odchylenie)\n# np.outer(a, b) = tabliczka mnożenia: w komórce [i, j] stoi odchylenie_i × odchylenie_j (kształt jak kowariancja)\n# to samo gotową funkcją: np.corrcoef(X, rowvar=False)  (corrcoef = correlation coefficient, „współczynnik korelacji”)",wymaga:["kowariancja","odchylenie"],pokaz:"korelacja",spr:()=>kor(),wynik:()=>tab(kor(),C,C)},
 standaryzacja:{t:"Standaryzacja (z-score)",
  reg:"Z-score mówi, o ile odchyleń robot jest od średniej: (x − średnia) ÷ odchylenie. Wszystkie cechy dostają wspólną skalę.",
  tu:()=>'Ciekawostka: kowariancja policzona na z-score = korelacja (dlatego strzałka ⬇ korelacja).',
  kod:"z = (X - X.mean(axis=0)) / X.std(axis=0, ddof=1)",pokaz:"z",spr:()=>zscore(),wynik:()=>tab(zscore(),R,C)},
 scatter:{t:"Wykres rozrzutu",
  reg:"Każdy robot to kropka. Skos w górę = dodatnia korelacja, okrągła chmura = brak związku, skos w dół = ujemna.",
  tu:()=>'Tu: wzrost × waga po wycentrowaniu. Kliknij „Zepsuj” na belce danych na dole i patrz, jak kropki schodzą z linii.',
  kod:"Xc = X - X.mean(axis=0)\nplt.scatter(Xc[:, 0], Xc[:, 1])",wynik:()=>scatter()},
 regresja:{t:"Regresja liniowa (nachylenie prostej)",
  reg:"Regresja rysuje prostą, która najlepiej przewiduje jedną cechę z drugiej. Jej nachylenie to po prostu: kowariancja ÷ wariancja cechy, z której przewidujemy.",
  tu:()=>{const K=kow(),w=wariancje(),m=srednie();const a=K[0][1]/(w[0]||1),b=m[1]-a*m[0];return 'Tu: waga ≈ <b>'+r2(a)+'</b> × wzrost + <b>'+r2(b)+'</b> → robot o wzroście 50 ważyłby ok. <b>'+r2(a*50+b)+'</b>.';},
  kod:"nachylenie = kowariancja[0, 1] / wariancja[0]   # = LinearRegression().coef_ (coef = coefficient, współczynnik)\nwyraz_wolny = srednie[1] - nachylenie * srednie[0]",wymaga:["srednia","wariancja","kowariancja"],pokaz:"nachylenie, wyraz_wolny",spr:()=>{const {a,b}=reg();return [a,b];},
  wynik:()=>{const K=kow(),w=wariancje(),m=srednie();const a=K[0][1]/(w[0]||1);return tab([[a,m[1]-a*m[0]]],["waga ~ wzrost"],["nachylenie","wyraz wolny"]);}},
 pca:{t:"PCA — „super-cecha”",
  reg:"PCA szuka jednego kierunku, który niesie najwięcej informacji. Gdy cechy idą w parze, jedna „super-cecha” wystarcza zamiast trzech.",
  tu:()=>{const p=pca();return 'Tu: jedna super-cecha niesie <b>'+Math.round(p.udzial*100)+'%</b> całego rozrzutu. '+(p.udzial>0.9?'Trzy cechy mówią prawie to samo — można je ścisnąć.':'Cechy mówią różne rzeczy — ściśnięcie coś straci.');},
  kod:"wartosci, wektory = np.linalg.eigh(kowariancja)\n# linalg = linear algebra; eigh = wartości i wektory własne (eigen) macierzy symetrycznej\n# największa wartość własna = najważniejszy kierunek",wymaga:["kowariancja"],pokaz:"wektory[:, -1]   # PC1 = ostatnia kolumna (eigh układa od najmniejszej)",spr:()=>pca().v,znak:1,tol:1e-3,wynik:()=>{const p=pca();return tab([p.v],["kierunek PC1"],C);}}
};


// ---------- WYKRESY (opcjonalne, na tych samych danych) ----------
const SVGW=340,SVGH=230;
function skala(vals,a,b){const mn=Math.min(...vals),mx=Math.max(...vals);const pad=(mx-mn)*0.15||1;return v=>a+(v-(mn-pad))/((mx+pad)-(mn-pad))*(b-a);}
function svg(inner,podpis){return '<svg width="'+SVGW+'" height="'+SVGH+'" viewBox="0 0 '+SVGW+' '+SVGH+'">'+inner+'</svg>'+(podpis?'<div class="info">'+podpis+'</div>':'');}
function pasek1D(j,{srodek,pasmo,kwadraty}){ // punkty jednej cechy na osi
  const v=X.map(r=>r[j]),m=srednie()[j],s=odchylenia()[j];const all=v.concat([m-(pasmo?s:0),m+(pasmo?s:0)]);
  const sx=skala(all,30,SVGW-20),y=SVGH/2;let h='<line x1="20" y1="'+y+'" x2="'+(SVGW-10)+'" y2="'+y+'" stroke="#bbb"/>';
  if(pasmo)h+='<rect x="'+sx(m-s)+'" y="'+(y-30)+'" width="'+(sx(m+s)-sx(m-s))+'" height="60" fill="#c9a15a" opacity=".22"/><text x="'+sx(m+s)+'" y="'+(y-36)+'" font-size="11" fill="#8a6d1f" text-anchor="middle">'+(_EN()?'+1 SD':'+1 odch.')+'</text><text x="'+sx(m-s)+'" y="'+(y-36)+'" font-size="11" fill="#8a6d1f" text-anchor="middle">'+(_EN()?'−1 SD':'−1 odch.')+'</text>';
  if(kwadraty)v.forEach((x,i)=>{h+='<line x1="'+sx(x)+'" y1="'+(y+14+i*9)+'" x2="'+sx(m)+'" y2="'+(y+14+i*9)+'" stroke="#a8442f" stroke-width="2"/><text x="'+((sx(x)+sx(m))/2)+'" y="'+(y+12+i*9)+'" font-size="9" fill="#a8442f" text-anchor="middle">('+r2(x-m)+')²='+r2((x-m)*(x-m))+'</text>';});
  if(srodek||pasmo||kwadraty)h+='<line x1="'+sx(m)+'" y1="'+(y-45)+'" x2="'+sx(m)+'" y2="'+(y+50)+'" stroke="#4f7a5c" stroke-width="2" stroke-dasharray="4 3"/><text x="'+sx(m)+'" y="'+(y-50)+'" font-size="11" fill="#4f7a5c" text-anchor="middle">średnia '+r2(m)+'</text>';
  v.forEach((x,i)=>h+='<circle cx="'+sx(x)+'" cy="'+y+'" r="7" fill="#185fa5"/><text x="'+sx(x)+'" y="'+(y-11)+'" font-size="10" fill="#6b6558" text-anchor="middle">R'+(i+1)+'</text>');
  return h+'<text x="'+SVGW/2+'" y="'+(SVGH-6)+'" font-size="11" fill="#6b6558" text-anchor="middle">'+C[j]+'</text>';}
function punkty2D(px,py,{os0,kwadranty,linia,strzalka,xl,yl}){
  const sx=skala(px.concat(os0?[0]:[]),35,SVGW-15),sy=skala(py.concat(os0?[0]:[]),SVGH-30,15);let h='';
  if(kwadranty){const x0=sx(0),y0=sy(0);h+='<rect x="'+x0+'" y="10" width="'+(SVGW-10-x0)+'" height="'+(y0-10)+'" fill="#4f7a5c" opacity=".10"/><rect x="30" y="'+y0+'" width="'+(x0-30)+'" height="'+(SVGH-30-y0)+'" fill="#4f7a5c" opacity=".10"/><rect x="30" y="10" width="'+(x0-30)+'" height="'+(y0-10)+'" fill="#a8442f" opacity=".10"/><rect x="'+x0+'" y="'+y0+'" width="'+(SVGW-10-x0)+'" height="'+(SVGH-30-y0)+'" fill="#a8442f" opacity=".10"/>'
    +'<text x="'+(SVGW-22)+'" y="26" font-size="15" fill="#4f7a5c">+</text><text x="38" y="'+(SVGH-36)+'" font-size="15" fill="#4f7a5c">+</text><text x="38" y="26" font-size="15" fill="#a8442f">−</text><text x="'+(SVGW-22)+'" y="'+(SVGH-36)+'" font-size="15" fill="#a8442f">−</text>';}
  if(os0)h+='<line x1="30" y1="'+sy(0)+'" x2="'+(SVGW-10)+'" y2="'+sy(0)+'" stroke="#bbb"/><line x1="'+sx(0)+'" y1="10" x2="'+sx(0)+'" y2="'+(SVGH-30)+'" stroke="#bbb"/>';
  if(linia){const xs=[Math.min(...px),Math.max(...px)];h+='<line x1="'+sx(xs[0])+'" y1="'+sy(linia(xs[0]))+'" x2="'+sx(xs[1])+'" y2="'+sy(linia(xs[1]))+'" stroke="#a8442f" stroke-width="2"/>';}
  if(strzalka){const [vx,vy,L]=strzalka;h+='<defs><marker id="gr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#a8442f"/></marker></defs><line x1="'+sx(-vx*L)+'" y1="'+sy(-vy*L)+'" x2="'+sx(vx*L)+'" y2="'+sy(vy*L)+'" stroke="#a8442f" stroke-width="2.5" marker-end="url(#gr)"/><text x="'+(sx(vx*L)-4)+'" y="'+(sy(vy*L)-8)+'" font-size="11" fill="#a8442f" text-anchor="end">super-cecha (PC1)</text>';}
  px.forEach((x,i)=>h+='<circle cx="'+sx(x)+'" cy="'+sy(py[i])+'" r="6" fill="#185fa5"/><text x="'+(sx(x)+8)+'" y="'+(sy(py[i])+4)+'" font-size="10" fill="#6b6558">R'+(i+1)+'</text>');
  return h+'<text x="'+SVGW/2+'" y="'+(SVGH-8)+'" font-size="11" fill="#6b6558" text-anchor="middle">'+xl+'</text><text x="12" y="'+SVGH/2+'" font-size="11" fill="#6b6558" transform="rotate(-90 12 '+SVGH/2+')" text-anchor="middle">'+yl+'</text>';}
function reg(){const K=kow(),w=wariancje(),m=srednie();const a=K[0][1]/(w[0]||1);return {a,b:m[1]-a*m[0]};}
const WYK={
 srednia:()=>svg(pasek1D(0,{srodek:1}),'Zielona kreska = „przeciętny robot”. Zauważ: leży między robotami, a nie na żadnym z nich — bierze się ze wszystkich naraz.'),
 wariancja:()=>svg(pasek1D(0,{kwadraty:1}),'Czerwone odcinki = odległość każdego robota od średniej. Wariancja = średnia z ich KWADRATÓW (÷ n−1). Robot daleko od średniej liczy się bardzo mocno, bo jego odległość idzie do kwadratu.'),
 odchylenie:()=>svg(pasek1D(0,{pasmo:1}),'Złote pasmo = średnia ± 1 odchylenie. To „typowa” strefa — większość robotów mieści się w środku albo przy krawędzi.'),
 kowariancja:()=>{const c=Xc();return svg(punkty2D(c.map(r=>r[0]),c.map(r=>r[1]),{os0:1,kwadranty:1,xl:'wzrost (wycentrowany)',yl:'waga (wycentrowana)'}),'Zielone ćwiartki dają iloczyn + (oba odchylenia w tę samą stronę), czerwone −. Kowariancja = suma tych iloczynów ÷ (n−1). Kropki w zielonych polach → kowariancja dodatnia.');},
 korelacja:()=>{const z=zscore();return svg(punkty2D(z.map(r=>r[0]),z.map(r=>r[1]),{os0:1,xl:'wzrost (w odchyleniach)',yl:'waga (w odchyleniach)'}),'Te same kropki po przeliczeniu na z-score. Im bliżej prostej ukośnej, tym korelacja bliżej ±1. Teraz: '+r2(kor()[0][1])+'.');},
 standaryzacja:()=>{const z=zscore();return svg(punkty2D(z.map(r=>r[0]),z.map(r=>r[1]),{os0:1,xl:'wzrost (z-score)',yl:'waga (z-score)'}),'Po standaryzacji obie osie mają tę samą skalę: 0 = średnia, 1 = jedno odchylenie. Centymetry i kilogramy przestają się „przekrzykiwać”.');},
 regresja:()=>{const {a,b}=reg();return svg(punkty2D(X.map(r=>r[0]),X.map(r=>r[1]),{linia:x=>a*x+b,xl:'wzrost',yl:'waga'}),'Czerwona prosta: waga ≈ '+r2(a)+'·wzrost + '+r2(b)+'. Jej nachylenie to kowariancja ÷ wariancja wzrostu.');},
 pca:()=>{const c=Xc(),p=pca();const L=Math.max(...c.map(r=>Math.hypot(r[0],r[1])))*0.9;return svg(punkty2D(c.map(r=>r[0]),c.map(r=>r[1]),{os0:1,strzalka:[p.v[0],p.v[1],L],xl:'wzrost (wyc.)',yl:'waga (wyc.)'}),'Strzałka = kierunek, wzdłuż którego roboty różnią się najbardziej. Jeśli kropki leżą blisko niej, jedna „super-cecha” wystarcza.');},
};
const otwarteWykresy=new Set();
function toggleWyk(id){otwarteWykresy.has(id)?otwarteWykresy.delete(id):otwarteWykresy.add(id);rysuj();}


// ---------- PRÓBKA (prawdopodobieństwo): czas pracy baterii (h), 8 robotów z fabryki A i 8 z B ----------
// Wnioskowanie (p-value, przedziały) potrzebuje więcej niż 4 obserwacji — dlatego osobna, też mała próbka.
const BAZA_P={A:[5.1,4.8,5.6,5.0,4.6,5.3,4.9,5.2],B:[5.4,5.0,5.9,5.3,5.8,5.1,5.6,5.5],C:[5.7,5.3,6.0,5.5,5.9,5.4,5.8,5.6]};
let P={A:BAZA_P.A.slice(),B:BAZA_P.B.slice(),C:BAZA_P.C.slice()};
const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
const sd=v=>{const m=mean(v);return Math.sqrt(v.reduce((s,x)=>s+(x-m)*(x-m),0)/(v.length-1));};
function lgamma(x){const g=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.1208650973866179e-2,-0.5395239384953e-5];
  let y=x,t=x+5.5;t-=(x+0.5)*Math.log(t);let s=1.000000000190015;for(let j=0;j<6;j++)s+=g[j]/++y;return -t+Math.log(2.5066282746310005*s/x);}
function betacf(a,b,x){let qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap;if(Math.abs(d)<1e-300)d=1e-300;d=1/d;let h=d;
  for(let m=1;m<=300;m++){const m2=2*m;let aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;h*=d*c;
    aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;const del=d*c;h*=del;if(Math.abs(del-1)<1e-15)break;}
  return h;}
function ibeta(x,a,b){if(x<=0)return 0;if(x>=1)return 1;const bt=Math.exp(lgamma(a+b)-lgamma(a)-lgamma(b)+a*Math.log(x)+b*Math.log(1-x));
  return x<(a+1)/(a+b+2)?bt*betacf(a,b,x)/a:1-bt*betacf(b,a,1-x)/b;}
const tP2=(t,df)=>ibeta(df/(df+t*t),df/2,0.5);            // dwustronne p dla rozkładu t
function tKryt(df){let lo=0,hi=200;for(let i=0;i<200;i++){const m=(lo+hi)/2;tP2(m,df)>0.05?lo=m:hi=m;}return (lo+hi)/2;}
function los(seed){return ()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function perc(S,q){const i=(S.length-1)*q/100,lo=Math.floor(i),hi=Math.ceil(i);return S[lo]+(S[hi]-S[lo])*(i-lo);}
let _cache={};function zCache(k,f){const kk=k+JSON.stringify(P);if(!(kk in _cache)){if(Object.keys(_cache).length>40)_cache={};_cache[kk]=f();}return _cache[kk];}
function normalny(){const m=mean(P.A),s=sd(P.A);return {m,s,w:P.A.filter(x=>Math.abs(x-m)<=s).length/P.A.length};}
function testT(){const na=P.A.length,nb=P.B.length,ma=mean(P.A),mb=mean(P.B),sa=sd(P.A),sb=sd(P.B);
  const sp=Math.sqrt(((na-1)*sa*sa+(nb-1)*sb*sb)/(na+nb-2)),se=sp*Math.sqrt(1/na+1/nb),t=se?(mb-ma)/se:0;
  return {t,p:se?tP2(Math.abs(t),na+nb-2):1,ma,mb,sp};}
function przedzial(){const m=mean(P.A),n=P.A.length,e=tKryt(n-1)*sd(P.A)/Math.sqrt(n);return {m,dol:m-e,gora:m+e};}
function efekt(){const r=testT();return r.sp?(r.mb-r.ma)/r.sp:0;}
const fmtP=p=>p<0.001?'&lt; 0.001':p.toFixed(3);
const opisD=d=>{const a=Math.abs(d);return a<0.2?'znikomy':a<0.5?'mały':a<0.8?'średni':'duży';};
function bootstrap(){return zCache('b',()=>{const r=los(1),n=P.A.length,S=[];for(let i=0;i<5000;i++){let s=0;for(let j=0;j<n;j++)s+=P.A[Math.floor(r()*n)];S.push(s/n);}
  S.sort((a,b)=>a-b);return {S,dol:perc(S,2.5),gora:perc(S,97.5)};});}
function permutacja(){return zCache('p',()=>{const r=los(2),raz=P.A.concat(P.B),na=P.A.length,obs=mean(P.B)-mean(P.A),D=[];let ile=0;
  for(let i=0;i<5000;i++){const a=raz.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(r()*(k+1));const t=a[k];a[k]=a[j];a[j]=t;}
    const d=mean(a.slice(na))-mean(a.slice(0,na));D.push(d);if(Math.abs(d)>=Math.abs(obs)-1e-9)ile++;}return {D,obs,p:ile/5000};});}
const WP={
 normalny:{t:"Rozkład normalny",dane:'probka',
  reg:"Rozkład normalny to „dzwon”: najwięcej wartości leży blisko średniej, im dalej od niej, tym rzadziej. Opisują go dwie liczby: średnia (środek dzwonu) i odchylenie (jego szerokość). W paśmie ±1 odchylenie leży ok. 68% wartości.",
  tu:()=>{const r=normalny();return 'Tu: bateria robotów z fabryki A — środek <b>'+r2(r.m)+'</b> h, szerokość <b>'+r2(r.s)+'</b> h; w paśmie ±1 odchylenie jest <b>'+Math.round(r.w*100)+'%</b> robotów (w idealnym dzwonie: 68%).';},
  kod:"srednia = A.mean()\nodch = A.std(ddof=1)\n# jaki ułamek robotów leży w paśmie średnia ± 1 odchylenie\nw_pasmie = np.mean(np.abs(A - srednia) <= odch)",pokaz:"srednia, odch, w_pasmie",
  spr:()=>{const r=normalny();return [r.m,r.s,r.w];},wynik:()=>{const r=normalny();return tab([[r.m,r.s,r.w]],["fabryka A"],["średnia","odchylenie","w paśmie ±1"]);}},
 hipoteza:{t:"Hipoteza zerowa i p-value",dane:'probka',losowe:1,tol:0.02,
  reg:"Hipoteza zerowa (H₀) to założenie „nic się nie dzieje” — tu: fabryka nie ma wpływu na baterię. Sprawdzamy, jak często SAM PRZYPADEK dałby różnicę co najmniej tak dużą jak nasza: tasujemy etykiety A/B tysiące razy. Ta częstość to p-value. Mała (umownie < 0.05) → H₀ trudno utrzymać.",
  tu:()=>{const r=permutacja();return 'Tu: B − A = <b>'+r2(r.obs)+'</b> h. Po 5000 tasowaniach taka (lub większa) różnica wyszła w <b>'+r2(r.p*100)+'%</b> przypadków → '+(r.p<0.05?'rzadko: odrzucamy H₀ — fabryka ma znaczenie.':'często: nie ma podstaw, by odrzucić H₀.');},
  kod:"razem = np.concatenate([A, B])\nroznica = B.mean() - A.mean()\n# jeśli H₀ jest prawdziwa, podział na A i B jest przypadkowy — więc tasujemy etykiety\nrng = np.random.default_rng(0)   # rng = random number generator; 0 = ziarno (powtarzalność)\nproby = []\nfor _ in range(5000):\n    p = rng.permutation(razem)\n    proby.append(p[len(A):].mean() - p[:len(A)].mean())\np_value = np.mean(np.abs(proby) >= abs(roznica))",pokaz:"roznica, p_value",
  spr:()=>{const r=permutacja();return [r.obs,r.p];},wynik:()=>{const r=permutacja();return tab([[r.obs,r.p]],["B − A"],["różnica","p-value"]);}},
 testt:{t:"Test t (dwie średnie)",dane:'probka',
  reg:"Test t porównuje średnie dwóch grup: t = różnica średnich ÷ jej „szum” (błąd standardowy). Duże |t| znaczy, że różnica jest wyraźnie większa od szumu. Z t i liczby pomiarów wychodzi p-value — bez tasowania, ze wzoru.",
  tu:()=>{const r=testT();return 'Tu: t = <b>'+r2(r.t)+'</b>, p = <b>'+fmtP(r.p)+'</b> → '+(r.p<0.05?'różnica istotna (p < 0.05).':'różnica nieistotna (p ≥ 0.05).');},
  kod:"na, nb = len(A), len(B)\n# t = różnica średnich ÷ jak bardzo ta różnica „pływa” przez przypadek\n# „pływanie” różnicy = pierwiastek z (rozrzut A / na + rozrzut B / nb)\nblad_roznicy = np.sqrt(A.var(ddof=1) / na + B.var(ddof=1) / nb)\nt = (B.mean() - A.mean()) / blad_roznicy\n# (podręcznikowy zapis z „odchyleniem wspólnym” daje przy równych grupach DOKŁADNIE to samo)\n# = stats.ttest_ind(B, A); sf = survival function (1 − dystrybuanta)\np = 2 * stats.t.sf(abs(t), df=na + nb - 2)",pokaz:"t, p",
  spr:()=>{const r=testT();return [r.t,r.p];},wynik:()=>{const r=testT();return tab([[r.t,r.p]],["B vs A"],["t","p"]);}},
 przedzial:{t:"Przedział ufności 95%",dane:'probka',
  reg:"Przedział ufności 95% to zakres, w którym — przy tej próbce — najpewniej leży prawdziwa średnia CAŁEJ produkcji. Liczymy: średnia ± t_kryt × błąd standardowy. Więcej pomiarów albo mniejszy rozrzut → węższy przedział.",
  tu:()=>{const r=przedzial(),mb=mean(P.B),w=mb>=r.dol&&mb<=r.gora;return 'Tu: prawdziwa średnia fabryki A leży najpewniej między <b>'+r2(r.dol)+'</b> a <b>'+r2(r.gora)+'</b> h. Średnia B (<b>'+r2(mb)+'</b>) '+(w?'mieści się w tym przedziale.':'jest poza nim — sygnał, że fabryki się różnią.');},
  kod:"srednia = A.mean()\n# błąd standardowy średniej\nblad = A.std(ddof=1) / np.sqrt(len(A))\n# ppf = odwrotność dystrybuanty; 0.975 → po 2.5% odcięte z każdej strony\nt_kryt = stats.t.ppf(0.975, df=len(A) - 1)\ndol, gora = srednia - t_kryt * blad, srednia + t_kryt * blad",pokaz:"dol, gora",
  spr:()=>{const r=przedzial();return [r.dol,r.gora];},wynik:()=>{const r=przedzial();return tab([[r.dol,r.m,r.gora]],["fabryka A"],["od","średnia","do"]);}},
 bootstrap:{t:"Bootstrap",dane:'probka',losowe:1,tol:0.02,
  reg:"Bootstrap: losujemy ze zwracaniem nową próbkę z NASZEJ próbki — tysiące razy — i patrzymy, jak skacze średnia. Środkowe 95% wyników daje przedział ufności bez żadnego wzoru.",
  tu:()=>{const r=bootstrap(),q=przedzial();return 'Tu: z 5000 losowań średnia A mieści się między <b>'+r2(r.dol)+'</b> a <b>'+r2(r.gora)+'</b> h (wzór z t daje '+r2(q.dol)+'–'+r2(q.gora)+').';},
  kod:"rng = np.random.default_rng(0)\n# choice ze zwracaniem: ten sam robot może zostać wylosowany kilka razy\nsrednie = [rng.choice(A, size=len(A)).mean() for _ in range(5000)]\ndol, gora = np.percentile(srednie, [2.5, 97.5])",pokaz:"dol, gora",
  spr:()=>{const r=bootstrap();return [r.dol,r.gora];},wynik:()=>{const r=bootstrap();return tab([[r.dol,r.gora]],["średnia A"],["2.5%","97.5%"]);}},
 efekt:{t:"Wielkość efektu (d Cohena)",dane:'probka',
  reg:"Wielkość efektu mówi, JAK DUŻA jest różnica — w odchyleniach, nie w godzinach. Istotne ≠ duże: przy tysiącach pomiarów nawet malutka różnica wychodzi „istotna”. Umownie: 0.2 mały, 0.5 średni, 0.8 duży.",
  tu:()=>{const d=efekt();return 'Tu: d = <b>'+r2(d)+'</b> → efekt '+opisD(d)+': średnie fabryk różnią się o '+r2(Math.abs(d))+' wspólnego odchylenia.';},
  kod:"# typowy rozrzut obu grup razem = pierwiastek ze średniej ich wariancji (przy równych grupach)\nodch_wsp = np.sqrt((A.var(ddof=1) + B.var(ddof=1)) / 2)\n# d = o ile „typowych rozrzutów” różnią się średnie\nd = (B.mean() - A.mean()) / odch_wsp",pokaz:"d",
  spr:()=>[efekt()],wynik:()=>tab([[efekt()]],["B vs A"],["d"])}
};
Object.assign(W,WP);
// wykresy próbki
function histo(vals,linie,xl){const mn=Math.min(...vals,...linie.map(l=>l.x)),mx=Math.max(...vals,...linie.map(l=>l.x)),K=24,w=(mx-mn)/K||1,C=new Array(K).fill(0);
  vals.forEach(v=>C[Math.min(K-1,Math.floor((v-mn)/w))]++);const cm=Math.max(...C),sx=x=>30+(x-mn)/(mx-mn||1)*(SVGW-50),bw=(SVGW-50)/K;
  let h=C.map((c,i)=>'<rect x="'+(30+i*bw)+'" y="'+(SVGH-30-c/cm*(SVGH-60))+'" width="'+(bw-1)+'" height="'+(c/cm*(SVGH-60))+'" fill="#185fa5" opacity=".55"/>').join('');
  linie.forEach(l=>h+='<line x1="'+sx(l.x)+'" y1="18" x2="'+sx(l.x)+'" y2="'+(SVGH-30)+'" stroke="'+(l.k||'#a8442f')+'" stroke-width="2" stroke-dasharray="4 3"/><text x="'+sx(l.x)+'" y="13" font-size="10" fill="'+(l.k||'#a8442f')+'" text-anchor="middle">'+l.t+'</text>');
  return h+'<text x="'+SVGW/2+'" y="'+(SVGH-8)+'" font-size="11" fill="#6b6558" text-anchor="middle">'+xl+'</text>';}
function dwaRzedy(opt){const all=P.A.concat(P.B),sx=skala(all.concat(opt&&opt.ci?[opt.ci[0],opt.ci[1]]:[]),40,SVGW-15);let h='';
  [['A',P.A,SVGH*0.35],['B',P.B,SVGH*0.68]].forEach(([n,v,y])=>{const m=mean(v);h+='<text x="12" y="'+(y+4)+'" font-size="12" fill="#6b6558">'+n+'</text><line x1="35" y1="'+y+'" x2="'+(SVGW-10)+'" y2="'+y+'" stroke="#ddd"/>';
    v.forEach(x=>h+='<circle cx="'+sx(x)+'" cy="'+y+'" r="5.5" fill="#185fa5" opacity=".75"/>');
    h+='<line x1="'+sx(m)+'" y1="'+(y-16)+'" x2="'+sx(m)+'" y2="'+(y+16)+'" stroke="#4f7a5c" stroke-width="2.5"/><text x="'+sx(m)+'" y="'+(y-20)+'" font-size="10" fill="#4f7a5c" text-anchor="middle">'+r2(m)+'</text>';});
  if(opt&&opt.ci){const y=SVGH*0.35+22;h+='<line x1="'+sx(opt.ci[0])+'" y1="'+y+'" x2="'+sx(opt.ci[1])+'" y2="'+y+'" stroke="#c9a15a" stroke-width="4"/><text x="'+sx(opt.ci[1])+'" y="'+(y+14)+'" font-size="10" fill="#8a6d1f" text-anchor="end">95% dla średniej A</text>';}
  return h+'<text x="'+SVGW/2+'" y="'+(SVGH-8)+'" font-size="11" fill="#6b6558" text-anchor="middle">czas pracy baterii (h)</text>';}
function dzwon(){const r=normalny(),sx=skala(P.A.concat([r.m-2.5*r.s,r.m+2.5*r.s]),30,SVGW-15),y0=SVGH-45,f=x=>Math.exp(-0.5*((x-r.m)/r.s)**2);
  let pts='';for(let i=0;i<=80;i++){const x=r.m-2.5*r.s+i*5*r.s/80;pts+=(i?'L':'M')+sx(x)+','+(y0-f(x)*(SVGH-90));}
  let h='<rect x="'+sx(r.m-r.s)+'" y="30" width="'+(sx(r.m+r.s)-sx(r.m-r.s))+'" height="'+(y0-30)+'" fill="#c9a15a" opacity=".2"/><path d="'+pts+'" fill="none" stroke="#a8442f" stroke-width="2"/><line x1="20" y1="'+y0+'" x2="'+(SVGW-10)+'" y2="'+y0+'" stroke="#bbb"/>';
  P.A.forEach(x=>h+='<circle cx="'+sx(x)+'" cy="'+(y0+12)+'" r="5" fill="#185fa5"/>');
  return h+'<text x="'+SVGW/2+'" y="'+(SVGH-6)+'" font-size="11" fill="#6b6558" text-anchor="middle">fabryka A — czas baterii (h); złote pasmo = ±1 odchylenie</text>';}
Object.assign(WYK,{
 normalny:()=>svg(dzwon(),'Czerwony dzwon ma środek i szerokość policzone z próbki; kropki to prawdziwe roboty. W złotym paśmie powinno leżeć ok. 68% z nich.'),
 hipoteza:()=>{const r=permutacja();return svg(histo(r.D,[{x:r.obs,t:'nasza'},{x:-r.obs,t:'−nasza'}],'różnica B − A po potasowaniu etykiet'),'Słupki = różnice, które daje SAM przypadek. p-value = jaka część słupków leży za czerwonymi kreskami.');},
 testt:()=>svg(dwaRzedy(),'Zielone kreski = średnie. Test t pyta, czy odstęp między nimi jest duży w porównaniu z rozrzutem kropek.'),
 przedzial:()=>{const q=przedzial();return svg(dwaRzedy({ci:[q.dol,q.gora]}),'Złoty pasek = przedział 95% dla średniej A. Gdy średnia B wypada poza nim, fabryki najpewniej się różnią.');},
 bootstrap:()=>{const r=bootstrap();return svg(histo(r.S,[{x:r.dol,t:'2.5%',k:'#8a6d1f'},{x:r.gora,t:'97.5%',k:'#8a6d1f'}],'średnia A w 5000 losowaniach ze zwracaniem'),'Środek słupków między złotymi kreskami (95% losowań) to przedział z bootstrapu.');},
 efekt:()=>svg(dwaRzedy(),'d Cohena = odstęp zielonych kresek ÷ typowy rozrzut kropek.'),
});


// ---------- nowe węzły próbki: test t jednej próby (A vs 5.0 h) i ANOVA (A, B, C) ----------
const MU0=5.0;   // obiecany przez producenta czas pracy baterii (h)
function jednaProba(){const n=P.A.length,m=mean(P.A),s=sd(P.A),t=s?(m-MU0)/(s/Math.sqrt(n)):0;return {m,t,p:s?tP2(Math.abs(t),n-1):1};}
const fSf=(F,d1,d2)=>F<=0?1:ibeta(d2/(d2+d1*F),d2/2,d1/2);
function anova(){const G=[P.A,P.B,P.C],all=[].concat(...G),M=mean(all),k=G.length,N=all.length;
  const ssb=G.reduce((s,g)=>s+g.length*(mean(g)-M)**2,0),ssw=G.reduce((s,g)=>{const m=mean(g);return s+g.reduce((q,x)=>q+(x-m)**2,0);},0);
  const miedzy=ssb/(k-1),wewnatrz=ssw/(N-k),F=wewnatrz?miedzy/wewnatrz:0;return {F,p:wewnatrz?fSf(F,k-1,N-k):1,miedzy,wewnatrz,M};}
function rzedy(nazwy,opt){opt=opt||{};const R3=nazwy.map(n=>P[n]),all=[].concat(...R3).concat(opt.ci||[]).concat(opt.linia!=null?[opt.linia]:[]),sx=skala(all,40,SVGW-15);let h='';
  const ys=nazwy.length===1?[SVGH*0.5]:nazwy.length===2?[SVGH*0.35,SVGH*0.68]:[SVGH*0.25,SVGH*0.5,SVGH*0.75];
  if(opt.linia!=null){const lk=opt.liniaK||'#a8442f';h+='<line x1="'+sx(opt.linia)+'" y1="14" x2="'+sx(opt.linia)+'" y2="'+(SVGH-28)+'" stroke="'+lk+'" stroke-width="2" stroke-dasharray="4 3"/><text x="'+sx(opt.linia)+'" y="11" font-size="10" fill="'+lk+'" text-anchor="middle">'+opt.liniaT+'</text>';}
  nazwy.forEach((n,i)=>{const v=P[n],y=ys[i],m=mean(v);h+='<text x="12" y="'+(y+4)+'" font-size="12" fill="#6b6558">'+n+'</text><line x1="35" y1="'+y+'" x2="'+(SVGW-10)+'" y2="'+y+'" stroke="#ddd"/>';
    v.forEach(x=>h+='<circle cx="'+sx(x)+'" cy="'+y+'" r="5.5" fill="#185fa5" opacity=".75"/>');
    h+='<line x1="'+sx(m)+'" y1="'+(y-14)+'" x2="'+sx(m)+'" y2="'+(y+14)+'" stroke="#4f7a5c" stroke-width="2.5"/><text x="'+sx(m)+'" y="'+(y-17)+'" font-size="10" fill="#4f7a5c" text-anchor="middle">'+r2(m)+'</text>';});
  if(opt.ci){const y=ys[0]+22;h+='<line x1="'+sx(opt.ci[0])+'" y1="'+y+'" x2="'+sx(opt.ci[1])+'" y2="'+y+'" stroke="#c9a15a" stroke-width="4"/><text x="'+sx(opt.ci[1])+'" y="'+(y+14)+'" font-size="10" fill="#8a6d1f" text-anchor="end">95% dla średniej A</text>';}
  return h+'<text x="'+SVGW/2+'" y="'+(SVGH-8)+'" font-size="11" fill="#6b6558" text-anchor="middle">czas pracy baterii (h)</text>';}
function tabS(M,wiersze,kol){let h='<table><tr><th class="l"></th>'+kol.map(c=>'<th>'+c+'</th>').join('')+'</tr>';
  M.forEach((r,i)=>h+='<tr><td class="l">'+wiersze[i]+'</td>'+r.map(v=>'<td>'+(typeof v==='string'?v:r2(v))+'</td>').join('')+'</tr>');return h+'</table>';}
Object.assign(W,{
 jednaproba:{t:"Test t jednej próby",dane:'probka',
  reg:"Test t jednej próby sprawdza, czy średnia JEDNEJ grupy różni się od zadanej liczby. H₀: średnia = ta liczba. t = (średnia − liczba) ÷ błąd standardowy; p bierzemy z rozkładu t z n − 1 stopniami swobody (grubsze ogony niż dzwon — uczciwsze przy małej próbce).",
  tu:()=>{const r=jednaProba();return 'Tu: producent obiecuje <b>'+MU0.toFixed(1)+'</b> h, fabryka A ma średnio <b>'+r2(r.m)+'</b> h → t = <b>'+r2(r.t)+'</b>, p = <b>'+fmtP(r.p)+'</b> → '+(r.p<0.05?'bateria wyraźnie odbiega od obietnicy.':'różnica mieści się w przypadku — obietnica się broni.');},
  kod:"mu0 = 5.0   # obiecane przez producenta (h)\nn = len(A)\n# błąd standardowy średniej\nblad = A.std(ddof=1) / np.sqrt(n)\nt = (A.mean() - mu0) / blad\n# = stats.ttest_1samp(A, mu0)\np = 2 * stats.t.sf(abs(t), df=n - 1)",pokaz:"t, p",
  spr:()=>{const r=jednaProba();return [r.t,r.p];},wynik:()=>{const r=jednaProba();return tabS([[r.m,MU0,r.t,fmtP(r.p)]],["fabryka A"],["średnia","obiecane","t","p"]);}},
 anova:{t:"ANOVA (trzy fabryki)",dane:'probka',uzywaC:1,
  reg:"ANOVA sprawdza jednym testem, czy średnie TRZECH lub więcej grup są równe. F = rozrzut MIĘDZY średnimi grup ÷ rozrzut WEWNĄTRZ grup. Duże F → grupy różnią się bardziej, niż wynikałoby z szumu. Małe p mówi tylko, że JAKAŚ grupa odstaje.",
  tu:()=>{const r=anova();return 'Tu: średnie A <b>'+r2(mean(P.A))+'</b>, B <b>'+r2(mean(P.B))+'</b>, C <b>'+r2(mean(P.C))+'</b> h → F = <b>'+r2(r.F)+'</b>, p = <b>'+fmtP(r.p)+'</b> → '+(r.p<0.05?'co najmniej jedna fabryka się różni.':'różnice między fabrykami mieszczą się w przypadku.')+' F ≈ 1 = tyle co przypadek; próg przy tych danych ≈ <b>'+r2(fKryt(2,P.A.length+P.B.length+P.C.length-3))+'</b> (df, stopnie swobody: 2 i '+(P.A.length+P.B.length+P.C.length-3)+').';},
  kod:"grupy = [A, B, C]\nwszystko = np.concatenate(grupy)\nk, N = len(grupy), len(wszystko)\n# rozrzut MIĘDZY średnimi grup (ważony liczebnością)\nmiedzy = sum(len(g) * (g.mean() - wszystko.mean()) ** 2 for g in grupy) / (k - 1)\n# rozrzut WEWNĄTRZ grup\nwewnatrz = sum(((g - g.mean()) ** 2).sum() for g in grupy) / (N - k)\nF = miedzy / wewnatrz\n# = stats.f_oneway(A, B, C); f = rozkład F\np = stats.f.sf(F, k - 1, N - k)",pokaz:"F, p",
  spr:()=>{const r=anova();return [r.F,r.p];},wynik:()=>{const r=anova();return tabS([[r.miedzy,r.wewnatrz,r.F,fmtP(r.p)]],["A, B, C"],["między","wewnątrz","F","p"]);}}
});
Object.assign(WYK,{
 jednaproba:()=>svg(rzedy(['A'],{linia:MU0,liniaT:'obiecane '+MU0.toFixed(1)+' h'}),'Zielona kreska = średnia fabryki A, czerwona = obietnica producenta. Test t pyta, czy odstęp między nimi jest duży w porównaniu z rozrzutem kropek.'),
 anova:()=>{const r=anova();return svg(rzedy(['A','B','C'],{linia:r.M,liniaT:'średnia wszystkich',liniaK:'#8a8578'}),'ANOVA porównuje, jak daleko zielone kreski (średnie fabryk) leżą od szarej przerywanej (średnia wszystkich), z tym, jak rozrzucone są kropki wewnątrz każdej fabryki.');},
});

// ---------- ISTOTNOŚĆ KORELACJI (na robotach): czy r może być przypadkiem? ----------
function istotnosc(){const r=kor()[0][1],n=X.length,df=n-2,t=r*Math.sqrt(df/Math.max(1-r*r,1e-12));
  const tk=tKryt(df);return {r,n,t,p:tP2(Math.abs(t),df),rkr:tk/Math.sqrt(tk*tk+df)};}
const rKryt=n=>{const df=n-2,tk=tKryt(df);return tk/Math.sqrt(tk*tk+df);};
W.istotnosc={t:"Istotność korelacji",
  reg:"Istotność korelacji odpowiada na pytanie: czy ta korelacja nie jest przypadkiem? H₀: cechy nie mają związku (r = 0). Zamieniamy r na t = r·√((n−2)/(1−r²)) i z rozkładu t dostajemy p. Mało punktów → nawet wysokie r bywa nieistotne.",
  tu:()=>{const s=istotnosc();return 'Tu: wzrost–waga r = <b>'+r2(s.r)+'</b> przy n = <b>'+s.n+'</b> → p = <b>'+fmtP(s.p)+'</b> → '+(s.p<0.05?'istotna (p < 0.05).':'nieistotna — to może być przypadek.')+' Przy '+s.n+' robotach |r| musi przekroczyć ok. <b>'+r2(s.rkr)+'</b>, żeby wyszło p < 0.05.';},
  kod:"x, y = X[:, 0], X[:, 1]   # wzrost, waga\nr = np.corrcoef(x, y)[0, 1]\nn = len(x)\n# max(…, 1e-12) chroni przed dzieleniem przez 0, gdy r = ±1\nt = r * np.sqrt((n - 2) / max(1 - r**2, 1e-12))\n# = stats.pearsonr(x, y); sf = survival function (1 − dystrybuanta)\np = 2 * stats.t.sf(abs(t), df=n - 2)",pokaz:"r, p",
  spr:()=>{const s=istotnosc();return [s.r,s.p];},wynik:()=>{const s=istotnosc();return tabS([[s.r,1-s.r*s.r<1e-9?'∞':s.t,fmtP(s.p)]],["wzrost–waga"],["r","t","p"]);}};
WYK.istotnosc=()=>{const s=istotnosc(),ns=[4,5,6,8,10,15,20,30,50,100],sx=v=>40+Math.log(v/4)/Math.log(25)*(SVGW-60),sy=v=>SVGH-35-v*(SVGH-60);
  let h='<line x1="40" y1="'+sy(0)+'" x2="'+(SVGW-15)+'" y2="'+sy(0)+'" stroke="#bbb"/><line x1="40" y1="'+sy(0)+'" x2="40" y2="'+sy(1)+'" stroke="#bbb"/>';
  h+='<path d="'+ns.map((n,i)=>(i?'L':'M')+sx(n)+','+sy(rKryt(n))).join('')+'" fill="none" stroke="#a8442f" stroke-width="2"/>';
  ns.forEach(n=>h+='<text x="'+sx(n)+'" y="'+(SVGH-20)+'" font-size="9" fill="#6b6558" text-anchor="middle">'+n+'</text>');
  [0,0.5,1].forEach(v=>h+='<text x="34" y="'+(sy(v)+3)+'" font-size="9" fill="#6b6558" text-anchor="end">'+v+'</text>');
  h+='<circle cx="'+sx(s.n)+'" cy="'+sy(Math.min(1,Math.abs(s.r)))+'" r="7" fill="#185fa5"/><text x="'+(sx(s.n)+10)+'" y="'+(sy(Math.min(1,Math.abs(s.r)))+4)+'" font-size="11" fill="#185fa5">nasze |r|</text>';
  h+='<text x="'+SVGW/2+'" y="'+(SVGH-5)+'" font-size="11" fill="#6b6558" text-anchor="middle">liczba obserwacji n</text>';
  return svg(h,'Czerwona krzywa = najmniejsze |r|, które przy danym n daje p < 0.05. Nad krzywą → istotna. Ta sama korelacja 0.5 jest nieistotna przy 10 punktach, a istotna przy 20.');};


// ---------- CO JEŚLI (suwaki) — działają na KOPII danych; belka 🧪 zostaje danymi usera ----------
// Wzór: podgląd ANOVA (27.09). Fiolet = sygnał (różnica między grupami), szary = szum,
// czerwony = WYŁĄCZNIE próg decyzji (p = 0.05).
const FIO='#6b4fa0',SZA='#8a8578',CZE='#a8442f';
const fKryt=(d1,d2)=>{let lo=0,hi=1000;for(let i=0;i<100;i++){const m=(lo+hi)/2;fSf(m,d1,d2)>0.05?lo=m:hi=m;}return (lo+hi)/2;};
function erf(x){const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+0.3275911*x);
  return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x));}
const Phi=x=>0.5*(1+erf(x/Math.SQRT2));
// Kopia grupy: n wartości o tej samej średniej i odchyleniu co oryginał (odchylenia od średniej powtarzane w kółko),
// potem odstęp od środka M ×a i rozrzut ×b.
function kopia(v,n,a,b,M){const m=mean(v),s=sd(v),dv=v.map(x=>x-m);let d=[];for(let i=0;i<n;i++)d.push(dv[i%dv.length]*(1+0.04*Math.floor(i/dv.length)*((i%2)?1:-1)));
  const md=mean(d);d=d.map(x=>x-md);const sd2=sd(d)||1;d=d.map(x=>x*(s/sd2));return d.map(x=>M+a*(m-M)+b*x);}
function anovaG(G){const all=[].concat(...G),M=mean(all),k=G.length,N=all.length;
  const ssb=G.reduce((s,g)=>s+g.length*(mean(g)-M)**2,0),ssw=G.reduce((s,g)=>{const m=mean(g);return s+g.reduce((q,x)=>q+(x-m)**2,0);},0);
  const mi=ssb/(k-1),we=ssw/(N-k),F=we?mi/we:0;return {F,p:we?fSf(F,k-1,N-k):1,mi,we,M,d1:k-1,d2:N-k};}
function testTG(a,b){const na=a.length,nb=b.length,ma=mean(a),mb=mean(b),sa=sd(a),sb=sd(b);
  const sp=Math.sqrt(((na-1)*sa*sa+(nb-1)*sb*sb)/(na+nb-2)),se=sp*Math.sqrt(1/na+1/nb),t=se?(mb-ma)/se:0;
  return {t,p:se?tP2(Math.abs(t),na+nb-2):1,ma,mb,se,df:na+nb-2};}
function tKrytDf(df){let lo=0,hi=500;for(let i=0;i<100;i++){const m=(lo+hi)/2;tP2(m,df)>0.05?lo=m:hi=m;}return (lo+hi)/2;}
const ksQ=l=>{if(l<0.2)return 1;let s=0;for(let k=1;k<=100;k++){const t=2*((k%2)?1:-1)*Math.exp(-2*k*k*l*l);s+=t;if(Math.abs(t)<1e-12)break;}return Math.min(1,Math.max(0,s));};
const ksP=(D,n)=>{const q=Math.sqrt(n);return ksQ((q+0.12+0.11/q)*D);};
const ksKryt=n=>{let lo=0,hi=1;for(let i=0;i<60;i++){const m=(lo+hi)/2;ksP(m,n)>0.05?lo=m:hi=m;}return (lo+hi)/2;};
const r3=v=>Math.round(v*1000)/1000;
function karty(K){return '<div class="cj-karty">'+K.map(k=>'<div class="cj-karta'+(k.c?' '+k.c:'')+'"><div class="k">'+k.k+'</div><div class="v">'+k.v+'</div>'+(k.o?'<div class="o">'+k.o+'</div>':'')+'</div>').join('')+'</div>';}
const W2=360;
function svgC(h,H){return '<svg width="'+W2+'" height="'+H+'" viewBox="0 0 '+W2+' '+H+'">'+h+'</svg>';}
// rzędy kropek na STAŁEJ skali (żeby było widać, jak kropki się rozchodzą)
function rzedyCJ(grupy,nazwy,dom,opt){opt=opt||{};const H=36+grupy.length*44+(opt.ci?34:0),sx=v=>40+(Math.max(dom[0],Math.min(dom[1],v))-dom[0])/(dom[1]-dom[0])*(W2-60);let h='';
  if(opt.srodek!=null)h+='<line x1="'+sx(opt.srodek)+'" y1="10" x2="'+sx(opt.srodek)+'" y2="'+(H-22)+'" stroke="'+SZA+'" stroke-width="1.5" stroke-dasharray="4 3"/><text x="'+sx(opt.srodek)+'" y="9" font-size="10" fill="'+SZA+'" text-anchor="middle">'+(opt.srodekT||'średnia wszystkich')+'</text>';
  grupy.forEach((v,i)=>{const y=30+i*44,m=mean(v),rr=v.length>24?3.2:v.length>12?4.2:5.5;
    h+='<text x="12" y="'+(y+4)+'" font-size="12" fill="#6b6558">'+nazwy[i]+'</text><line x1="35" y1="'+y+'" x2="'+(W2-12)+'" y2="'+y+'" stroke="#e3dccd"/>';
    if(opt.ci&&i===0)h+='<line x1="'+sx(opt.ci[0])+'" y1="'+(y+15)+'" x2="'+sx(opt.ci[1])+'" y2="'+(y+15)+'" stroke="#c9a15a" stroke-width="5"/><text x="'+sx(opt.ci[1])+'" y="'+(y+29)+'" font-size="10" fill="#8a6d1f" text-anchor="end">przedział 95%</text>';
    v.forEach((x,j)=>h+='<circle cx="'+sx(x)+'" cy="'+(y+((j%3)-1)*(v.length>12?3:0))+'" r="'+rr+'" fill="#185fa5" opacity=".6"/>');
    h+='<line x1="'+sx(m)+'" y1="'+(y-13)+'" x2="'+sx(m)+'" y2="'+(y+13)+'" stroke="'+FIO+'" stroke-width="3"/>';});
  if(opt.znacznik)h+='<line x1="'+sx(opt.znacznik[0])+'" y1="14" x2="'+sx(opt.znacznik[0])+'" y2="'+(H-22)+'" stroke="'+SZA+'" stroke-width="1.5" stroke-dasharray="2 3"/><text x="'+sx(opt.znacznik[0])+'" y="11" font-size="10" fill="'+SZA+'" text-anchor="middle">'+opt.znacznik[1]+'</text>';
  return svgC(h+'<text x="'+(W2-12)+'" y="'+(H-4)+'" font-size="10" fill="#6b6558" text-anchor="end">'+(opt.os||'czas pracy baterii (h)')+'</text>',H);}
// dwa paski: sygnał (fiolet) vs szum (szary), wspólna skala
function paski(sygT,syg,szuT,szu){const mx=Math.max(syg,szu)||1,L=v=>Math.max(2,v/mx*(W2-150));
  return svgC('<text x="8" y="20" font-size="11" fill="'+FIO+'">'+sygT+'</text><rect x="8" y="26" width="'+L(syg)+'" height="14" rx="3" fill="'+FIO+'"/><text x="'+(14+L(syg))+'" y="37" font-size="11" fill="'+FIO+'">'+r3(syg)+'</text>'
    +'<text x="8" y="60" font-size="11" fill="'+SZA+'">'+szuT+'</text><rect x="8" y="66" width="'+L(szu)+'" height="14" rx="3" fill="'+SZA+'"/><text x="'+(14+L(szu))+'" y="77" font-size="11" fill="'+SZA+'">'+r3(szu)+'</text>',90);}
// skala statystyki testu z kreską „1 = szum”/„0” i progiem (czerwony)
function skalaStat(v,prog,{od=0,maks,etyk,zero,obustronnie}){const mx=Math.max(maks,prog*1.4,Math.min(Math.abs(v)*1.15,maks*5));od=obustronnie?-mx:od;const x=u=>20+(Math.max(od,Math.min(mx,u))-od)/(mx-od)*(W2-40);let h='<line x1="20" y1="34" x2="'+(W2-20)+'" y2="34" stroke="#bbb" stroke-width="2"/>';
  if(zero!=null){const zx=x(zero[0]),za=zx<90?'start':'middle';h+='<line x1="'+zx+'" y1="24" x2="'+zx+'" y2="44" stroke="'+SZA+'" stroke-width="2"/><text x="'+(za==='start'?Math.max(8,zx-6):zx)+'" y="58" font-size="10" fill="'+SZA+'" text-anchor="'+za+'">'+zero[1]+'</text>';}
  (obustronnie?[-prog,prog]:[prog]).forEach(p=>h+='<line x1="'+x(p)+'" y1="18" x2="'+x(p)+'" y2="50" stroke="'+CZE+'" stroke-width="2.5"/><text x="'+x(p)+'" y="13" font-size="10" fill="'+CZE+'" text-anchor="middle">próg '+(p<0?'−':'')+r2(Math.abs(prog))+'</text>');
  const poza=v>mx||v<od,xv=x(v),an=xv>W2-90?'end':xv<90?'start':'middle';h+='<circle cx="'+xv+'" cy="34" r="8" fill="'+FIO+'"/><text x="'+(an==='end'?W2-8:an==='start'?8:xv)+'" y="72" font-size="11" fill="'+FIO+'" text-anchor="'+an+'">'+etyk+' = '+r2(v)+(poza?' (poza skalą)':'')+'</text>';
  return svgC(h,80);}
function dzwonyCJ(d){const sx=u=>20+(u+3.5)/(Math.max(d,0)+7)*(W2-40),H=150,y0=H-28,f=u=>Math.exp(-0.5*u*u);let a='',b='',o='';
  for(let i=0;i<=120;i++){const u=-3.5+i*(Math.max(d,0)+7)/120;a+=(i?'L':'M')+sx(u)+','+(y0-f(u)*(H-50));b+=(i?'L':'M')+sx(u)+','+(y0-f(u-d)*(H-50));o+=(i?'L':'M')+sx(u)+','+(y0-Math.min(f(u),f(u-d))*(H-50));}
  o+='L'+sx(d+3.5)+','+y0+'L'+sx(-3.5)+','+y0+'Z';
  return svgC('<path d="'+o+'" fill="'+SZA+'" opacity=".3"/><path d="'+a+'" fill="none" stroke="#185fa5" stroke-width="2"/><path d="'+b+'" fill="none" stroke="'+FIO+'" stroke-width="2"/>'
    +'<line x1="20" y1="'+y0+'" x2="'+(W2-20)+'" y2="'+y0+'" stroke="#bbb"/><text x="'+sx(0)+'" y="'+(y0+14)+'" font-size="10" fill="#185fa5" text-anchor="middle">A</text><text x="'+sx(d)+'" y="'+(y0+14)+'" font-size="10" fill="'+FIO+'" text-anchor="middle">B</text>'
    +'<text x="'+(W2/2)+'" y="'+(H-2)+'" font-size="10" fill="#6b6558" text-anchor="middle">oś w odchyleniach; szare pole = wspólna część obu grup</text>',H);}
function histoCJ(vals,dom,H,kolor,krzywa,podpis){const K=30,w=(dom[1]-dom[0])/K,C=new Array(K).fill(0);vals.forEach(v=>{const i=Math.floor((v-dom[0])/w);if(i>=0&&i<K)C[i]++;});
  const cm=Math.max(...C,1),sx=u=>20+(u-dom[0])/(dom[1]-dom[0])*(W2-40),bw=(W2-40)/K,y0=H-18;let h='';
  C.forEach((c,i)=>h+='<rect x="'+(20+i*bw)+'" y="'+(y0-c/cm*(H-30))+'" width="'+(bw-1)+'" height="'+(c/cm*(H-30))+'" fill="'+kolor+'" opacity=".6"/>');
  if(krzywa){const [m,s]=krzywa,pk=vals.length*w/(s*Math.sqrt(2*Math.PI));let p='';for(let i=0;i<=100;i++){const u=dom[0]+i*(dom[1]-dom[0])/100;p+=(i?'L':'M')+sx(u)+','+(y0-Math.min(1.15,pk*Math.exp(-0.5*((u-m)/s)**2)/cm)*(H-30));}
    h+='<path d="'+p+'" fill="none" stroke="'+SZA+'" stroke-width="2" stroke-dasharray="5 3"/>';}
  return svgC(h+'<line x1="20" y1="'+y0+'" x2="'+(W2-20)+'" y2="'+y0+'" stroke="#bbb"/><text x="'+(W2/2)+'" y="'+(H-3)+'" font-size="10" fill="#6b6558" text-anchor="middle">'+podpis+'</text>',H);}
function losN(r){return ()=>{let u=0,v=0;while(!u)u=r();v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};}
const POP=[{t:'skośne (większość krótko, kilka bardzo długo)',g:r=>-Math.log(1-r())-1,dom:[-1.2,4]},
  {t:'płaskie (każda wartość równie częsta)',g:r=>(r()-0.5)*Math.sqrt(12),dom:[-2.2,2.2]},
  {t:'dwa garby (dwie różne grupy)',g:r=>{const z=losN(r)();return (r()<0.5?-1:1)*0.94+0.35*z;},dom:[-2.4,2.4]}];
const _clt={};
function cltSym(n,k){const kk=n+'|'+k;if(_clt[kk])return _clt[kk];const r=los(7+k),g=POP[k].g,pop=[],sr=[];
  for(let i=0;i<3000;i++)pop.push(g(r));for(let i=0;i<2000;i++){let s=0;for(let j=0;j<n;j++)s+=g(r);sr.push(s/n);}
  const m=mean(sr),s=sd(sr),sk=sr.reduce((q,x)=>q+((x-m)/s)**3,0)/sr.length;if(Object.keys(_clt).length>60)for(const x in _clt)delete _clt[x];return _clt[kk]={pop,sr,s,sk};}
let _ksBaza=null;function ksBaza(){if(_ksBaza)return _ksBaza;const r=los(11),z=losN(r),Z=[],E=[];for(let i=0;i<200;i++){Z.push(z());E.push(-Math.log(1-r())-1);}return _ksBaza={Z,E};}
function ksLicz(n,s){const {Z,E}=ksBaza(),th=s*Math.PI/2,x=Z.slice(0,n).map((z,i)=>Math.cos(th)*z+Math.sin(th)*E[i]).sort((a,b)=>a-b);
  let D=0,gdzie=0,g1=0,g2=0;x.forEach((v,i)=>{const F=Phi(v),a=Math.abs((i+1)/n-F),b=Math.abs(F-i/n);if(a>D){D=a;gdzie=v;g1=F;g2=(i+1)/n;}if(b>D){D=b;gdzie=v;g1=F;g2=i/n;}});
  return {x,D,gdzie,g1,g2,p:ksP(D,n),kr:ksKryt(n)};}
function wykresKS(k){const sx=u=>30+(u+3)/6.5*(W2-50),H=190,sy=p=>H-28-p*(H-50);let h='<line x1="30" y1="'+sy(0)+'" x2="'+(W2-15)+'" y2="'+sy(0)+'" stroke="#bbb"/><line x1="30" y1="'+sy(1)+'" x2="'+(W2-15)+'" y2="'+sy(1)+'" stroke="#eee"/>';
  let c='';for(let i=0;i<=100;i++){const u=-3+i*6.5/100;c+=(i?'L':'M')+sx(u)+','+sy(Phi(u));}h+='<path d="'+c+'" fill="none" stroke="'+SZA+'" stroke-width="2.5"/>';
  let s='M'+sx(-3)+','+sy(0);k.x.forEach((v,i)=>{const vv=Math.max(-3,Math.min(3.5,v));s+='L'+sx(vv)+','+sy(i/k.x.length)+'L'+sx(vv)+','+sy((i+1)/k.x.length);});s+='L'+sx(3.5)+','+sy(1);
  h+='<path d="'+s+'" fill="none" stroke="#185fa5" stroke-width="2"/>';const gx=sx(Math.max(-3,Math.min(3.5,k.gdzie)));
  h+='<line x1="'+gx+'" y1="'+sy(k.g1)+'" x2="'+gx+'" y2="'+sy(k.g2)+'" stroke="'+FIO+'" stroke-width="4"/><text x="'+(gx+6)+'" y="'+((sy(k.g1)+sy(k.g2))/2+4)+'" font-size="11" fill="'+FIO+'">D = '+r2(k.D)+'</text>';
  h+='<text x="36" y="'+(sy(1)-4)+'" font-size="10" fill="#6b6558">schodki = Twoja próbka, szara = idealny dzwon</text>';
  return svgC(h+'<text x="'+(W2/2)+'" y="'+(H-6)+'" font-size="10" fill="#6b6558" text-anchor="middle">dystrybuanta: jaka część wartości leży na lewo od x</text>',H);}
const PROBKA_INFO='Suwaki zmieniają <b>kopię</b> próbki — dane na belce 🧪 zostają bez zmian.';
const CJ={
 'pojecie-anova':{s:[{k:'a',t:'odstęp między fabrykami',min:0,max:3,st:0.05,v:1,f:v=>'×'+r2(v)},{k:'b',t:'rozrzut wewnątrz fabryk',min:0.25,max:3,st:0.05,v:1,f:v=>'×'+r2(v)},{k:'n',t:'robotów w każdej fabryce',min:3,max:40,st:1,v:8,f:v=>String(v)}],info:PROBKA_INFO,
  out:s=>{const G0=[P.A,P.B,P.C],M=mean([].concat(...G0)),G=G0.map(v=>kopia(v,s.n,s.a,s.b,M)),r=anovaG(G),fk=fKryt(r.d1,r.d2),R=Math.max(...[].concat(...G0).map(x=>Math.abs(x-M)))*2.2;
   const ist=r.p<0.05,ile=r.we?r.mi/r.we:0;
   return rzedyCJ(G,['A','B','C'],[M-R,M+R],{srodek:M})
    +paski('między fabrykami (jak daleko fioletowe kreski od szarej)',r.mi,'wewnątrz fabryk = szum (rozrzut kropek)',r.we)
    +skalaStat(r.F,fk,{maks:Math.max(6,fk*2),etyk:'F',zero:[1,'1 = szum']})
    +karty([{k:'F = między ÷ wewnątrz',v:r2(r.F),o:'fioletowy pasek jest '+r2(ile)+'× dłuższy od szarego'},{k:'p',v:fmtP(r.p),o:'df (stopnie swobody) = '+r.d1+' i '+r.d2},{k:'wniosek',v:ist?'jakaś fabryka się różni':'to może być przypadek',o:'próg F ≈ '+r2(fk),c:ist?'tak':'nie'}])
    +'<div class="info">Co widać: '+(s.a<0.2?'fioletowe kreski prawie się pokrywają — nie ma sygnału, F kręci się koło 1.':s.b>2?'kropki rozlały się tak szeroko, że różnice średnich toną w szumie.':ist?'średnie fabryk leżą dalej od siebie, niż wynika z rozrzutu kropek.':'średnie się różnią, ale kropki są na tyle rozrzucone, że to może być przypadek.')
    +' Więcej robotów → próg F spada (przy n = 3 wynosi '+r2(fKryt(2,6))+', przy n = 40 już '+r2(fKryt(2,117))+').</div>'
    +'<div class="info">Spróbuj: ustaw rozrzut ×2 — p rośnie ponad 0.05. Potem zwiększ liczbę robotów — ta sama różnica znów staje się istotna.</div>';}},
 'pojecie-test-t':{s:[{k:'a',t:'odstęp średnich A i B',min:0,max:3,st:0.05,v:1,f:v=>'×'+r2(v)},{k:'b',t:'rozrzut w grupach',min:0.25,max:3,st:0.05,v:1,f:v=>'×'+r2(v)},{k:'n',t:'robotów w każdej grupie',min:3,max:60,st:1,v:8,f:v=>String(v)}],info:PROBKA_INFO,
  out:s=>{const M=(mean(P.A)+mean(P.B))/2,a=kopia(P.A,s.n,s.a,s.b,M),b=kopia(P.B,s.n,s.a,s.b,M),r=testTG(a,b),tk=tKrytDf(r.df),R=Math.max(...P.A.concat(P.B).map(x=>Math.abs(x-M)))*2.4,ist=r.p<0.05;
   return rzedyCJ([a,b],['A','B'],[M-R,M+R],{})
    +paski('sygnał = różnica średnich (B − A)',Math.abs(r.mb-r.ma),'szum = błąd standardowy różnicy',r.se)
    +skalaStat(r.t,tk,{maks:Math.max(6,tk*2),etyk:'t',zero:[0,'0 = brak różnicy'],obustronnie:1})
    +karty([{k:'t = sygnał ÷ szum',v:r2(r.t)},{k:'p',v:fmtP(r.p),o:'df (stopnie swobody) = '+r.df},{k:'wniosek',v:ist?'różnica istotna':'to może być przypadek',o:'próg |t| ≈ '+r2(tk),c:ist?'tak':'nie'}])
    +'<div class="info">Co widać: szum (szary pasek) maleje, gdy grupy są większe — dzieli się przez √n. Dlatego przy dużych grupach nawet mała różnica przekracza próg.</div>'
    +'<div class="info">Spróbuj: odstęp ×0.5 przy 8 robotach (nieistotne), potem podnieś liczbę robotów do 40.</div>';}},
 'pojecie-clt':{s:[{k:'n',t:'ile wartości uśredniamy w jednej próbie',min:1,max:50,st:1,v:1,f:v=>String(v)},{k:'k',t:'kształt danych',min:0,max:2,st:1,v:0,f:v=>['skośne','płaskie','dwa garby'][v]}],
  bezBelki:1,info:'Symulacja: 2000 prób, z każdej liczymy średnią. Dane obrazowe (nie z belki) — średnia 0, odchylenie 1.',
  out:s=>{const z=cltSym(s.n,s.k),dom=POP[s.k].dom,oczek=1/Math.sqrt(s.n);
   return histoCJ(z.pop,dom,110,'#185fa5',null,'same dane: '+POP[s.k].t)
    +histoCJ(z.sr,dom,150,FIO,[0,oczek],'średnie z 2000 prób po '+s.n+' wartości; przerywana = dzwon')
    +karty([{k:'rozrzut średnich',v:r3(z.s),o:'wzór: 1 ÷ √'+s.n+' = '+r3(oczek)},{k:'skośność średnich',v:r2(z.sk),o:'0 = symetryczny dzwon'},{k:'wniosek',v:s.n>=30||Math.abs(z.sk)<0.15?'już dzwon':'jeszcze nie dzwon',c:s.n>=30||Math.abs(z.sk)<0.15?'tak':'nie'}])
    +'<div class="info">Co widać: '+(s.n===1?'przy n = 1 „średnia” to po prostu jedna wartość — histogram wygląda jak same dane.':'im więcej wartości w próbie, tym węższy i bardziej symetryczny histogram średnich — niezależnie od kształtu danych.')+' Dlatego test t i przedział ufności działają nawet na nie-dzwonowych danych, gdy próba jest duża.</div>'
    +'<div class="info">Spróbuj: kształt „skośne” — przy n = 5 dzwon jest jeszcze krzywy, przy n = 30 już prawie idealny.</div>';}},
 'pojecie-przedzial-ufnosci':{s:[{k:'n',t:'robotów w próbce A',min:3,max:60,st:1,v:8,f:v=>String(v)},{k:'b',t:'rozrzut',min:0.25,max:3,st:0.05,v:1,f:v=>'×'+r2(v)}],info:PROBKA_INFO,
  out:s=>{const m=mean(P.A),a=kopia(P.A,s.n,1,s.b,m),tk=tKrytDf(s.n-1),se=sd(a)/Math.sqrt(s.n),dol=m-tk*se,gora=m+tk*se,R=Math.max(...P.A.map(x=>Math.abs(x-m)))*3.2,mb=mean(P.B),w=mb>=dol&&mb<=gora;
   return rzedyCJ([a],['A'],[m-R,m+R],{ci:[dol,gora],znacznik:[mb,'średnia B']})
    +karty([{k:'przedział 95%',v:r2(dol)+' – '+r2(gora)+' h'},{k:'szerokość',v:r2(gora-dol)+' h',o:'= 2 × t_kryt × odchylenie ÷ √n'},{k:'t_kryt (mnożnik)',v:r2(tk),o:'maleje do 1.96, gdy n rośnie'}])
    +'<div class="info">Co widać: '+(w?'średnia B mieści się w przedziale A.':'średnia B jest poza przedziałem A — sygnał, że fabryki się różnią.')+' 4× więcej robotów → przedział ok. 2× węższy (bo √4 = 2). 2× większy rozrzut → 2× szerszy.</div>'
    +'<div class="info">Spróbuj: zmniejsz liczbę robotów do 3 albo zwiększ rozrzut — przy jakim ustawieniu średnia B wraca do paska (i różnica przestaje być pewna)?</div>';}},
 'pojecie-istotnosc-korelacji':{s:[{k:'n',t:'liczba obserwacji n',min:3,max:200,st:1,v:0,f:v=>String(v)},{k:'r',t:'siła korelacji |r|',min:0,max:1,st:0.01,v:-1,f:v=>r2(v)}],
  start:()=>({n:X.length,r:Math.round(Math.min(1,Math.abs(kor()[0][1]))*100)/100}),info:'Punkt startowy = Twoje roboty z belki 🧪. Suwaki zmieniają kopię.',
  out:s=>{const df=s.n-2,t=df>0?s.r*Math.sqrt(df/Math.max(1-s.r*s.r,1e-12)):0,p=df>0?tP2(Math.abs(t),df):1,rk=df>0?rKryt(s.n):1,ist=p<0.05;
   const sx=v=>40+Math.log(v/3)/Math.log(200/3)*(W2-60),H=210,sy=v=>H-35-v*(H-60),ns=[3,4,5,6,8,10,13,16,20,25,30,40,50,70,100,140,200];
   let h='<line x1="40" y1="'+sy(0)+'" x2="'+(W2-15)+'" y2="'+sy(0)+'" stroke="#bbb"/><line x1="40" y1="'+sy(0)+'" x2="40" y2="'+sy(1)+'" stroke="#bbb"/>';
   h+='<path d="'+ns.map((n,i)=>(i?'L':'M')+sx(n)+','+sy(rKryt(n))).join('')+'" fill="none" stroke="'+CZE+'" stroke-width="2.5"/><text x="'+(sx(ns[3])+6)+'" y="'+(sy(rKryt(6))-6)+'" font-size="10" fill="'+CZE+'">próg p = 0.05</text>';
   [3,10,30,100,200].forEach(n=>h+='<text x="'+sx(n)+'" y="'+(H-20)+'" font-size="9" fill="#6b6558" text-anchor="middle">'+n+'</text>');[0,0.5,1].forEach(v=>h+='<text x="34" y="'+(sy(v)+3)+'" font-size="9" fill="#6b6558" text-anchor="end">'+v+'</text>');
   h+='<circle cx="'+sx(s.n)+'" cy="'+sy(s.r)+'" r="8" fill="'+FIO+'"/><text x="'+(sx(s.n)+(s.n>60?-12:12))+'" y="'+(sy(s.r)+4)+'" font-size="11" fill="'+FIO+'" text-anchor="'+(s.n>60?'end':'start')+'">|r| = '+r2(s.r)+', n = '+s.n+'</text>';
   h+='<text x="'+(W2/2)+'" y="'+(H-5)+'" font-size="10" fill="#6b6558" text-anchor="middle">liczba obserwacji n (skala logarytmiczna)</text>';
   return svgC(h,H)+karty([{k:'p',v:fmtP(p)},{k:'próg |r| przy tym n',v:r2(rk)},{k:'wniosek',v:ist?'istotna':'może być przypadkiem',o:ist?'punkt nad czerwoną krzywą':'punkt pod czerwoną krzywą',c:ist?'tak':'nie'}])
    +'<div class="info">Co widać: czerwona krzywa opada — im więcej obserwacji, tym słabsza korelacja wystarcza. Przy n = 4 potrzeba |r| &gt; '+r2(rKryt(4))+', przy n = 100 wystarczy '+r2(rKryt(100))+'.</div>'
    +'<div class="info">Spróbuj: |r| = 0.3 — przesuń n w prawo i znajdź moment, gdy punkt przechodzi nad krzywą.</div>';}},
 'pojecie-wielkosc-efektu':{s:[{k:'d',t:'odstęp grup (d Cohena)',min:0,max:3,st:0.05,v:-1,f:v=>r2(v)},{k:'n',t:'robotów w każdej grupie',min:3,max:500,st:1,v:8,f:v=>String(v)}],
  start:()=>({d:Math.round(Math.min(3,Math.abs(efekt()))*20)/20,n:P.A.length}),info:'Punkt startowy = d z Twojej próbki na belce 🧪. Suwaki zmieniają kopię.',
  out:s=>{const ovl=2*Phi(-s.d/2),t=s.d*Math.sqrt(s.n/2),p=tP2(t,2*s.n-2),ist=p<0.05;
   return dzwonyCJ(s.d)+karty([{k:'d',v:r2(s.d),o:'efekt '+opisD(s.d)},{k:'wspólna część',v:Math.round(ovl*100)+'%',o:'tyle obu dzwonów się pokrywa'},{k:'p przy '+s.n+' w grupie',v:fmtP(p),o:ist?'istotne':'nieistotne',c:ist?'tak':'nie'}])
    +'<div class="info">Co widać: d zależy tylko od odstępu dzwonów, a p — także od liczby pomiarów. '+(ist&&s.d<0.2?'Tu efekt jest znikomy, a mimo to „istotny” — bo pomiarów jest bardzo dużo.':!ist&&s.d>=0.8?'Tu efekt jest duży, a mimo to nieistotny — za mało pomiarów, żeby mieć pewność.':'Istotne ≠ duże: sprawdzaj oba.')+'</div>'
    +'<div class="info">Spróbuj: d = 0.15 i n = 500 (istotne, choć znikome), potem d = 1 i n = 4 (duże, ale nieistotne).</div>';}},
 'pojecie-test-ks':{s:[{k:'n',t:'wielkość próbki',min:5,max:200,st:1,v:8,f:v=>String(v)},{k:'s',t:'kształt: dzwon → skośny',min:0,max:1,st:0.05,v:0.8,f:v=>Math.round(v*100)+'% skośny'}],
  bezBelki:1,info:'Dane obrazowe (nie z belki): losowa próbka porównywana z idealnym dzwonem. 8 baterii to za mało — test prawie zawsze „pasuje”, dlatego tu suwak wielkości próbki.',
  out:s=>{const k=ksLicz(s.n,s.s),ist=k.p<0.05;
   return wykresKS(k)+skalaStat(k.D,k.kr,{maks:Math.max(0.4,k.kr*1.8),etyk:'D',zero:[0,'0 = idealne dopasowanie']})
    +karty([{k:'D = największa luka',v:r2(k.D)},{k:'p',v:fmtP(k.p)},{k:'wniosek',v:ist?'to nie jest dzwon':'nie da się odróżnić od dzwonu',o:'próg D ≈ '+r2(k.kr),c:ist?'tak':'nie'}])
    +'<div class="info">Co widać: przy małej próbce próg jest wysoko (schodki są grube), więc nawet wyraźnie skośne dane „pasują”. Duża próbka wyłapuje nawet lekką skośność. „Pasuje” przy 8 pomiarach nie znaczy „jest dzwonem”.</div>'
    +'<div class="info">Spróbuj: skośność 80% — przesuń wielkość próbki od 8 do 60.</div>';}}
};
const cjStan={},otwarteCJ=new Set();
function cjS(gid){if(!cjStan[gid]){const d=CJ[gid],st={};d.s.forEach(x=>st[x.k]=x.v);if(d.start)Object.assign(st,d.start());cjStan[gid]=st;}return cjStan[gid];}
function cjBlok(gid){const d=CJ[gid];if(!d)return '';const on=otwarteCJ.has(gid);
  let h=' <button class="rozwin cj-btn" onclick="LC.toggleCJ(\''+gid+'\')">'+(on?'▾':'▸')+' Co jeśli? (suwaki)</button>';
  if(!on)return h;const s=cjS(gid);
  h+='<div class="cj"><div class="info">'+d.info+'</div><div class="cj-suwaki">'+d.s.map(x=>'<label class="cj-s"><span>'+x.t+'</span><input type="range" min="'+x.min+'" max="'+x.max+'" step="'+x.st+'" value="'+s[x.k]+'" oninput="LC.cj(\''+gid+'\',\''+x.k+'\',this.value)"><b id="cj-v-'+gid+'-'+x.k+'">'+x.f(s[x.k])+'</b></label>').join('')
    +'<button class="btn jasny cj-reset" onclick="LC.cjReset(\''+gid+'\')">'+(d.bezBelki?'↺ od nowa':'↺ jak na belce')+'</button></div><div class="cj-out" id="cj-out-'+gid+'">'+d.out(s)+'</div></div>';
  return h;}
function cjZmien(gid,k,v){const s=cjS(gid),x=CJ[gid].s.find(y=>y.k===k);s[k]=+v;const l=document.getElementById('cj-v-'+gid+'-'+k);if(l)l.textContent=x.f(s[k]);
  const o=document.getElementById('cj-out-'+gid);if(o)o.innerHTML=CJ[gid].out(s);}
function toggleCJ(gid){otwarteCJ.has(gid)?otwarteCJ.delete(gid):otwarteCJ.add(gid);rysuj();}
function cjReset(gid){delete cjStan[gid];rysuj();}

// ---------- ZLICZENIA / KATEGORIE: sklep z robotami, dwie wersje strony (A i B) ----------
// Trzeci wspólny zestaw: ile wizyt, ile zakupów (sukces / porażka) + zamówienia w kolejnych godzinach (zliczenia w czasie).
const BAZA_Z={wA:200,zA:24,wB:200,zB:38,H:[3,5,4,2,6,4,3,5,7,4,2,3]};
let Z={wA:BAZA_Z.wA,zA:BAZA_Z.zA,wB:BAZA_Z.wB,zB:BAZA_Z.zB,H:BAZA_Z.H.slice()};
const lnC=(n,k)=>lgamma(n+1)-lgamma(k+1)-lgamma(n-k+1);
const binPmf=(k,n,p)=>k<0||k>n?0:p<=0?(k===0?1:0):p>=1?(k===n?1:0):Math.exp(lnC(n,k)+k*Math.log(p)+(n-k)*Math.log(1-p));
const poiPmf=(k,l)=>l<=0?(k===0?1:0):Math.exp(k*Math.log(l)-l-lgamma(k+1));
function gammaQ(a,x){if(x<=0)return 1;if(x<a+1){let ap=a,s=1/a,d=s;for(let n=0;n<500;n++){ap++;d*=x/ap;s+=d;if(Math.abs(d)<Math.abs(s)*1e-15)break;}return 1-s*Math.exp(-x+a*Math.log(x)-lgamma(a));}
  let b=x+1-a,c=1e300,d=1/b,h=d;for(let i=1;i<500;i++){const an=-i*(i-a);b+=2;d=an*d+b;if(Math.abs(d)<1e-300)d=1e-300;c=b+an/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;const del=d*c;h*=del;if(Math.abs(del-1)<1e-15)break;}
  return Math.exp(-x+a*Math.log(x)-lgamma(a))*h;}
const chi2Sf=(x,df)=>gammaQ(df/2,x/2);
const chi2Kryt=df=>{let lo=0,hi=100;for(let i=0;i<100;i++){const m=(lo+hi)/2;chi2Sf(m,df)>0.05?lo=m:hi=m;}return (lo+hi)/2;};
function chiKw(wA,zA,wB,zB){const O=[[zA,wA-zA],[zB,wB-zB]],N=wA+wB,wi=[wA,wB],ko=[zA+zB,N-zA-zB];let x=0;const E=O.map((r,i)=>r.map((_,j)=>wi[i]*ko[j]/N));
  O.forEach((r,i)=>r.forEach((v,j)=>{if(E[i][j]>0)x+=(v-E[i][j])**2/E[i][j];}));return {O,E,chi:x,p:chi2Sf(x,1)};}
const betaPdfLn=(x,a,b)=>(a-1)*Math.log(x)+(b-1)*Math.log(1-x)-(lgamma(a)+lgamma(b)-lgamma(a+b));
function bayesAB(wA,zA,wB,zB){const aA=1+zA,bA=1+wA-zA,aB=1+zB,bB=1+wB-zB,K=4000;let s=0;
  for(let i=0;i<K;i++){const x=(i+0.5)/K;s+=Math.exp(betaPdfLn(x,aB,bB))*ibeta(x,aA,bA)/K;}return Math.min(1,Math.max(0,s));}
const zl=()=>({pA:Z.wA?Z.zA/Z.wA:0,pB:Z.wB?Z.zB/Z.wB:0,lam:mean(Z.H)});
const pct=v=>Math.round(v*1000)/10+"%";
function binom10(){const {pA}=zl();return Array.from({length:11},(_,k)=>binPmf(k,10,pA));}
function poiss(){const {lam}=zl();return Array.from({length:11},(_,k)=>poiPmf(k,lam));}
const chiDane=()=>chiKw(Z.wA,Z.zA,Z.wB,Z.zB);
const bayesDane=()=>bayesAB(Z.wA,Z.zA,Z.wB,Z.zB);
Object.assign(W,{
 dwumianowy:{t:"Rozkład dwumianowy",dane:'zliczenia',
  reg:"Rozkład dwumianowy odpowiada na pytanie: jeśli robię n prób, a każda udaje się z szansą p, to jak często wyjdzie DOKŁADNIE k sukcesów? Każda wizyta to jedna próba (kupił / nie kupił).",
  tu:()=>{const {pA}=zl(),b=binom10(),kmax=b.indexOf(Math.max(...b)),ogon=b.slice(3).reduce((s,x)=>s+x,0);return 'Tu: wersja A sprzedaje w <b>'+pct(pA)+'</b> wizyt. Z 10 kolejnych wizyt najczęściej wyjdzie <b>'+kmax+'</b> '+(kmax===1?'zakup':'zakupy')+' ('+pct(b[kmax])+'); 3 lub więcej zakupów zdarzy się w <b>'+pct(ogon)+'</b> przypadków.';},
  kod:"p = zakupy[0] / wizyty[0]   # konwersja wersji A (ułamek wizyt zakończonych zakupem)\nk = np.arange(11)   # 0, 1, …, 10 zakupów\n# pmf = probability mass function — szansa na DOKŁADNIE k sukcesów w n próbach\nszanse = stats.binom.pmf(k, n=10, p=p)",pokaz:"szanse",
  spr:()=>binom10(),wynik:()=>{const b=binom10();return tabS([b.slice(0,6).concat([b.slice(6).reduce((s,x)=>s+x,0)]).map(pct)],["P(k zakupów w 10 wizytach)"],["0","1","2","3","4","5","6–10"]);}},
 poisson:{t:"Rozkład Poissona",dane:'zliczenia',
  reg:"Rozkład Poissona opisuje, ile razy coś zdarzy się w ustalonym czasie, gdy zdarzenia przychodzą niezależnie i w stałym średnim tempie λ (lambda). Wystarczy jedna liczba: średnia na jednostkę czasu.",
  tu:()=>{const {lam}=zl(),q=poiss(),ile0=Z.H.filter(x=>x===0).length,duzo=q.slice(8).reduce((s,x)=>s+x,0);return 'Tu: średnio <b>'+r2(lam)+'</b> zamówienia na godzinę. Godzina bez żadnego zamówienia powinna trafiać się w <b>'+pct(q[0])+'</b> godzin (w danych: '+ile0+' z '+Z.H.length+'); 8 lub więcej zamówień — w <b>'+pct(duzo)+'</b>.';},
  kod:"lam = godziny.mean()   # λ (lambda) = średnio zamówień na godzinę\nk = np.arange(11)   # 0, 1, …, 10 zamówień\nszanse = stats.poisson.pmf(k, lam)",pokaz:"szanse",
  spr:()=>poiss(),wynik:()=>{const q=poiss(),obs=Array.from({length:11},(_,k)=>Z.H.filter(x=>x===k).length/Z.H.length);
    return tabS([q.slice(0,9).map(pct),obs.slice(0,9).map(pct)],["Poisson (λ = "+r2(zl().lam)+")","w danych"],["0","1","2","3","4","5","6","7","8"]);}},
 chikw:{t:"Test chi-kwadrat (A/B)",dane:'zliczenia',
  reg:"Test chi-kwadrat sprawdza, czy dwie cechy KATEGORYCZNE są powiązane — tu: wersja strony (A/B) i zakup (tak/nie). Liczymy, ile osób byłoby w każdej kratce tabeli, gdyby wersja nie miała wpływu (E), i sumujemy (O − E)² ÷ E. Duże χ² → tabela odbiega od „braku wpływu”.",
  tu:()=>{const c=chiDane(),{pA,pB}=zl();return 'Tu: A sprzedaje w <b>'+pct(pA)+'</b>, B w <b>'+pct(pB)+'</b> wizyt → χ² = <b>'+r2(c.chi)+'</b>, p = <b>'+fmtP(c.p)+'</b> → '+(c.p<0.05?'wersja strony ma wpływ na zakupy.':'przy '+Z.wA+' i '+Z.wB+' wizytach różnica może być przypadkiem.')+' Próg przy df = 1 (stopnie swobody): χ² ≈ '+r2(chi2Kryt(1))+'.';},
  kod:"# O = observed (zaobserwowane): wiersze A, B; kolumny: kupił, nie kupił\nO = np.array([[zakupy[0], wizyty[0] - zakupy[0]],\n              [zakupy[1], wizyty[1] - zakupy[1]]])\n# E = expected (oczekiwane), gdyby wersja NIE miała wpływu: suma wiersza × suma kolumny ÷ wszystko\nE = O.sum(axis=1, keepdims=True) * O.sum(axis=0) / O.sum()\nchi2 = ((O - E) ** 2 / E).sum()\n# = stats.chi2_contingency(O, correction=False); df = (2 − 1) · (2 − 1) = 1\np = stats.chi2.sf(chi2, df=1)",pokaz:"chi2, p",
  spr:()=>{const c=chiDane();return [c.chi,c.p];},wynik:()=>{const c=chiDane();return tabS([[c.O[0][0],c.O[0][1],r2(c.E[0][0]),r2(c.E[0][1])],[c.O[1][0],c.O[1][1],r2(c.E[1][0]),r2(c.E[1][1])]],["wersja A","wersja B"],["kupił (O)","nie kupił (O)","kupił (E)","nie kupił (E)"])
    +tabS([[c.chi,fmtP(c.p)]],["A vs B"],["χ²","p"]);}},
 bayes:{t:"Bayesowski test A/B",dane:'zliczenia',losowe:1,tol:0.01,
  reg:"Podejście bayesowskie zamiast p-value mówi wprost: „B jest lepsze z szansą X%”. Wiedzę o konwersji każdej wersji opisuje rozkład Beta (po z zakupach i w − z porażkach); losujemy z obu tysiące razy i liczymy, jak często B wygrywa.",
  tu:()=>{const s=bayesDane(),c=chiDane();return 'Tu: B lepsze od A z szansą <b>'+pct(s)+'</b>. Dla porównania test chi-kwadrat na tych samych danych: p = '+fmtP(c.p)+' → '+(c.p<0.05?'też istotne.':'„nieistotne”. To nie sprzeczność: p pyta „czy to może być przypadek?”, a Bayes „jak bardzo wierzyć, że B lepsze?”.');},
  kod:"rng = np.random.default_rng(0)\n# Beta(1 + zakupy, 1 + porażki): co wiemy o konwersji; „1 +” = start bez żadnej wiedzy\npA = rng.beta(1 + zakupy[0], 1 + wizyty[0] - zakupy[0], size=100_000)\npB = rng.beta(1 + zakupy[1], 1 + wizyty[1] - zakupy[1], size=100_000)\nszansa_B_lepsze = np.mean(pB > pA)",pokaz:"szansa_B_lepsze",
  spr:()=>[bayesDane()],wynik:()=>tabS([[pct(zl().pA),pct(zl().pB),pct(bayesDane())]],["A vs B"],["konwersja A","konwersja B","P(B lepsze)"])}
});
// wykresy
function svgH(inner,H,podpis){return '<svg width="'+SVGW+'" height="'+H+'" viewBox="0 0 '+SVGW+' '+H+'">'+inner+'</svg>'+(podpis?'<div class="info">'+podpis+'</div>':'');}
function slupki(vals,etyk,opt){opt=opt||{};const H=opt.H||SVGH,n=vals.length,bw=(SVGW-50)/n,mx=Math.max(...vals,...(opt.drugie||[]),1e-9),y0=H-30;let h='';
  vals.forEach((v,i)=>{const hh=v/mx*(H-60);h+='<rect x="'+(35+i*bw+2)+'" y="'+(y0-hh)+'" width="'+(bw-4)+'" height="'+hh+'" fill="'+(opt.kolor||'#185fa5')+'" opacity=".7"/>';
    if(opt.etykiety!==false&&v>=mx*0.04)h+='<text x="'+(35+i*bw+bw/2)+'" y="'+(y0-hh-3)+'" font-size="9" fill="#6b6558" text-anchor="middle">'+(opt.fmt?opt.fmt(v):pct(v))+'</text>';
    if(n<=30||i%5===0)h+='<text x="'+(35+i*bw+bw/2)+'" y="'+(y0+12)+'" font-size="9" fill="#6b6558" text-anchor="middle">'+etyk[i]+'</text>';});
  if(opt.drugie)opt.drugie.forEach((v,i)=>{const yy=y0-v/mx*(H-60);h+='<line x1="'+(35+i*bw+3)+'" y1="'+yy+'" x2="'+(35+(i+1)*bw-3)+'" y2="'+yy+'" stroke="'+SZA+'" stroke-width="3"/>';});
  return h+'<line x1="30" y1="'+y0+'" x2="'+(SVGW-10)+'" y2="'+y0+'" stroke="#bbb"/><text x="'+SVGW/2+'" y="'+(H-4)+'" font-size="11" fill="#6b6558" text-anchor="middle">'+opt.os+'</text>';}
function tabelaAB(wA,zA,wB,zB,H){H=H||150;const y=[45,95],pOg=(zA+zB)/((wA+wB)||1),pm=Math.min(1,Math.ceil(Math.max(zA/(wA||1),zB/(wB||1),0.05)*1.6*20)/20),sx=v=>70+v/pm*(SVGW-90);let h='';
  [['A',wA,zA],['B',wB,zB]].forEach(([n,w,z],i)=>{const p=w?z/w:0;h+='<text x="12" y="'+(y[i]+5)+'" font-size="12" fill="#6b6558">'+n+'</text><rect x="70" y="'+(y[i]-14)+'" width="'+(SVGW-90)+'" height="28" fill="#efe7d6"/>'
    +'<rect x="70" y="'+(y[i]-14)+'" width="'+(p/pm*(SVGW-90))+'" height="28" fill="'+(i?FIO:'#185fa5')+'" opacity=".75"/><text x="'+(sx(p)+4)+'" y="'+(y[i]+4)+'" font-size="11" fill="#2a2a26">'+pct(p)+' ('+z+' z '+w+')</text>';});
  h+='<line x1="'+sx(pOg)+'" y1="22" x2="'+sx(pOg)+'" y2="118" stroke="'+SZA+'" stroke-width="2" stroke-dasharray="4 3"/><text x="'+sx(pOg)+'" y="16" font-size="10" fill="'+SZA+'" text-anchor="middle">razem '+pct(pOg)+' = „bez wpływu” (E)</text>';
  return h+'<text x="'+SVGW/2+'" y="'+(H-6)+'" font-size="11" fill="#6b6558" text-anchor="middle">ułamek wizyt zakończonych zakupem (skala 0–'+pct(pm)+')</text>';}
function betyAB(wA,zA,wB,zB,H){H=H||170;const aA=1+zA,bA=1+wA-zA,aB=1+zB,bB=1+wB-zB,mA=aA/(aA+bA),mB=aB/(aB+bB),sA=Math.sqrt(mA*(1-mA)/(aA+bA+1)),sB=Math.sqrt(mB*(1-mB)/(aB+bB+1));
  const lo=Math.max(0,Math.min(mA-4*sA,mB-4*sB)),hi=Math.min(1,Math.max(mA+4*sA,mB+4*sB)),sx=x=>30+(x-lo)/(hi-lo)*(SVGW-50),y0=H-30;
  const f=(x,a,b)=>Math.exp(betaPdfLn(Math.min(1-1e-9,Math.max(1e-9,x)),a,b));let mx=0;const xs=[];for(let i=0;i<=120;i++)xs.push(lo+i*(hi-lo)/120);
  xs.forEach(x=>{mx=Math.max(mx,f(x,aA,bA),f(x,aB,bB));});const sc=v=>y0-v/mx*(H-55);
  const sciezka=(a,b)=>xs.map((x,i)=>(i?'L':'M')+sx(x)+','+sc(f(x,a,b))).join('');
  return '<path d="'+sciezka(aA,bA)+'" fill="none" stroke="#185fa5" stroke-width="2.5"/><path d="'+sciezka(aB,bB)+'" fill="none" stroke="'+FIO+'" stroke-width="2.5"/>'
    +'<text x="'+sx(mA)+'" y="'+(sc(f(mA,aA,bA))-5)+'" font-size="11" fill="#185fa5" text-anchor="middle">A</text><text x="'+sx(mB)+'" y="'+(sc(f(mB,aB,bB))-5)+'" font-size="11" fill="'+FIO+'" text-anchor="middle">B</text>'
    +'<line x1="30" y1="'+y0+'" x2="'+(SVGW-10)+'" y2="'+y0+'" stroke="#bbb"/>'+[lo,(lo+hi)/2,hi].map(v=>'<text x="'+sx(v)+'" y="'+(y0+13)+'" font-size="9" fill="#6b6558" text-anchor="middle">'+Math.round(v*100)+'%</text>').join('')
    +'<text x="'+SVGW/2+'" y="'+(H-4)+'" font-size="11" fill="#6b6558" text-anchor="middle">prawdziwa konwersja (wyżej = bardziej prawdopodobna)</text>';}
Object.assign(WYK,{
 dwumianowy:()=>svg(slupki(binom10(),[...Array(11).keys()],{os:'liczba zakupów w 10 wizytach (wersja A)'}),'Każdy słupek = szansa na dokładnie tyle zakupów. Wszystkie słupki razem = 100%.'),
 poisson:()=>{const obs=Array.from({length:11},(_,k)=>Z.H.filter(x=>x===k).length/Z.H.length);return svg(slupki(obs,[...Array(11).keys()],{drugie:poiss(),os:'zamówień w godzinie'}),'Niebieskie słupki = jak często było tyle zamówień w '+Z.H.length+' godzinach; szare kreski = co przewiduje Poisson z λ = '+r2(zl().lam)+'. Przy 12 godzinach słupki są „poszarpane” — to normalne.');},
 chikw:()=>svgH(tabelaAB(Z.wA,Z.zA,Z.wB,Z.zB),150,'Szara kreska = konwersja, gdyby wersja nie miała wpływu (obie wersje razem). χ² mierzy, jak daleko paski A i B odjeżdżają od tej kreski — biorąc pod uwagę liczbę wizyt.'),
 bayes:()=>svgH(betyAB(Z.wA,Z.zA,Z.wB,Z.zB),170,'Dwie krzywe = co wiemy o prawdziwej konwersji A i B. Im mniej się nakładają, tym pewniej B jest lepsze.'),
});
// suwaki
Object.assign(CJ,{
 'pojecie-rozklad-dwumianowy':{s:[{k:'n',t:'liczba prób (wizyt) n',min:1,max:100,st:1,v:10,f:v=>String(v)},{k:'p',t:'szansa sukcesu p',min:0.01,max:0.9,st:0.01,v:-1,f:v=>pct(v)}],
  start:()=>({n:10,p:Math.max(0.01,Math.round(zl().pA*100)/100)}),info:'Punkt startowy = konwersja A z belki 🧪. Suwaki zmieniają kopię.',
  out:s=>{const v=Array.from({length:s.n+1},(_,k)=>binPmf(k,s.n,s.p)),m=s.n*s.p,sdv=Math.sqrt(s.n*s.p*(1-s.p)),kmax=v.indexOf(Math.max(...v)),dzw=m>=5&&s.n*(1-s.p)>=5;
   const nrm=v.map((_,k)=>Math.exp(-0.5*((k-m)/(sdv||1))**2)/((sdv||1)*Math.sqrt(2*Math.PI)));
   const Kw=Math.min(s.n,Math.max(10,Math.ceil(m+4.5*sdv+2))),vw=v.slice(0,Kw+1);
   return svgC(slupki(vw,vw.map((_,k)=>k),{H:200,etykiety:Kw<=15,drugie:dzw?nrm.slice(0,Kw+1):null,os:'liczba sukcesów k w '+s.n+' próbach'+(Kw<s.n?' (dalej szanse ≈ 0)':'')}),200)
    +karty([{k:'najczęściej',v:kmax+' sukcesów',o:pct(v[kmax])},{k:'średnio n · p',v:r2(m),o:'rozrzut √(n·p·(1−p)) = '+r2(sdv)},{k:'kształt',v:dzw?'prawie dzwon':s.p<0.1&&s.n>=20?'jak Poisson':'krzywy',o:dzw?'szare kreski = dzwon':'dzwon, gdy n·p i n·(1−p) ≥ 5',c:dzw?'tak':'nie'}])
    +'<div class="info">Co widać: przy małym n i małym p słupki tłoczą się przy zerze (krzywe). Gdy n rośnie, kształt wyrównuje się w dzwon — stąd krawędź „dużo prób → rozkład normalny”. Małe p i duże n dają to samo co Poisson z λ = n·p.</div>'
    +'<div class="info">Spróbuj: p = 12%, przesuń n z 10 do 100 i patrz, kiedy szare kreski (dzwon) zaczynają pasować.</div>';}},
 'pojecie-rozklad-poissona':{s:[{k:'l',t:'λ — średnio zdarzeń na godzinę',min:0.2,max:20,st:0.1,v:-1,f:v=>r2(v)}],
  start:()=>({l:Math.max(0.2,Math.round(zl().lam*10)/10)}),info:'Punkt startowy = średnia zamówień z belki 🧪. Suwak zmienia kopię.',
  out:s=>{const K=Math.max(10,Math.ceil(s.l+4*Math.sqrt(s.l))),v=Array.from({length:K+1},(_,k)=>poiPmf(k,s.l)),kmax=v.indexOf(Math.max(...v));
   return svgC(slupki(v,v.map((_,k)=>k),{H:200,etykiety:K<=15,os:'liczba zdarzeń w godzinie'}),200)
    +karty([{k:'najczęściej',v:String(kmax),o:pct(v[kmax])},{k:'zero zdarzeń',v:pct(v[0])},{k:'średnia = wariancja',v:r2(s.l),o:'w Poissonie obie to λ'}])
    +'<div class="info">Co widać: przy małym λ najczęstsze jest 0 lub 1 i kształt jest mocno krzywy; przy dużym λ słupki układają się w dzwon. Jeśli w prawdziwych danych wariancja jest dużo większa niż średnia, Poisson za słabo opisuje dane.</div>'
    +'<div class="info">Spróbuj: λ = 0.5 (np. awarie na godzinę), potem λ = 15.</div>';}},
 'pojecie-test-chi-kwadrat':{s:[{k:'w',t:'wizyt w każdej wersji',min:20,max:2000,st:10,v:-1,f:v=>String(v)},{k:'pB',t:'konwersja B',min:0.01,max:0.4,st:0.005,v:-1,f:v=>pct(v)}],
  start:()=>({w:Math.round((Z.wA+Z.wB)/2/10)*10||200,pB:Math.round(zl().pB*200)/200}),info:'Konwersja A zostaje jak na belce 🧪 ('+'zmieniamy kopię'+'). Liczba wizyt skaluje obie wersje, zachowując ich konwersje.',
  out:s=>{const {pA}=zl(),zA=Math.round(pA*s.w),zB=Math.round(s.pB*s.w),c=chiKw(s.w,zA,s.w,zB),kr=chi2Kryt(1),ist=c.p<0.05;
   return svgC(tabelaAB(s.w,zA,s.w,zB,140),140)+skalaStat(c.chi,kr,{maks:Math.max(8,kr*2),etyk:'χ²',zero:[0,'0 = zero różnicy']})
    +karty([{k:'χ²',v:r2(c.chi)},{k:'p',v:fmtP(c.p),o:'df (stopnie swobody) = 1'},{k:'wniosek',v:ist?'wersja ma wpływ':'to może być przypadek',o:'próg χ² ≈ '+r2(kr),c:ist?'tak':'nie'}])
    +'<div class="info">Co widać: ta sama różnica konwersji przy większej liczbie wizyt daje większe χ² — χ² rośnie proporcjonalnie do liczby wizyt. Dlatego testy A/B planuje się z wyprzedzeniem: ile wizyt potrzeba, żeby wykryć różnicę (moc testu 🧰).</div>'
    +'<div class="info">Spróbuj: zostaw konwersje jak w danych i zwiększ wizyty z 200 do 300 — różnica staje się istotna.</div>';}},
 'pojecie-bayes-ab':{s:[{k:'w',t:'liczba wizyt w każdej wersji',min:20,max:2000,st:10,v:-1,f:v=>String(v)},{k:'pB',t:'konwersja B',min:0.01,max:0.4,st:0.005,v:-1,f:v=>pct(v)}],
  start:()=>({w:Math.round((Z.wA+Z.wB)/2/10)*10||200,pB:Math.round(zl().pB*200)/200}),info:'Konwersja A zostaje jak na belce 🧪 (zmieniamy kopię). Liczba wizyt skaluje obie wersje.',
  out:s=>{const {pA}=zl(),zA=Math.round(pA*s.w),zB=Math.round(s.pB*s.w),pr=bayesAB(s.w,zA,s.w,zB),c=chiKw(s.w,zA,s.w,zB);
   return svgC(betyAB(s.w,zA,s.w,zB,170),170)
    +karty([{k:'P(B lepsze od A)',v:pct(pr),c:pr>0.95?'tak':'nie',o:pr>0.95?'ponad 95% — częsty próg decyzji':'za mało pewności'},{k:'dla porównania p (chi²)',v:fmtP(c.p),o:c.p<0.05?'istotne':'nieistotne'},{k:'różnica konwersji',v:r2((s.pB-pA)*100)+' pkt %'}])
    +'<div class="info">Co widać: więcej wizyt = węższe krzywe = mniej nakładania = pewniejsza odpowiedź. Przy tych samych danych Bayes daje „B lepsze z szansą X%”, a chi-kwadrat tylko „przypadek czy nie” — dlatego próg p = 0.05 i próg 95% w Bayesie nie przełączają się dokładnie w tym samym miejscu.</div>'
    +'<div class="info">Spróbuj: 20 wizyt (krzywe szerokie, prawie całe na sobie), potem 2000.</div>';}}
});

// ---------- PIASKOWNICA: auto-analiza TYLKO z pojęć obecnych w łańcuchu ----------
const kluczeW=()=>lancuch.map(g=>ZSL[g]).filter(Boolean);
const maRob=()=>kluczeW().some(k=>!W[k].dane), maPr=()=>kluczeW().some(k=>W[k].dane==='probka'), maZl=()=>kluczeW().some(k=>W[k].dane==='zliczenia');
function analizaRob(S){const L=[],jest=(...k)=>k.some(x=>S.has(x));
  const m=srednie(),s=odchylenia(),Q=kor(),z=zscore();
  if(jest('srednia'))L.push('🎯 Przeciętny robot: wzrost <b>'+r2(m[0])+'</b>, waga <b>'+r2(m[1])+'</b>, szerokość <b>'+r2(m[2])+'</b>.');
  if(jest('wariancja','odchylenie','standaryzacja')){const odn=s.map((v,j)=>v/(Math.abs(m[j])||1));L.push('📏 Największy rozrzut (względem średniej): <b>'+C[odn.indexOf(Math.max(...odn))]+'</b>.');}
  if(jest('standaryzacja')){let ri=0,cj=0,zm=0;z.forEach((r,i)=>r.forEach((v,j)=>{if(Math.abs(v)>zm){zm=Math.abs(v);ri=i;cj=j;}}));
    L.push('🚩 Najbardziej odstaje <b>'+R[ri]+'</b> ('+C[cj]+'): <b>'+r2(zm)+'</b> odchylenia od średniej'+(zm>=2?' — to już podejrzanie daleko.':'.'));}
  if(jest('transpozycja')&&!L.length)L.push('🔄 Transpozycja nie liczy nowych liczb — tylko kładzie tabelę na boku (4 × 3 → 3 × 4).');
  if(jest('kowariancja','korelacja','scatter')){let bi=0,bj=1,br=0;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(Math.abs(Q[i][j])>Math.abs(br)){br=Q[i][j];bi=i;bj=j;}
    L.push('🔗 Najmocniej powiązane: <b>'+C[bi]+'</b>'+(window.JEZYK&&window.JEZYK.en?' and ':' i ')+'<b>'+C[bj]+'</b> — korelacja <b>'+r2(br)+'</b> ('+opisZw(br)+').');}
  if(jest('istotnosc')){const q=istotnosc();L.push('🧪 Istotność: r = <b>'+r2(q.r)+'</b>, p = <b>'+fmtP(q.p)+'</b> → '+(q.p<0.05?'raczej nie przypadek.':'przy '+q.n+' robotach to może być przypadek (próg |r| ≈ '+r2(q.rkr)+').'));}
  if(jest('pca')){const p=pca();L.push('🧬 PCA: jedna super-cecha niesie <b>'+Math.round(p.udzial*100)+'%</b> informacji — '+(p.udzial>0.9?'cechy mówią prawie to samo.':p.udzial>0.7?'cechy są mocno powiązane, ale nie idealnie.':'cechy niosą różne informacje.'));}
  let wyk='';
  if(jest('regresja')){const {a,b}=reg(),res=X.map(r=>r[1]-(a*r[0]+b)),ri=res.map(Math.abs).indexOf(Math.max(...res.map(Math.abs)));
    L.push('📈 Regresja: waga ≈ <b>'+r2(a)+'</b>·wzrost + <b>'+r2(b)+'</b>; dopasowanie R² = <b>'+r2(Q[0][1]*Q[0][1])+'</b> (1 = idealna prosta).');
    L.push(Math.abs(res[ri])>1?'⚠️ Najbardziej odstaje od prostej: <b>'+R[ri]+'</b> — waży o <b>'+r2(Math.abs(res[ri]))+'</b> '+(res[ri]>0?'więcej':'mniej')+', niż wynikałoby z jego wzrostu.':'✅ Wszystkie roboty leżą (prawie) na prostej — żaden nie odstaje.');
    wyk=svg(punkty2D(X.map(r=>r[0]),X.map(r=>r[1]),{linia:x=>a*x+b,xl:'wzrost',yl:'waga'}),'Twoje dane (wzrost × waga) z prostą regresji.');}
  else if(jest('kowariancja','korelacja','scatter','pca','istotnosc'))wyk=svg(punkty2D(X.map(r=>r[0]),X.map(r=>r[1]),{xl:'wzrost',yl:'waga'}),'Twoje dane: wzrost × waga.');
  else if(jest('srednia','wariancja','odchylenie','standaryzacja'))wyk=svg(pasek1D(0,{pasmo:1}),'Twoje dane: wzrost, średnia i pasmo ±1 odchylenie.');
  const rada=jest('kowariancja','korelacja','scatter','pca','regresja','istotnosc')?'Daj jednemu robotowi wagę, która odstaje od reszty (np. niski, ale ciężki) — zobacz, jak spada korelacja.':'Wpisz jednemu robotowi skrajny wzrost — zobacz, jak rośnie rozrzut i jego z-score.';
  return '<div class="analiza"><h5>🤖 Roboty</h5><ul>'+L.map(x=>'<li>'+x+'</li>').join('')+'</ul><div class="info">Podpowiedź: '+rada+'</div></div>'+wyk;}
function analizaPr(S){const L=[],jest=(...k)=>k.some(x=>S.has(x));
  if(jest('normalny')){const r=normalny();L.push('🔔 Fabryka A: w paśmie ±1 odchylenie <b>'+Math.round(r.w*100)+'%</b> robotów (dzwon: 68%)'+(Math.abs(r.w-0.68)>0.2?' — mała próbka potrafi odbiegać.':'.'));}
  if(jest('hipoteza')){const r=permutacja();L.push('🎲 Tasowanie etykiet: p ≈ <b>'+r2(r.p)+'</b> → '+(r.p<0.05?'różnica raczej nie jest przypadkiem.':'różnicę łatwo wytłumaczyć przypadkiem.'));}
  if(jest('testt')){const r=testT();L.push('⚖️ Test t: B − A = <b>'+r2(r.mb-r.ma)+'</b> h, p = <b>'+fmtP(r.p)+'</b> → '+(r.p<0.05?'istotna.':'nieistotna.'));}
  if(jest('jednaproba')){const r=jednaProba();L.push('🏷️ Obietnica '+MU0.toFixed(1)+' h: średnia A <b>'+r2(r.m)+'</b> h, p = <b>'+fmtP(r.p)+'</b> → '+(r.p<0.05?'odbiega od obietnicy.':'obietnica się broni.'));}
  if(jest('anova')){const r=anova();L.push('🏭 ANOVA (A, B, C): F = <b>'+r2(r.F)+'</b>, p = <b>'+fmtP(r.p)+'</b> → '+(r.p<0.05?'co najmniej jedna fabryka się różni.':'fabryki nie różnią się wyraźnie.'));}
  if(jest('przedzial')){const q=przedzial();L.push('📐 Średnia A z 95% pewnością: <b>'+r2(q.dol)+'–'+r2(q.gora)+'</b> h.');}
  if(jest('bootstrap')){const b=bootstrap();L.push('🔁 Bootstrap (bez wzoru): <b>'+r2(b.dol)+'–'+r2(b.gora)+'</b> h.');}
  if(jest('efekt')){const d=efekt();L.push('📦 Wielkość efektu: d = <b>'+r2(d)+'</b> ('+opisD(d)+').');}
  return '<div class="analiza"><h5>🔋 Próbka baterii</h5><ul>'+L.map(x=>'<li>'+x+'</li>').join('')+'</ul><div class="info">Podpowiedź: przesuń wartości B w dół, bliżej A — zobacz, kiedy p przekracza 0.05 i różnica przestaje być istotna.</div></div>'
    +(jest('anova')?svg(rzedy(['A','B','C']),'Twoja próbka: fabryki A, B i C, zielone kreski = średnie.'):svg(dwaRzedy(),'Twoja próbka: fabryka A i B, zielone kreski = średnie.'));}
function analizaZl(S){const L=[],jest=(...k)=>k.some(x=>S.has(x)),{pA,pB,lam}=zl();
  if(jest('dwumianowy')){const b=binom10();L.push('🎯 Konwersja A <b>'+pct(pA)+'</b>: w 10 wizytach 0 zakupów zdarzy się w <b>'+pct(b[0])+'</b> przypadków — pusta seria to jeszcze nie awaria.');}
  if(jest('poisson')){const v=Z.H.length>1?sd(Z.H)**2:0;L.push('⏱️ Zamówienia: średnio <b>'+r2(lam)+'</b>/h, wariancja <b>'+r2(v)+'</b> → '+(v>1.5*lam?'dużo większa od średniej — Poisson za słabo opisuje te dane.':v<0.5*lam?'dużo mniejsza od średniej — zamówienia są bardziej regularne niż w Poissonie.':'podobne, Poisson pasuje.'));}
  if(jest('chikw')){const c=chiDane();L.push('🧮 Chi-kwadrat: A <b>'+pct(pA)+'</b> vs B <b>'+pct(pB)+'</b>, p = <b>'+fmtP(c.p)+'</b> → '+(c.p<0.05?'wersja ma wpływ.':'może być przypadek.'));}
  if(jest('bayes')){L.push('🎲 Bayes: B lepsze z szansą <b>'+pct(bayesDane())+'</b>.');}
  return '<div class="analiza"><h5>🛒 Sklep A/B</h5><ul>'+L.map(x=>'<li>'+x+'</li>').join('')+'</ul><div class="info">Podpowiedź: zmień liczbę wizyt obu wersji (np. 200 → 400) i proporcjonalnie zakupy — zobacz, jak p spada, a szansa B rośnie.</div></div>'
    +(jest('chikw','bayes','dwumianowy')?svgH(tabelaAB(Z.wA,Z.zA,Z.wB,Z.zB),150,'Twoje dane: konwersja A i B.'):'');}
function analiza(){const K=kluczeW(),rob=new Set(K.filter(k=>!W[k].dane)),pr=new Set(K.filter(k=>W[k].dane==='probka')),zz=new Set(K.filter(k=>W[k].dane==='zliczenia'));
  return (rob.size?analizaRob(rob):'')+(pr.size?analizaPr(pr):'')+(zz.size?analizaZl(zz):'');}
function mini(){const K=new Set(kluczeW()),h=[];
  if(maRob()){if(['kowariancja','korelacja','scatter','pca','regresja','istotnosc'].some(k=>K.has(k))){const Q=kor();h.push('korelacja wzrost–waga: <b>'+r2(Q[0][1])+'</b>'+(K.has('istotnosc')?' (p <b>'+fmtP(istotnosc().p)+'</b>)':''));}
    else{const m=srednie();h.push('średni wzrost: <b>'+r2(m[0])+'</b>');}
    if(K.has('regresja')){const {a,b}=reg();h.push('waga ≈ <b>'+r2(a)+'</b>·wzrost + <b>'+r2(b)+'</b>');}}
  if(maPr()){const r=testT();h.push('bateria A <b>'+r2(r.ma)+'</b> h · B <b>'+r2(r.mb)+'</b> h'+(K.has('anova')?' · C <b>'+r2(mean(P.C))+'</b> h':'')+(['testt','hipoteza','efekt'].some(k=>K.has(k))?' · p <b>'+fmtP(r.p)+'</b>':''));}
  if(maZl()){const {pA,pB,lam}=zl();h.push('konwersja A <b>'+pct(pA)+'</b> · B <b>'+pct(pB)+'</b>'+(K.has('poisson')?' · <b>'+r2(lam)+'</b> zam./h':''));}
  return h.join(' · ');}

// ---------- ▶ URUCHOM W PYTHONIE (Pyodide) ----------
// Każdy krok to SAMODZIELNY program: X z belki 🧪 + kod kroków, z których korzysta (wymaga, przechodnio,
// w kolejności programu) + kod kroku. Świeża przestrzeń nazw przy każdym uruchomieniu. Wynik Pythona
// porównywany z tabelą liczoną w JS (test poprawności obu stron).
// Na stronie używa wspólnego pyodideReadyPromise; samodzielnie (prototyp) ładuje Pyodide z CDN.
const PYODIDE_CDN='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const PY_RUNNER=`
def _lc_uruchom(program, pokaz):
    import json, io, sys, base64, warnings
    import numpy as np
    out = {}
    try:
        if "matplotlib.pyplot" in sys.modules:
            sys.modules["matplotlib.pyplot"].close("all")
        if "plt." in program:
            import matplotlib
            matplotlib.use("AGG")
        ns = {}
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            exec(program, ns)
            wynik = eval(pokaz, ns) if pokaz.strip() else None
        if pokaz.strip():
            def fmt(v):
                if isinstance(v, tuple):
                    return "(" + ", ".join(fmt(x) for x in v) + ")"
                if isinstance(v, np.ndarray):
                    with np.printoptions(precision=2, suppress=True):
                        return repr(v)
                if isinstance(v, (float, np.floating)):
                    return repr(round(float(v), 2))
                return repr(v)
            out["repr"] = fmt(wynik)
            try:
                a = np.asarray(wynik, dtype=float).ravel()
                out["liczby"] = [float(x) if np.isfinite(x) else None for x in a]
            except Exception:
                out["liczby"] = None
        if "matplotlib.pyplot" in sys.modules:
            import matplotlib.pyplot as plt
            if plt.get_fignums():
                buf = io.BytesIO()
                plt.savefig(buf, format="png", dpi=100, facecolor="white", bbox_inches="tight")
                plt.close("all")
                out["png"] = base64.b64encode(buf.getvalue()).decode()
    except Exception as e:
        out = {"blad": type(e).__name__ + ": " + str(e)}
    return json.dumps(out)
`;
let _py=null;
function wczytajSkrypt(src){return new Promise((ok,zle)=>{const s=document.createElement('script');s.src=src;s.onload=ok;
  s.onerror=()=>zle(new Error('Nie udało się pobrać Pyodide — sprawdź połączenie z internetem.'));document.head.appendChild(s);});}
function pythonGotowy(){if(_py)return _py;
  _py=(async()=>{let p;
    if(typeof pyodideReadyPromise!=='undefined'){p=await pyodideReadyPromise;if(!p)throw new Error('Python strony się nie uruchomił — zobacz pasek statusu.');}
    else{if(!window.loadPyodide)await wczytajSkrypt(PYODIDE_CDN+'pyodide.js');p=await loadPyodide({indexURL:PYODIDE_CDN});await p.loadPackage('numpy');}
    await p.runPythonAsync(PY_RUNNER);return p;})();
  _py.catch(()=>{_py=null;});return _py;}
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function potrzebne(id){const z=new Set();(function go(x){(W[x].wymaga||[]).forEach(d=>{if(!z.has(d)){z.add(d);go(d);}});})(id);
  return [...z].sort((a,b)=>kol(SL[a])-kol(SL[b]));}
function fmtLiczba(v){return Number.isInteger(v)?String(v):String(Math.round(v*1e6)/1e6);}
const zestawy=kod=>['A','B','C'].filter(f=>new RegExp('\\b'+f+'\\b').test(kod));
// EN (runda 10): kod kroków po angielsku — komentarze z KOM_EN (cały komentarz), nazwy zmiennych z NAZWY_EN (jak _nazwy w nakładkach haseł)
const KOM_EN={"axis=0 = w dół, po robotach": "axis=0 = downward, across the robots", "var = variance (wariancja); ddof = delta degrees of freedom, 1 → dzielimy przez n-1": "var = variance; ddof = delta degrees of freedom, 1 → we divide by n-1", "std = standard deviation (odchylenie standardowe)": "std = standard deviation", "wycentrowane: od każdej cechy odjęta jej średnia": "centered: each feature has its mean subtracted", ".T = transpozycja": ".T = transpose", "= np.cov(X, rowvar=False); cov = covariance, rowvar=False → cechy są w KOLUMNACH": "= np.cov(X, rowvar=False); cov = covariance, rowvar=False → features are in COLUMNS", "np.outer(a, b) = tabliczka mnożenia: w komórce [i, j] stoi odchylenie_i × odchylenie_j (kształt jak kowariancja)": "np.outer(a, b) = a multiplication table: cell [i, j] holds std_i × std_j (same shape as the covariance)", "to samo gotową funkcją: np.corrcoef(X, rowvar=False)  (corrcoef = correlation coefficient, „współczynnik korelacji”)": "the same with a ready-made function: np.corrcoef(X, rowvar=False)  (corrcoef = correlation coefficient)", "= LinearRegression().coef_ (coef = coefficient, współczynnik)": "= LinearRegression().coef_ (coef = coefficient)", "linalg = linear algebra; eigh = wartości i wektory własne (eigen) macierzy symetrycznej": "linalg = linear algebra; eigh = eigenvalues and eigenvectors of a symmetric matrix", "największa wartość własna = najważniejszy kierunek": "the largest eigenvalue = the most important direction", "PC1 = ostatnia kolumna (eigh układa od najmniejszej)": "PC1 = the last column (eigh sorts from the smallest)", "jaki ułamek robotów leży w paśmie średnia ± 1 odchylenie": "what share of the robots lies within mean ± 1 standard deviation", "jeśli H₀ jest prawdziwa, podział na A i B jest przypadkowy — więc tasujemy etykiety": "if H₀ is true, the split into A and B is random — so we shuffle the labels", "rng = random number generator; 0 = ziarno (powtarzalność)": "rng = random number generator; 0 = seed (reproducibility)", "t = różnica średnich ÷ jak bardzo ta różnica „pływa” przez przypadek": "t = difference of means ÷ how much that difference “wobbles” by chance", "„pływanie” różnicy = pierwiastek z (rozrzut A / na + rozrzut B / nb)": "the “wobble” of the difference = square root of (spread A / na + spread B / nb)", "(podręcznikowy zapis z „odchyleniem wspólnym” daje przy równych grupach DOKŁADNIE to samo)": "(the textbook version with a “pooled standard deviation” gives EXACTLY the same for equal groups)", "= stats.ttest_ind(B, A); sf = survival function (1 − dystrybuanta)": "= stats.ttest_ind(B, A); sf = survival function (1 − CDF)", "błąd standardowy średniej": "standard error of the mean", "ppf = odwrotność dystrybuanty; 0.975 → po 2.5% odcięte z każdej strony": "ppf = inverse of the CDF; 0.975 → 2.5% cut off on each side", "choice ze zwracaniem: ten sam robot może zostać wylosowany kilka razy": "choice with replacement: the same robot can be drawn several times", "typowy rozrzut obu grup razem = pierwiastek ze średniej ich wariancji (przy równych grupach)": "typical spread of both groups together = square root of the mean of their variances (for equal groups)", "d = o ile „typowych rozrzutów” różnią się średnie": "d = by how many “typical spreads” the means differ", "obiecane przez producenta (h)": "promised by the manufacturer (h)", "= stats.ttest_1samp(A, mu0)": "= stats.ttest_1samp(A, mu0)", "rozrzut MIĘDZY średnimi grup (ważony liczebnością)": "spread BETWEEN the group means (weighted by group size)", "rozrzut WEWNĄTRZ grup": "spread WITHIN the groups", "= stats.f_oneway(A, B, C); f = rozkład F": "= stats.f_oneway(A, B, C); f = the F distribution", "wzrost, waga": "height, weight", "max(…, 1e-12) chroni przed dzieleniem przez 0, gdy r = ±1": "max(…, 1e-12) protects against division by 0 when r = ±1", "= stats.pearsonr(x, y); sf = survival function (1 − dystrybuanta)": "= stats.pearsonr(x, y); sf = survival function (1 − CDF)", "konwersja wersji A (ułamek wizyt zakończonych zakupem)": "conversion of version A (share of visits ending in a purchase)", "0, 1, …, 10 zakupów": "0, 1, …, 10 purchases", "pmf = probability mass function — szansa na DOKŁADNIE k sukcesów w n próbach": "pmf = probability mass function — the probability of EXACTLY k successes in n trials", "λ (lambda) = średnio zamówień na godzinę": "λ (lambda) = average orders per hour", "0, 1, …, 10 zamówień": "0, 1, …, 10 orders", "O = observed (zaobserwowane): wiersze A, B; kolumny: kupił, nie kupił": "O = observed: rows A, B; columns: bought, did not buy", "E = expected (oczekiwane), gdyby wersja NIE miała wpływu: suma wiersza × suma kolumny ÷ wszystko": "E = expected, if the version had NO effect: row total × column total ÷ grand total", "= stats.chi2_contingency(O, correction=False); df = (2 − 1) · (2 − 1) = 1": "= stats.chi2_contingency(O, correction=False); df = (2 − 1) · (2 − 1) = 1", "Beta(1 + zakupy, 1 + porażki): co wiemy o konwersji; „1 +” = start bez żadnej wiedzy": "Beta(1 + purchases, 1 + failures): what we know about the conversion; “1 +” = start with no knowledge", "wersja A, B strony — dane z belki 🧪": "page version A, B — data from the 🧪 bar", "ile wizyt zakończyło się zakupem": "how many visits ended in a purchase", "zamówienia w kolejnych godzinach": "orders in consecutive hours", "4 roboty × (wzrost, waga, szerokość) — dane z belki 🧪": "4 robots × (height, weight, width) — data from the 🧪 bar"};
const NAZWY_EN={"srednie": "means", "wariancja": "variance", "odchylenie": "std_dev", "kowariancja": "covariance", "korelacja": "correlation", "nachylenie": "slope", "wyraz_wolny": "intercept", "wartosci": "eigvals", "wektory": "eigvecs", "srednia": "avg", "odch": "sd", "w_pasmie": "in_band", "razem": "combined", "roznica": "diff", "proby": "samples", "na": "n_a", "nb": "n_b", "blad_roznicy": "diff_error", "blad": "se", "t_kryt": "t_crit", "dol": "low", "gora": "high", "odch_wsp": "pooled_sd", "grupy": "groups", "wszystko": "all_values", "miedzy": "between", "wewnatrz": "within", "zakupy": "purchases", "wizyty": "visits", "szanse": "probs", "godziny": "hours", "szansa_B_lepsze": "prob_B_better"};
const _EN=()=>!!(window.JEZYK&&window.JEZYK.en);
function kodEN(s){if(!_EN()||!s)return s;
  s=s.split('\n').map(l=>{const i=l.indexOf('#');if(i<0)return l;const k=l.slice(i+1).trim();let e=KOM_EN[k];
    if(e===undefined&&k.indexOf('z kroku: ')===0)e='from step: '+_T(k.slice(9));
    if(e===undefined){const m=/^fabryka ([ABC])( — czas pracy baterii \(h\), dane z belki 🧪)?$/.exec(k);if(m)e='factory '+m[1]+(m[2]?' — battery life (h), data from the 🧪 bar':'');}
    return e===undefined?l:l.slice(0,i+1)+' '+e;}).join('\n');
  return window.JEZYK.nazwyWKodzie(s,NAZWY_EN,'kod');}
function program(id){const w=W[id],deps=potrzebne(id);
  const caly=deps.map(d=>W[d].kod).concat([w.kod]).join('\n');
  const glowa=['import numpy as np'].concat(/plt\./.test(caly)?['import matplotlib.pyplot as plt']:[]).concat(/stats\./.test(caly)?['from scipy import stats']:[]);
  const wiersz=r=>'['+r.map(fmtLiczba).join(', ')+']';
  const wierszP=r=>'['+r.map(v=>Number.isInteger(v)?v.toFixed(1):fmtLiczba(v)).join(', ')+']';
  const uz=zestawy(caly);
  const dane=w.dane==='probka'
    ?uz.map(f=>f+' = np.array('+wierszP(P[f])+')   # fabryka '+f+(f===uz[0]?' — czas pracy baterii (h), dane z belki 🧪':'')).join('\n')
    :w.dane==='zliczenia'
    ?[/\bwizyty\b/.test(caly)?'wizyty = np.array(['+Z.wA+', '+Z.wB+'])   # wersja A, B strony — dane z belki 🧪':'',/\bzakupy\b/.test(caly)?'zakupy = np.array(['+Z.zA+', '+Z.zB+'])   # ile wizyt zakończyło się zakupem':'',
      /\bgodziny\b/.test(caly)?'godziny = np.array(['+Z.H.join(', ')+'])   # zamówienia w kolejnych godzinach':''].filter(Boolean).join('\n')
    :'X = np.array([' + X.map(wiersz).join(',\n              ') + '])   # 4 roboty × (wzrost, waga, szerokość) — dane z belki 🧪';
  const przygot=[glowa.join('\n'),dane].concat(deps.map(d=>'# z kroku: '+W[d].t+'\n'+W[d].kod)).join('\n\n');
  return {przygot:kodEN(przygot),deps,wlasny:kodEN(w.kod+(w.pokaz?'\n'+w.pokaz:'')),exec:kodEN(przygot+'\n\n'+w.kod),pokaz:kodEN(w.pokaz||'')};}
const kluczDanych=()=>JSON.stringify([X,P,Z]);
const wynPy={}; const otwartePrzyg=new Set();
function togglePrzyg(id){otwartePrzyg.has(id)?otwartePrzyg.delete(id):otwartePrzyg.add(id);rysuj();}
function porownaj(id,liczby){const w=W[id];if(!w.spr)return null;
  const js=w.spr().flat(),tol=w.tol||1e-6;
  if(!liczby)return {ok:false,t:'Python zwrócił coś, czego nie da się porównać z tabelą.'};
  if(liczby.some(v=>v===null))return {ok:false,t:'Python zwrócił nan/inf — dzielenie przez 0 (np. cecha, która się nie zmienia). Tabela w JS pokazuje wtedy 0.'};
  if(liczby.length!==js.length)return {ok:false,t:'Inny kształt wyniku: Python '+liczby.length+' liczb, tabela '+js.length+'.'};
  const zgodne=s=>liczby.every((v,i)=>Math.abs(v-s*js[i])<=tol*Math.max(1,Math.abs(js[i])));
  if(zgodne(1))return {ok:true,t:w.losowe?'✔ Python dał prawie to samo, co tabela powyżej (losowanie — drobne różnice są normalne).':'✔ Python policzył to samo, co tabela powyżej.'};
  if(w.znak&&zgodne(-1))return {ok:true,t:'✔ Python policzył to samo, co tabela powyżej (strzałka w przeciwną stronę — to ten sam kierunek).'};
  const i=liczby.findIndex((v,k)=>Math.abs(v-js[k])>tol*Math.max(1,Math.abs(js[k])));
  return {ok:false,t:'✘ Różnica z tabelą: pozycja '+(i+1)+' — Python '+r2(liczby[i])+', tabela '+r2(js[i])+'.'};}
async function uruchom(id){const pr=program(id),klucz=kluczDanych();otwarteKody.add(id);
  wynPy[id]={stan:'trwa',klucz,t:_py?'Liczę…':'Ładuję Pythona — za pierwszym razem trwa to kilkanaście sekund…'};rysuj();
  try{const p=await pythonGotowy();if(/plt\./.test(pr.exec))await p.loadPackage('matplotlib');if(/stats\./.test(pr.exec))await p.loadPackage('scipy');
    wynPy[id].t='Liczę…';rysuj();
    p.globals.set('_lc_prog',pr.exec);p.globals.set('_lc_pokaz',pr.pokaz);
    const o=JSON.parse(await p.runPythonAsync('_lc_uruchom(_lc_prog, _lc_pokaz)'));
    if(o.blad){wynPy[id]={stan:'blad',klucz,t:o.blad};}
    else wynPy[id]={stan:'ok',klucz,repr:o.repr,png:o.png,por:o.repr!=null?porownaj(id,o.liczby):null};
  }catch(e){wynPy[id]={stan:'blad',klucz,t:(e&&e.message)||String(e)};}
  rysuj();}
async function uruchomWszystko(){for(const gid of lancuch.slice())if(ZSL[gid])await uruchom(ZSL[gid]);}
function kopiuj(id,btn){const pr=program(id),t=pr.przygot+'\n\n'+pr.wlasny;
  const pokaz=()=>{const s=btn.textContent;btn.textContent='✔ Skopiowane';setTimeout(()=>btn.textContent=s,1400);};
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(pokaz);
  else{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();pokaz();}}
function blokPy(id){const w=W[id],pr=program(id),r=wynPy[id];
  const ile=pr.deps.length,opis=(w.dane==='probka'?'dane '+zestawy(potrzebne(id).map(d=>W[d].kod).concat([w.kod]).join('\n')).join(', '):w.dane==='zliczenia'?'dane: '+['wizyty','zakupy','godziny'].filter(n=>new RegExp('\\b'+n+'\\b').test(w.kod)).map(n=>_EN()?NAZWY_EN[n]:n).join(', '):'dane X')+(ile?' + '+pr.deps.map(d=>_T(W[d].t).toLowerCase()).join(', '):'');
  let h='<div class="py">'
   +'<button class="rozwin py-przyg-t" onclick="LC.togglePrzyg(\''+id+'\')">'+(otwartePrzyg.has(id)?'▾':'▸')+' Przygotowanie ('+esc(opis)+')</button>'
   +(otwartePrzyg.has(id)?'<pre class="przyg">'+esc(pr.przygot)+'</pre>':'')
   +'<pre>'+esc(pr.wlasny)+'</pre>'+w.wynik()
   +'<div class="py-akcje"><button class="btn" onclick="LC.uruchom(\''+id+'\')"'+(r&&r.stan==='trwa'?' disabled':'')+'>▶ Uruchom w Pythonie</button>'
   +'<button class="btn jasny" onclick="LC.kopiuj(\''+id+'\',this)" title="przygotowanie + kod kroku — do wklejenia w Jupyter">⧉ Kopiuj całość</button></div>';
  if(r){const stary=r.stan!=='trwa'&&r.klucz!==kluczDanych();
    h+='<div class="py-wyj'+(stary?' stary':'')+'">'+(stary?'<div class="py-info">Dane na belce 🧪 się zmieniły — uruchom ponownie.</div>':'');
    if(r.stan==='trwa')h+='<div class="py-info">'+esc(r.t)+'</div>';
    else if(r.stan==='blad')h+='<div class="py-zle">✘ '+esc(r.t)+'</div>';
    else{if(r.repr!=null)h+='<div class="py-info">Wynik z Pythona:</div><pre class="wyj">'+esc(r.repr)+'</pre>';
      if(r.png)h+='<img alt="wykres z Pythona" src="data:image/png;base64,'+r.png+'">';
      if(r.por)h+='<div class="'+(r.por.ok?'py-ok':'py-zle')+'">'+esc(r.por.t)+'</div>';}
    h+='</div>';}
  return h+'</div>';}

// ---------- łańcuch: węzły = pojęcia grafu (graf.js); 10 z nich ma „dane” (W) liczone na robotach ----------
const SL={srednia:'pojecie-srednia',wariancja:'pojecie-wariancja',odchylenie:'pojecie-odchylenie-standardowe',
  transpozycja:'pojecie-transpozycja',kowariancja:'pojecie-kowariancja',standaryzacja:'pojecie-standaryzacja',
  regresja:'pojecie-regresja',korelacja:'pojecie-korelacja',scatter:'pojecie-wykres-rozrzutu',pca:'pojecie-redukcja-wymiarow',
  normalny:'pojecie-rozklad-normalny',hipoteza:'pojecie-hipoteza-zerowa',testt:'pojecie-test-t',przedzial:'pojecie-przedzial-ufnosci',
  bootstrap:'pojecie-bootstrap',efekt:'pojecie-wielkosc-efektu',istotnosc:'pojecie-istotnosc-korelacji',
  jednaproba:'pojecie-test-t-jednej-proby',anova:'pojecie-anova',
  dwumianowy:'pojecie-rozklad-dwumianowy',poisson:'pojecie-rozklad-poissona',chikw:'pojecie-test-chi-kwadrat',bayes:'pojecie-bayes-ab'};
const ZSL={};Object.keys(SL).forEach(k=>ZSL[SL[k]]=k);
// Kolejność „programu nauki” — rozstrzyga remisy sortowania topologicznego (jedna cecha → dwie cechy → zastosowania).
const PROGRAM=['pojecie-wektor','pojecie-macierz','pojecie-transpozycja','pojecie-mnozenie-macierzy','normy-i-odleglosci',
  'pojecie-srednia','pojecie-mediana','pojecie-percentyl','pojecie-histogram','pojecie-wariancja','pojecie-odchylenie-standardowe','pojecie-standaryzacja',
  'pojecie-normalizacja','pojecie-srednia-ruchoma','pojecie-boxplot','pojecie-outlier',
  'pojecie-kowariancja','pojecie-korelacja','pojecie-korelacja-rangowa','pojecie-wykres-rozrzutu','pojecie-mapa-ciepla','pojecie-regresja','pojecie-redukcja-wymiarow','pojecie-klasteryzacja',
  'pojecie-prawdopodobienstwo','pojecie-rozklad-dwumianowy','pojecie-rozklad-poissona','pojecie-rozklad-normalny','pojecie-skosnosc-kurtoza','pojecie-clt','pojecie-hipoteza-zerowa','pojecie-istotnosc-korelacji','pojecie-test-t-jednej-proby',
  'pojecie-bootstrap','pojecie-przedzial-ufnosci','pojecie-test-t','pojecie-anova','pojecie-test-chi-kwadrat','pojecie-wielkosc-efektu','pojecie-test-ks','pojecie-bayes-ab',
  'pojecie-knn','pojecie-regularyzacja','pojecie-spadek-gradientu','pojecie-bias-wariancja','pojecie-siec-neuronowa'];
const kol=gid=>{const i=PROGRAM.indexOf(gid);return i<0?999:i;};
const G=()=>window.GRAF||{KRAWEDZIE:[],NARZEDZIA:{},BRAKI:{}};
let _gr=null;
function graf(){if(_gr)return _gr;const g=G(),DO={},SKAD={};
  g.KRAWEDZIE.forEach(([a,b,w])=>{(DO[a]=DO[a]||[]).push([b,w]);(SKAD[b]=SKAD[b]||[]).push([a,w]);});
  const r={DO,SKAD};if(g.KRAWEDZIE.length)_gr=r;return r;}
const bog=gid=>W[ZSL[gid]]||null;
const gora=gid=>graf().SKAD[gid]||[];
const dol=gid=>graf().DO[gid]||[];
const braki=gid=>G().BRAKI[gid]||[];
const wGrafie=gid=>!!(graf().DO[gid]||graf().SKAD[gid]);
function komorka(gid){const L=(typeof CELLS!=='undefined')?CELLS:[];return L.find(x=>x.id===gid&&x.type==='koncept')||L.find(x=>x.id===gid);}
function tyt(gid){const w=bog(gid);if(w)return _T(w.t);const c=komorka(gid);return _T((c&&(c.title||c.nazwa))||gid);}
const _laduje={};
async function zapewnijTresc(gid){const c=komorka(gid);if(bog(gid)||!c||c.intro||_laduje[gid])return;_laduje[gid]=1;
  try{if(window.LOADER&&LOADER.wczytajTab)await LOADER.wczytajTab(c.tab);if(typeof wtopPelneKomorki==='function')wtopPelneKomorki();}catch(e){}
  _laduje[gid]=2;rysuj();}
const _przodkowie={};
function przodkowie(gid){if(_przodkowie[gid])return _przodkowie[gid];const z=new Set();_przodkowie[gid]=z;
  gora(gid).forEach(([g])=>{z.add(g);przodkowie(g).forEach(x=>z.add(x));});return z;}
// Sortowanie topologiczne: pojęcie stoi zawsze PO wszystkim, z czego korzysta (także pośrednio);
// spośród gotowych do wstawienia wybieramy to, które jest wcześniej w programie.
function uloz(){const zostalo=lancuch.slice(),wynik=[];
  while(zostalo.length){const gotowe=zostalo.filter(a=>!zostalo.some(b=>b!==a&&przodkowie(a).has(b)));
    gotowe.sort((a,b)=>kol(a)-kol(b));const x=gotowe[0];wynik.push(x);zostalo.splice(zostalo.indexOf(x),1);}
  lancuch=wynik;}
const otwarteGrupy=new Set();
function toggleGrupa(k){otwarteGrupy.has(k)?otwarteGrupy.delete(k):otwarteGrupy.add(k);rysuj();}
const q=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;');
function chip(gid,kier,why){return '<button class="chip '+kier+(lancuch.includes(gid)?' jest':'')+'" title="'+q(why||'')+'" onclick="LC.dodaj(\''+gid+'\')">'+tyt(gid)+'</button>';}
// Brak, który auto-autor już dopisał → zamiast „➕ brak” link do nowego wpisu.
// Dopasowanie: pole `fraza` wpisu (zgłoszenie z chipa) albo nazwa = początek zgłoszenia (przed „ — ” / „ (”).
const nrm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[„”"'`]/g,'').replace(/\s+/g,' ').trim();
function dopisany(b){const I=window.INDEKS_WYSZUKIWARKI||[],nb=nrm(b),klucz=nrm(String(b).split(/ — | \(/)[0]);
  return I.find(w=>w.fraza&&nrm(w.fraza)===nb)||I.find(w=>/^metoda-auto-/.test(w.id)&&klucz.length>=4&&nrm(w.tytul)===klucz)||null;}
function chipBrak(b,gid){const d=dopisany(b);
  if(d)return '<button class="chip dopisany" title="dopisane przez auto-autora" onclick="LC.wpisTab(\''+d.id+'\',\''+d.tab+'\')">📥 dopisane: '+esc(d.tytul)+'</button>';
  return '<button class="chip brak" onclick="LC.brak(this.dataset.f,this.dataset.g)" data-f="'+q(b)+'" data-g="'+q(gid||'')+'">➕ '+b+(window.DLA_INNYCH?(window.JEZYK&&JEZYK.en?' (missing — suggest it)':' (brak — zaproponuj dodanie)'):' (brak — dodaj przez auto-autora)')+'</button>';}
function toggleBelka(){const b=document.getElementById('lc-belka');b.classList.toggle('zw');document.getElementById('lc-belka-chev').textContent=b.classList.contains('zw')?'▸':'▾';}
function rozwinBelke(){const b=document.getElementById('lc-belka');b.classList.remove('zw');document.getElementById('lc-belka-chev').textContent='▾';const i=b.querySelector('input');if(i)i.focus();}
function otworzPanel(gid){lancuch=[gid];document.getElementById('lc-panel').classList.add('on');rysuj();zapewnijTresc(gid);}
function zamknij(){document.getElementById('lc-panel').classList.remove('on');}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const p=document.getElementById('lc-panel');if(p&&p.classList.contains('on'))zamknij();}});
function dodaj(gid){if(lancuch.includes(gid))return;lancuch.push(gid);uloz();rysuj(gid);zapewnijTresc(gid);}
function usun(gid){lancuch=lancuch.filter(x=>x!==gid);if(!lancuch.length)zamknij();else rysuj();}
function toggleKod(id){otwarteKody.has(id)?otwarteKody.delete(id):otwarteKody.add(id);rysuj();}
function zwinWszystko(){otwarteKody.clear();otwarteWykresy.clear();otwarteCJ.clear();rysuj();}
function linki(gid){let h='';
  if(bog(gid))h+=' <button class="lc-link" onclick="LC.slownik(\''+gid+'\')" title="pełna definicja (Słownik)">📖 Słownik</button>';
  (G().NARZEDZIA[gid]||[]).forEach(([nid,et])=>{h+=' <button class="lc-link" onclick="LC.wpis(\''+nid+'\')" title="w kodzie (Leksykon)">🧰 '+et+'</button>';});
  return h;}
function trescWezla(gid){const w=bog(gid),k=ZSL[gid];
  if(w)return '<p class="regula">'+w.reg+'</p><div class="tuzasz">'+w.tu()+'</div>'
     +'<button class="rozwin" onclick="LC.toggleKod(\''+k+'\')">'+(otwarteKody.has(k)?'▾':'▸')+' Zobacz w kodzie (na tych danych)</button>'
     +'<div class="kod'+(otwarteKody.has(k)?' on':'')+'">'+(otwarteKody.has(k)?blokPy(k):'')+'</div>'
     +(WYK[k]?' <button class="rozwin" onclick="LC.toggleWyk(\''+k+'\')">'+(otwarteWykresy.has(k)?'▾':'▸')+' Pokaż wykres</button><div class="kod'+(otwarteWykresy.has(k)?' on':'')+'">'+(otwarteWykresy.has(k)?WYK[k]():'')+'</div>':'')+cjBlok(gid);
  const c=komorka(gid);
  if(c&&c.intro)return '<div class="definicja">'+c.intro+'</div>'+cjBlok(gid);
  return '<div class="info">'+(_laduje[gid]===2?'Brak definicji w Słowniku.':'Ładowanie definicji…')+'</div>';}
function nawigWezla(gid){const w=bog(gid),grupy=(w&&w.grupy)||null;
  const wGrupach=new Set(grupy?grupy.flatMap(g=>g.ids):[]);
  let h='<div class="nawig">'+gora(gid).map(([g,why])=>chip(g,'gora',why)).join('')
    +dol(gid).filter(([d])=>!wGrupach.has(d)).map(([d,why])=>chip(d,'dol',why)).join('')
    +(grupy?'':braki(gid).map(b=>chipBrak(b,gid)).join(''))+'</div>';
  if(grupy)h+='<div style="margin-top:6px"><div class="info">⬇ Do czego prowadzi — wybierz cel:</div>'+grupy.map((gr,gi)=>{const kk=gid+'#'+gi,ile=gr.ids.length+(gr.braki||[]).length;
      const why=d=>(dol(gid).find(x=>x[0]===d)||[])[1];
      return '<div class="grupa'+(otwarteGrupy.has(kk)?' on':'')+'"><button class="grupa-g" onclick="LC.toggleGrupa(\''+kk+'\')">'+(otwarteGrupy.has(kk)?'▾':'▸')+' '+gr.g+' <span class="ile">'+ile+'</span></button>'
        +'<div class="grupa-c">'+gr.ids.map(d=>chip(d,'dol',why(d))).join('')+(gr.braki||[]).map(b=>chipBrak(b,gid)).join('')+'</div></div>';}).join('')+'</div>';
  return h;}
function rysuj(nowy){
  const panel=document.getElementById('lc-panel');
  panel.classList.toggle('bez-danych',!lancuch.some(bog));panel.classList.toggle('ma-rob',maRob());panel.classList.toggle('ma-pr',maPr());panel.classList.toggle('ma-zl',maZl());panel.classList.toggle('ma-godz',kluczeW().includes('poisson'));panel.classList.toggle('ma-wiz',kluczeW().some(k=>['dwumianowy','chikw','bayes'].includes(k)));panel.classList.toggle('ma-anova',kluczeW().includes('anova'));
  const idn=document.getElementById('lc-info-dane');if(idn)idn.innerHTML='Liczone na: '+[maRob()?'<b>4 robotach</b> (wzrost, waga, szerokość)':'',maPr()?'<b>próbce baterii</b> (po 8 robotów z fabryk '+(kluczeW().includes('anova')?'A, B i C':'A i B')+')':'',maZl()?'<b>sklepie A/B</b> (wizyty i zakupy dwóch wersji strony'+(kluczeW().includes('poisson')?', zamówienia w '+Z.H.length+' godzinach':'')+')':''].filter(Boolean).join(' oraz ')+' — <a href="#" onclick="LC.rozwinBelke();return false;">✎ zmień dane na belce 🧪 na dole</a>';
  document.getElementById('lc-sciezka').textContent=lancuch.map(tyt).join('  →  ');
  let h='';
  lancuch.forEach((gid,idx)=>{
    if(idx>0){const rodzice=gora(gid).map(x=>x[0]).filter(g=>lancuch.indexOf(g)>-1&&lancuch.indexOf(g)<idx);
      const dzieci=lancuch.filter((x,k)=>k>idx&&gora(x).some(([g])=>g===gid));
      h+='<div class="strzalka">'+(rodzice.length?'▼ korzysta z: '+rodzice.map(tyt).join(', ')
        :'↔ niezależne od powyższego'+(dzieci.length?' — potrzebne dla: '+dzieci.map(tyt).join(', '):''))+'</div>';}
    h+='<div class="wezel'+(lancuch.length===1?' start':'')+'" id="w-'+gid+'">'
     +'<div class="wezel-g"><h3>'+tyt(gid)+'</h3>'+linki(gid)+'<button class="x" title="usuń z łańcucha" onclick="LC.usun(\''+gid+'\')">✕</button></div>'
     +'<div class="wezel-c">'+trescWezla(gid)+nawigWezla(gid)+'</div></div>';});
  document.getElementById('lc-lancuch').innerHTML=h;
  if(lancuch.some(bog)){const ab=document.getElementById('lc-analiza-box');if(ab)ab.innerHTML=analiza();
    const bm=document.getElementById('lc-belka-mini');if(bm)bm.innerHTML=mini();}
  if(nowy){const el=document.getElementById('w-'+nowy);if(el)el.scrollIntoView({behavior:'smooth',block:'center'});}
}
// ---------- wspólne dane ----------
function edytor(){
  let h='<tr><th class="l">robot</th>'+C.map(c=>'<th>'+c+'</th>').join('')+'</tr>';
  X.forEach((r,i)=>h+='<tr><td class="l">'+R[i]+'</td>'+r.map((v,j)=>'<td><input type="number" value="'+v+'" data-i="'+i+'" data-j="'+j+'"></td>').join('')+'</tr>');
  const t=document.getElementById('lc-edit');t.innerHTML=h;
  t.querySelectorAll('input').forEach(inp=>inp.addEventListener('input',e=>{X[+e.target.dataset.i][+e.target.dataset.j]=parseFloat(e.target.value)||0;rysuj();}));
  let g='';['A','B','C'].forEach(f=>{g+='<tr'+(f==='C'?' class="wiersz-c"':'')+'><td class="l">fabryka '+f+'</td>'+P[f].map((v,j)=>'<td><input type="number" step="0.1" value="'+v+'" data-f="'+f+'" data-j="'+j+'"></td>').join('')+'</tr>';});
  const tp=document.getElementById('lc-edit-pr');tp.innerHTML=g;
  tp.querySelectorAll('input').forEach(inp=>inp.addEventListener('input',e=>{const v=parseFloat(e.target.value);if(!isNaN(v)){P[e.target.dataset.f][+e.target.dataset.j]=v;rysuj();}}));
  const tz=document.getElementById('lc-edit-zl');
  tz.innerHTML='<tr><th class="l"></th><th>wizyty</th><th>zakupy</th></tr>'+['A','B'].map(f=>'<tr><td class="l">wersja '+f+'</td><td><input type="number" min="1" step="1" value="'+Z['w'+f]+'" data-k="w'+f+'"></td><td><input type="number" min="0" step="1" value="'+Z['z'+f]+'" data-k="z'+f+'"></td></tr>').join('')
    +'<tr class="wiersz-h"><td class="l" colspan="3">zamówienia w kolejnych godzinach</td></tr><tr class="wiersz-h"><td colspan="3" class="godz">'+Z.H.map((v,j)=>'<input type="number" min="0" step="1" value="'+v+'" data-h="'+j+'">').join('')+'</td></tr>';
  tz.querySelectorAll('input').forEach(inp=>inp.addEventListener('input',e=>{const v=Math.round(parseFloat(e.target.value));if(isNaN(v)||v<0)return;
    if(e.target.dataset.h!=null)Z.H[+e.target.dataset.h]=v;else{Z[e.target.dataset.k]=v;}
    Z.wA=Math.max(1,Z.wA);Z.wB=Math.max(1,Z.wB);Z.zA=Math.min(Z.zA,Z.wA);Z.zB=Math.min(Z.zB,Z.wB);rysuj();}));}
function zepsuj(){X[1][1]+=Math.round(Math.random()*40-20);X[2][2]+=Math.round(Math.random()*16-8);edytor();rysuj();}
function reset(){X=BAZA.map(r=>r.slice());edytor();rysuj();}
function zepsujP(){P.B=P.B.map(v=>Math.round((v+Math.random()*0.8-0.4)*10)/10);edytor();rysuj();}
function zepsujZ(){Z.zB=Math.max(0,Math.min(Z.wB,Z.zB+Math.round(Math.random()*16-8)));Z.H=Z.H.map(v=>Math.max(0,v+Math.round(Math.random()*4-2)));edytor();rysuj();}
function resetZ(){Z={wA:BAZA_Z.wA,zA:BAZA_Z.zA,wB:BAZA_Z.wB,zB:BAZA_Z.zB,H:BAZA_Z.H.slice()};edytor();rysuj();}
function resetP(){P={A:BAZA_P.A.slice(),B:BAZA_P.B.slice(),C:BAZA_P.C.slice()};edytor();rysuj();}

// ---------- integracja ze stroną ----------
let zbudowany=false;
function zbuduj(){if(zbudowany)return;const d=document.createElement('div');d.innerHTML=PANEL_HTML;document.body.appendChild(d.firstElementChild);zbudowany=true;edytor();}
const PANEL_HTML='<div id="lc-panel">'
 +'<div class="pasek"><button class="btn rust" onclick="LC.zamknij()">← Wróć</button>'
 +'<button class="btn jasny" onclick="document.getElementById(\'lc-panel\').classList.toggle(\'szeroki\')">⇔ Poszerz / zwęź</button>'
 +'<button class="btn jasny" onclick="LC.zwinWszystko()">Zwiń kod we wszystkich</button>'
 +'<button class="btn tylko-dane" onclick="LC.uruchomWszystko()">▶ Uruchom cały łańcuch</button>'
 +'<span class="info">Łańcuch: <span id="lc-sciezka"></span></span></div>'
 +'<details class="lc-legenda"><summary>Legenda ikon</summary><div>'
 +'<span><b>⬆</b> skąd się bierze (pojęcie wcześniej)</span><span><b>⬇</b> do czego prowadzi</span><span><b>📖</b> pełna definicja (Słownik)</span>'
 +'<span><b>🧰</b> w kodzie (Leksykon): sama nazwa = gotowa funkcja; ręcznie / wariant / obok / uwaga</span><span><b>⟳</b> podobne / różnica</span>'
 +'<span><b>➕</b> '+(window.DLA_INNYCH?(window.JEZYK&&JEZYK.en?'missing from the compendium — click to suggest it':'brak w kompendium — kliknij, aby zaproponować dodanie'):'brak w kompendium — dodaj przez auto-autora')+'</span><span><span class="chip jest lg">wyblakły</span> już jest w łańcuchu</span>'
 +'<span><b>▸ Co jeśli?</b> suwaki na kopii danych; <b style="color:#a8442f">czerwony</b> = tylko próg decyzji</span></div></details>'
 +'<div class="info-dane" id="lc-info-dane"></div>'
 +'<div class="lancuch" id="lc-lancuch"></div>'
 +'<div class="dane" id="piask"><h4>Auto-analiza Twoich danych</h4>'
 +'<div class="info">Dane zmieniasz na przypiętej belce 🧪 na dole panelu — wszystko powyżej przelicza się od razu. Wnioski dotyczą tylko pojęć, które są w łańcuchu.</div>'
 +'<div id="lc-analiza-box"></div></div>'
 +'<div class="belka" id="lc-belka"><div class="belka-g">'
 +'<button class="belka-t" onclick="LC.toggleBelka()"><span id="lc-belka-chev">▾</span> 🧪 Dane łańcucha</button>'
 +'<span class="belka-mini" id="lc-belka-mini"></span></div>'
 +'<div class="belka-c">'
 +'<div class="blok-rob"><div class="info">🤖 4 roboty</div><table id="lc-edit"></table>'
 +'<div><button class="btn rust" onclick="LC.zepsuj()">🎲 Zepsuj (szum)</button> <button class="btn jasny" onclick="LC.reset()">↺ Przywróć</button></div></div>'
 +'<div class="blok-pr"><div class="info">🔋 Czas pracy baterii (h)</div><table id="lc-edit-pr"></table>'
 +'<div><button class="btn rust" onclick="LC.zepsujP()">🎲 Zepsuj B (szum)</button> <button class="btn jasny" onclick="LC.resetP()">↺ Przywróć</button></div></div>'
 +'<div class="blok-zl"><div class="info">🛒 Sklep: dwie wersje strony (A/B)<span class="tylko-godz"> · zamówienia na godzinę</span></div><table id="lc-edit-zl"></table>'
 +'<div><button class="btn rust" onclick="LC.zepsujZ()">🎲 Zepsuj (szum)</button> <button class="btn jasny" onclick="LC.resetZ()">↺ Przywróć</button></div></div>'
 +'</div></div></div>';
window.LC={
  ma:gid=>!!bog(gid)||wGrafie(gid),
  maDane:gid=>!!bog(gid),
  otworz:gid=>{if(!(bog(gid)||wGrafie(gid)))return;zbuduj();otworzPanel(gid);},
  dodaj,usun,toggleGrupa,toggleKod,toggleWyk,zamknij,zwinWszystko,zepsuj,reset,zepsujP,resetP,zepsujZ,resetZ,toggleBelka,rozwinBelke,
  uruchom,uruchomWszystko,kopiuj,togglePrzyg,cj:cjZmien,cjReset,toggleCJ,_program:program,_spr:id=>W[id].spr?W[id].spr().flat():null,_wezly:()=>Object.keys(W),_t:{fKryt,ksP,ksKryt,tKrytDf,Phi,rKryt,kopia,anovaG},
  _uloz:l=>{lancuch=l.slice();uloz();return lancuch.slice();},
  slownik:gid=>{if(window.Nakladka)Nakladka.otworz(gid);},
  wpis:nid=>{if(window.Nakladka)Nakladka.otworz(nid);},
  wpisTab:(nid,tab)=>{if(window.Nakladka)Nakladka.otworz(nid,tab);},
  brak:(f,g)=>{zamknij();if(window.DLA_INNYCH){if(window.OpiniaKompendium)OpiniaKompendium.otworz(window.JEZYK&&JEZYK.en?'Missing entry: '+f:'Brakuje hasła: '+f);return;}if(window.otworzAutoautora)otworzAutoautora(f,g?{rodzic:g,rodzicTytul:tyt(g)}:null);}
};
})();
