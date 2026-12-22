// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-mlk-01": {
  "title": "Which pricing model is safer?",
  "sytuacja": "<p>At a real estate agency you are testing two models that price flats. You checked them on 4 flats that have already been sold, so you know the real prices.</p><p>The boss asks: <b>which model makes smaller mistakes — and does either of them have dangerous, big slips?</b></p>",
  "wniosek": "Both models are off by 16 thousand PLN on average, but model A has one big slip (RMSE 22 > MAE 16) — model B is safer.",
  "kartka": {
   "cel": "<p><b>What do we calculate?</b> How far off each model is with prices — using two measures: <b>MAE</b> (how far off it is on average) and <b>RMSE</b> (the same, but big mistakes count more).</p><p><b>Why?</b> The average mistake alone can hide one huge slip. Comparing MAE with RMSE shows whether the model is \"a little off every time\" or \"usually right, but once badly off\".</p><p>You calculate on paper (a calculator is allowed). <b>Error</b> = real price <b>minus</b> the model's price. A minus in the error means: the model gave too much; a plus: the model gave too little.</p>",
   "tabela": {
    "naglowki": [
     "Flat",
     "Real price",
     "Model A",
     "Model B"
    ],
    "wiersze": [
     [
      "1",
      "420",
      "414",
      "404"
     ],
     [
      "2",
      "350",
      "356",
      "366"
     ],
     [
      "3",
      "510",
      "500",
      "494"
     ],
     [
      "4",
      "600",
      "558",
      "616"
     ]
    ],
    "podpis": "prices in thousand PLN"
   },
   "kroki": [
    {
     "tytul": "Step 1. Errors of model A",
     "opis": "<ol><li>Take the price from the \"Real price\" column.</li><li>Subtract the price from the \"Model A\" column in the same row.</li><li>The result can be negative — write it with the minus (e.g. <code>-6</code>).</li></ol>",
     "linie": [
      {
       "dz": "420 − 414",
       "odp": 6,
       "skad": "flat 1"
      },
      {
       "dz": "350 − 356",
       "odp": -6,
       "skad": "flat 2"
      },
      {
       "dz": "510 − 500",
       "odp": 10,
       "skad": "flat 3"
      },
      {
       "dz": "600 − 558",
       "odp": 42,
       "skad": "flat 4"
      }
     ],
     "znaczy": "Model A is usually off by 6–10 thousand, but it priced flat 4 a full 42 thousand too low."
    },
    {
     "tytul": "Step 2. MAE of model A — the average mistake",
     "opis": "<ol><li>From every error from step 1 <b>drop the minus</b> (−6 becomes 6) — only the size of the mistake counts.</li><li>Add these 4 numbers.</li><li>Divide by 4, because there are 4 flats (an ordinary mean).</li></ol>",
     "linie": [
      {
       "dz": "6 + 6 + 10 + 42",
       "odp": 64,
       "skad": "errors from step 1 without the minus"
      },
      {
       "dz": "64 : 4",
       "odp": 16,
       "skad": "sum from the line above, 4 flats"
      }
     ],
     "znaczy": "MAE = 16: model A is off by 16 thousand PLN per flat on average."
    },
    {
     "tytul": "Step 3. RMSE of model A — big mistakes weigh more",
     "opis": "<ol><li>Multiply each error from step 1 <b>by itself</b> (that is \"squared\"). Minus times minus gives plus, so the minuses disappear by themselves.</li><li>Add the 4 squares.</li><li>Divide by 4 (mean of the squares — that is MSE).</li><li>Take the square root: look for the number that times itself gives the result from point 3 (this brings you back to thousands of PLN).</li></ol>",
     "linie": [
      {
       "dz": "6 × 6",
       "odp": 36,
       "skad": "error of flat 1"
      },
      {
       "dz": "(−6) × (−6)",
       "odp": 36,
       "skad": "error of flat 2; minus times minus = plus"
      },
      {
       "dz": "10 × 10",
       "odp": 100,
       "skad": "error of flat 3"
      },
      {
       "dz": "42 × 42",
       "odp": 1764,
       "skad": "error of flat 4"
      },
      {
       "dz": "36 + 36 + 100 + 1764",
       "odp": 1936,
       "skad": "four squares from the lines above"
      },
      {
       "dz": "1936 : 4",
       "odp": 484,
       "skad": "this is MSE"
      },
      {
       "dz": "√484",
       "odp": 22,
       "skad": "check: what times itself gives 484? try 22 × 22"
      }
     ],
     "znaczy": "RMSE = 22, which is more than MAE = 16. Squaring turned the error 42 into a full 1764 — this one slip \"pushed up\" the result."
    },
    {
     "tytul": "Step 4. The same for model B",
     "opis": "<ol><li>Errors: real price minus the \"Model B\" column.</li><li>MAE: drop the minuses, add, divide by 4.</li><li>RMSE: each error times itself, mean, square root. Here all errors have the same size, so it is enough to calculate one square.</li></ol>",
     "linie": [
      {
       "dz": "420 − 404",
       "odp": 16,
       "skad": "flat 1"
      },
      {
       "dz": "350 − 366",
       "odp": -16,
       "skad": "flat 2"
      },
      {
       "dz": "510 − 494",
       "odp": 16,
       "skad": "flat 3"
      },
      {
       "dz": "600 − 616",
       "odp": -16,
       "skad": "flat 4"
      },
      {
       "dz": "(16 + 16 + 16 + 16) : 4",
       "odp": 16,
       "skad": "MAE of model B — errors without the minus"
      },
      {
       "dz": "16 × 16",
       "odp": 256,
       "skad": "square of each error (all the same)"
      },
      {
       "dz": "(256 + 256 + 256 + 256) : 4",
       "odp": 256,
       "skad": "MSE of model B"
      },
      {
       "dz": "√256",
       "odp": 16,
       "skad": "RMSE of model B"
      }
     ],
     "znaczy": "Model B is always off by 16 thousand — MAE and RMSE are equal, because there is no big slip at all."
    },
    {
     "tytul": "Step 5. Compare: RMSE minus MAE",
     "opis": "<ol><li>Subtract the MAE of the same model from its RMSE.</li><li>The bigger the difference, the more uneven the errors (one big slip).</li></ol>",
     "linie": [
      {
       "dz": "22 − 16",
       "odp": 6,
       "skad": "model A: RMSE from step 3, MAE from step 2"
      },
      {
       "dz": "16 − 16",
       "odp": 0,
       "skad": "model B: numbers from step 4"
      }
     ],
     "znaczy": "Difference 0 = equal errors. Difference clearly above 0 = somewhere there is a big mistake that MAE alone does not show."
    }
   ],
   "wniosek": "<p>Both models are off <b>by 16 thousand PLN on average</b> (the same MAE), so MAE alone cannot tell them apart. RMSE can: <b>A = 22, B = 16</b>. Model A is usually close, but it priced one flat 42 thousand too low; model B is never off by more than 16 thousand.</p><p>For an agency where one big mistake means a lost client, <b>model B</b> is better. Rule for the future: <b>RMSE clearly bigger than MAE = look for big mistakes</b>.</p>",
   "dalej": "<p><b>What you do right after:</b> look at the flat with the biggest error (here no. 4) — is it an exception (an outlier), or does the model miss something (e.g. the feature \"terrace\" is missing)? In code the library calculates the same measures: <code>mean_absolute_error</code>, <code>mean_squared_error</code> (+ square root), often also <code>r2_score</code>.</p>"
  },
  "html": "<p>At a real estate agency you are testing two models that price flats. You checked them on 4 flats that have already been sold, so you know the real prices.</p><p>The boss asks: <b>which model makes smaller mistakes — and does either of them have dangerous, big slips?</b></p>",
  "starter": "import numpy as np\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error\n\nactual = np.array([420, 350, 510, 600])\nmodel_a = np.array([414, 356, 500, 558])\nmodel_b = np.array([404, 366, 494, 616])\n\n# 1) errors of model A: real price MINUS the model's price\n#    ___ : type the name of the array with model A's prices (it is above)\nerrors_a = actual - ___\nprint(\"Errors A:\", errors_a)\n\n# 2) MAE = mean of the errors without the minus\n#    ___ : abs = \"drop the minus\" (the same as you did on paper)\nmae_a = np.mean(np.___(errors_a))\n\n# 3) RMSE = each error squared -> mean -> square root\n#    ___ : to which power? (square = a number times itself)\nrmse_a = np.sqrt(np.mean(errors_a ** ___))\nprint(\"A: MAE =\", mae_a, \"| RMSE =\", rmse_a)\n\n# 4) the same for model B, but with ready-made library functions\n#    ___ : type the name of the array with model B's prices\nmae_b = mean_absolute_error(actual, ___)\nrmse_b = np.sqrt(mean_squared_error(actual, model_b))\nprint(\"B: MAE =\", mae_b, \"| RMSE =\", rmse_b)\n",
  "solution": "import numpy as np\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error\n\nactual = np.array([420, 350, 510, 600])\nmodel_a = np.array([414, 356, 500, 558])\nmodel_b = np.array([404, 366, 494, 616])\n\nerrors_a = actual - model_a\nprint(\"Errors A:\", errors_a)\n\nmae_a = np.mean(np.abs(errors_a))\nrmse_a = np.sqrt(np.mean(errors_a ** 2))\nprint(\"A: MAE =\", mae_a, \"| RMSE =\", rmse_a)\n\nmae_b = mean_absolute_error(actual, model_b)\nrmse_b = np.sqrt(mean_squared_error(actual, model_b))\nprint(\"B: MAE =\", mae_b, \"| RMSE =\", rmse_b)\n",
  "wynik": "Errors A: [ 6 -6 10 42]\nA: MAE = 16.0 | RMSE = 22.0\nB: MAE = 16.0 | RMSE = 16.0\n"
 }
});
