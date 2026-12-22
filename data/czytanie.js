// „Jak czytać wynik” — własność POJĘCIA (Słownik), pokazywana też przy funkcjach (pole czytanie_z). Edytuj tu, zmienia się wszędzie.
window.CZYTANIE = {
 "korelacja": {
  "co": "Czytasz dwie liczby: r (siła i kierunek związku liniowego, od −1 do 1) oraz — jeśli funkcja ją podaje — p (czy to nie szum). Te same progi dla .corr(), np.corrcoef i pearsonr.",
  "strefy": [
   [
    "|r| &lt; 0.1",
    "praktycznie brak związku liniowego",
    "numer buta a zarobki",
    "—"
   ],
   [
    "0.1…0.3",
    "słaby",
    "wzrost a waga u dzieci w jednym wieku",
    "raczej nie buduj na tym decyzji"
   ],
   [
    "0.3…0.7",
    "umiarkowany",
    "godziny nauki a wynik",
    "warto uwzględnić w modelu"
   ],
   [
    "|r| &gt; 0.7",
    "silny",
    "temperatura a zużycie klimatyzacji",
    "sprawdź wykres — czy to nie jeden outlier"
   ],
   [
    "p &lt; 0.05",
    "związek widać ponad szum (przy tej liczbie punktów)",
    "",
    "p nie mówi o sile — małe r przy ogromnym n też da małe p"
   ]
  ],
  "uwaga": "Znak r: + rosną razem, − jedna rośnie, druga maleje. Korelacja to nie przyczynowość. df.corr() i np.corrcoef NIE podają p — istotność pary sprawdzisz przez stats.pearsonr."
 },
 "r2": {
  "co": "Jaka część zmienności targetu jest wyjaśniona przez model (na zbiorze testowym).",
  "strefy": [
   [
    "&lt; 0",
    "gorzej niż zawsze zgadywać średnią",
    "model przeuczony albo zły",
    "sprawdź dane i podział; zacznij od prostszego modelu"
   ],
   [
    "0…0.3",
    "słabo",
    "ceny domów tylko z roku budowy",
    "brakuje ważnych cech"
   ],
   [
    "0.3…0.7",
    "umiarkowanie — typowe dla danych o ludziach / sprzedaży",
    "sprzedaż z ceny i reklamy",
    "często wystarcza do decyzji"
   ],
   [
    "0.7…0.95",
    "dobrze",
    "zużycie energii z temperatury",
    "porównaj z wynikiem na treningu — duża różnica = przeuczenie"
   ],
   [
    "&gt; 0.95",
    "podejrzanie dobrze",
    "",
    "sprawdź wyciek danych (target w cechach, skalowanie przed podziałem)"
   ]
  ],
  "uwaga": "Wysokie R² nie znaczy, że błąd jest mały w złotówkach — patrz też na MAE / RMSE. Na treningu R² zawsze wygląda lepiej."
 },
 "klasyfikacja": {
  "co": "precision — z tych, które model oznaczył jako 1, ile naprawdę było 1; recall — z prawdziwych 1, ile model złapał; F1 — obie naraz.",
  "strefy": [
   [
    "wysoka precision, niski recall",
    "model ostrożny: rzadko się myli, ale dużo przepuszcza",
    "filtr spamu, który puszcza część spamu",
    "dobrze, gdy fałszywy alarm jest drogi"
   ],
   [
    "niska precision, wysoki recall",
    "model łapie prawie wszystko, ale z fałszywymi alarmami",
    "test przesiewowy na chorobę",
    "dobrze, gdy przeoczenie jest drogie"
   ],
   [
    "obie wysokie (F1 &gt; 0.8)",
    "dobry model dla tej klasy",
    "",
    "sprawdź na nowych danych"
   ],
   [
    "accuracy wysoka, recall niski",
    "model „zgaduje większość” przy niezbalansowanych klasach",
    "99% zdrowych — „zawsze zdrowy” ma 99% accuracy",
    "nie ufaj accuracy; patrz na recall klasy rzadkiej"
   ]
  ],
  "uwaga": "Precision i recall zależą od progu decyzji (predict_proba): obniżenie progu zwykle podnosi recall i obniża precision."
 },
 "blad_regresji": {
  "co": "MAE i RMSE są w JEDNOSTKACH targetu (zł, lata, °C) — oceniasz je względem typowej wartości targetu.",
  "strefy": [
   [
    "MAE ≈ 5% średniej targetu",
    "bardzo dokładnie",
    "cena 400 tys., błąd 20 tys.",
    ""
   ],
   [
    "MAE ≈ 10–20% średniej",
    "przyzwoicie dla wielu zadań biznesowych",
    "",
    "porównaj z baseline (zawsze średnia)"
   ],
   [
    "RMSE wyraźnie &gt; MAE",
    "są pojedyncze duże pomyłki",
    "",
    "obejrzyj największe błędy — outliery?"
   ]
  ],
  "uwaga": "Zawsze porównuj z modelem „zawsze średnia” (DummyRegressor) — dopiero to mówi, czy model coś wnosi."
 }
};
