// EN — dane spoza haseł (runda 16): „Jak czytać wynik” (data/czytanie.js → window.CZYTANIE)
// i dopiski auto-autora (data/dopiski-auto.js → window.DOPISKI_AUTO, dokładny napis PL → EN).
// Ładowany PO js/jezyk.js; po polsku nic nie zmienia. EN_CZYTANIE: te same klucze i liczba stref co PL (README _dev/narzedzia/en, runda 16).
window.EN_CZYTANIE = {
 "korelacja": {
  "co": "You read two numbers: r (the strength and direction of a linear relationship, from −1 to 1) and — if the function gives it — p (is it not just noise). The same thresholds for .corr(), np.corrcoef and pearsonr.",
  "strefy": [
   ["|r| &lt; 0.1", "practically no linear relationship", "shoe size vs earnings", "—"],
   ["0.1…0.3", "weak", "height vs weight among children of the same age", "better not to base a decision on it"],
   ["0.3…0.7", "moderate", "hours of study vs exam score", "worth including in the model"],
   ["|r| &gt; 0.7", "strong", "temperature vs air-conditioning use", "check the chart — is it not a single outlier"],
   ["p &lt; 0.05", "the relationship stands out from the noise (for this number of points)", "", "p says nothing about strength — a small r with a huge n also gives a small p"]
  ],
  "uwaga": "The sign of r: + they grow together, − one grows, the other falls. Correlation is not causation. df.corr() and np.corrcoef do NOT give p — check the significance of a pair with stats.pearsonr."
 },
 "r2": {
  "co": "What share of the target's variability the model explains (on the test set).",
  "strefy": [
   ["&lt; 0", "worse than always guessing the mean", "the model is overfitted or bad", "check the data and the split; start with a simpler model"],
   ["0…0.3", "weak", "house prices from the year of construction only", "important features are missing"],
   ["0.3…0.7", "moderate — typical for data about people / sales", "sales from price and advertising", "often enough for a decision"],
   ["0.7…0.95", "good", "energy use from temperature", "compare with the training score — a big gap = overfitting"],
   ["&gt; 0.95", "suspiciously good", "", "check for data leakage (target among the features, scaling before the split)"]
  ],
  "uwaga": "A high R² does not mean the error is small in money terms — also look at MAE / RMSE. On the training set R² always looks better."
 },
 "klasyfikacja": {
  "co": "precision — of those the model marked as 1, how many really were 1; recall — of the real 1s, how many the model caught; F1 — both at once.",
  "strefy": [
   ["high precision, low recall", "a cautious model: rarely wrong, but lets a lot through", "a spam filter that lets some spam through", "good when a false alarm is expensive"],
   ["low precision, high recall", "the model catches almost everything, but with false alarms", "a screening test for a disease", "good when missing a case is expensive"],
   ["both high (F1 &gt; 0.8)", "a good model for this class", "", "check on new data"],
   ["high accuracy, low recall", "the model \"guesses the majority\" with imbalanced classes", "99% healthy — \"always healthy\" has 99% accuracy", "do not trust accuracy; look at the recall of the rare class"]
  ],
  "uwaga": "Precision and recall depend on the decision threshold (predict_proba): lowering the threshold usually raises recall and lowers precision."
 },
 "blad_regresji": {
  "co": "MAE and RMSE are in the UNITS of the target (PLN, years, °C) — you judge them against a typical value of the target.",
  "strefy": [
   ["MAE ≈ 5% of the target mean", "very accurate", "price 400 thousand, error 20 thousand", ""],
   ["MAE ≈ 10–20% of the mean", "decent for many business tasks", "", "compare with the baseline (always the mean)"],
   ["RMSE clearly &gt; MAE", "there are single big mistakes", "", "look at the biggest errors — outliers?"]
  ],
  "uwaga": "Always compare with the \"always the mean\" model (DummyRegressor) — only that tells you whether the model adds anything."
 }
};
window.EN_DOPISKI = {
 "<code>palette</code> — palette wybiera kolory dla grup wskazanych przez hue (od wersji 0.13 bez hue rzuca ostrzeżenie). (<a class=\"analiza-xlink\" data-id=\"sp-palette\">Słownik parametrów</a>)":
  "<code>palette</code> — palette picks the colours for the groups given by hue (since version 0.13 it raises a warning without hue). (<a class=\"analiza-xlink\" data-id=\"sp-palette\">Parameter and attribute glossary</a>)"
};
(function () {
  if (!(window.JEZYK && window.JEZYK.en)) return;
  if (window.CZYTANIE) Object.keys(window.EN_CZYTANIE).forEach(function (k) { if (window.CZYTANIE[k]) window.CZYTANIE[k] = window.EN_CZYTANIE[k]; });
  var D = window.DOPISKI_AUTO || {};
  Object.keys(D).forEach(function (id) { D[id] = (D[id] || []).map(function (t) { return window.EN_DOPISKI[t] || t; }); });
})();
