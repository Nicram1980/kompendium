// ŻYWE WZORY — rejestr haseł (15.10). Silnik: js/zywe-wzory.js (tam opis formatu i MODELE z obliczeniami/rysunkami).
// Klucz = id wpisu (metoda/koncept); `takze` = inne wpisy, które pokazują ten sam żywy wzór.
// Plik celowo w js/, nie w data/: generuj_manifest.py traktuje każdy data/*.js jako plik z komórkami CELLS.
//
// Spec (wszystko poza `model` opcjonalne):
//   model        — nazwa w ZyweWzory.MODELE (liczy w, rysuje)
//   zajawka      — tekst w nagłówku rozwijanym „🔬 Żywy wzór — …”
//   lead, podpis, obraz_tytul, obraz_opis — teksty przy rysunku
//   przewidz     — {pytanie, opcje:[…], poprawna: indeks, ustaw:{stan}, wyjasnienie: szablon}
//   kontrolki    — {param, typ:'suwak', min, max, krok, wartosc, etykieta, jednostka?, wartosci?:[lista]}
//                  {param, typ:'przelacznik', opcje:[[etykieta, wartosc]], wartosc, etykieta}
//                  {param, typ:'pole', wartosc: 0|1, etykieta}   {typ:'przycisk', akcja, etykieta}
//   liczby       — [{et, w, pod?, cz?}] (szablony; cz = część wzoru do podświetlania)
//   slowa        — {ocena:[{gdy, kolor:'good'|'mid'|'bad', tekst}] (pierwsza pasująca), akapity:[szablony]}
//   biblioteka   — {intro?, kod, opis?}     kod: „#> wydruk”, „  #@czesci” na końcu linii
//   wzor         — {intro?, tex: string|[…] (\cz{czesc}{…}), legenda:[[czesc, tex, opis]], python: kod, po?}
//   kroki_dodatkowe — [{tytul, tytul_krotki, intro, kontrolki, rysunek, podpis, liczby, kod, po}]
//   wynika       — {strefy:[{kolor, html, gdy?}], praktyka}
//   zadania      — [{tresc, warunek: gdy, stan: szablon, ok, podpowiedz}] albo [{tresc, odpowiedz: liczba, tolerancja, wyjasnienie}]
//   gdy          — {w:'nazwa', od?, do?, rowne?} | lista (wszystkie) | {lub:[…]}
(function () {
  const R = String.raw;
  window.ZYWE_WZORY = {

    // ───────────── 1. WARIANCJA / ODCHYLENIE STANDARDOWE ─────────────
    'metoda-26-statystyki-opisowe-i-zmiennosc-5': {
      model: 'wariancja',
      takze: ['metoda-np-std', 'pojecie-wariancja', 'pojecie-odchylenie-standardowe'],
      zajawka: 'przeciągaj dni i patrz, jak rosną kwadraty (wariancja, odchylenie, n czy n − 1)',
      lead: 'Pięć dni dojazdu do pracy: 20, 22, 25, 28 i 30 minut. Średnio 25 minut — ale jak bardzo te czasy skaczą? Na to pytanie odpowiada wariancja, a jej pierwiastek to odchylenie standardowe.',
      przewidz: { pytanie: 'Jednego dnia był korek i piątkowy dojazd trwał 40 minut zamiast 30. Ile razy wzrośnie wariancja?',
        opcje: ['ok. 1,5 raza', 'ok. 3,5 raza', 'ok. 10 razy'], poprawna: 1, ustaw: { x: [20, 22, 25, 28, 40], ddof: 0 },
        wyjasnienie: 'Ustawiłem piątek na 40 minut: wariancja (÷ n) wzrosła z 13,6 do {{war0|1}}, czyli <b>{{razy_start|1}} raza</b>. Sam piątkowy kwadrat ma teraz pole {{kw_ost|0}} — zobacz go na rysunku.' },
      obraz_tytul: 'przeciągnij kropki (albo zaznacz kropkę i użyj strzałek ← →)',
      obraz_opis: 'Czasy dojazdu na osi, średnia i kwadraty odległości od średniej',
      podpis: 'Każdy kolorowy kwadrat ma bok równy odległości dnia od średniej. Przerywany kwadrat to „przeciętny kwadrat”: jego pole to wariancja, a bok to odchylenie standardowe.',
      kontrolki: [
        { param: 'ddof', typ: 'przelacznik', etykieta: 'Dziel przez:', opcje: [['n = 5 (NumPy)', 0], ['n − 1 = 4 (pandas)', 1]], wartosc: 0 },
        { typ: 'przycisk', akcja: 'reset', etykieta: '↺ wróć do 20, 22, 25, 28, 30' },
      ],
      liczby: [
        { et: 'średnia x̄', w: '{{sr|1}}', cz: 'sr' },
        { et: 'suma pól kwadratów', w: '{{ss|1}}', cz: 'suma' },
        { et: 'wariancja σ² (÷ {{dziel}})', w: '{{war|2}}', pod: 'min²', cz: 'n' },
        { et: 'odchylenie σ', w: '{{std|2}}', pod: 'min', cz: 'pierw' },
      ],
      slowa: {
        ocena: [
          { gdy: { w: 'ss', do: 1e-9 }, kolor: 'good', tekst: '<b>Wszystkie dni równe.</b> Każda odległość od średniej to 0, więc wariancja i odchylenie wynoszą 0. Średnia idealnie opisuje każdy dzień.' },
          { gdy: { w: 'udzial_max', od: 0.6 }, kolor: 'bad', tekst: '<b>Jeden dzień rządzi wariancją.</b> {{dzien_max}} leży {{roz_max|1}} min od średniej i sam daje {{udzial_max_proc|0}}% sumy kwadratów. Sprawdź, czy to nie wartość odstająca (korek albo błąd w danych).' },
          { gdy: { w: 'cv', do: 0.1 }, kolor: 'good', tekst: '<b>Mały rozrzut.</b> Odchylenie {{std|1}} min to tylko {{cv_proc|0}}% średniej — dni są do siebie podobne, średnia dobrze opisuje typowy dzień.' },
          { gdy: { w: 'cv', do: 0.25 }, kolor: 'mid', tekst: '<b>Umiarkowany rozrzut.</b> Typowy dzień różni się od średniej o ok. {{std|1}} min ({{cv_proc|0}}% średniej). Planując wyjazd, dolicz zapas.' },
          { kolor: 'bad', tekst: '<b>Duży rozrzut.</b> Odchylenie {{std|1}} min to aż {{cv_proc|0}}% średniej — dni bardzo się różnią, sama średnia słabo opisuje „typowy” dzień.' },
        ],
        akapity: [
          '<b>Sens.</b> Wariancja mówi, jak daleko dni leżą od średniej. Każdą odległość podnosimy do kwadratu (to kwadraty na rysunku), sumujemy i bierzemy przeciętną. Kwadrat robi dwie rzeczy: odległość w lewo i w prawo liczy się tak samo, a daleki dzień waży dużo więcej niż bliski — dzień o 2 min od średniej daje pole 4, a dzień o 15 min już 225.',
          '<b>Odchylenie standardowe</b> to bok przeciętnego kwadratu, czyli pierwiastek z wariancji. Wraca do zwykłych jednostek: wariancja jest w „minutach do kwadratu” (teraz {{war|2}} min²), a odchylenie w minutach ({{std|2}} min). Dlatego w raportach podaje się odchylenie.',
          '<b>Jak czytać.</b> Odchylenie {{std|1}} min przy średniej {{sr|1}} min: typowy dzień różni się od średniej o mniej więcej {{std|0}} min. Większość dni mieści się zwykle w przedziale średnia ± 2 odchylenia, tu ok. {{lo2|0}}–{{hi2|0}} min.',
          '<b>n czy n − 1?</b> Teraz dzielisz przez {{dziel}} ({{biblioteka}}). NumPy domyślnie dzieli przez n — opis tych konkretnych 5 dni. pandas dzieli przez n − 1 — oszacowanie dla <i>wszystkich</i> dni, gdy 5 to tylko próbka. Przy n − 1 wynik jest trochę większy: {{war1|2}} zamiast {{war0|2}}. Im więcej danych, tym mniejsza różnica.',
          '<b>Wniosek.</b> Jedna wartość odstająca potrafi wielokrotnie podbić wariancję, bo jej kwadrat jest ogromny. Przeciągnij ostatnią kropkę na 40 i patrz, jak rośnie jej kwadrat.',
        ],
      },
      biblioteka: {
        intro: 'Tak liczysz to w praktyce — liczby w kodzie i wynik zmieniają się razem z kropkami:',
        kod: R`import numpy as np
import pandas as pd

czasy = [{{x}}]  #@xi
print(f"{np.var(czasy):.2f}")            # dzieli przez n  #@n
#> {{war0|2}}
print(f"{np.std(czasy):.2f}")            # bok przeciętnego kwadratu  #@pierw
#> {{std0|2}}
print(f"{pd.Series(czasy).var():.2f}")   # pandas: dzieli przez n − 1
#> {{war1|2}}
print(f"{np.var(czasy, ddof=1):.2f}")    # NumPy jak pandas
#> {{war1|2}}`,
        opis: 'NumPy domyślnie dzieli przez n, a pandas przez n − 1 — dlatego dla tych samych danych dostajesz dwie różne liczby. <code>ddof=1</code> w NumPy daje wynik jak w pandas (<code>df.describe()</code> też liczy std przez n − 1).',
      },
      wzor: {
        tex: [R`\sigma^2 = \cz{n}{\frac{1}{ {{dziel_tex}} }}\,\cz{suma}{\sum_{i=1}^{n}}\cz{kw}{\left(\cz{roz}{\cz{xi}{x_i}-\cz{sr}{\bar{x}}}\right)^2}\qquad \sigma = \cz{pierw}{\sqrt{\sigma^2}}`,
          R`\sigma^2 = \frac{ {{ss|2}} }{ {{dziel}} } = {{war|2}}\qquad \sigma = \sqrt{ {{war|2}} } = {{std|2}}`],
        legenda: [
          ['xi', 'x_i', 'czas z jednego dnia (kropka)'],
          ['sr', R`\bar{x}`, 'średnia (pionowa linia)'],
          ['roz', R`x_i-\bar{x}`, 'odległość dnia od średniej (przerywana kreska); w lewo minus, w prawo plus'],
          ['kw', R`(\dots)^2`, 'kwadrat tej odległości = pole kolorowego kwadratu'],
          ['suma', R`\sum`, 'suma wszystkich pól (pasek pod liczbami)'],
          ['n', R`\tfrac{1}{n}`, 'dzielimy przez liczbę dni (albo n − 1) → przeciętne pole (przerywany kwadrat)'],
          ['pierw', R`\sqrt{\;}`, 'bok przeciętnego kwadratu = odchylenie, z powrotem w minutach'],
        ],
        python: R`czasy = [{{x}}]  #@xi
n = len(czasy)  #@n
srednia = sum(czasy) / n                  # x̄  #@sr
suma = 0  #@suma
for x in czasy:  #@xi
    roznica = x - srednia                 # xᵢ − x̄  #@roz
    suma += roznica ** 2                  # dokładamy pole kwadratu  #@kw suma
wariancja = suma / {{dziel_kod}}  # przeciętne pole  #@n
odchylenie = wariancja ** 0.5             # bok tego pola  #@pierw
print(f"{wariancja:.2f} {odchylenie:.2f}")
#> {{war|2}} {{std|2}}`,
      },
      wynika: {
        strefy: [
          { kolor: 'good', gdy: { w: 'cv', do: 0.1 }, html: '<b>Odchylenie małe w porównaniu ze średnią</b> (np. 2 min przy 25): dni są podobne, możesz planować według średniej.' },
          { kolor: 'mid', gdy: [{ w: 'cv', od: 0.1 }, { w: 'udzial_max', do: 0.6 }], html: '<b>Odchylenie spore</b> (np. 6–8 min przy 25): dni mocno się różnią. Planuj z zapasem, np. średnia + 2 odchylenia.' },
          { kolor: 'bad', gdy: [{ w: 'udzial_max', od: 0.6 }, { w: 'ss', od: 1e-9 }], html: '<b>Wariancja nagle wielka przez jeden dzień</b>: sprawdź wartości odstające (wykres pudełkowy, z-score). Błąd w danych — popraw; prawdziwy korek — rozważ medianę i IQR zamiast średniej i odchylenia.' },
        ],
        praktyka: '<b>W praktyce DA:</b> odchylenie podajesz przy każdej średniej (<code>df.describe()</code> → wiersz <code>std</code>), a z-score <code>(x − średnia) / std</code> wyłapuje wartości odstające. <b>W ML</b> ta sama idea wraca kilka razy: <code>StandardScaler</code> dzieli każdą cechę przez jej odchylenie (żeby cechy miały podobną skalę), cecha o wariancji 0 nic nie wnosi (<code>VarianceThreshold</code>), PCA szuka kierunków o największej wariancji, a MSE to „przeciętne pole kwadratu” pomyłek modelu. <i>Co dalej:</i> rozkład normalny (±1σ ≈ 68% danych, ±2σ ≈ 95%), testy statystyczne i regresja — wszystkie stoją na wariancji.',
      },
      zadania: [
        { tresc: '<b>A.</b> Przeciągnij kropki tak, żeby średnia wynosiła 25 min (±0,5), a odchylenie przy dzieleniu przez n — 6 min (±0,3).', warunek: [{ w: 'sr', od: 24.5, do: 25.50001 }, { w: 'std0', od: 5.7, do: 6.30001 }],
          stan: 'średnia {{sr|1}} · odchylenie (÷ n) {{std0|2}}', ok: 'Udało się!', podpowiedz: 'Rozsuń dni symetrycznie od 25 — średnia się nie ruszy, a kwadraty urosną. Spróbuj np. 17, 20, 25, 30, 33.' },
        { tresc: '<b>B.</b> Ustaw dni tak, żeby wariancja wyniosła dokładnie 0.', warunek: { w: 'ss', do: 1e-9 }, stan: 'wariancja {{war|2}}', ok: 'Wariancja 0 = wszystkie dni takie same.', podpowiedz: 'Kiedy wszystkie odległości od średniej są zerowe?' },
        { tresc: '<b>C.</b> Policz w głowie: czasy 2, 4 i 6 min. Ile wynosi wariancja przy dzieleniu przez n? (dwa miejsca po przecinku)', odpowiedz: 8 / 3, tolerancja: 0.01,
          wyjasnienie: 'Średnia 4; odległości −2, 0, +2; kwadraty 4, 0, 4; suma 8; 8 ÷ 3 = 2,67. Przy n − 1 byłoby 8 ÷ 2 = 4.', podpowiedz: 'Najpierw średnia, potem odległości, kwadraty, suma i ÷ 3.' },
      ],
    },

    // ───────────── 2. PRZEDZIAŁY UFNOŚCI W REGRESJI ─────────────
    'metoda-ml-regresja-statystyka-1': {
      model: 'przedzialy',
      takze: ['metoda-ml-regresja-statystyka-2'],
      zajawka: 'przeciągaj mieszkania: wachlarz prostych, pasy 95% i „z jednej cechy do wielu”',
      lead: 'Osiem mieszkań: metraż i cena. Model mówi „każdy m² to ok. 3 tys. zł”. Ale z innych ośmiu mieszkań wyszłaby trochę inna prosta. Przedział ufności mówi, jak bardzo mogłaby się różnić.',
      przewidz: { pytanie: 'Wokół prostej narysujemy pas: tam najpewniej leży prawdziwa średnia cena. Gdzie ten pas będzie najwęższy?',
        opcje: ['na lewym brzegu (małe mieszkania)', 'w środku danych', 'wszędzie taki sam'], poprawna: 1,
        wyjasnienie: 'Najwęższy jest w środku danych, przy średnim metrażu {{xb|1}} m² (±{{pol_sr|1}} tys. zł). Przy 20 m² ma już ±{{pol_20|1}}, a przy 100 m² ±{{pol_100|1}}. Przesuń suwak „nowe mieszkanie” i patrz na złotą kreskę.' },
      obraz_tytul: 'przeciągaj mieszkania (kropki), dokładaj nowe',
      obraz_opis: 'Wykres metraż–cena z prostą regresji, wachlarzem możliwych prostych i dwoma pasami przedziałów',
      podpis: 'Cienkie złote linie to proste z „innych możliwych próbek” (pomyłki modelu wylosowane od nowa). <b>Złoty pas</b>: gdzie leży <i>średnia</i> cena dla danego metrażu. <b>Niebieski, szerszy</b>: gdzie wyląduje <i>jedno</i> nowe mieszkanie. Czerwone kreski to pomyłki modelu (reszty), zielona kreska pod osią — rozstrzał metraży.',
      kontrolki: [
        { param: 'x0', typ: 'suwak', min: 20, max: 100, krok: 1, wartosc: 60, etykieta: 'nowe mieszkanie', jednostka: ' m²' },
        { param: 'wach', typ: 'pole', wartosc: 1, etykieta: 'wachlarz prostych' },
        { param: 'pas1', typ: 'pole', wartosc: 1, etykieta: 'pas średniej' },
        { param: 'pas2', typ: 'pole', wartosc: 1, etykieta: 'pas jednego mieszkania' },
        { typ: 'przycisk', akcja: 'dodaj', etykieta: '+ mieszkanie' },
        { typ: 'przycisk', akcja: 'usun', etykieta: '− usuń ostatnie' },
        { typ: 'przycisk', akcja: 'reset', etykieta: '↺ 8 mieszkań' },
      ],
      liczby: [
        { et: 'nachylenie b₁ (tys. zł za m²)', w: '{{b1|2}}', pod: '95%: {{lo|2}} – {{hi|2}} (±{{pol|2}})', cz: 'b1' },
        { et: 'średnia cena {{x0}} m² (złoty pas)', w: '{{yh|1}} tys. zł', pod: '95%: {{mlo|1}} – {{mhi|1}}', cz: 'pas1' },
        { et: 'jedno mieszkanie {{x0}} m² (niebieski)', w: '{{yh|1}} tys. zł', pod: '95%: {{olo|1}} – {{ohi|1}}', cz: 'pas2' },
        { et: 'mieszkań n · mnożnik t', w: '{{n}} · {{t|3}}', pod: 'typowa pomyłka s = {{s|1}} tys. zł', cz: 'n' },
      ],
      slowa: {
        ocena: [
          { gdy: { w: 'obejmuje0', rowne: 1 }, kolor: 'bad', tekst: '<b>Przedział nachylenia obejmuje 0</b> ({{lo|2}} – {{hi|2}}): na tych danych nie da się powiedzieć, że metraż w ogóle wpływa na cenę. To samo powie p-value &gt; 0,05 w tabeli <code>model.summary()</code>.' },
          { gdy: { w: 'poza', rowne: 1 }, kolor: 'bad', tekst: '<b>Nowe mieszkanie ({{x0}} m²) leży poza danymi</b> ({{x_min}}–{{x_max}} m²). Pasy rozjeżdżają się na brzegach — przewidywanie poza danymi to zgadywanie.' },
          { gdy: { w: 'szer_wzgl', do: 0.25 }, kolor: 'good', tekst: '<b>Przedział wąski i daleko od zera</b>: metraż na pewno podnosi cenę, a wielkość efektu jest dobrze znana (±{{pol|2}} przy {{b1|2}}, czyli ±{{szer_proc|0}}%).' },
          { kolor: 'mid', tekst: '<b>Przedział szeroki</b> (±{{pol|2}} przy {{b1|2}}): kierunek pewny, ale wielkość efektu mało dokładna. Pomogą: więcej mieszkań, szerszy rozstrzał metraży albo mniejsze pomyłki modelu.' },
        ],
        akapity: [
          '<b>Sens.</b> Masz tylko {{n}} mieszkań, a nie wszystkie mieszkania w mieście. Prosta z tej próbki to <i>oszacowanie</i>. Przedział ufności 95% to zakres, który przy takich danych z dużą pewnością obejmuje prawdziwą wartość.',
          '<b>Przedział nachylenia.</b> „{{b1|2}} tys. zł/m², 95%: {{lo|2}}–{{hi|2}}” czytasz tak: każdy dodatkowy metr podnosi cenę najpewniej o ok. {{b1|1}} tys. zł, ale uczciwie mówiąc — o {{lo|1}}–{{hi|1}} tys. To dokładnie kolumny <code>[0.025  0.975]</code> z tabeli <code>model.summary()</code>.',
          '<b>Dwa różne pasy.</b> Złoty mówi, ile kosztuje <i>przeciętne</i> {{x0}}-metrowe mieszkanie ({{mlo|1}}–{{mhi|1}}). Niebieski — ile może kosztować <i>to jedno konkretne</i> ({{olo|1}}–{{ohi|1}}). Ten jest zawsze szerszy, bo do niepewności prostej dochodzi zwykły rozrzut cen między mieszkaniami.',
          '<b>Wniosek.</b> Pas jest najwęższy w środku danych ({{xb|0}} m²: ±{{pol_sr|1}}), a rozszerza się na brzegach i poza nimi (100 m²: ±{{pol_100|1}}). Wachlarz prostych kręci się wokół środka jak wahadło, więc na końcach proste rozjeżdżają się najbardziej.',
        ],
      },
      biblioteka: {
        intro: 'Przedziały liczy <code>statsmodels</code> (regresja „po statystycznemu”). Liczby w kodzie to Twoje aktualne mieszkania:',
        kod: R`import numpy as np
import statsmodels.api as sm

metraz = np.array([{{metraz}}])  #@n sxx
cena = np.array([{{cena}}])  #@n
X = sm.add_constant(metraz)                 # kolumna jedynek = wyraz wolny
model = sm.OLS(cena, X).fit()
b0, b1 = model.params  #@b1
lo, hi = model.conf_int(0.05)[1]            # wiersz 1 = nachylenie  #@se t
print(f"nachylenie: {b1:.2f}  95%: {lo:.2f} – {hi:.2f}")
#> nachylenie: {{b1|2}}  95%: {{lo|2}} – {{hi|2}}
p = model.get_prediction(np.array([[1, {{x0}}]])).summary_frame(alpha=0.05).iloc[0]
print(f"średnia cena {{x0}} m²: {p['mean']:.1f} ({p['mean_ci_lower']:.1f}–{p['mean_ci_upper']:.1f})")  #@pas1
#> średnia cena {{x0}} m²: {{yh|1}} ({{mlo|1}}–{{mhi|1}})
print(f"jedno mieszkanie {{x0}} m²: ({p['obs_ci_lower']:.1f}–{p['obs_ci_upper']:.1f})")  #@pas2
#> jedno mieszkanie {{x0}} m²: ({{olo|1}}–{{ohi|1}})`,
        opis: 'Scikit-learn nie liczy przedziałów. Jeśli trenujesz w sklearn, możesz zrobić bootstrap: wylosować mieszkania ze zwracaniem (<code>sklearn.utils.resample</code>), dopasować model np. 2000 razy i wziąć percentyle 2,5 i 97,5 — wynik zbliżony, ale losowy.',
      },
      wzor: {
        intro: 'Szerokość przedziału zależy od trzech rzeczy: jak duże są pomyłki (s), jak rozstrzelone metraże (Σ(x − x̄)²) i ile jest mieszkań (n).',
        tex: [R`\cz{b1}{b_1} \pm \cz{t}{t}\cdot\cz{se}{SE}`,
          R`\cz{se}{SE} = \frac{\cz{s}{s}}{\sqrt{\cz{sxx}{\sum (x_i-\bar{x})^2}}}\qquad \cz{s}{s} = \sqrt{\frac{\sum (y_i-\hat{y}_i)^2}{\cz{n}{n}-2}}`,
          R`{{b1|2}} \pm {{t|3}}\cdot {{se|3}} \;\to\; {{lo|2}}\ \ldots\ {{hi|2}}`],
        legenda: [
          ['b1', 'b_1', 'nachylenie prostej, czyli ile tys. zł daje jeden m² (czarna prosta)'],
          ['s', 's', 'typowa pomyłka modelu (czerwone kreski): duże pomyłki → szerszy przedział'],
          ['sxx', R`\sum (x_i-\bar{x})^2`, 'rozstrzał metraży (zielona kreska): szerszy rozstrzał → węższy przedział, bo prostą łatwiej „podeprzeć” na dalekich punktach'],
          ['n', 'n', 'liczba mieszkań (kropki): więcej mieszkań → węższy przedział i mniejsze t'],
          ['se', 'SE', 'błąd standardowy nachylenia: o ile typowo różniłyby się proste z innych próbek (szerokość wachlarza, złoty pas)'],
          ['t', 't', 'mnożnik z rozkładu t dla 95% i n − 2 stopni swobody: przy 8 mieszkaniach 2,447, przy setkach ok. 1,96'],
        ],
        python: R`from scipy import stats

metraz = [{{metraz}}]  #@n
cena = [{{cena}}]
n = len(metraz)  #@n
xs, ys = sum(metraz) / n, sum(cena) / n
sxx = sum((x - xs) ** 2 for x in metraz)            # rozstrzał metraży  #@sxx
sxy = sum((x - xs) * (y - ys) for x, y in zip(metraz, cena))
b1 = sxy / sxx                                      # nachylenie  #@b1
b0 = ys - b1 * xs
sse = sum((y - (b0 + b1 * x)) ** 2 for x, y in zip(metraz, cena))  #@s
s = (sse / (n - 2)) ** 0.5                          # typowa pomyłka  #@s n
se = s / sxx ** 0.5                                 # błąd standardowy  #@se
t = stats.t.ppf(0.975, df=n - 2)                    # mnożnik  #@t n
print(f"s = {s:.2f}, SE = {se:.3f}, t = {t:.3f}")
#> s = {{s_py|2}}, SE = {{se_py|3}}, t = {{t_py|3}}
print(f"{b1 - t * se:.2f} – {b1 + t * se:.2f}")  #@b1 t se
#> {{lo_py|2}} – {{hi_py|2}}`,
      },
      kroki_dodatkowe: [{
        tytul: 'Z jednej cechy do wielu', tytul_krotki: 'Wiele cech',
        intro: '<b>Sens.</b> Dokładamy drugą cechę: <b>liczbę pokoi</b>. Duże mieszkanie zwykle ma więcej pokoi, więc obie cechy mówią prawie to samo. Model musi rozdzielić „zasługę” za cenę między metraż i pokoje — a gdy cechy idą w parze, nie ma z czego tego rozdzielić. Suwak ustawia, jak mocno pokoje są powiązane z metrażem (ceny to te same 8 mieszkań co na górze, bez Twoich przesunięć).',
        kontrolki: [{ param: 'r', typ: 'suwak', min: 0, max: 0.99, krok: 0.01, wartosc: 0.5, etykieta: 'powiązanie pokoi z metrażem r' }],
        rysunek: 'wiele',
        podpis: 'Słupek = współczynnik, wąsy = przedział 95% (rysuje się je przez <code>plt.errorbar</code>). Zielony: współczynnik &gt; 0, czerwony: &lt; 0; pionowa linia = zero. Żeby metraż i pokoje dało się porównać, oba są w tys. zł na „typową zmianę” cechy (jedno odchylenie standardowe). Górny słupek to model z samym metrażem — punkt odniesienia. Pokoje są wygenerowane (stałe ziarno) tak, by korelacja z metrażem wynosiła r — stąd ułamki.',
        liczby: [
          { et: 'VIF = 1 / (1 − r²)', w: '{{vif|2}}', pod: 'r w danych: {{wr|2}} · √VIF = {{pvif|2}}', cz: 'vif' },
          { et: 'wąs metrażu: sam → z pokojami', w: '±{{szS|1}} → ±{{szW|1}}', pod: 'wąs dłuższy {{razy_wiele|1}}×', cz: 'wasy' },
          { et: 'co widać', w: '<span class="zw-male">{{wiele_ocena}}</span>' },
        ],
        kod: R`import pandas as pd
import statsmodels.api as sm

X = pd.DataFrame({"metraz": [30, 38, 45, 52, 60, 68, 75, 85],
                  "pokoje": [{{pokoje}}]})
cena = [148, 147, 192, 200, 246, 248, 285, 303]
model = sm.OLS(cena, sm.add_constant(X)).fit()
for nazwa, (od, do) in model.conf_int().iterrows():   # przedziały 95%  #@wasy
    print(f"{nazwa:7s} {od:8.2f} {do:8.2f}")
#> {{ci_const}}
#> {{ci_metraz}}
#> {{ci_pokoje}}
r = X["metraz"].corr(X["pokoje"])
print(f"VIF = {1 / (1 - r ** 2):.2f}")  #@vif
#> VIF = {{vif|2}}`,
        po: '<b>Wniosek.</b> Przewidywania prawie się nie zmieniają (oba modele dobrze trafiają ceny), ale <i>współczynniki</i> tracą sens: przedziały puchną mniej więcej √VIF razy. Teraz VIF = {{vif|1}}, a wąs metrażu jest {{razy_wiele|1}}× dłuższy niż w modelu z samym metrażem. Dlatego przed czytaniem współczynników sprawdza się VIF i zostawia jedną cechę z pary (albo łączy je, np. „m² na pokój”). <b>Pod spodem:</b> <code>b = (XᵀX)⁻¹ Xᵀy</code>, <code>SE_j = s · √[(XᵀX)⁻¹]_jj</code>; gdy kolumny metrażu i pokoi są prawie takie same, XᵀX jest „prawie nieodwracalna” i przekątna (XᵀX)⁻¹ rośnie — to właśnie VIF.',
      }],
      wynika: {
        strefy: [
          { kolor: 'good', gdy: [{ w: 'obejmuje0', rowne: 0 }, { w: 'szer_wzgl', do: 0.25 }], html: '<b>Przedział wąski i daleko od zera</b> (np. 2,5–3,6): metraż na pewno wpływa na cenę, a wielkość efektu jest dobrze znana. Możesz to raportować.' },
          { kolor: 'mid', gdy: [{ w: 'obejmuje0', rowne: 0 }, { w: 'szer_wzgl', od: 0.25 }], html: '<b>Przedział szeroki</b> (np. 0,5–5,5): kierunek jest pewny, ale wielkość nie. Zbierz więcej danych albo dane z szerszym rozstrzałem metraży.' },
          { kolor: 'bad', gdy: { w: 'obejmuje0', rowne: 1 }, html: '<b>Przedział obejmuje 0</b> (np. −0,8–2,1): na tych danych nie da się powiedzieć, że cecha w ogóle wpływa na cenę. To ta sama informacja co p-value powyżej 0,05 w tabeli statsmodels.' },
        ],
        praktyka: '<b>Zaraz potem w praktyce:</b> p-value w <code>model.summary()</code> (przedział obejmuje 0 ⇔ p &gt; 0,05), VIF przy wielu cechach (<code>statsmodels.stats.outliers_influence.variance_inflation_factor</code>) i prognoza z marginesem (<code>get_prediction().summary_frame()</code>, np. „cena 200–260 tys.” zamiast „231 tys.”). W uczeniu maszynowym częściej patrzy się na błąd na zbiorze testowym niż na przedziały; przedziały wracają, gdy trzeba komuś <i>wytłumaczyć</i> model.',
      },
      zadania: [
        { tresc: '<b>A.</b> Przeciągaj mieszkania tak, żeby przedział nachylenia objął 0, czyli żeby dane „przestały dowodzić”, że metraż wpływa na cenę.', warunek: { w: 'obejmuje0', rowne: 1 }, stan: 'przedział {{lo|2}} – {{hi|2}}', ok: 'Przedział obejmuje 0 — dane nie dowodzą wpływu metrażu.', podpowiedz: 'Przeciągnij duże mieszkania w dół, a małe w górę — prosta się wypłaszczy, a pomyłki urosną.' },
        { tresc: '<b>B.</b> Wróć do 8 mieszkań i dokładaj nowe (+ mieszkanie), aż przedział nachylenia będzie węższy niż ±0,30 tys. zł/m².', warunek: { w: 'pol', do: 0.3 }, stan: 'mieszkań: {{n}} · szerokość ±{{pol|2}}', ok: 'Udało się!', podpowiedz: 'Więcej mieszkań = większe Σ(x − x̄)² i mniejsze t.' },
        { tresc: '<b>C.</b> Model podał b₁ = 3, SE = 0,5, a mnożnik t = 2. Ile wynosi dolny koniec przedziału 95%?', odpowiedz: 2, tolerancja: 0.001, wyjasnienie: 'b₁ − t · SE = 3 − 2 · 0,5 = 2 (górny: 3 + 1 = 4).' },
      ],
    },

    // ───────────── 3. KORELACJA PEARSONA ─────────────
    'metoda-29-korelacja-i-korelacje-rangowe-1': {
      model: 'korelacja',
      takze: ['pojecie-korelacja', 'pojecie-kowariancja', 'pojecie-korelacja-rangowa'],
      zajawka: 'chmura punktów, ćwiartki +/− i jeden punkt, który psuje wszystko',
      lead: 'Dziesięć tygodni: ile sklep wydał na reklamę (1–10 tys. zł) i ile sprzedał. Czy więcej reklamy idzie w parze z większą sprzedażą? Korelacja Pearsona r odpowiada jedną liczbą od −1 do 1.',
      przewidz: { pytanie: 'Związek jest silny (r ≈ 0,80). Dokładamy JEDEN tydzień: reklama 11 tys. zł, a sprzedaż tylko 10 tys. zł (awaria kasy). Co stanie się z r?',
        opcje: ['prawie nic — to tylko 1 punkt z 11', 'spadnie z 0,80 do ok. 0,25', 'zmieni znak na ujemny'], poprawna: 1, ustaw: { s: 0.8, out: 1, oy: 10 },
        wyjasnienie: 'Ustawiłem 11. tydzień ze sprzedażą 10. Bez niego r = {{r_bez|2}}, z nim r = {{r|2}}. Punkt daleko od reszty ma ogromny czerwony prostokąt — sam zjada większość zielonego pola. Dlatego zawsze najpierw patrz na wykres.' },
      obraz_tytul: 'suwak siły związku, punkt odstający; kropki można też przeciągać',
      obraz_opis: 'Wykres rozrzutu reklama–sprzedaż z ćwiartkami względem średnich i prostokątami iloczynów odchyleń',
      podpis: 'Przerywane linie to średnie x̄ i ȳ — dzielą wykres na 4 ćwiartki. Każdy punkt ma prostokąt od skrzyżowania średnich do siebie: <b class="k-zielony">zielony</b> (ćwiartki „+”: oba powyżej albo oba poniżej średniej) dodaje do r, <b class="k-czerwony">czerwony</b> (ćwiartki „−”) odejmuje. Pole prostokąta = (xᵢ − x̄)(yᵢ − ȳ).',
      kontrolki: [
        { param: 's', typ: 'suwak', min: -1, max: 1, krok: 0.05, wartosc: 0.8, etykieta: 'siła związku (bez odstającego)' },
        { param: 'out', typ: 'pole', wartosc: 0, etykieta: 'dodaj 11. tydzień (odstający)' },
        { param: 'oy', typ: 'suwak', min: 0, max: 60, krok: 1, wartosc: 10, etykieta: 'jego sprzedaż' },
        { typ: 'przycisk', akcja: 'reset', etykieta: '↺ od nowa' },
      ],
      liczby: [
        { et: 'Pearson r', w: '{{r|3}}', pod: '{{kierunek}}' },
        { et: 'p-value', w: '{{p|4}}', pod: 'n = {{n}} punktów' },
        { et: 'licznik: Σ iloczynów', w: '{{sxy|1}}', pod: 'zielone {{plus|1}} − czerwone {{minus_abs|1}}', cz: 'suma' },
        { et: 'mianownik', w: '{{mian|1}}', pod: '√({{sxx|1}} · {{syy|1}})', cz: 'mian' },
      ],
      slowa: {
        ocena: [
          { gdy: { w: 'roznica', od: 0.3 }, kolor: 'bad', tekst: '<b>Jeden punkt zmienia wszystko.</b> Bez 11. tygodnia r = {{r_bez|2}}, z nim {{r|2}}. Korelacja Pearsona jest wrażliwa na punkty odstające — obejrzyj wykres, rozważ Spearmana (<code>stats.spearmanr</code>), który patrzy na kolejność, a nie na odległości.' },
          { gdy: { w: 'r', od: 0.7 }, kolor: 'good', tekst: '<b>Silny związek dodatni</b> (r = {{r|2}}): prawie wszystkie prostokąty są zielone — punkty leżą w ćwiartkach „oba powyżej średniej” albo „oba poniżej”. Więcej reklamy idzie w parze z większą sprzedażą.' },
          { gdy: { w: 'r', do: -0.7 }, kolor: 'good', tekst: '<b>Silny związek ujemny</b> (r = {{r|2}}): przeważają czerwone prostokąty — gdy reklama rośnie, sprzedaż spada.' },
          { gdy: { w: 'r_abs', od: 0.3 }, kolor: 'mid', tekst: '<b>Umiarkowany związek</b> (r = {{r|2}}): jeden kolor przeważa, ale sporo punktów mu przeczy. Trend widać, przewidywanie z niego będzie mało dokładne.' },
          { kolor: 'bad', tekst: '<b>Słaby lub żaden związek liniowy</b> (r = {{r|2}}): zielone i czerwone pola prawie się znoszą. Uwaga: r ≈ 0 nie znaczy „brak związku” — może być związek nieliniowy (np. łuk).' },
        ],
        akapity: [
          '<b>Sens.</b> Dla każdego tygodnia sprawdzamy: czy reklama była powyżej średniej i czy sprzedaż była powyżej średniej. Oba „tak” albo oba „nie” — punkt głosuje za związkiem dodatnim (zielony prostokąt). Jedno powyżej, drugie poniżej — głosuje przeciw (czerwony). Pole prostokąta to siła głosu: punkty daleko od średnich ważą więcej.',
          '<b>Jak czytać r.</b> Teraz r = {{r|2}}. Znak mówi o kierunku, wielkość — jak blisko punkty leżą prostej: |r| &gt; 0,7 silny, 0,3–0,7 umiarkowany, &lt; 0,3 słaby. r² = {{r2|2}}: tyle ({{r2_proc|0}}%) zmienności sprzedaży „wyjaśnia” liniowo reklama.',
          '<b>p-value</b> = {{p|4}}: tak silny (lub silniejszy) związek przy {{n}} punktach wyszedłby czystym przypadkiem z takim prawdopodobieństwem. Poniżej 0,05 mówimy „istotny”. Uwaga: przy tysiącach punktów nawet r = 0,1 bywa „istotne”, choć jest słabe — patrz na r, nie tylko na p.',
          '<b>Wniosek.</b> Korelacja to nie przyczyna: reklama i sprzedaż mogą rosnąć razem, bo np. obie rosną przed świętami. Przyczynę pokazuje dopiero eksperyment (test A/B).',
        ],
      },
      biblioteka: {
        intro: 'Dane w kodzie to dokładnie punkty z rysunku (sprzedaż zaokrąglona do 0,1):',
        kod: R`import numpy as np
from scipy import stats

reklama = np.array([{{x}}])  #@xy
sprzedaz = np.array([{{y_txt}}])  #@xy
w = stats.pearsonr(reklama, sprzedaz)
print(f"r = {w.statistic:.3f}   p = {w.pvalue:.4f}")
#> r = {{r|3}}   p = {{p|4}}
print(f"{np.corrcoef(reklama, sprzedaz)[0, 1]:.3f}")   # to samo r z NumPy
#> {{r|3}}`,
        opis: 'W pandas to samo: <code>df["reklama"].corr(df["sprzedaz"])</code>, a dla całej tabeli <code>df.corr()</code> (bez p-value). <code>stats.spearmanr</code> — korelacja rang, odporna na punkty odstające.',
      },
      wzor: {
        tex: [R`r = \frac{\cz{suma}{\sum}\,\cz{iloczyn}{(\cz{dx}{x_i-\bar{x}})(\cz{dy}{y_i-\bar{y}})}}{\cz{mian}{\sqrt{\sum (x_i-\bar{x})^2\cdot\sum (y_i-\bar{y})^2}}}`,
          R`r = \frac{ {{sxy|1}} }{ {{mian|1}} } = {{r|3}}`],
        legenda: [
          ['dx', R`x_i-\bar{x}`, 'odległość tygodnia od średniej reklamy (poziomy bok prostokąta)'],
          ['dy', R`y_i-\bar{y}`, 'odległość od średniej sprzedaży (pionowy bok prostokąta)'],
          ['iloczyn', R`(\dots)(\dots)`, 'pole prostokąta ze znakiem: + gdy punkt w ćwiartce „+” (zielony), − w ćwiartce „−” (czerwony)'],
          ['suma', R`\sum`, 'suma pól: zielone minus czerwone (pasek pod rysunkiem)'],
          ['mian', R`\sqrt{\dots}`, 'mianownik „normuje” wynik do −1…1 — dzięki niemu r nie zależy od jednostek (tys. zł czy zł)'],
          ['sr', R`\bar{x},\ \bar{y}`, 'średnie (przerywane linie dzielące wykres na ćwiartki)'],
          ['znak', '+\\,/\\,-', 'ćwiartki: tło zielone dodaje, czerwone odejmuje'],
        ],
        python: R`reklama = [{{x}}]  #@xy
sprzedaz = [{{y_txt}}]  #@xy
n = len(reklama)
xs, ys = sum(reklama) / n, sum(sprzedaz) / n  #@sr
licznik = 0  #@suma
for x, y in zip(reklama, sprzedaz):
    licznik += (x - xs) * (y - ys)        # pole prostokąta ze znakiem  #@iloczyn dx dy
sxx = sum((x - xs) ** 2 for x in reklama)  #@mian
syy = sum((y - ys) ** 2 for y in sprzedaz)  #@mian
r = licznik / (sxx * syy) ** 0.5  #@mian
print(f"licznik = {licznik:.1f}, r = {r:.3f}")
#> licznik = {{sxy_py|1}}, r = {{r_py|3}}`,
      },
      wynika: {
        strefy: [
          { kolor: 'good', gdy: [{ w: 'r_abs', od: 0.7 }, { w: 'roznica', do: 0.3 }], html: '<b>|r| &gt; 0,7</b> i wykres bez dziwnych punktów: silny związek liniowy. Można na nim budować prosty model (regresja liniowa) i spodziewać się dobrych przewidywań.' },
          { kolor: 'mid', gdy: [{ w: 'r_abs', od: 0.3, do: 0.7 }, { w: 'roznica', do: 0.3 }], html: '<b>|r| 0,3–0,7</b>: związek jest, ale dużo szumu. Szukaj innych cech, które wyjaśnią resztę.' },
          { kolor: 'bad', gdy: { lub: [{ w: 'r_abs', do: 0.3 }, { w: 'roznica', od: 0.3 }] }, html: '<b>|r| &lt; 0,3 albo r skacze przez jeden punkt</b>: nie wyciągaj wniosków z samej liczby — obejrzyj wykres (outlier? łuk?), policz Spearmana.' },
        ],
        praktyka: '<b>W DA:</b> macierz korelacji <code>df.corr()</code> + heatmapa (<code>sns.heatmap</code>) to standardowy pierwszy krok EDA — szukasz cech powiązanych z celem. <b>W ML:</b> cechy bardzo skorelowane ze sobą (|r| &gt; 0,9) to multikolinearność — usuwa się jedną z pary albo używa regularyzacji (Ridge). <i>Co dalej:</i> regresja liniowa (nachylenie b₁ = r · s<sub>y</sub> / s<sub>x</sub>), R² = r² przy jednej cesze, Spearman dla danych rangowych i odstających.',
      },
      zadania: [
        { tresc: '<b>A.</b> Ustaw dane tak, żeby związek był silny i ujemny (r &lt; −0,7).', warunek: { w: 'r', do: -0.7 }, stan: 'r = {{r|3}}', ok: 'Silny związek ujemny.', podpowiedz: 'Suwak siły związku w lewo.' },
        { tresc: '<b>B.</b> Ustaw siłę związku na co najmniej 0,9, a potem JEDNYM punktem odstającym zbij r poniżej 0,3.', warunek: [{ w: 's', od: 0.9 }, { w: 'out', rowne: 1 }, { w: 'r', do: 0.3 }], stan: 'siła {{s|2}} · odstający: {{out_txt}} · r = {{r|3}}', ok: 'Jeden punkt wystarczył!', podpowiedz: 'Włącz 11. tydzień i ustaw jego sprzedaż jak najniżej.' },
        { tresc: '<b>C.</b> Policz w głowie: x = 1, 2, 3 i y = 6, 4, 2. Ile wynosi r?', odpowiedz: -1, tolerancja: 0.001, wyjasnienie: 'Punkty leżą idealnie na malejącej prostej. Iloczyny: (−1)·(+2) = −2, 0·0 = 0, (+1)·(−2) = −2 → licznik −4; mianownik √(2 · 8) = 4; r = −4 ÷ 4 = −1.' },
      ],
    },

    // ───────────── 4. SPADEK GRADIENTU ─────────────
    'metoda-ml-funkcja-bledu-gradient-1': {
      model: 'gradient',
      takze: ['pojecie-spadek-gradientu', 'pojecie-tempo-uczenia', 'pojecie-optymalizator', 'pojecie-funkcja-straty'],
      zajawka: 'kulka w misce x²: learning rate, liczba kroków, zbieżność i rozbieżność',
      lead: 'Kulka na ściance miski f(x) = x². Dno (najmniejszy błąd) jest w x = 0. Kulka nie widzi całej miski — czuje tylko nachylenie pod sobą (gradient) i robi krok w dół. Tak „uczy się” każdy model trenowany krokami.',
      przewidz: { pytanie: 'Learning rate η = 0,9 — prawie dwa razy więcej niż 0,5. Co zrobi kulka startująca z x = 5?',
        opcje: ['zjedzie gładko, tylko szybciej niż przy 0,1', 'będzie skakać z boku na bok, ale dojdzie do dna', 'wyleci z miski'], poprawna: 1, ustaw: { eta: 0.9, x0: 5, N: 20 },
        wyjasnienie: 'Każdy krok mnoży x przez (1 − 2 · 0,9) = −0,8: znak się zmienia (skok na drugą stronę), ale |x| maleje o 20% na krok. Po 20 krokach x = {{xN|4}}. Wyleciałaby dopiero przy η &gt; 1.' },
      obraz_tytul: 'zmieniaj learning rate, liczbę kroków i start',
      obraz_opis: 'Parabola f(x)=x² z kolejnymi krokami spadku gradientu i paskiem błędu po krokach',
      podpis: '<b class="k-czerwony">Czerwona kropka</b> = start, <b class="k-czerwony">czerwona kreska</b> = styczna (nachylenie = gradient), złote strzałki = kroki, <b class="k-zielony">zielona kropka</b> = gdzie kulka skończyła. Dolny pasek: błąd f(x) po każdym kroku — tak wygląda „krzywa uczenia”.',
      kontrolki: [
        { param: 'eta', typ: 'suwak', min: 0.01, max: 1.1, krok: 0.01, wartosc: 0.1, etykieta: 'learning rate η' },
        { param: 'N', typ: 'suwak', min: 1, max: 30, krok: 1, wartosc: 20, etykieta: 'liczba kroków' },
        { param: 'x0', typ: 'suwak', min: -6, max: 6, krok: 0.5, wartosc: 5, etykieta: 'start x₀' },
      ],
      liczby: [
        { et: 'x po {{N}} krokach', w: '{{xN|4}}', pod: 'błąd f(x) = {{fN|4}}', cz: 'x' },
        { et: 'mnożnik kroku 1 − 2η', w: '{{m|2}}', pod: '|mnożnik| {{m_ocena}}', cz: 'mnoz' },
        { et: 'pierwszy krok', w: '{{x0}} → {{x1|2}}', pod: 'gradient w starcie f′(x₀) = {{grad0|1}}', cz: 'grad' },
        { et: 'do |x| &lt; 0,01', w: '<span class="zw-male">{{k01}}</span>' },
      ],
      slowa: {
        ocena: [
          { gdy: { w: 'eta', od: 1.0001 }, kolor: 'bad', tekst: '<b>Za duży learning rate — rozbieżność.</b> Mnożnik 1 − 2η = {{m|2}}: każdy krok przeskakuje dno i ląduje <i>wyżej</i> niż poprzednio. Po {{N}} krokach |x| = {{xN_abs|1}}. W prawdziwym modelu błąd (loss) rośnie aż do <code>nan</code>.' },
          { gdy: { w: 'eta', od: 0.9999 }, kolor: 'bad', tekst: '<b>η = 1: wieczne odbijanie.</b> Mnożnik −1: kulka skacze między {{x0}} a {{x0_neg}} i nigdy nie schodzi niżej.' },
          { gdy: { w: 'eta', od: 0.5001 }, kolor: 'mid', tekst: '<b>Zygzak.</b> η &gt; 0,5 przeskakuje dno (mnożnik {{m|2}} jest ujemny), ale |mnożnik| &lt; 1, więc skoki maleją. Do |x| &lt; 0,01: {{k01}}.' },
          { gdy: { w: 'eta', od: 0.4999 }, kolor: 'good', tekst: '<b>η = 0,5 — trafienie w jednym kroku.</b> Dla f(x) = x² mnożnik 1 − 2 · 0,5 = 0: pierwszy krok ląduje dokładnie na dnie. W prawdziwych modelach takiego „idealnego” η się nie zna — szuka się go, próbując kilku wartości.' },
          { gdy: { w: 'xN_abs', do: 0.01 }, kolor: 'good', tekst: '<b>Dobrze dobrany krok.</b> Kulka spokojnie zjeżdża i jest przy dnie (do |x| &lt; 0,01: {{k01}}). Każdy krok zmniejsza x o {{zmniejsza_proc|0}}%.' },
          { kolor: 'mid', tekst: '<b>Za mało kroków albo za mały η.</b> Kierunek dobry, ale po {{N}} krokach kulka jest jeszcze w x = {{xN|3}} (błąd {{fN|3}}). Zwiększ liczbę kroków albo η.' },
        ],
        akapity: [
          '<b>Sens.</b> Gradient f′(x) = 2x mówi, jak stromo i w którą stronę rośnie błąd. W starcie x₀ = {{x0}} zbocze ma nachylenie {{grad0|1}} (czerwona styczna). Idziemy w <i>przeciwną</i> stronę (stąd minus we wzorze), a długość kroku to η × nachylenie = {{eta}} × {{grad0|1}} → przesunięcie o {{krok1_abs|2}}. Pierwszy krok: {{x0}} → {{x1|2}}.',
          '<b>Dlaczego kroki maleją same?</b> Bliżej dna zbocze jest łagodniejsze, więc gradient mniejszy — i krok też. Nie trzeba niczego „hamować”: dla x² każdy krok mnoży x przez to samo: 1 − 2η = {{m|2}}.',
          '<b>Learning rate η</b> to główne pokrętło: za mały — dojście trwa wieki; 0 &lt; η &lt; 0,5 — spokojnie; 0,5–1 — zygzakiem; powyżej 1 — wylatuje. W prawdziwych modelach granica nie jest znana z góry — dlatego próbuje się kilku wartości (0,001, 0,01, 0,1) i patrzy na wykres błędu po epokach (dolny pasek).',
          '<b>Wniosek.</b> Malejący dolny pasek = model się uczy. Pasek rosnący = η za duże. Pasek prawie płaski od początku = η za małe albo już jesteś na dnie.',
        ],
      },
      biblioteka: {
        intro: 'Pętli spadku gradientu zwykle nie piszesz sam — robi ją model (<code>SGDRegressor</code>, sieci neuronowe). Dla f(x) = x² NumPy policzy całą historię jedną linijką, bo każdy krok to mnożenie przez (1 − 2η):',
        kod: R`import numpy as np

x0, eta, N = {{x0}}, {{eta}}, {{N}}  #@start lr
historia = x0 * (1 - 2 * eta) ** np.arange(N + 1)   # x po 0, 1, …, N krokach  #@mnoz
print(f"x po {N} krokach: {historia[-1]:.4f}")  #@x
#> x po {{N}} krokach: {{xN|4}}
print(f"błąd f(x) = {historia[-1] ** 2:.4f}")  #@f
#> błąd f(x) = {{fN|4}}`,
        opis: 'W scikit-learn to samo pokrętło nazywa się <code>eta0</code>: <code>SGDRegressor(learning_rate="constant", eta0={{eta}}, max_iter={{N}})</code>. W sieciach neuronowych (Keras, PyTorch) — <code>learning_rate</code> / <code>lr</code> w optymalizatorze.',
      },
      wzor: {
        tex: [R`\cz{x}{x_{\text{nowe}}} = \cz{x}{x} \cz{krok}{- \cz{lr}{\eta}\cdot\cz{grad}{f'(x)}}`,
          R`\cz{f}{f(x) = x^2} \;\Rightarrow\; \cz{grad}{f'(x) = 2x} \;\Rightarrow\; x_{\text{nowe}} = \cz{mnoz}{(1-2\eta)}\cdot x`,
          R`{{x0}} - {{eta}}\cdot({{grad0|1}}) = {{x1|2}}`],
        legenda: [
          ['x', 'x', 'położenie kulki = waga modelu (kropki na paraboli)'],
          ['grad', R`f'(x)`, 'gradient = nachylenie zbocza (czerwona styczna); dla x² to 2x'],
          ['lr', R`\eta`, 'learning rate — ułamek nachylenia, o który idziemy (długość strzałek)'],
          ['krok', R`-\eta f'(x)`, 'cały krok; minus = w dół zbocza, przeciwnie do gradientu (złote strzałki)'],
          ['mnoz', '1-2\\eta', 'mnożnik: |…| &lt; 1 → zbiega, &gt; 1 → rozbiega'],
          ['f', 'f(x)', 'błąd — parabola i dolny pasek'],
        ],
        python: R`def f(x): return x ** 2  #@f
def gradient(x): return 2 * x  #@grad
x = {{x0}}  #@start
eta = {{eta}}  #@lr
for krok in range({{N}}):
    x = x - eta * gradient(x)   # krok w DÓŁ zbocza  #@krok x
print(f"x = {x:.4f}, f(x) = {f(x):.4f}")
#> x = {{xN_petla|4}}, f(x) = {{fN_petla|4}}`,
      },
      wynika: {
        strefy: [
          { kolor: 'good', gdy: { w: 'eta', do: 0.5001 }, html: '<b>η ≤ 0,5</b>: spokojne zjeżdżanie — bezpieczne, ale przy bardzo małym η potrzeba wielu kroków (epok).' },
          { kolor: 'mid', gdy: { w: 'eta', od: 0.5001, do: 0.9999 }, html: '<b>0,5 &lt; η &lt; 1</b>: zygzak przez dno; dochodzi, ale nerwowo. W prawdziwych modelach to sygnał, żeby zmniejszyć η.' },
          { kolor: 'bad', gdy: { w: 'eta', od: 0.9999 }, html: '<b>η ≥ 1</b>: odbijanie albo rozbieganie — błąd nie maleje, w treningu sieci zobaczysz <code>nan</code>. Zmniejsz η (zwykle 10×).' },
        ],
        praktyka: '<b>W praktyce DA/ML:</b> <code>SGDRegressor</code>/<code>SGDClassifier</code> (parametr <code>eta0</code>), <code>MLPClassifier(learning_rate_init=…)</code>, w Keras <code>optimizers.Adam(learning_rate=…)</code>. <b>Zaraz po tym pojęciu:</b> skalowanie cech (<code>StandardScaler</code>) — bez niego „miska” jest wydłużona i kroki zygzakują; krzywa uczenia (błąd po epokach, jak dolny pasek); mini-batch / SGD (gradient liczony z części danych). <i>Co dalej:</i> sieci neuronowe — wag są tysiące, ale reguła ta sama: w ← w − η · gradient.',
      },
      zadania: [
        { tresc: '<b>A.</b> Ustaw η tak, żeby kulka trafiła w dno w jednym kroku.', warunek: { w: 'eta', od: 0.495, do: 0.505 }, stan: 'η = {{eta}} · po 1. kroku x = {{x1|3}}', ok: 'Jeden krok i dno!', podpowiedz: 'Mnożnik 1 − 2η musi wynosić 0.' },
        { tresc: '<b>B.</b> Ustaw start x₀ = 5 i η = 0,05, a potem dobierz <i>najmniejszą</i> liczbę kroków, przy której |x| &lt; 0,5.', warunek: [{ w: 'eta', od: 0.0499, do: 0.0501 }, { w: 'x0', rowne: 5 }, { w: 'xN_abs', do: 0.5 }, { w: 'xprev_abs', od: 0.5 }], stan: 'x₀ = {{x0}} · η = {{eta}} · kroków {{N}} · |x| = {{xN_abs|3}}', ok: 'Dokładnie tyle kroków potrzeba.', podpowiedz: 'Każdy krok mnoży x przez 0,9. Ile razy trzeba pomnożyć 5 przez 0,9, żeby zejść poniżej 0,5?' },
        { tresc: '<b>C.</b> Start x = 4, η = 0,25, f(x) = x². Ile wynosi x po jednym kroku?', odpowiedz: 2, tolerancja: 0.001, wyjasnienie: 'Gradient 2 · 4 = 8; krok η · 8 = 2; x = 4 − 2 = 2 (czyli mnożnik 1 − 2 · 0,25 = 0,5).' },
      ],
    },

    // ───────────── 5. REGULARYZACJA RIDGE ─────────────
    'metoda-ml-regularyzacja-1': {
      model: 'ridge',
      takze: ['pojecie-regularyzacja'],
      zajawka: 'suwak alpha: wagi się kurczą, strata = błąd + kara',
      lead: 'Sześć mieszkań i dwie cechy, które mówią prawie to samo: metraż zmierzony (x₁) i metraż z ogłoszenia (x₂). Zwykła regresja daje dziwne wagi: +2,61 i −0,61. Ridge dokłada „rachunek za duże wagi” — suwak alpha mówi, jak drogi jest ten rachunek.',
      przewidz: { pytanie: 'Ustawiamy ogromne alpha = 1000. Co stanie się z wagami?',
        opcje: ['nic — dane są te same', 'obie wagi spadną prawie do zera', 'jedna waga spadnie do zera, druga urośnie'], poprawna: 1, ustaw: { alpha: 1000 },
        wyjasnienie: 'Przy alpha = 1000 wagi to {{w1|3}} i {{w2|3}}: kara za duże wagi jest tak droga, że modelowi „opłaca się” prawie nic nie umieć (R² = {{r2|2}}). Pojedyncze wagi do zera ściąga Lasso (L1), nie Ridge.' },
      obraz_tytul: 'przesuwaj alpha',
      obraz_opis: 'Ścieżka regularyzacji: wagi w zależności od alpha oraz słupek straty = błąd + kara',
      podpis: 'Po lewej <b>ścieżka regularyzacji</b>: <b class="k-niebieski">w₁</b> i <b class="k-pomaranczowy">w₂</b> dla każdego alpha (oś w skali logarytmicznej; „0” = zwykła regresja), przerywana linia = Twoje alpha. Po prawej (na telefonie pod spodem) słupek straty: <b class="k-niebieski">błąd</b> + <b class="k-zloty-ciemny">kara</b>.',
      kontrolki: [
        { param: 'alpha', typ: 'suwak', wartosci: [0, 0.01, 0.1, 0.3, 1, 3, 10, 30, 100, 300, 1000], wartosc: 1, etykieta: 'alpha (siła kary)' },
      ],
      liczby: [
        { et: 'wagi w₁ · w₂', w: '{{w1|2}} · {{w2|2}}', pod: 'LinearRegression: {{lr_w1|2}} · {{lr_w2|2}}', cz: 'w' },
        { et: 'błąd Σ(y − ŷ)²', w: '{{sse|3}}', pod: 'R² na treningu {{r2|3}}', cz: 'mse' },
        { et: 'kara alpha · Σw²', w: '{{kara|3}}', pod: '{{alpha}} × {{suma_w2|3}}', cz: 'kara' },
        { et: 'strata = błąd + kara', w: '{{strata|3}}', pod: 'kara to {{udzial_kary|0}}% straty' },
      ],
      slowa: {
        ocena: [
          { gdy: { w: 'alpha', do: 0.005 }, kolor: 'bad', tekst: '<b>alpha = 0 → zwykła LinearRegression.</b> Wagi {{w1|2}} i {{w2|2}}: model „wierzy” drobnym różnicom między kopiami metrażu — jedna waga duża, druga ujemna. Błąd na treningu najmniejszy ({{sse|3}}), ale na nowych danych takie wagi są niestabilne (przeuczenie).' },
          { gdy: { w: 'alpha', do: 0.5 }, kolor: 'mid', tekst: '<b>Słaby hamulec.</b> Wagi {{w1|2}} i {{w2|2}} już się do siebie zbliżają, błąd prawie bez zmian ({{sse|3}}).' },
          { gdy: { w: 'r2', od: 0.9 }, kolor: 'good', tekst: '<b>Rozsądny kompromis.</b> Wagi {{w1|2}} i {{w2|2}} są podobne — model dzieli „zasługę” po równo między kopie metrażu. R² na treningu wciąż {{r2|3}}.' },
          { gdy: { w: 'r2', od: 0.5 }, kolor: 'mid', tekst: '<b>Hamulec zaczyna szkodzić.</b> Wagi skurczyły się do {{w1|2}} i {{w2|2}}, R² na treningu spadło do {{r2|2}} — model gorzej trafia nawet w dane, które zna.' },
          { kolor: 'bad', tekst: '<b>Za mocny hamulec — niedouczenie.</b> Wagi {{w1|3}} i {{w2|3}}, R² na treningu tylko {{r2|2}}. Model prawie nic nie umie: przewiduje niemal samą średnią.' },
        ],
        akapity: [
          '<b>Sens.</b> Zwykła regresja szuka wag dających najmniejszy błąd — za wszelką cenę. Ridge szuka najmniejszej <b>straty</b> = błąd + alpha · (w₁² + w₂²). Duże wagi kosztują, więc model wybiera mniejsze, rozsądniejsze — nawet jeśli błąd na treningu trochę rośnie.',
          '<b>Co widać.</b> Teraz alpha = {{alpha}}: wagi {{w1|2}} i {{w2|2}}, błąd {{sse|3}}, kara {{kara|3}}. Na ścieżce regularyzacji: im dalej w prawo, tym bliżej zera obie linie. Najpierw znika „wojna” między kopiami (+2,61 i −0,61 → po równo), potem obie wagi kurczą się razem.',
          '<b>Ważne.</b> Ridge kurczy wagi <i>w stronę</i> zera, ale (prawie) nigdy do zera — obie cechy zostają w modelu. Wyzerować cechę potrafi Lasso (kara |w| zamiast w²).',
          '<b>Wniosek.</b> alpha to pokrętło między przeuczeniem (alpha ≈ 0, wagi wariują) a niedouczeniem (alpha ogromne, wagi ≈ 0). Najlepsze alpha wybiera się walidacją krzyżową (<code>RidgeCV</code>), a cechy trzeba wcześniej wystandaryzować — inaczej kara karze cechy za jednostki, a nie za ważność.',
        ],
      },
      biblioteka: {
        intro: 'To samo w scikit-learn — alpha z suwaka trafia do <code>Ridge(alpha=…)</code>:',
        kod: R`import numpy as np
from sklearn.linear_model import Ridge

X = np.array([[1, 1.2], [2, 1.8], [3, 3.1], [4, 4.2], [5, 4.8], [6, 6.1]])
y = np.array([1.9, 4.2, 6.1, 7.8, 10.1, 12.1])
model = Ridge(alpha={{alpha}}).fit(X, y)  #@alpha
w1, w2 = model.coef_  #@w
print(f"wagi: {w1:.2f}  {w2:.2f}")  #@w
#> wagi: {{w1|2}}  {{w2|2}}
blad = ((y - model.predict(X)) ** 2).sum()  #@mse
kara = {{alpha}} * (w1 ** 2 + w2 ** 2)  #@kara alpha
print(f"błąd {blad:.3f} + kara {kara:.3f} = strata {blad + kara:.3f}")
#> błąd {{sse|3}} + kara {{kara|3}} = strata {{strata|3}}
print(f"R² = {model.score(X, y):.3f}")
#> R² = {{r2|3}}`,
        opis: 'Wyraz wolny (<code>model.intercept_</code>) nie jest karany. W <code>LogisticRegression</code> od sklearn 1.10 to samo pokrętło też nazywa się <code>alpha</code>. W starszym kodzie jest tam <code>C</code> = 1 / alpha, więc mniejsze C = mocniejsza kara.',
      },
      wzor: {
        intro: 'Uwaga: w sklearn błąd to <b>suma</b> kwadratów pomyłek, nie średnia. W podręcznikach często pisze się MSE + α·Σw² — to ten sam pomysł, różni się tylko skala alpha.',
        tex: [R`\text{strata} = \cz{mse}{\sum_i (y_i-\hat{y}_i)^2} + \cz{alpha}{\alpha}\cdot\cz{kara}{\sum_j w_j^2}`,
          R`= {{sse|3}} + {{alpha}}\cdot {{suma_w2|3}} = {{strata|3}}`],
        legenda: [
          ['mse', R`\sum (y_i-\hat{y}_i)^2`, 'błąd na treningu (niebieska część słupka)'],
          ['alpha', R`\alpha`, 'siła kary — suwak (przerywana linia na ścieżce)'],
          ['kara', R`\sum w_j^2`, 'suma kwadratów wag; razem z alpha = złota część słupka'],
          ['w', 'w_j', 'wagi — linie i kropki na ścieżce regularyzacji'],
        ],
        python: R`X = [[1, 1.2], [2, 1.8], [3, 3.1], [4, 4.2], [5, 4.8], [6, 6.1]]
y = [1.9, 4.2, 6.1, 7.8, 10.1, 12.1]
alpha = {{alpha}}  #@alpha
n = len(y)
m1, m2, my = sum(r[0] for r in X) / n, sum(r[1] for r in X) / n, sum(y) / n
u = [r[0] - m1 for r in X]; v = [r[1] - m2 for r in X]; z = [t - my for t in y]   # środkujemy
s11 = sum(a * a for a in u); s12 = sum(a * b for a, b in zip(u, v)); s22 = sum(b * b for b in v)
s1y = sum(a * c for a, c in zip(u, z)); s2y = sum(b * c for b, c in zip(v, z))
A, D = s11 + alpha, s22 + alpha        # (XᵀX + alpha·I) — alpha dodana na przekątną  #@alpha
det = A * D - s12 * s12
w1 = (D * s1y - s12 * s2y) / det  #@w
w2 = (A * s2y - s12 * s1y) / det  #@w
print(f"wagi: {w1:.2f}  {w2:.2f}")
#> wagi: {{w1_py|2}}  {{w2_py|2}}`,
        po: 'Bez alpha (alpha = 0) to zwykłe równanie regresji. Dodanie alpha na przekątną robi dwie rzeczy: zmniejsza wagi i „naprawia” układ, gdy cechy są prawie takie same (det przestaje być bliski zera).',
      },
      wynika: {
        strefy: [
          { kolor: 'bad', gdy: { w: 'alpha', do: 0.005 }, html: '<b>alpha ≈ 0</b>: zwykła regresja; przy podobnych cechach wagi wariują (przeuczenie, niestabilność).' },
          { kolor: 'good', gdy: [{ w: 'alpha', od: 0.005 }, { w: 'r2', od: 0.9 }], html: '<b>Umiarkowane alpha</b>: wagi rozsądne i stabilne, błąd na treningu prawie bez zmian — zwykle najlepsze wyniki na nowych danych.' },
          { kolor: 'bad', gdy: { w: 'r2', do: 0.9 }, html: '<b>Za duże alpha</b>: wagi ściśnięte do zera, model nie trafia nawet w dane treningowe (niedouczenie).' },
        ],
        praktyka: '<b>W praktyce:</b> <code>Ridge(alpha=…)</code>, w sieciach <code>MLPClassifier(alpha=…)</code>, w regresji logistycznej od sklearn 1.10 też <code>alpha</code> (dawniej <code>C</code>). <b>Zaraz potem:</b> standaryzacja cech przed karą (<code>make_pipeline(StandardScaler(), Ridge())</code>), dobór alpha walidacją (<code>RidgeCV(alphas=[0.1, 1, 10, 100])</code> albo <code>GridSearchCV</code>), porównanie z <code>Lasso</code> (zeruje cechy) i <code>ElasticNet</code>. <i>Co dalej:</i> kompromis bias–wariancja i krzywe walidacyjne.',
      },
      zadania: [
        { tresc: '<b>A.</b> Znajdź alpha, przy którym obie wagi różnią się o mniej niż 0,1, a R² na treningu jest wciąż co najmniej 0,95.', warunek: [{ w: 'roznica_w', do: 0.1 }, { w: 'r2', od: 0.95 }], stan: 'alpha = {{alpha}} · |w₁ − w₂| = {{roznica_w|3}} · R² = {{r2|3}}', ok: 'Tak wygląda dobry kompromis.', podpowiedz: 'Za małe alpha — wagi się różnią; za duże — R² spada. Szukaj pośrodku.' },
        { tresc: '<b>B.</b> Ustaw najmniejsze alpha, przy którym R² na treningu spada poniżej 0,5 (niedouczenie).', warunek: [{ w: 'r2', do: 0.5 }, { w: 'alpha', do: 101 }], stan: 'alpha = {{alpha}} · R² = {{r2|3}}', ok: 'Od tego alpha model przestaje cokolwiek umieć.', podpowiedz: 'Patrz na liczbę „R² na treningu” pod błędem.' },
        { tresc: '<b>C.</b> Wagi w = [3, 4], alpha = 2. Ile wynosi kara alpha · Σw²?', odpowiedz: 50, tolerancja: 0.001, wyjasnienie: 'Σw² = 3² + 4² = 9 + 16 = 25; kara = 2 · 25 = 50.' },
      ],
    },
  };
})();
