// GRAF POJĘĆ — nawigacja „skąd się bierze ⬆ / do czego prowadzi ⬇".
// JEDNO źródło prawdy: zapisujemy tylko krawędzie „A → B" (A prowadzi do B).
// „Skąd" dla B wylicza się automatycznie z tych samych krawędzi (brak rozjazdów).
// Zakres na teraz: algebra → statystyka → prawdopodobieństwo. Mechanizm jest ogólny —
// kolejne działy (wizualizacja, ML, sieci) to tylko dopisanie krawędzi.
(function () {
  // [od, do, „dlaczego” — po ludzku]
  const KRAWEDZIE = [
    // --- algebra ---
    ['pojecie-wektor', 'pojecie-macierz', 'macierz to wektory ułożone w tabelę'],
    ['pojecie-wektor', 'normy-i-odleglosci', 'norma = długość wektora'],
    ['pojecie-macierz', 'pojecie-transpozycja', 'transpozycja = położenie tabeli na boku'],
    ['pojecie-macierz', 'pojecie-mnozenie-macierzy', 'dwie macierze można przez siebie pomnożyć'],
    ['pojecie-transpozycja', 'pojecie-kowariancja', 'kowariancja to Xc.T @ Xc'],
    ['pojecie-mnozenie-macierzy', 'pojecie-kowariancja', 'mnożenie sumuje wspólne ruchy cech'],
    ['pojecie-mnozenie-macierzy', 'pojecie-regresja', 'predykcja = X @ wagi'],
    ['pojecie-mnozenie-macierzy', 'pojecie-siec-neuronowa', 'każda warstwa sieci to mnożenie macierzy'],
    ['normy-i-odleglosci', 'pojecie-kowariancja', 'w środku są kwadraty — norma L2'],
    ['normy-i-odleglosci', 'pojecie-knn', 'kNN szuka najmniejszej odległości'],
    ['normy-i-odleglosci', 'pojecie-regularyzacja', 'L1/L2 karzą za duże wagi'],
    ['pojecie-standaryzacja', 'pojecie-regularyzacja', 'przed regularyzacją cechy trzeba wystandaryzować'],
    // --- statystyka opisowa ---
    ['pojecie-srednia', 'pojecie-wariancja', 'wariancja = średni kwadrat odchylenia od średniej'],
    ['pojecie-srednia', 'pojecie-kowariancja', 'najpierw odejmujemy średnie (centrowanie)'],
    ['pojecie-srednia', 'pojecie-standaryzacja', 'z-score odejmuje średnią'],
    ['pojecie-srednia', 'pojecie-srednia-ruchoma', 'średnia liczona w przesuwanym okienku'],
    ['pojecie-srednia', 'pojecie-mediana', 'gdy są wartości odstające — środek odporny na nie'],
    ['pojecie-histogram', 'pojecie-rozklad-normalny', 'kształt histogramu podpowiada rozkład'],
    ['pojecie-mediana', 'pojecie-percentyl', 'mediana = 50. percentyl'],
    ['pojecie-mediana', 'pojecie-boxplot', 'kreska w środku pudełka to mediana'],
    ['pojecie-percentyl', 'pojecie-outlier', 'odstające = daleko poza kwartylami'],
    ['pojecie-wariancja', 'pojecie-odchylenie-standardowe', 'odchylenie = pierwiastek z wariancji'],
    ['pojecie-wariancja', 'pojecie-kowariancja', 'kowariancja to „wariancja dwóch cech naraz”'],
    ['pojecie-wariancja', 'pojecie-bias-wariancja', 'wariancja modelu = jak skacze przy innych danych'],
    ['pojecie-odchylenie-standardowe', 'pojecie-standaryzacja', 'z-score dzieli przez odchylenie'],
    ['pojecie-odchylenie-standardowe', 'pojecie-korelacja', 'korelacja = kowariancja ÷ (odchylenie × odchylenie)'],
    ['pojecie-odchylenie-standardowe', 'pojecie-rozklad-normalny', 'szerokość dzwonu to odchylenie'],
    ['pojecie-odchylenie-standardowe', 'pojecie-przedzial-ufnosci', 'większy rozrzut = szerszy przedział'],
    ['pojecie-kowariancja', 'pojecie-korelacja', 'korelacja = kowariancja przeskalowana do −1…+1'],
    ['pojecie-kowariancja', 'pojecie-redukcja-wymiarow', 'PCA startuje z macierzy kowariancji'],
    ['pojecie-kowariancja', 'pojecie-regresja', 'nachylenie prostej = kowariancja ÷ wariancja'],
    ['pojecie-korelacja', 'pojecie-wykres-rozrzutu', 'na scatterze widać korelację gołym okiem'],
    ['pojecie-korelacja', 'pojecie-istotnosc-korelacji', 'czy ta korelacja nie jest przypadkiem?'],
    ['pojecie-korelacja', 'pojecie-korelacja-rangowa', 'gdy związek jest monotoniczny, ale nie prosty'],
    ['pojecie-korelacja', 'pojecie-mapa-ciepla', 'heatmapa pokazuje całą macierz korelacji'],
    ['pojecie-korelacja', 'pojecie-regresja', 'silna korelacja → dobra prosta do przewidywania'],
    ['pojecie-korelacja', 'pojecie-redukcja-wymiarow', 'mocno skorelowane cechy można ścisnąć'],
    ['pojecie-standaryzacja', 'pojecie-korelacja', 'kowariancja policzona na z-score = korelacja'],
    ['pojecie-standaryzacja', 'pojecie-knn', 'bez skalowania duże liczby „przegłosują” małe'],
    ['pojecie-standaryzacja', 'pojecie-spadek-gradientu', 'na przeskalowanych cechach schodzi szybciej'],
    ['pojecie-standaryzacja', 'pojecie-redukcja-wymiarow', 'przed PCA zwykle skalujemy cechy'],
    ['pojecie-normalizacja', 'pojecie-knn', 'min-max też wyrównuje skale'],
    ['pojecie-normalizacja', 'pojecie-siec-neuronowa', 'sieci lubią wejścia w małym zakresie'],
    ['pojecie-redukcja-wymiarow', 'pojecie-klasteryzacja', 'po ściśnięciu cech łatwiej grupować'],
    // --- prawdopodobieństwo ---
    ['pojecie-prawdopodobienstwo', 'pojecie-rozklad-dwumianowy', 'ile sukcesów w n próbach'],
    ['pojecie-prawdopodobienstwo', 'pojecie-rozklad-poissona', 'ile zdarzeń w danym czasie'],
    ['pojecie-prawdopodobienstwo', 'pojecie-rozklad-normalny', 'najczęstszy „kształt” danych — dzwon'],
    ['pojecie-prawdopodobienstwo', 'pojecie-hipoteza-zerowa', 'p-value to prawdopodobieństwo'],
    ['pojecie-prawdopodobienstwo', 'pojecie-bootstrap', 'losowanie ze zwracaniem'],
    ['pojecie-rozklad-dwumianowy', 'pojecie-rozklad-poissona', 'dużo prób, małe p → Poisson'],
    ['pojecie-rozklad-dwumianowy', 'pojecie-rozklad-normalny', 'dużo prób → kształt dzwonu'],
    ['pojecie-rozklad-normalny', 'pojecie-standaryzacja', 'z-score mówi, ile odchyleń od środka'],
    ['pojecie-rozklad-normalny', 'pojecie-outlier', 'dalej niż ~3 odchylenia = podejrzane'],
    ['pojecie-rozklad-normalny', 'pojecie-przedzial-ufnosci', '95% = ok. ±2 odchylenia'],
    ['pojecie-rozklad-normalny', 'pojecie-test-t', 'test t zakłada kształt zbliżony do dzwonu'],
    ['pojecie-rozklad-normalny', 'pojecie-skosnosc-kurtoza', 'o ile dane odbiegają od dzwonu'],
    ['pojecie-hipoteza-zerowa', 'pojecie-test-t', 'test t sprawdza „brak różnicy średnich”'],
    ['pojecie-hipoteza-zerowa', 'pojecie-test-chi-kwadrat', 'chi-kwadrat sprawdza „brak związku kategorii”'],
    ['pojecie-hipoteza-zerowa', 'pojecie-przedzial-ufnosci', 'przedział to druga strona tej samej monety'],
    ['pojecie-hipoteza-zerowa', 'pojecie-istotnosc-korelacji', 'H₀: cechy nie mają związku (r = 0)'],
    ['pojecie-bootstrap', 'pojecie-przedzial-ufnosci', 'przedział z tysięcy losowań'],
    ['pojecie-test-t', 'pojecie-wielkosc-efektu', 'istotne ≠ duże — sprawdź d Cohena'],
    ['pojecie-hipoteza-zerowa', 'pojecie-test-t-jednej-proby', 'H₀: średnia = obiecana wartość'],
    ['pojecie-rozklad-normalny', 'pojecie-test-t-jednej-proby', 'p z rozkładu t — krewnego dzwonu'],
    ['pojecie-test-t-jednej-proby', 'pojecie-test-t', 'druga grupa zamiast jednej liczby'],
    ['pojecie-test-t', 'pojecie-anova', 'więcej niż dwie grupy naraz'],
    ['pojecie-wariancja', 'pojecie-anova', 'F = rozrzut między grupami ÷ rozrzut w grupach'],
    ['pojecie-srednia', 'pojecie-clt', 'średnie z wielu prób'],
    ['pojecie-rozklad-normalny', 'pojecie-clt', 'kiedy średnie układają się w dzwon'],
    ['pojecie-clt', 'pojecie-przedzial-ufnosci', 'dlatego przedział dla średniej działa'],
    ['pojecie-clt', 'pojecie-test-t', 'dlatego test t działa na dużych próbach'],
    ['pojecie-rozklad-normalny', 'pojecie-test-ks', 'czy dane pasują do dzwonu (albo innego rozkładu)'],
    ['pojecie-hipoteza-zerowa', 'pojecie-test-ks', 'H₀: rozkłady są takie same'],
    ['pojecie-prawdopodobienstwo', 'pojecie-bayes-ab', 'szansa, że B lepsze od A'],
    ['pojecie-hipoteza-zerowa', 'pojecie-bayes-ab', 'inne podejście: zamiast p — prawdopodobieństwo'],
    ['pojecie-przedzial-ufnosci', 'pojecie-wielkosc-efektu', 'jak szeroki jest efekt, a nie tylko czy jest'],
    ['pojecie-rozklad-dwumianowy', 'pojecie-bayes-ab', 'konwersja = sukcesy w n wizytach'],
    ['pojecie-rozklad-dwumianowy', 'pojecie-test-chi-kwadrat', 'kupił / nie kupił w dwóch grupach → tabela 2 × 2'],
    ['pojecie-test-chi-kwadrat', 'pojecie-bayes-ab', 'ta sama tabela A/B — pytanie „o ile pewnie B lepsze?”'],
  ];

  // Narzędzia w kodzie (Leksykon) — [id, etykieta]. Etykieta mówi, JAKI to rodzaj skrzynki:
  // sama nazwa = gotowa funkcja · „ręcznie:” = liczone krok po kroku · „wariant:” = odmiana tego samego
  // · „obok:” = pokrewne narzędzie · „uwaga:” = pułapka. STAŁA KOLEJNOŚĆ: funkcja → ręcznie → wariant → obok → uwaga.
  const NARZEDZIA = {
    'pojecie-kowariancja': [['metoda-numpy-dodatkowe-funkcje-12', 'np.cov / np.corrcoef']],
    'pojecie-korelacja': [['metoda-numpy-dodatkowe-funkcje-12', 'np.corrcoef'], ['metoda-29-korelacja-i-korelacje-rangowe-1', 'stats.pearsonr'], ['metoda-ml-regresja-poglebienie-4', 'obok: VIF — współliniowość cech'], ['pojecie-korelacja', 'uwaga: korelacja ≠ przyczynowość']],
    'pojecie-istotnosc-korelacji': [['metoda-29-korelacja-i-korelacje-rangowe-1', 'stats.pearsonr (r i p)'], ['metoda-29-korelacja-i-korelacje-rangowe-6', 'ręcznie: p-value korelacji']],
    'pojecie-korelacja-rangowa': [['metoda-29-korelacja-i-korelacje-rangowe-2', 'stats.spearmanr']],
    'pojecie-wariancja': [['metoda-26-statystyki-opisowe-i-zmiennosc-5', 'np.var() / var()']],
    'pojecie-standaryzacja': [['metoda-porownania-zscore-2', 'ręcznie: z-score (NumPy, broadcasting)']],
    'normy-i-odleglosci': [['metoda-linalg-5', 'odległość = norma różnicy: np.linalg.norm(a - b)']],
    'pojecie-outlier': [['metoda-26-statystyki-opisowe-i-zmiennosc-4', 'np.percentile() + IQR']],
    'pojecie-skosnosc-kurtoza': [['metoda-26-statystyki-opisowe-i-zmiennosc-6', 'ręcznie: skośność'], ['metoda-26-statystyki-opisowe-i-zmiennosc-7', 'ręcznie: kurtoza']],
    'pojecie-rozklad-normalny': [['metoda-31-test-normalnosci-rozkladu-2', 'obok: Q-Q plot'], ['metoda-31-test-normalnosci-rozkladu-1', 'obok: test Jarque-Bera']],
    'pojecie-rozklad-dwumianowy': [['metoda-27-rozklady-zmiennych-dyskretnych-1', 'stats.binom.pmf']],
    'pojecie-rozklad-poissona': [['metoda-27-rozklady-zmiennych-dyskretnych-2', 'stats.poisson.pmf']],
    'pojecie-hipoteza-zerowa': [['metoda-30-testowanie-hipotez-testy-ab-4', 'ręcznie: test permutacyjny'], ['metoda-34-ab-testing-i-przedzialy-ufnosci-3', 'obok: moc testu — wielkość próby'], ['metoda-30-testowanie-hipotez-testy-ab-bonferroni', 'uwaga: wiele testów — korekta Bonferroniego']],
    'pojecie-test-t': [['metoda-30-testowanie-hipotez-testy-ab-1', 'stats.ttest_ind'], ['metoda-30-testowanie-hipotez-testy-ab-3', 'wariant: test t Welcha']],
    'pojecie-test-t-jednej-proby': [['metoda-30-testowanie-hipotez-testy-ab-6', 'stats.ttest_1samp'], ['metoda-30-testowanie-hipotez-testy-ab-2', 'ręcznie: test t jednej próbki']],
    'pojecie-anova': [['metoda-30-testowanie-hipotez-testy-ab-7', 'stats.f_oneway'], ['metoda-30-testowanie-hipotez-testy-ab-bonferroni', 'uwaga: pary grup — korekta Bonferroniego']],
    'pojecie-clt': [['metoda-28-rozklad-normalny-i-ciaglosc-8', 'ręcznie: symulacja CLT'], ['metoda-pojecia-podstawowe-statystyki-4', 'obok: prawo wielkich liczb']],
    'pojecie-test-ks': [['metoda-31-test-normalnosci-rozkladu-3', 'stats.kstest / ks_2samp']],
    'pojecie-bayes-ab': [['metoda-34-ab-testing-i-przedzialy-ufnosci-5', 'ręcznie: bayesowski A/B (rozkład Beta)'], ['metoda-34-ab-testing-i-przedzialy-ufnosci-1', 'obok: z-test dla proporcji']],
    'pojecie-wielkosc-efektu': [['metoda-30-testowanie-hipotez-testy-ab-5', 'ręcznie: d Cohena']],
    'pojecie-przedzial-ufnosci': [['metoda-34-ab-testing-i-przedzialy-ufnosci-2', 'wariant: dla różnicy proporcji (Wald)'], ['metoda-34-ab-testing-i-przedzialy-ufnosci-1', 'obok: z-test dla proporcji']],
    'pojecie-bootstrap': [['metoda-34-ab-testing-i-przedzialy-ufnosci-4', 'ręcznie: bootstrap — przedział ufności']],
    'pojecie-test-chi-kwadrat': [['metoda-33-test-chi-kwadrat-1', 'ręcznie: statystyka chi² (O−E)²/E'], ['metoda-33-test-chi-kwadrat-3', 'obok: V Craméra — siła związku'], ['metoda-34-ab-testing-i-przedzialy-ufnosci-1', 'obok: z-test dla proporcji (przy 2 × 2 daje to samo p)']],
    'pojecie-redukcja-wymiarow': [['metoda-linalg-12', 'ręcznie: np.linalg.eigh — wartości/wektory własne']],
  };


  // Znane zastosowania, których JESZCZE NIE MA w kompendium → auto-autor
  const BRAKI = {
    'pojecie-kowariancja': ['odległość Mahalanobisa'],
    'pojecie-odchylenie-standardowe': ['błąd standardowy średniej (SE)'],
    'pojecie-prawdopodobienstwo': ['prawdopodobieństwo warunkowe i twierdzenie Bayesa', 'wartość oczekiwana'],
    'pojecie-rozklad-normalny': ['test Shapiro-Wilka'],
    'pojecie-hipoteza-zerowa': ['błędy I i II rodzaju'],
    'pojecie-test-t': ['test t dla par (przed / po)', 'test Manna-Whitneya (bez założenia dzwonu)'],
    'pojecie-test-t-jednej-proby': ['test Wilcoxona (bez założenia dzwonu)'],
    'pojecie-bayes-ab': ['rozkład Beta'],
    'pojecie-test-chi-kwadrat': ['stats.chi2_contingency — gotowa funkcja (i poprawka Yatesa)', 'test dokładny Fishera (małe liczności)', 'test dopasowania chi-kwadrat (czy dane pasują do rozkładu)'],
    'pojecie-rozklad-dwumianowy': ['przedział Wilsona dla proporcji'],
    'pojecie-rozklad-poissona': ['nadmierna dyspersja (wariancja > średnia)'],
    'pojecie-anova': ['test Levene’a (czy wariancje są równe)', 'test Kruskala-Wallisa (ANOVA bez założenia dzwonu)', 'test Tukeya (które pary grup się różnią)'],
  };


    // Karta pojęcia pokazuje TYLKO wejście do łańcucha — cała nawigacja „skąd ⬆ / do czego ⬇”
  // dzieje się w łańcuchu (js/lancuch.js), nie w chipach pod definicją.
  function blok(id) {
    if (!(window.LC && LC.ma(id))) return '';
    return '<div class="gr-blok"><button class="gr-lancuch" data-lc="' + id + '">🔗 Otwórz łańcuch — skąd się bierze ⬆ i do czego prowadzi ⬇'
      + (LC.maDane && LC.maDane(id) ? ' (na wspólnych danych)' : '') + '</button></div>';
  }

  // Doklej blok grafu do KAŻDEGO renderu konceptu (strona, wyszukiwarka, nakładka).
  if (typeof renderujKomorke === 'function') {
    const oryg = renderujKomorke;
    window.renderujKomorke = renderujKomorke = function (c, eid) {
      let h = oryg(c, eid);
      if (c && c.type === 'koncept') h += blok(c.id);
      return h;
    };
  }

  // Kliknięcie w „🔗 Otwórz łańcuch” (delegacja — działa też w treściach dorenderowanych później).
  document.addEventListener('click', function (e) {
    const t = e.target.closest && e.target.closest('[data-lc]');
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    if (window.Nakladka) window.Nakladka.zamknij();
    if (window.LC) window.LC.otworz(t.getAttribute('data-lc'));
  }, true);

  window.GRAF = { KRAWEDZIE, NARZEDZIA, BRAKI, blok };
})();
