// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-ml-regresja-01": {
  "title": "How much does each square metre cost?",
  "sytuacja": "<p>A customer at a real estate agency asks: \"how much more expensive is a flat for each extra metre?\". You have 30 sold flats with their area and price.</p><p>Fit the line \"price depends on area\". How many thousand PLN does each metre add, and how does the model price flats of 40, 50 and 60 m²?</p>",
  "dane": "DataFrame <code>df_flats</code> (<code>area</code>, <code>price_k</code> = price in thousand PLN), ready on the page.",
  "odpowiedz": "slope and intercept (2 decimal places) + prices of the three flats (1 decimal place) + a one-sentence conclusion.",
  "wniosek": "Each metre adds 8.66 thousand PLN on average, so the model prices 50 m² at 454.7 thousand PLN, and 60 m² at 541.3 thousand PLN.",
  "kartkaDodatek": {
   "cel": "<p><b>What do we calculate?</b> A price from the line: <b>price = slope × area + intercept</b>. The model in the code learns these two numbers by itself — here you take them rounded and calculate by hand.</p><p><b>Why?</b> To see that a linear regression \"model\" is just two numbers and a multiplication.</p>",
   "tabela": {
    "naglowki": [
     "What",
     "Value"
    ],
    "wiersze": [
     [
      "slope",
      "8.66 thousand PLN per m²"
     ],
     [
      "intercept",
      "21.46 thousand PLN"
     ]
    ],
    "podpis": "numbers the model learns from 30 flats (rounded)"
   },
   "kroki": [
    {
     "tytul": "Step 1. A 50 m² flat",
     "opis": "<ol><li>Multiply the slope by the area.</li><li>Add the intercept.</li></ol>",
     "linie": [
      {
       "dz": "8.66 × 50",
       "odp": 433,
       "skad": "slope times area"
      },
      {
       "dz": "433 + 21.46",
       "odp": 454.46,
       "skad": "add the intercept"
      }
     ],
     "znaczy": "About 454.5 thousand PLN. In the code you get 454.7 — because the model uses a slope with more decimal places."
    },
    {
     "tytul": "Step 2. Difference 50 → 60 m²",
     "opis": "<ol><li>Calculate the price for 60 m² the same way as in step 1.</li><li>Subtract the price of 50 m².</li></ol>",
     "linie": [
      {
       "dz": "8.66 × 60 + 21.46",
       "odp": 541.06,
       "skad": "flat of 60 m²"
      },
      {
       "dz": "541.06 − 454.46",
       "odp": 86.6,
       "skad": "how much more expensive"
      },
      {
       "dz": "86.6 : 10",
       "odp": 8.66,
       "skad": "per one metre (10 metres of difference)"
      }
     ],
     "znaczy": "Every 10 m² more is +86.6 thousand PLN — exactly the slope times 10."
    }
   ],
   "wniosek": "<p>The slope says \"how much per metre\", the intercept moves the whole line up. A price = one multiplication and one addition.</p>",
   "dalej": "<p><b>What you do right after:</b> check how far off the model is (MAE, RMSE, R²) on flats it has not seen, and compare it with an \"always the mean\" model.</p>"
  },
  "html": "<p>A customer at a real estate agency asks: \"how much more expensive is a flat for each extra metre?\". You have 30 sold flats with their area and price.</p><p>Fit the line \"price depends on area\". How many thousand PLN does each metre add, and how does the model price flats of 40, 50 and 60 m²?</p><p><b>Data:</b> DataFrame <code>df_flats</code> (<code>area</code>, <code>price_k</code> = price in thousand PLN), ready on the page.</p><p><b>Answer:</b> slope and intercept (2 decimal places) + prices of the three flats (1 decimal place) + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\n# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.linear_model import LinearRegression\nX = df_flats[[\"area\"]]\ny = df_flats[\"price_k\"]\nmodel = LinearRegression()\n\n# TODO: fit the model\n___\n\n# TODO: print the slope (coef_) and the intercept (intercept_)\n# TODO: price flats of 40, 50 and 60 m² (a new DataFrame with the area column)\n",
  "solution": "import pandas as pd\n# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.linear_model import LinearRegression\nX = df_flats[[\"area\"]]\ny = df_flats[\"price_k\"]\nmodel = LinearRegression()\nmodel.fit(X, y)\nprint(f\"Slope: {model.coef_[0]:.2f} thousand PLN per 1 m²\")\nprint(f\"Intercept: {model.intercept_:.2f} thousand PLN\")\nnew_flats = pd.DataFrame({\"area\": [40, 50, 60]})\nprint(model.predict(new_flats).round(1))\n",
  "stopnie": {
   "1": "import pandas as pd\n# df_flats — 30 flats (DataFrame ready on the page)\n\n",
   "2": "import pandas as pd\n# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.linear_model import LinearRegression\nX = df_flats[[\"area\"]]\ny = df_flats[\"price_k\"]\nmodel = LinearRegression()\n\n# TODO: fit the model\n___\n\n# TODO: print the slope (coef_) and the intercept (intercept_)\n# TODO: price flats of 40, 50 and 60 m² (a new DataFrame with the area column)\n",
   "3": "import pandas as pd\n# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.linear_model import LinearRegression\nX = df_flats[[\"area\"]]\ny = df_flats[\"price_k\"]\nmodel = LinearRegression()\nmodel.fit(X, ___)\nprint(f\"Slope: {model.___[0]:.2f} thousand PLN per 1 m²\")\nprint(f\"Intercept: {model.intercept_:.2f} thousand PLN\")\nnew_flats = pd.DataFrame({\"area\": [40, 50, 60]})\nprint(model.___(new_flats).round(1))\n",
   "4": "import pandas as pd\n# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.linear_model import LinearRegression\nX = df_flats[[\"area\"]]\ny = df_flats[\"price_k\"]\nmodel = LinearRegression()\n# fit = learn on X (features) and y (target)\nmodel.___(X, y)\n# coef_ = slope (a list — one per feature), intercept_ = intercept\nprint(f\"Slope: {model.coef_[___]:.2f} thousand PLN per 1 m²\")\nprint(f\"Intercept: {model.___:.2f} thousand PLN\")\n# new data must have the same column as in training\nnew_flats = pd.DataFrame({\"area\": [40, 50, 60]})\nprint(model.___(new_flats).round(1))\n"
  },
  "wynik": "Slope: 8.66 thousand PLN per 1 m²\nIntercept: 21.46 thousand PLN\n[368.  454.7 541.3]\n"
 },
 "pz-ml-regresja-02": {
  "title": "Is the model better than guessing the mean?",
  "sytuacja": "<p>The simplest \"pricing\" is to give every customer the mean price from the database — with no model at all. Your model must be clearly better than that, otherwise it is not worth the effort.</p><p>How many thousand PLN on average is \"always the mean\" off by, and how much is the regression on area and distance? How many times smaller is the model's error?</p>",
  "dane": "DataFrame <code>df_flats</code> (<code>area</code>, <code>distance_km</code>, target <code>price_k</code>), ready on the page; test set 30%, <code>random_state=0</code>.",
  "odpowiedz": "MAE of both models on the test set (1 decimal place) + a one-sentence conclusion.",
  "wniosek": "\"Always the mean\" is off by 150.9 thousand PLN on average, and the regression by 34.2 thousand PLN — the model is more than four times more accurate, so it makes sense.",
  "html": "<p>The simplest \"pricing\" is to give every customer the mean price from the database — with no model at all. Your model must be clearly better than that, otherwise it is not worth the effort.</p><p>How many thousand PLN on average is \"always the mean\" off by, and how much is the regression on area and distance? How many times smaller is the model's error?</p><p><b>Data:</b> DataFrame <code>df_flats</code> (<code>area</code>, <code>distance_km</code>, target <code>price_k</code>), ready on the page; test set 30%, <code>random_state=0</code>.</p><p><b>Answer:</b> MAE of both models on the test set (1 decimal place) + a one-sentence conclusion.</p>",
  "starter": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nX = df_flats[[\"area\", \"distance_km\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# loop over two models: \"always the mean\" and linear regression\nfor name, model in [(\"always the mean\", DummyRegressor(strategy=\"mean\")), (\"regression\", LinearRegression())]:\n    # TODO: fit, calculate MAE on the test set, print (1 decimal place)\n    ___\n",
  "solution": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nX = df_flats[[\"area\", \"distance_km\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor name, model in [(\"always the mean\", DummyRegressor(strategy=\"mean\")), (\"regression\", LinearRegression())]:\n    model.fit(X_train, y_train)\n    mae = mean_absolute_error(y_test, model.predict(X_test))\n    print(f\"{name}: MAE = {mae:.1f} thousand PLN\")\n",
  "stopnie": {
   "1": "# df_flats — 30 flats (DataFrame ready on the page)\n\n",
   "2": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nX = df_flats[[\"area\", \"distance_km\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# loop over two models: \"always the mean\" and linear regression\nfor name, model in [(\"always the mean\", DummyRegressor(strategy=\"mean\")), (\"regression\", LinearRegression())]:\n    # TODO: fit, calculate MAE on the test set, print (1 decimal place)\n    ___\n",
   "3": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nX = df_flats[[\"area\", \"distance_km\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor name, model in [(\"always the mean\", DummyRegressor(strategy=___)), (\"regression\", LinearRegression())]:\n    model.fit(X_train, ___)\n    mae = mean_absolute_error(y_test, model.___(X_test))\n    print(f\"{name}: MAE = {mae:.1f} thousand PLN\")\n",
   "4": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nX = df_flats[[\"area\", \"distance_km\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n# DummyRegressor(strategy=\"mean\") = always gives the mean from training\nfor name, model in [(\"always the mean\", DummyRegressor(strategy=\"mean\")), (\"regression\", ___())]:\n    model.___(X_train, y_train)\n    # MAE = mean error without the minus; first the real values, then the predicted ones\n    mae = mean_absolute_error(___, model.predict(X_test))\n    print(f\"{name}: MAE = {___:.1f} thousand PLN\")\n"
  },
  "wynik": "always the mean: MAE = 150.9 thousand PLN\nregression: MAE = 34.2 thousand PLN\n"
 },
 "pz-ml-regresja-03": {
  "title": "Three error measures for an electricity use forecast",
  "sytuacja": "<p>A housing cooperative forecasts the monthly electricity use in four blocks of flats (kWh per flat). The board wants three numbers: how far off the forecast is on average, how big the error \"with a penalty\" for bigger mistakes is, and what part of the differences between the blocks the forecast explains.</p>",
  "dane": "arrays <code>y_true</code> (real use) and <code>y_pred</code> (forecast) in the starter code.",
  "odpowiedz": "MAE, RMSE (2 decimal places) and R² + a one-sentence conclusion.",
  "wniosek": "The forecast is off by 7.5 kWh on average (RMSE 8.66 — big mistakes do not stand out), and R² = 0.85 means that it explains the vast majority of the differences between the blocks.",
  "kartkaDodatek": {
   "cel": "<p><b>What do we calculate?</b> Three error measures: <b>MAE</b> (the average mistake), <b>RMSE</b> (a mistake in which big errors weigh more) and <b>R²</b> (what part of the differences the forecast explains: 1 = everything, 0 = as much as the mean).</p>",
   "tabela": {
    "naglowki": [
     "Block",
     "Real",
     "Forecast"
    ],
    "wiersze": [
     [
      "1",
      "120",
      "130"
     ],
     [
      "2",
      "140",
      "140"
     ],
     [
      "3",
      "160",
      "150"
     ],
     [
      "4",
      "180",
      "190"
     ]
    ],
    "podpis": "kWh per flat"
   },
   "kroki": [
    {
     "tytul": "Step 1. Errors",
     "opis": "<ol><li>Real minus forecast, row by row.</li></ol>",
     "linie": [
      {
       "dz": "120 − 130",
       "odp": -10,
       "skad": "block 1"
      },
      {
       "dz": "140 − 140",
       "odp": 0,
       "skad": "block 2"
      },
      {
       "dz": "160 − 150",
       "odp": 10,
       "skad": "block 3"
      },
      {
       "dz": "180 − 190",
       "odp": -10,
       "skad": "block 4"
      }
     ],
     "znaczy": "Three times a mistake of 10, once a hit."
    },
    {
     "tytul": "Step 2. MAE and RMSE",
     "opis": "<ol><li>MAE: errors without the minus, sum, divide by 4.</li><li>RMSE: each error times itself, sum, divide by 4, square root.</li></ol>",
     "linie": [
      {
       "dz": "(10 + 0 + 10 + 10) : 4",
       "odp": 7.5,
       "skad": "MAE"
      },
      {
       "dz": "100 + 0 + 100 + 100",
       "odp": 300,
       "skad": "sum of squared errors"
      },
      {
       "dz": "300 : 4",
       "odp": 75,
       "skad": "MSE"
      },
      {
       "dz": "√75",
       "odp": 8.66,
       "skad": "RMSE (2 decimal places are enough)"
      }
     ],
     "znaczy": "RMSE is only a little bigger than MAE — the errors are even, with no single big slip."
    },
    {
     "tytul": "Step 3. R²",
     "opis": "<ol><li>Mean of the real values: (120 + 140 + 160 + 180) : 4 = 150.</li><li>Spread around the mean: each difference from 150 times itself, sum.</li><li>R² = 1 − (sum of squared errors : spread).</li></ol>",
     "linie": [
      {
       "dz": "30 × 30 + 10 × 10 + 10 × 10 + 30 × 30",
       "odp": 2000,
       "skad": "differences from 150: −30, −10, 10, 30"
      },
      {
       "dz": "1 − 300 : 2000",
       "odp": 0.85,
       "skad": "sum of squared errors from step 2"
      }
     ],
     "znaczy": "If the forecast always said 150, the \"error\" would be 2000. The forecast has only 300 — it explains 85% of the differences."
    }
   ],
   "wniosek": "<p>MAE 7.5 kWh is the \"everyday\" error, RMSE 8.66 confirms that there are no big slips, and R² 0.85 says that the forecast is much better than guessing the mean.</p>",
   "dalej": "<p><b>What you do right after:</b> calculate the same measures on the test set and compare models (e.g. with <code>DummyRegressor</code>); with R² remember that it grows with every feature — then you look at the adjusted R².</p>"
  },
  "html": "<p>A housing cooperative forecasts the monthly electricity use in four blocks of flats (kWh per flat). The board wants three numbers: how far off the forecast is on average, how big the error \"with a penalty\" for bigger mistakes is, and what part of the differences between the blocks the forecast explains.</p><p><b>Data:</b> arrays <code>y_true</code> (real use) and <code>y_pred</code> (forecast) in the starter code.</p><p><b>Answer:</b> MAE, RMSE (2 decimal places) and R² + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\n\n# TODO: MAE (real, predicted)\nprint(\"MAE:\", ___)\n\n# TODO: RMSE = square root of MSE (2 decimal places)\n# TODO: R²\n",
  "solution": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\nprint(\"MAE:\", mean_absolute_error(y_true, y_pred))\nprint(\"RMSE:\", round(np.sqrt(mean_squared_error(y_true, y_pred)), 2))\nprint(\"R²:\", r2_score(y_true, y_pred))\n",
  "stopnie": {
   "1": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\n",
   "2": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\n\n# TODO: MAE (real, predicted)\nprint(\"MAE:\", ___)\n\n# TODO: RMSE = square root of MSE (2 decimal places)\n# TODO: R²\n",
   "3": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\nprint(\"MAE:\", mean_absolute_error(y_true, ___))\nprint(\"RMSE:\", round(np.___(mean_squared_error(y_true, y_pred)), 2))\nprint(\"R²:\", ___(y_true, y_pred))\n",
   "4": "import numpy as np\ny_true = np.array([120, 140, 160, 180])\ny_pred = np.array([130, 140, 150, 190])\n\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\n# always the real values first, then the forecast\nprint(\"MAE:\", mean_absolute_error(___, y_pred))\n# RMSE = np.sqrt(MSE) — the square root goes back to kWh\nprint(\"RMSE:\", round(np.sqrt(___(y_true, y_pred)), 2))\nprint(\"R²:\", r2_score(y_true, ___))\n"
  },
  "wynik": "MAE: 7.5\nRMSE: 8.66\nR²: 0.85\n"
 },
 "pz-ml-regresja-04": {
  "title": "Area or distance — what really sets the price?",
  "sytuacja": "<p>A pricing model based on area alone does poorly on new flats. You add the number of rooms and the distance from the market square.</p><p>How does R² on the test set change? And what do the coefficients of the full model say: how much does a metre cost, how much a room, how much each kilometre from the market square?</p>",
  "dane": "DataFrame <code>df_flats</code> (<code>area</code>, <code>rooms</code>, <code>distance_km</code>, target <code>price_k</code>), ready on the page; test set 30%, <code>random_state=0</code>.",
  "odpowiedz": "R² of both models (3 decimal places) and the coefficients of the full model (1 decimal place) + a one-sentence conclusion.",
  "wniosek": "Adding features raises R² from 0.323 to 0.875; a metre adds 9.3 thousand PLN, each kilometre from the market square changes the price by -30.7 thousand PLN, and a room at the same area changes almost nothing (-0.6).",
  "html": "<p>A pricing model based on area alone does poorly on new flats. You add the number of rooms and the distance from the market square.</p><p>How does R² on the test set change? And what do the coefficients of the full model say: how much does a metre cost, how much a room, how much each kilometre from the market square?</p><p><b>Data:</b> DataFrame <code>df_flats</code> (<code>area</code>, <code>rooms</code>, <code>distance_km</code>, target <code>price_k</code>), ready on the page; test set 30%, <code>random_state=0</code>.</p><p><b>Answer:</b> R² of both models (3 decimal places) and the coefficients of the full model (1 decimal place) + a one-sentence conclusion.</p>",
  "starter": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df_flats[\"price_k\"]\nfeatures = [\"area\", \"rooms\", \"distance_km\"]\nX_train, X_test, y_train, y_test = train_test_split(df_flats[features], y, test_size=0.3, random_state=0)\n\n# TODO: model on area only — R² on the test set\narea_only = ___\n\n# TODO: model on three features — R² on the test set\n# TODO: print the coefficient of each feature (zip of names and coef_)\n",
  "solution": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df_flats[\"price_k\"]\nfeatures = [\"area\", \"rooms\", \"distance_km\"]\nX_train, X_test, y_train, y_test = train_test_split(df_flats[features], y, test_size=0.3, random_state=0)\narea_only = LinearRegression().fit(X_train[[\"area\"]], y_train)\nprint(f\"R² area only: {area_only.score(X_test[['area']], y_test):.3f}\")\nfull = LinearRegression().fit(X_train, y_train)\nprint(f\"R² three features: {full.score(X_test, y_test):.3f}\")\nfor name, coef in zip(features, full.coef_):\n    print(f\"{name}: {coef:.1f}\")\n",
  "stopnie": {
   "1": "# df_flats — 30 flats (DataFrame ready on the page)\n\n",
   "2": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df_flats[\"price_k\"]\nfeatures = [\"area\", \"rooms\", \"distance_km\"]\nX_train, X_test, y_train, y_test = train_test_split(df_flats[features], y, test_size=0.3, random_state=0)\n\n# TODO: model on area only — R² on the test set\narea_only = ___\n\n# TODO: model on three features — R² on the test set\n# TODO: print the coefficient of each feature (zip of names and coef_)\n",
   "3": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df_flats[\"price_k\"]\nfeatures = [\"area\", \"rooms\", \"distance_km\"]\nX_train, X_test, y_train, y_test = train_test_split(df_flats[features], y, test_size=0.3, random_state=0)\narea_only = LinearRegression().fit(X_train[[___]], y_train)\nprint(f\"R² area only: {area_only.score(X_test[['area']], y_test):.3f}\")\nfull = LinearRegression().fit(___, y_train)\nprint(f\"R² three features: {full.score(X_test, y_test):.3f}\")\nfor name, coef in zip(features, full.___):\n    print(f\"{name}: {coef:.1f}\")\n",
   "4": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df_flats[\"price_k\"]\nfeatures = [\"area\", \"rooms\", \"distance_km\"]\nX_train, X_test, y_train, y_test = train_test_split(df_flats[features], y, test_size=0.3, random_state=0)\n# [[\"area\"]] = a DataFrame with one column (the model wants a DataFrame, not a single column)\narea_only = LinearRegression().fit(X_train[[\"area\"]], ___)\nprint(f\"R² area only: {area_only.___(X_test[['area']], y_test):.3f}\")\nfull = LinearRegression().fit(X_train, y_train)\nprint(f\"R² three features: {full.score(___, y_test):.3f}\")\n# zip joins into pairs: feature name ↔ its coefficient\nfor name, coef in ___(features, full.coef_):\n    print(f\"{name}: {coef:.1f}\")\n"
  },
  "wynik": "R² area only: 0.323\nR² three features: 0.875\narea: 9.3\nrooms: -0.6\ndistance_km: -30.7\n"
 },
 "pz-ml-regresja-05": {
  "title": "Ridge: a brake for over-confident coefficients",
  "sytuacja": "<p>Area and the number of rooms say almost the same thing (a bigger flat = more rooms), so ordinary regression can give them strange coefficients — a big plus to one, a minus to the other. Regression with a penalty (Ridge) pulls the coefficients towards zero; <code>alpha</code> sets the strength of the penalty.</p><p>What happens to the coefficients of area, rooms and distance with a weak, medium and strong penalty?</p>",
  "dane": "DataFrame <code>df_flats</code> (<code>area</code>, <code>rooms</code>, <code>distance_km</code>, target <code>price_k</code>), ready on the page; features scaled so that the penalty acts on them evenly; penalties <code>alpha</code> = 0.1, 10 and 100.",
  "odpowiedz": "coefficients (1 decimal place) for three penalty values + a one-sentence conclusion.",
  "wniosek": "With a weak penalty area has 213.2, and rooms even a minus (-18.2); with a stronger one the coefficients shrink and become more sensible (alpha=100: 38 for area, 28 for rooms, -16.6 for distance) — the model \"believes\" a single feature less.",
  "html": "<p>Area and the number of rooms say almost the same thing (a bigger flat = more rooms), so ordinary regression can give them strange coefficients — a big plus to one, a minus to the other. Regression with a penalty (Ridge) pulls the coefficients towards zero; <code>alpha</code> sets the strength of the penalty.</p><p>What happens to the coefficients of area, rooms and distance with a weak, medium and strong penalty?</p><p><b>Data:</b> DataFrame <code>df_flats</code> (<code>area</code>, <code>rooms</code>, <code>distance_km</code>, target <code>price_k</code>), ready on the page; features scaled so that the penalty acts on them evenly; penalties <code>alpha</code> = 0.1, 10 and 100.</p><p><b>Answer:</b> coefficients (1 decimal place) for three penalty values + a one-sentence conclusion.</p>",
  "starter": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nX = StandardScaler().fit_transform(df_flats[[\"area\", \"rooms\", \"distance_km\"]])\ny = df_flats[\"price_k\"]\n\n# TODO: for penalties 0.1, 10 and 100 fit Ridge and print the coefficients (1 decimal place)\nfor alpha in [0.1, 10, 100]:\n    ___\n",
  "solution": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nX = StandardScaler().fit_transform(df_flats[[\"area\", \"rooms\", \"distance_km\"]])\ny = df_flats[\"price_k\"]\nfor alpha in [0.1, 10, 100]:\n    model = Ridge(alpha=alpha).fit(X, y)\n    print(f\"alpha={alpha}:\", model.coef_.round(1))\n",
  "stopnie": {
   "1": "# df_flats — 30 flats (DataFrame ready on the page)\n\n",
   "2": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nX = StandardScaler().fit_transform(df_flats[[\"area\", \"rooms\", \"distance_km\"]])\ny = df_flats[\"price_k\"]\n\n# TODO: for penalties 0.1, 10 and 100 fit Ridge and print the coefficients (1 decimal place)\nfor alpha in [0.1, 10, 100]:\n    ___\n",
   "3": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nX = StandardScaler().fit_transform(df_flats[[\"area\", \"rooms\", \"distance_km\"]])\ny = df_flats[\"price_k\"]\nfor alpha in [0.1, 10, ___]:\n    model = Ridge(alpha=___).fit(X, y)\n    print(f\"alpha={alpha}:\", model.___.round(1))\n",
   "4": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nX = StandardScaler().fit_transform(df_flats[[\"area\", \"rooms\", \"distance_km\"]])\ny = df_flats[\"price_k\"]\nfor alpha in [0.1, 10, 100]:\n    # alpha = strength of the penalty (the bigger it is, the harder the coefficients are pulled to zero)\n    model = ___(alpha=alpha).fit(X, y)\n    # coef_ = coefficients; .round(1) = 1 decimal place\n    print(f\"alpha={alpha}:\", model.coef_.___(1))\n"
  },
  "wynik": "alpha=0.1: [213.2 -18.2 -83.7]\nalpha=10: [114.8  48.1 -64.6]\nalpha=100: [ 38.   28.  -16.6]\n"
 },
 "pz-ml-regresja-06": {
  "title": "Lasso: which features can be dropped?",
  "sytuacja": "<p>The owner of an ice cream shop collected various data about each day for two months. Only temperature and weekend really matter; the three other columns are random numbers, but he does not know that.</p><p>Compare ordinary regression with Lasso regression (a penalty that can set a coefficient to zero). Which features did Lasso consider unnecessary?</p>",
  "dane": "DataFrame <code>data</code> (<code>temperature</code>, <code>weekend</code>, <code>noise_1</code>…<code>noise_3</code>) and Series <code>sales</code> in the starter code; features scaled, penalty <code>alpha=10</code>.",
  "odpowiedz": "coefficients of both models (1 decimal place) and the number of features set to zero + a one-sentence conclusion.",
  "wniosek": "Ordinary regression gives the noise columns small but non-zero weights (e.g. 12.9), while Lasso set 3 features to zero — exactly the random ones — and kept temperature and weekend.",
  "html": "<p>The owner of an ice cream shop collected various data about each day for two months. Only temperature and weekend really matter; the three other columns are random numbers, but he does not know that.</p><p>Compare ordinary regression with Lasso regression (a penalty that can set a coefficient to zero). Which features did Lasso consider unnecessary?</p><p><b>Data:</b> DataFrame <code>data</code> (<code>temperature</code>, <code>weekend</code>, <code>noise_1</code>…<code>noise_3</code>) and Series <code>sales</code> in the starter code; features scaled, penalty <code>alpha=10</code>.</p><p><b>Answer:</b> coefficients of both models (1 decimal place) and the number of features set to zero + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndata = pd.DataFrame({\n    \"temperature\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"noise_1\": rng.normal(0, 1, n),\n    \"noise_2\": rng.normal(0, 1, n),\n    \"noise_3\": rng.normal(0, 1, n),\n})\nsales = 20 * data[\"temperature\"] + 150 * data[\"weekend\"] + rng.normal(0, 40, n)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Lasso, LinearRegression\nX = StandardScaler().fit_transform(data)\n\n# TODO: ordinary regression and Lasso(alpha=10) on the same data\nordinary = ___\n\n# TODO: print the feature names, the coefficients of both models and the number of zeros in Lasso\n",
  "solution": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndata = pd.DataFrame({\n    \"temperature\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"noise_1\": rng.normal(0, 1, n),\n    \"noise_2\": rng.normal(0, 1, n),\n    \"noise_3\": rng.normal(0, 1, n),\n})\nsales = 20 * data[\"temperature\"] + 150 * data[\"weekend\"] + rng.normal(0, 40, n)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Lasso, LinearRegression\nX = StandardScaler().fit_transform(data)\nordinary = LinearRegression().fit(X, sales)\nlasso = Lasso(alpha=10).fit(X, sales)\nprint(\"Features:\", list(data.columns))\nprint(\"Ordinary:\", ordinary.coef_.round(1))\nprint(\"Lasso:\", lasso.coef_.round(1))\nprint(\"Lasso zeroed out:\", int((lasso.coef_ == 0).sum()), \"features\")\n",
  "stopnie": {
   "1": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndata = pd.DataFrame({\n    \"temperature\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"noise_1\": rng.normal(0, 1, n),\n    \"noise_2\": rng.normal(0, 1, n),\n    \"noise_3\": rng.normal(0, 1, n),\n})\nsales = 20 * data[\"temperature\"] + 150 * data[\"weekend\"] + rng.normal(0, 40, n)\n\n",
   "2": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndata = pd.DataFrame({\n    \"temperature\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"noise_1\": rng.normal(0, 1, n),\n    \"noise_2\": rng.normal(0, 1, n),\n    \"noise_3\": rng.normal(0, 1, n),\n})\nsales = 20 * data[\"temperature\"] + 150 * data[\"weekend\"] + rng.normal(0, 40, n)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Lasso, LinearRegression\nX = StandardScaler().fit_transform(data)\n\n# TODO: ordinary regression and Lasso(alpha=10) on the same data\nordinary = ___\n\n# TODO: print the feature names, the coefficients of both models and the number of zeros in Lasso\n",
   "3": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndata = pd.DataFrame({\n    \"temperature\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"noise_1\": rng.normal(0, 1, n),\n    \"noise_2\": rng.normal(0, 1, n),\n    \"noise_3\": rng.normal(0, 1, n),\n})\nsales = 20 * data[\"temperature\"] + 150 * data[\"weekend\"] + rng.normal(0, 40, n)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Lasso, LinearRegression\nX = StandardScaler().fit_transform(data)\nordinary = LinearRegression().fit(X, sales)\nlasso = ___(alpha=10).fit(X, sales)\nprint(\"Features:\", list(data.___))\nprint(\"Ordinary:\", ordinary.coef_.round(1))\nprint(\"Lasso:\", lasso.___.round(1))\nprint(\"Lasso zeroed out:\", int((lasso.coef_ == ___).sum()), \"features\")\n",
   "4": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nn = 60\ndata = pd.DataFrame({\n    \"temperature\": rng.uniform(10, 30, n),\n    \"weekend\": rng.integers(0, 2, n),\n    \"noise_1\": rng.normal(0, 1, n),\n    \"noise_2\": rng.normal(0, 1, n),\n    \"noise_3\": rng.normal(0, 1, n),\n})\nsales = 20 * data[\"temperature\"] + 150 * data[\"weekend\"] + rng.normal(0, 40, n)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Lasso, LinearRegression\nX = StandardScaler().fit_transform(data)\nordinary = LinearRegression().fit(X, ___)\n# alpha = strength of the penalty; Lasso can give a coefficient of exactly 0\nlasso = Lasso(alpha=___).fit(X, sales)\nprint(\"Features:\", list(data.columns))\nprint(\"Ordinary:\", ordinary.___.round(1))\nprint(\"Lasso:\", lasso.coef_.round(1))\n# (coef_ == 0) gives True/False, and .sum() counts the True values\nprint(\"Lasso zeroed out:\", int((lasso.coef_ == 0).___()), \"features\")\n"
  },
  "wynik": "Features: ['temperature', 'weekend', 'noise_1', 'noise_2', 'noise_3']\nOrdinary: [110.6  75.2   4.7  -0.9  12.9]\nLasso: [95.2 62.6  0.   0.   0. ]\nLasso zeroed out: 3 features\n"
 },
 "pz-ml-regresja-07": {
  "title": "A curve too stiff, just right and too flexible",
  "sytuacja": "<p>An employee's productivity grows with hours of training, but more and more slowly — the points form a gentle arc. You try three curves: a straight line, a parabola and a very flexible curve of degree 9.</p><p>Which curve best predicts people outside the training data? Which one \"learned the training data by heart\"?</p>",
  "dane": "arrays <code>X</code> (hours, 24 people) and <code>y</code> (productivity) in the starter code; test set 33%, <code>random_state=0</code>; in the pipeline <code>StandardScaler</code> comes first (without it x⁹ reaches a billion and the result for degree 9 depends on the library version).",
  "odpowiedz": "RMSE on training and on the test set for degrees 1, 2 and 9 (2 decimal places) + a one-sentence conclusion.",
  "wniosek": "The line is too stiff (1.75 / 1.89), the parabola does best on the test set (0.94), and degree 9 has the smallest training error (0.79), but on the test set as much as 3.67 — that is overfitting.",
  "html": "<p>An employee's productivity grows with hours of training, but more and more slowly — the points form a gentle arc. You try three curves: a straight line, a parabola and a very flexible curve of degree 9.</p><p>Which curve best predicts people outside the training data? Which one \"learned the training data by heart\"?</p><p><b>Data:</b> arrays <code>X</code> (hours, 24 people) and <code>y</code> (productivity) in the starter code; test set 33%, <code>random_state=0</code>; in the pipeline <code>StandardScaler</code> comes first (without it x⁹ reaches a billion and the result for degree 9 depends on the library version).</p><p><b>Answer:</b> RMSE on training and on the test set for degrees 1, 2 and 9 (2 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, PolynomialFeatures\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=0)\n\n# TODO: for degrees 1, 2 and 9: pipeline, fit\n#       (scaling + polynomial features + regression), calculate RMSE on training and on the test set, print (2 decimal places)\nfor deg in [1, 2, 9]:\n    model = ___\n",
  "solution": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, PolynomialFeatures\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=0)\nfor deg in [1, 2, 9]:\n    model = make_pipeline(StandardScaler(), PolynomialFeatures(degree=deg), LinearRegression())\n    model.fit(X_train, y_train)\n    rmse_tr = np.sqrt(mean_squared_error(y_train, model.predict(X_train)))\n    rmse_te = np.sqrt(mean_squared_error(y_test, model.predict(X_test)))\n    print(f\"degree {deg}: RMSE training {rmse_tr:.2f}, test {rmse_te:.2f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\n",
   "2": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, PolynomialFeatures\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=0)\n\n# TODO: for degrees 1, 2 and 9: pipeline, fit\n#       (scaling + polynomial features + regression), calculate RMSE on training and on the test set, print (2 decimal places)\nfor deg in [1, 2, 9]:\n    model = ___\n",
   "3": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, PolynomialFeatures\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=0)\nfor deg in [1, 2, 9]:\n    model = make_pipeline(StandardScaler(), PolynomialFeatures(degree=___), LinearRegression())\n    model.fit(X_train, y_train)\n    rmse_tr = np.sqrt(mean_squared_error(y_train, model.predict(___)))\n    rmse_te = np.sqrt(mean_squared_error(___, model.predict(X_test)))\n    print(f\"degree {deg}: RMSE training {rmse_tr:.2f}, test {rmse_te:.2f}\")\n",
   "4": "import numpy as np\nrng = np.random.default_rng(1)\nx = np.sort(rng.uniform(0, 10, 24))\ny = 3 + 2 * x - 0.15 * x ** 2 + rng.normal(0, 1, 24)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, PolynomialFeatures\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=0)\nfor deg in [1, 2, 9]:\n    # PolynomialFeatures adds x², x³…; then ordinary regression on these columns\n    # StandardScaler first: without it x⁹ reaches a billion and the result depends on the library version\n    model = make_pipeline(StandardScaler(), ___(degree=deg), LinearRegression())\n    model.fit(X_train, y_train)\n    # error on data the model has seen\n    rmse_tr = np.sqrt(mean_squared_error(y_train, model.predict(X_train)))\n    # error on data it has NOT seen\n    rmse_te = np.___(mean_squared_error(y_test, model.predict(___)))\n    print(f\"degree {deg}: RMSE training {rmse_tr:.2f}, test {rmse_te:.2f}\")\n"
  },
  "wynik": "degree 1: RMSE training 1.75, test 1.89\ndegree 2: RMSE training 1.02, test 0.94\ndegree 9: RMSE training 0.79, test 3.67\n"
 },
 "pz-ml-regresja-08": {
  "title": "Ice cream in the heat: a line or a forest of trees?",
  "sytuacja": "<p>An ice cream stand sells roughly the same number of scoops on cool days, and only above about 18°C sales start to grow fast. A straight line cannot bend to this \"knee\".</p><p>Compare linear regression with a random forest: how many scoops is each model off by on average, and how many scoops does it predict for a cold day (8°C)?</p>",
  "dane": "DataFrame <code>days</code> (<code>temperature</code>, <code>scoops</code> — portions, 80 days) in the starter code; test set 25%, <code>random_state=0</code>; forest: 50 trees, <code>min_samples_leaf=3</code>.",
  "odpowiedz": "MAE of both models (1 decimal place) and the forecast of both for 8°C + a one-sentence conclusion.",
  "wniosek": "The forest is off by 14.3 scoops on average, the line by 25.9; at 8°C the line predicts a senseless -32.3 scoops, and the forest a sensible 23.3 — for data with a \"knee\" the forest is better.",
  "html": "<p>An ice cream stand sells roughly the same number of scoops on cool days, and only above about 18°C sales start to grow fast. A straight line cannot bend to this \"knee\".</p><p>Compare linear regression with a random forest: how many scoops is each model off by on average, and how many scoops does it predict for a cold day (8°C)?</p><p><b>Data:</b> DataFrame <code>days</code> (<code>temperature</code>, <code>scoops</code> — portions, 80 days) in the starter code; test set 25%, <code>random_state=0</code>; forest: 50 trees, <code>min_samples_leaf=3</code>.</p><p><b>Answer:</b> MAE of both models (1 decimal place) and the forecast of both for 8°C + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nscoops_sold = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndays = pd.DataFrame({\"temperature\": temp, \"scoops\": scoops_sold})\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(days[[\"temperature\"]], days[\"scoops\"], test_size=0.25, random_state=0)\n\n# TODO: fit linear regression and a forest (50 trees, min_samples_leaf=3, random_state=0)\nline = ___\n\n# TODO: MAE of both models on the test set\n# TODO: forecast of both for a day of 8°C (a DataFrame with the temperature column)\n",
  "solution": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nscoops_sold = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndays = pd.DataFrame({\"temperature\": temp, \"scoops\": scoops_sold})\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(days[[\"temperature\"]], days[\"scoops\"], test_size=0.25, random_state=0)\nline = LinearRegression().fit(X_train, y_train)\nforest = RandomForestRegressor(n_estimators=50, min_samples_leaf=3, random_state=0).fit(X_train, y_train)\nprint(f\"Line:   MAE = {mean_absolute_error(y_test, line.predict(X_test)):.1f} scoops\")\nprint(f\"Forest: MAE = {mean_absolute_error(y_test, forest.predict(X_test)):.1f} scoops\")\ncold_day = pd.DataFrame({\"temperature\": [8]})\nprint(f\"At 8°C — line: {line.predict(cold_day)[0]:.1f}, forest: {forest.predict(cold_day)[0]:.1f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nscoops_sold = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndays = pd.DataFrame({\"temperature\": temp, \"scoops\": scoops_sold})\n\n",
   "2": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nscoops_sold = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndays = pd.DataFrame({\"temperature\": temp, \"scoops\": scoops_sold})\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(days[[\"temperature\"]], days[\"scoops\"], test_size=0.25, random_state=0)\n\n# TODO: fit linear regression and a forest (50 trees, min_samples_leaf=3, random_state=0)\nline = ___\n\n# TODO: MAE of both models on the test set\n# TODO: forecast of both for a day of 8°C (a DataFrame with the temperature column)\n",
   "3": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nscoops_sold = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndays = pd.DataFrame({\"temperature\": temp, \"scoops\": scoops_sold})\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(days[[\"temperature\"]], days[\"scoops\"], test_size=0.25, random_state=0)\nline = LinearRegression().fit(X_train, y_train)\nforest = RandomForestRegressor(n_estimators=___, min_samples_leaf=3, random_state=0).fit(X_train, y_train)\nprint(f\"Line:   MAE = {mean_absolute_error(y_test, line.predict(X_test)):.1f} scoops\")\nprint(f\"Forest: MAE = {mean_absolute_error(y_test, forest.___(X_test)):.1f} scoops\")\ncold_day = pd.DataFrame({\"temperature\": [___]})\nprint(f\"At 8°C — line: {line.predict(cold_day)[0]:.1f}, forest: {forest.predict(___)[0]:.1f}\")\n",
   "4": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(2)\ntemp = rng.uniform(5, 35, 80)\nscoops_sold = np.where(temp < 18, 20, 20 + 15 * (temp - 18)) + rng.normal(0, 15, 80)\ndays = pd.DataFrame({\"temperature\": temp, \"scoops\": scoops_sold})\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\nX_train, X_test, y_train, y_test = train_test_split(days[[\"temperature\"]], days[\"scoops\"], test_size=0.25, random_state=0)\nline = LinearRegression().fit(X_train, y_train)\n# n_estimators = number of trees; min_samples_leaf = fewest days in one leaf (less \"learning by heart\")\nforest = ___(n_estimators=50, min_samples_leaf=3, random_state=0).fit(X_train, y_train)\nprint(f\"Line:   MAE = {mean_absolute_error(y_test, line.predict(X_test)):.1f} scoops\")\nprint(f\"Forest: MAE = {___(y_test, forest.predict(X_test)):.1f} scoops\")\ncold_day = pd.DataFrame({\"temperature\": [8]})\n# predict returns an array — [0] takes the first (only) forecast\nprint(f\"At 8°C — line: {line.predict(cold_day)[___]:.1f}, forest: {forest.predict(cold_day)[0]:.1f}\")\n"
  },
  "wynik": "Line:   MAE = 25.9 scoops\nForest: MAE = 14.3 scoops\nAt 8°C — line: -32.3, forest: 23.3\n"
 }
});
