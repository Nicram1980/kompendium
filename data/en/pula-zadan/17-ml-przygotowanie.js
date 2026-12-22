// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-ml-przygotowanie-01": {
  "title": "How many flats to set aside for the test?",
  "sytuacja": "<p>You are building your first flat pricing model. Before you calculate anything, you set every fifth flat aside — the model will not see it, and at the end you will use it to check whether the model can price flats it does not know.</p><p>How many flats go to training, and how many to the test? And is the mean price similar in both parts?</p>",
  "dane": "DataFrame <code>df_flats</code> (features: <code>area</code>, <code>rooms</code>, <code>distance_km</code> = distance; target: <code>price_k</code> = price in thousand PLN), ready on the page; test set 20%, <code>random_state=42</code>.",
  "odpowiedz": "shape of the training part and of the test part + mean price in each of them (1 decimal place) + a one-sentence conclusion.",
  "wniosek": "24 flats went to training and 6 to the test; the mean prices (482.0 and 460.8 thousand PLN) are similar, so the test set is neither clearly more expensive nor cheaper.",
  "html": "<p>You are building your first flat pricing model. Before you calculate anything, you set every fifth flat aside — the model will not see it, and at the end you will use it to check whether the model can price flats it does not know.</p><p>How many flats go to training, and how many to the test? And is the mean price similar in both parts?</p><p><b>Data:</b> DataFrame <code>df_flats</code> (features: <code>area</code>, <code>rooms</code>, <code>distance_km</code> = distance; target: <code>price_k</code> = price in thousand PLN), ready on the page; test set 20%, <code>random_state=42</code>.</p><p><b>Answer:</b> shape of the training part and of the test part + mean price in each of them (1 decimal place) + a one-sentence conclusion.</p>",
  "starter": "# df_flats — 30 flats (DataFrame ready on the page)\n\n# TODO: features (X) and target (y)\nX = df_flats[[\"area\", \"rooms\", \"distance_km\"]]\ny = ___\n\n# TODO: split 80% / 20% with random_state=42\n# TODO: print the shapes of both parts and the mean price in each\n",
  "solution": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nX = df_flats[[\"area\", \"rooms\", \"distance_km\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nprint(\"Training:\", X_train.shape, \"| test:\", X_test.shape)\nprint(f\"Mean price — training: {y_train.mean():.1f}, test: {y_test.mean():.1f}\")\n",
  "stopnie": {
   "1": "# df_flats — 30 flats (DataFrame ready on the page)\n\n",
   "2": "# df_flats — 30 flats (DataFrame ready on the page)\n\n# TODO: features (X) and target (y)\nX = df_flats[[\"area\", \"rooms\", \"distance_km\"]]\ny = ___\n\n# TODO: split 80% / 20% with random_state=42\n# TODO: print the shapes of both parts and the mean price in each\n",
   "3": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import ___\nX = df_flats[[\"area\", \"rooms\", \"distance_km\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=___, random_state=42)\nprint(\"Training:\", X_train.___, \"| test:\", X_test.shape)\nprint(f\"Mean price — training: {___:.1f}, test: {y_test.mean():.1f}\")\n",
   "4": "# df_flats — 30 flats (DataFrame ready on the page)\n\n# the function for splitting data lives in sklearn.model_selection\nfrom sklearn.model_selection import ___\nX = df_flats[[\"area\", \"rooms\", \"distance_km\"]]\ny = df_flats[\"price_k\"]\n# test_size = what part goes to the test (every fifth = 0.2)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=___, random_state=42)\n# shape = (number of rows, number of columns)\nprint(\"Training:\", X_train.shape, \"| test:\", X_test.___)\nprint(f\"Mean price — training: {y_train.___():.1f}, test: {y_test.mean():.1f}\")\n"
  },
  "wynik": "Training: (24, 3) | test: (6, 3)\nMean price — training: 482.0, test: 460.8\n"
 },
 "pz-ml-przygotowanie-02": {
  "title": "Will customers who left end up in the test?",
  "sytuacja": "<p>A gym has 20 customers, and every fourth of them cancelled the membership. You want to build a model that shows who may leave, and you set 8 customers aside for the test.</p><p>How many \"leavers\" end up in the test with an ordinary random draw, and how many when you ask to keep their share the same as in the whole data? Which test is fairer?</p>",
  "dane": "DataFrame <code>customers</code> (<code>miesiace</code> — months as a member; <code>odszedl</code> — 1 = cancelled) in the starter code; <code>random_state=1</code>.",
  "odpowiedz": "number of leavers in the whole data and in the test in both versions + a one-sentence conclusion.",
  "wniosek": "In the whole data 5 of 20 left (every fourth); the ordinary draw put 3 of 8 into the test, and with stratify 2 of 8 — exactly every fourth again, so this test better matches the real proportions.",
  "html": "<p>A gym has 20 customers, and every fourth of them cancelled the membership. You want to build a model that shows who may leave, and you set 8 customers aside for the test.</p><p>How many \"leavers\" end up in the test with an ordinary random draw, and how many when you ask to keep their share the same as in the whole data? Which test is fairer?</p><p><b>Data:</b> DataFrame <code>customers</code> (<code>miesiace</code> — months as a member; <code>odszedl</code> — 1 = cancelled) in the starter code; <code>random_state=1</code>.</p><p><b>Answer:</b> number of leavers in the whole data and in the test in both versions + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"months\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"churned\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\nfrom sklearn.model_selection import train_test_split\nX = customers[[\"months\"]]\ny = customers[\"churned\"]\n\n# TODO: split 40% into the test, random_state=1 — once ordinary, once keeping the proportions (stratify)\n_, _, _, y_test_plain = ___\n\n# TODO: print how many leavers there are in total and in each test\n",
  "solution": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"months\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"churned\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\nfrom sklearn.model_selection import train_test_split\nX = customers[[\"months\"]]\ny = customers[\"churned\"]\n_, _, _, y_test_plain = train_test_split(X, y, test_size=0.4, random_state=1)\n_, _, _, y_test_strat = train_test_split(X, y, test_size=0.4, random_state=1, stratify=y)\nprint(\"Leavers in the whole data:\", y.sum(), \"of\", len(y))\nprint(\"Test without stratify:\", y_test_plain.sum(), \"of\", len(y_test_plain))\nprint(\"Test with stratify:\", y_test_strat.sum(), \"of\", len(y_test_strat))\n",
  "stopnie": {
   "1": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"months\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"churned\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\n",
   "2": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"months\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"churned\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\nfrom sklearn.model_selection import train_test_split\nX = customers[[\"months\"]]\ny = customers[\"churned\"]\n\n# TODO: split 40% into the test, random_state=1 — once ordinary, once keeping the proportions (stratify)\n_, _, _, y_test_plain = ___\n\n# TODO: print how many leavers there are in total and in each test\n",
   "3": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"months\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"churned\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\nfrom sklearn.model_selection import train_test_split\nX = customers[[\"months\"]]\ny = customers[\"churned\"]\n_, _, _, y_test_plain = train_test_split(X, y, test_size=0.4, random_state=1)\n_, _, _, y_test_strat = train_test_split(X, y, test_size=0.4, random_state=1, stratify=___)\nprint(\"Leavers in the whole data:\", y.___(), \"of\", len(y))\nprint(\"Test without stratify:\", y_test_plain.sum(), \"of\", len(___))\nprint(\"Test with stratify:\", y_test_strat.sum(), \"of\", len(y_test_strat))\n",
   "4": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"months\": [3, 25, 14, 2, 30, 8, 19, 1, 27, 11, 6, 22, 4, 16, 35, 9, 28, 5, 13, 20],\n    \"churned\":  [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],\n})\n\nfrom sklearn.model_selection import train_test_split\nX = customers[[\"months\"]]\ny = customers[\"churned\"]\n# _ = \"I do not need this part\"; we take only y_test\n_, _, _, y_test_plain = train_test_split(X, y, test_size=___, random_state=1)\n# stratify = the column whose proportions must stay the same (here: the target y)\n_, _, _, y_test_strat = train_test_split(X, y, test_size=0.4, random_state=1, stratify=___)\n# sum of zeros and ones = number of ones (leavers)\nprint(\"Leavers in the whole data:\", y.___(), \"of\", len(y))\nprint(\"Test without stratify:\", y_test_plain.sum(), \"of\", len(y_test_plain))\nprint(\"Test with stratify:\", y_test_strat.___(), \"of\", len(y_test_strat))\n"
  },
  "wynik": "Leavers in the whole data: 5 of 20\nTest without stratify: 3 of 8\nTest with stratify: 2 of 8\n"
 },
 "pz-ml-przygotowanie-03": {
  "title": "Age and income on one scale",
  "sytuacja": "<p>A bank wants to suggest loans to customers based on \"similar\" customers. The problem: age is counted in years (differences of about 10), and income in thousands (differences of about 1–2). When measuring similarity, age would drown out income.</p><p>Convert both features to the same scale: how many standard deviations from the mean does each customer lie? Where on this scale does the new customer land (45 years, 8 thousand PLN)?</p>",
  "dane": "DataFrames <code>X_train</code> (4 customers: <code>age</code>, <code>income_k</code>) and <code>X_new</code> (1 customer) in the starter code.",
  "odpowiedz": "means and standard deviations from the training data, features after conversion and the new customer after conversion + a one-sentence conclusion.",
  "wniosek": "The average customer is 35 years old and earns 6 thousand PLN, the typical spread is 5 years and 1 thousand PLN; the new customer lies 2 standard deviations above the mean in both features — on a common scale both features weigh the same.",
  "kartkaDodatek": {
   "cel": "<p><b>What do we calculate?</b> Z-score: how many standard deviations a number lies from the mean. This is what <code>StandardScaler</code> does.</p><p><b>Why?</b> So that \"5 years\" and \"1 thousand PLN\" become comparable — both features get mean 0 and spread 1.</p>",
   "tabela": {
    "naglowki": [
     "Customer",
     "Age",
     "Income (thousand PLN)"
    ],
    "wiersze": [
     [
      "1",
      "28",
      "4.6"
     ],
     [
      "2",
      "34",
      "5.8"
     ],
     [
      "3",
      "36",
      "6.2"
     ],
     [
      "4",
      "42",
      "7.4"
     ],
     [
      "new",
      "45",
      "8.0"
     ]
    ],
    "podpis": "you calculate the mean and the standard deviation only from customers 1–4"
   },
   "kroki": [
    {
     "tytul": "Step 1. Mean age",
     "opis": "<ol><li>Add up the age of the 4 customers.</li><li>Divide by 4.</li></ol>",
     "linie": [
      {
       "dz": "28 + 34 + 36 + 42",
       "odp": 140,
       "skad": "\"Age\" column, customers 1–4"
      },
      {
       "dz": "140 : 4",
       "odp": 35,
       "skad": "sum from the line above"
      }
     ],
     "znaczy": "The average customer is 35 years old."
    },
    {
     "tytul": "Step 2. Standard deviation of age (spread)",
     "opis": "<ol><li>From each age subtract the mean 35.</li><li>Multiply each difference by itself (square — the minuses disappear).</li><li>Mean of the squares, then the square root.</li></ol>",
     "linie": [
      {
       "dz": "(28 − 35) × (28 − 35)",
       "odp": 49,
       "skad": "customer 1"
      },
      {
       "dz": "(34 − 35) × (34 − 35)",
       "odp": 1,
       "skad": "customer 2"
      },
      {
       "dz": "(36 − 35) × (36 − 35)",
       "odp": 1,
       "skad": "customer 3"
      },
      {
       "dz": "(42 − 35) × (42 − 35)",
       "odp": 49,
       "skad": "customer 4"
      },
      {
       "dz": "(49 + 1 + 1 + 49) : 4",
       "odp": 25,
       "skad": "mean of the squares"
      },
      {
       "dz": "√25",
       "odp": 5,
       "skad": "square root = standard deviation"
      }
     ],
     "znaczy": "Typically customers differ from the mean by 5 years."
    },
    {
     "tytul": "Step 3. Z-score — on a common scale",
     "opis": "<ol><li>From the age subtract the mean 35.</li><li>Divide the result by the standard deviation 5.</li><li>Minus = below the mean, plus = above.</li></ol>",
     "linie": [
      {
       "dz": "(28 − 35) : 5",
       "odp": -1.4,
       "skad": "customer 1"
      },
      {
       "dz": "(42 − 35) : 5",
       "odp": 1.4,
       "skad": "customer 4"
      },
      {
       "dz": "(45 − 35) : 5",
       "odp": 2,
       "skad": "new customer — with the same mean and standard deviation"
      }
     ],
     "znaczy": "The new customer is 2 standard deviations \"older\" than the mean. For income (mean 6, standard deviation 1) you also get (8 − 6) : 1 = 2."
    }
   ],
   "wniosek": "<p>After conversion, age and income speak the same language: \"how many typical differences from the mean\". The new customer has 2 in both features — they are as unusual in age as in income.</p>",
   "dalej": "<p><b>What you do right after:</b> the converted features go to a model that measures distances or learns in steps (kNN, logistic regression, a neural network). The most convenient way is to join the scaler and the model in a <code>Pipeline</code> — then the scaler's fit always happens only on the training data.</p>"
  },
  "html": "<p>A bank wants to suggest loans to customers based on \"similar\" customers. The problem: age is counted in years (differences of about 10), and income in thousands (differences of about 1–2). When measuring similarity, age would drown out income.</p><p>Convert both features to the same scale: how many standard deviations from the mean does each customer lie? Where on this scale does the new customer land (45 years, 8 thousand PLN)?</p><p><b>Data:</b> DataFrames <code>X_train</code> (4 customers: <code>age</code>, <code>income_k</code>) and <code>X_new</code> (1 customer) in the starter code.</p><p><b>Answer:</b> means and standard deviations from the training data, features after conversion and the new customer after conversion + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\nX_train = pd.DataFrame({\"age\": [28, 34, 36, 42], \"income_k\": [4.6, 5.8, 6.2, 7.4]})\nX_new = pd.DataFrame({\"age\": [45], \"income_k\": [8.0]})\n\nfrom sklearn.preprocessing import StandardScaler\nscaler = StandardScaler()\n\n# TODO: fit the scaler ONLY on the training data\n___\n\n# TODO: print the means and standard deviations it remembered\n# TODO: convert X_train and X_new (with the same means!)\n",
  "solution": "import pandas as pd\nX_train = pd.DataFrame({\"age\": [28, 34, 36, 42], \"income_k\": [4.6, 5.8, 6.2, 7.4]})\nX_new = pd.DataFrame({\"age\": [45], \"income_k\": [8.0]})\n\nfrom sklearn.preprocessing import StandardScaler\nscaler = StandardScaler()\nscaler.fit(X_train)\nprint(\"Means:\", scaler.mean_)\nprint(\"Std devs:\", scaler.scale_)\nprint(scaler.transform(X_train))\nprint(\"New customer:\", scaler.transform(X_new))\n",
  "stopnie": {
   "1": "import pandas as pd\nX_train = pd.DataFrame({\"age\": [28, 34, 36, 42], \"income_k\": [4.6, 5.8, 6.2, 7.4]})\nX_new = pd.DataFrame({\"age\": [45], \"income_k\": [8.0]})\n\n",
   "2": "import pandas as pd\nX_train = pd.DataFrame({\"age\": [28, 34, 36, 42], \"income_k\": [4.6, 5.8, 6.2, 7.4]})\nX_new = pd.DataFrame({\"age\": [45], \"income_k\": [8.0]})\n\nfrom sklearn.preprocessing import StandardScaler\nscaler = StandardScaler()\n\n# TODO: fit the scaler ONLY on the training data\n___\n\n# TODO: print the means and standard deviations it remembered\n# TODO: convert X_train and X_new (with the same means!)\n",
   "3": "import pandas as pd\nX_train = pd.DataFrame({\"age\": [28, 34, 36, 42], \"income_k\": [4.6, 5.8, 6.2, 7.4]})\nX_new = pd.DataFrame({\"age\": [45], \"income_k\": [8.0]})\n\nfrom sklearn.preprocessing import StandardScaler\nscaler = StandardScaler()\nscaler.___(X_train)\nprint(\"Means:\", scaler.mean_)\nprint(\"Std devs:\", scaler.___)\nprint(scaler.transform(X_train))\nprint(\"New customer:\", scaler.___(X_new))\n",
   "4": "import pandas as pd\nX_train = pd.DataFrame({\"age\": [28, 34, 36, 42], \"income_k\": [4.6, 5.8, 6.2, 7.4]})\nX_new = pd.DataFrame({\"age\": [45], \"income_k\": [8.0]})\n\nfrom sklearn.preprocessing import StandardScaler\nscaler = StandardScaler()\n# fit = \"measure\" the mean and standard deviation of each column\nscaler.___(X_train)\n# mean_ = remembered means, scale_ = remembered standard deviations\nprint(\"Means:\", scaler.___)\nprint(\"Std devs:\", scaler.scale_)\n# transform = (number − mean) / standard deviation\nprint(scaler.___(X_train))\n# you convert the new customer with THE SAME scaler (no new fit)\nprint(\"New customer:\", scaler.transform(___))\n"
  },
  "wynik": "Means: [35.  6.]\nStd devs: [5. 1.]\n[[-1.4 -1.4]\n [-0.2 -0.2]\n [ 0.2  0.2]\n [ 1.4  1.4]]\nNew customer: [[2. 2.]]\n"
 },
 "pz-ml-przygotowanie-04": {
  "title": "District as numbers for the model",
  "sytuacja": "<p>A model works only with numbers, and the flat data has a column with the district name. Typing \"Centre = 1, Forest Estate = 2…\" would be a mistake — the model would think that Forest Estate is \"twice as much\" as Centre.</p><p>Turn the district into 0/1 columns (one column per district). How many columns are created and what do the first 3 flats look like?</p>",
  "dane": "DataFrame <code>df_flats</code> (column <code>district</code>), ready on the page.",
  "odpowiedz": "names of the new columns, shape of the result, the first 3 rows of 0/1 and the districts of these flats + a one-sentence conclusion.",
  "wniosek": "4 columns were created (one per district) for 30 flats; in each row there is exactly one 1 — e.g. a flat from the Centre has 1 only in the column district_Centre.",
  "html": "<p>A model works only with numbers, and the flat data has a column with the district name. Typing \"Centre = 1, Forest Estate = 2…\" would be a mistake — the model would think that Forest Estate is \"twice as much\" as Centre.</p><p>Turn the district into 0/1 columns (one column per district). How many columns are created and what do the first 3 flats look like?</p><p><b>Data:</b> DataFrame <code>df_flats</code> (column <code>district</code>), ready on the page.</p><p><b>Answer:</b> names of the new columns, shape of the result, the first 3 rows of 0/1 and the districts of these flats + a one-sentence conclusion.</p>",
  "starter": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.preprocessing import OneHotEncoder\nenc = OneHotEncoder(sparse_output=False)\n\n# TODO: fit the encoder and convert the district column (double brackets = DataFrame)\ncolumns = ___\n\n# TODO: column names, shape, the first 3 rows and the districts of these flats\n",
  "solution": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.preprocessing import OneHotEncoder\nenc = OneHotEncoder(sparse_output=False)\ncolumns = enc.fit_transform(df_flats[[\"district\"]])\nprint(enc.get_feature_names_out())\nprint(\"Shape:\", columns.shape)\nprint(columns[:3])\nprint(df_flats[\"district\"].head(3).tolist())\n",
  "stopnie": {
   "1": "# df_flats — 30 flats (DataFrame ready on the page)\n\n",
   "2": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.preprocessing import OneHotEncoder\nenc = OneHotEncoder(sparse_output=False)\n\n# TODO: fit the encoder and convert the district column (double brackets = DataFrame)\ncolumns = ___\n\n# TODO: column names, shape, the first 3 rows and the districts of these flats\n",
   "3": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.preprocessing import OneHotEncoder\nenc = OneHotEncoder(sparse_output=False)\ncolumns = enc.fit_transform(df_flats[[___]])\nprint(enc.___())\nprint(\"Shape:\", columns.shape)\nprint(columns[___])\nprint(df_flats[\"district\"].head(3).tolist())\n",
   "4": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.preprocessing import OneHotEncoder\n# sparse_output=False = an ordinary array (easy to print)\nenc = OneHotEncoder(sparse_output=False)\n# fit_transform = learn the districts and right away turn them into 0/1\ncolumns = enc.___(df_flats[[\"district\"]])\n# names of the new columns\nprint(enc.get_feature_names_out())\nprint(\"Shape:\", columns.___)\n# [:3] = the first 3 rows\nprint(columns[___])\nprint(df_flats[\"district\"].head(___).tolist())\n"
  },
  "wynik": "['district_Centre' 'district_Forest Estate' 'district_Green Hills'\n 'district_Old Hillside']\nShape: (30, 4)\n[[1. 0. 0. 0.]\n [0. 0. 0. 1.]\n [0. 0. 1. 0.]]\n['Centre', 'Old Hillside', 'Green Hills']\n"
 },
 "pz-ml-przygotowanie-05": {
  "title": "What to plug the gaps in the area with?",
  "sytuacja": "<p>In 8 listings two do not give the area, and the model will not accept empty fields. Among the listings there is one villa (160 m²), the rest are ordinary flats.</p><p>What area will the tool fill in when you fill the missing values with the mean, and what with the median? Which number fits an ordinary flat better?</p>",
  "dane": "DataFrame <code>listings</code> (column <code>area</code> with two missing values) in the starter code.",
  "odpowiedz": "the value put in place of the missing one with the mean and with the median + a one-sentence conclusion.",
  "wniosek": "The mean fills in 65.0 m² (the villa pushes it up), the median 47.5 m² — the median fits an ordinary flat better.",
  "html": "<p>In 8 listings two do not give the area, and the model will not accept empty fields. Among the listings there is one villa (160 m²), the rest are ordinary flats.</p><p>What area will the tool fill in when you fill the missing values with the mean, and what with the median? Which number fits an ordinary flat better?</p><p><b>Data:</b> DataFrame <code>listings</code> (column <code>area</code> with two missing values) in the starter code.</p><p><b>Answer:</b> the value put in place of the missing one with the mean and with the median + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nimport pandas as pd\nlistings = pd.DataFrame({\"area\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\nfrom sklearn.impute import SimpleImputer\n\n# TODO: fill the missing values with the mean, and then with the median (strategy)\nby_mean = ___\n\n# TODO: print what went in place of the first missing value (row 3, column 0)\n",
  "solution": "import numpy as np\nimport pandas as pd\nlistings = pd.DataFrame({\"area\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\nfrom sklearn.impute import SimpleImputer\nby_mean = SimpleImputer(strategy=\"mean\").fit_transform(listings)\nby_median = SimpleImputer(strategy=\"median\").fit_transform(listings)\nprint(\"Mean fills in:\", by_mean[3, 0])\nprint(\"Median fills in:\", by_median[3, 0])\n",
  "stopnie": {
   "1": "import numpy as np\nimport pandas as pd\nlistings = pd.DataFrame({\"area\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\n",
   "2": "import numpy as np\nimport pandas as pd\nlistings = pd.DataFrame({\"area\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\nfrom sklearn.impute import SimpleImputer\n\n# TODO: fill the missing values with the mean, and then with the median (strategy)\nby_mean = ___\n\n# TODO: print what went in place of the first missing value (row 3, column 0)\n",
   "3": "import numpy as np\nimport pandas as pd\nlistings = pd.DataFrame({\"area\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\nfrom sklearn.impute import SimpleImputer\nby_mean = SimpleImputer(strategy=___).fit_transform(listings)\nby_median = SimpleImputer(strategy=\"median\").___(listings)\nprint(\"Mean fills in:\", by_mean[3, 0])\nprint(\"Median fills in:\", by_median[___, 0])\n",
   "4": "import numpy as np\nimport pandas as pd\nlistings = pd.DataFrame({\"area\": [38, 42, 45, np.nan, 50, 55, np.nan, 160]})\n\nfrom sklearn.impute import SimpleImputer\n# strategy = what to plug the gaps with: \"mean\" or \"median\"\nby_mean = SimpleImputer(strategy=\"mean\").fit_transform(listings)\nby_median = SimpleImputer(strategy=___).fit_transform(listings)\n# the result is an array: [row, column]; the first missing value is in row 3\nprint(\"Mean fills in:\", by_mean[___, 0])\nprint(\"Median fills in:\", by_median[3, ___])\n"
  },
  "wynik": "Mean fills in: 65.0\nMedian fills in: 47.5\n"
 },
 "pz-ml-przygotowanie-06": {
  "title": "Points and time on a scale from 0 to 1",
  "sytuacja": "<p>Four contestants have a score in points (10–50) and a time in minutes (30–90). You want to show both features on the same scale: the weakest = 0, the best = 1.</p><p>What do the numbers look like after conversion? What does the third contestant get for points and for time?</p>",
  "dane": "DataFrame <code>scores</code> (<code>points</code>, <code>time_min</code>) in the starter code.",
  "odpowiedz": "the table after conversion to 0–1 + the remembered minimum and maximum + a one-sentence conclusion.",
  "wniosek": "The third contestant has 0.625 for points and 0.5 for time — by points they are closer to the best (50), and by time exactly halfway between 30 and 90 minutes.",
  "kartkaDodatek": {
   "cel": "<p><b>What do we calculate?</b> Min–max scaling: <b>(number − smallest) : (largest − smallest)</b>. The smallest value gives 0, the largest 1.</p><p><b>Why?</b> So that features in different units (points, minutes) have the same range.</p>",
   "tabela": {
    "naglowki": [
     "Contestant",
     "Points",
     "Time (min)"
    ],
    "wiersze": [
     [
      "1",
      "10",
      "30"
     ],
     [
      "2",
      "20",
      "45"
     ],
     [
      "3",
      "35",
      "60"
     ],
     [
      "4",
      "50",
      "90"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. Range of points",
     "opis": "<ol><li>Find the smallest and the largest number in the \"Points\" column (10 and 50).</li><li>Subtract: largest minus smallest.</li></ol>",
     "linie": [
      {
       "dz": "50 − 10",
       "odp": 40,
       "skad": "range of points"
      }
     ],
     "znaczy": "Between the weakest and the best there are 40 points."
    },
    {
     "tytul": "Step 2. Points on a 0–1 scale",
     "opis": "<ol><li>From the contestant's points subtract the smallest value (10).</li><li>Divide the result by the range from step 1 (40).</li></ol>",
     "linie": [
      {
       "dz": "(20 − 10) : 40",
       "odp": 0.25,
       "skad": "contestant 2"
      },
      {
       "dz": "(35 − 10) : 40",
       "odp": 0.625,
       "skad": "contestant 3"
      },
      {
       "dz": "(50 − 10) : 40",
       "odp": 1,
       "skad": "contestant 4 — the best"
      }
     ],
     "znaczy": "Contestant 3 covered 62.5% of the way from the weakest to the best."
    },
    {
     "tytul": "Step 3. Time on a 0–1 scale",
     "opis": "<ol><li>The smallest time is 30, the largest 90 — range 60.</li><li>(time − 30) : 60.</li></ol>",
     "linie": [
      {
       "dz": "90 − 30",
       "odp": 60,
       "skad": "range of time"
      },
      {
       "dz": "(45 − 30) : 60",
       "odp": 0.25,
       "skad": "contestant 2"
      },
      {
       "dz": "(60 − 30) : 60",
       "odp": 0.5,
       "skad": "contestant 3"
      }
     ],
     "znaczy": "Contestant 3 is exactly in the middle of the time range."
    }
   ],
   "wniosek": "<p>After conversion both columns have a range from 0 to 1 — the model will not \"overweight\" a feature just because it has bigger numbers.</p>",
   "dalej": "<p><b>What you do right after:</b> watch out for new data — a value outside the old range gives a number below 0 or above 1. With outliers <code>StandardScaler</code> or <code>RobustScaler</code> is often better.</p>"
  },
  "html": "<p>Four contestants have a score in points (10–50) and a time in minutes (30–90). You want to show both features on the same scale: the weakest = 0, the best = 1.</p><p>What do the numbers look like after conversion? What does the third contestant get for points and for time?</p><p><b>Data:</b> DataFrame <code>scores</code> (<code>points</code>, <code>time_min</code>) in the starter code.</p><p><b>Answer:</b> the table after conversion to 0–1 + the remembered minimum and maximum + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\nscores = pd.DataFrame({\"points\": [10, 20, 35, 50], \"time_min\": [30, 45, 60, 90]})\n\nfrom sklearn.preprocessing import MinMaxScaler\nscaler = MinMaxScaler()\n\n# TODO: fit the scaler and convert the table\n___\n\n# TODO: print the remembered minimum and maximum\n",
  "solution": "import pandas as pd\nscores = pd.DataFrame({\"points\": [10, 20, 35, 50], \"time_min\": [30, 45, 60, 90]})\n\nfrom sklearn.preprocessing import MinMaxScaler\nscaler = MinMaxScaler()\nprint(scaler.fit_transform(scores))\nprint(\"Min:\", scaler.data_min_, \"| Max:\", scaler.data_max_)\n",
  "stopnie": {
   "1": "import pandas as pd\nscores = pd.DataFrame({\"points\": [10, 20, 35, 50], \"time_min\": [30, 45, 60, 90]})\n\n",
   "2": "import pandas as pd\nscores = pd.DataFrame({\"points\": [10, 20, 35, 50], \"time_min\": [30, 45, 60, 90]})\n\nfrom sklearn.preprocessing import MinMaxScaler\nscaler = MinMaxScaler()\n\n# TODO: fit the scaler and convert the table\n___\n\n# TODO: print the remembered minimum and maximum\n",
   "3": "import pandas as pd\nscores = pd.DataFrame({\"points\": [10, 20, 35, 50], \"time_min\": [30, 45, 60, 90]})\n\nfrom sklearn.preprocessing import MinMaxScaler\nscaler = ___()\nprint(scaler.___(scores))\nprint(\"Min:\", scaler.data_min_, \"| Max:\", scaler.___)\n",
   "4": "import pandas as pd\nscores = pd.DataFrame({\"points\": [10, 20, 35, 50], \"time_min\": [30, 45, 60, 90]})\n\nfrom sklearn.preprocessing import MinMaxScaler\nscaler = MinMaxScaler()\n# fit_transform = find the min and max of each column, then (x − min) / (max − min)\nprint(scaler.___(scores))\n# data_min_ / data_max_ = remembered limits\nprint(\"Min:\", scaler.___, \"| Max:\", scaler.data_max_)\n"
  },
  "wynik": "[[0.    0.   ]\n [0.25  0.25 ]\n [0.625 0.5  ]\n [1.    1.   ]]\nMin: [10. 30.] | Max: [50. 90.]\n"
 },
 "pz-ml-przygotowanie-07": {
  "title": "Will the district improve the pricing model?",
  "sytuacja": "<p>The boss is sure that the district strongly affects the price and tells you to add it to the model. You already have the distance from the market square in the data. The numbers need scaling, and the district must become 0/1 columns — best in one \"pipeline\" that does it by itself during training and prediction.</p><p>Compare the model with the district and without it (R² on the test set). Is the boss right?</p>",
  "dane": "DataFrame <code>df_flats</code> (<code>area</code>, <code>rooms</code>, <code>distance_km</code>, <code>district</code>, target <code>price_k</code>), ready on the page; test set 25%, <code>random_state=0</code>.",
  "odpowiedz": "R² on the test set for the model with the district and without it (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "Both models have practically the same score (0.903 with the district, 0.904 without) — the district adds nothing, because the distance from the market square already carries this information; the boss is wrong, the simpler model is enough.",
  "html": "<p>The boss is sure that the district strongly affects the price and tells you to add it to the model. You already have the distance from the market square in the data. The numbers need scaling, and the district must become 0/1 columns — best in one \"pipeline\" that does it by itself during training and prediction.</p><p>Compare the model with the district and without it (R² on the test set). Is the boss right?</p><p><b>Data:</b> DataFrame <code>df_flats</code> (<code>area</code>, <code>rooms</code>, <code>distance_km</code>, <code>district</code>, target <code>price_k</code>), ready on the page; test set 25%, <code>random_state=0</code>.</p><p><b>Answer:</b> R² on the test set for the model with the district and without it (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nX = df_flats[[\"area\", \"rooms\", \"distance_km\", \"district\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n\n# TODO: preparation — scale the numbers, turn the district into 0/1 (ignore unknown districts)\npreparation = ___\n\n# TODO: pipeline: preparation + linear regression; fit and print R² on the test set\n# TODO: for comparison, plain regression on the three numeric columns, R² on the test set\n",
  "solution": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nX = df_flats[[\"area\", \"rooms\", \"distance_km\", \"district\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\npreparation = ColumnTransformer([\n    (\"numbers\", StandardScaler(), [\"area\", \"rooms\", \"distance_km\"]),\n    (\"text\", OneHotEncoder(handle_unknown=\"ignore\"), [\"district\"]),\n])\nmodel = Pipeline([(\"preparation\", preparation), (\"regression\", LinearRegression())])\nmodel.fit(X_train, y_train)\nprint(f\"R² with district: {model.score(X_test, y_test):.3f}\")\nwithout = LinearRegression().fit(X_train[[\"area\", \"rooms\", \"distance_km\"]], y_train)\nprint(f\"R² without district: {without.score(X_test[['area', 'rooms', 'distance_km']], y_test):.3f}\")\n",
  "stopnie": {
   "1": "# df_flats — 30 flats (DataFrame ready on the page)\n\n",
   "2": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nX = df_flats[[\"area\", \"rooms\", \"distance_km\", \"district\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n\n# TODO: preparation — scale the numbers, turn the district into 0/1 (ignore unknown districts)\npreparation = ___\n\n# TODO: pipeline: preparation + linear regression; fit and print R² on the test set\n# TODO: for comparison, plain regression on the three numeric columns, R² on the test set\n",
   "3": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nX = df_flats[[\"area\", \"rooms\", \"distance_km\", \"district\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\npreparation = ColumnTransformer([\n    (\"numbers\", ___, [\"area\", \"rooms\", \"distance_km\"]),\n    (\"text\", OneHotEncoder(handle_unknown=\"ignore\"), [___]),\n])\nmodel = Pipeline([(\"preparation\", preparation), (\"regression\", ___)])\nmodel.fit(X_train, y_train)\nprint(f\"R² with district: {model.___(X_test, y_test):.3f}\")\nwithout = LinearRegression().fit(X_train[[\"area\", \"rooms\", \"distance_km\"]], ___)\nprint(f\"R² without district: {without.score(X_test[['area', 'rooms', 'distance_km']], y_test):.3f}\")\n",
   "4": "# df_flats — 30 flats (DataFrame ready on the page)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LinearRegression\nX = df_flats[[\"area\", \"rooms\", \"distance_km\", \"district\"]]\ny = df_flats[\"price_k\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n# each entry: (name, what to do, which columns)\npreparation = ColumnTransformer([\n    (\"numbers\", StandardScaler(), [\"area\", \"rooms\", ___]),\n    # handle_unknown=\"ignore\" = a district not seen in training gets all zeros (instead of an error)\n    (\"text\", OneHotEncoder(handle_unknown=___), [\"district\"]),\n])\n# Pipeline = a list of steps (name, step); the last step is the model\nmodel = ___([(\"preparation\", preparation), (\"regression\", LinearRegression())])\nmodel.___(X_train, y_train)\n# score for regression = R²\nprint(f\"R² with district: {model.score(X_test, ___):.3f}\")\nwithout = LinearRegression().fit(X_train[[\"area\", \"rooms\", \"distance_km\"]], y_train)\nprint(f\"R² without district: {without.___(X_test[['area', 'rooms', 'distance_km']], y_test):.3f}\")\n"
  },
  "wynik": "R² with district: 0.903\nR² without district: 0.904\n"
 },
 "pz-ml-przygotowanie-08": {
  "title": "A perfect model? Check if it cheats",
  "sytuacja": "<p>A colleague boasts about a flat pricing model that \"hits perfectly\". Among the features he added a column with the purchase tax (2% of the price). This tax is paid only at the sale — when the price is already known.</p><p>Build a model with the tax and without it (area and distance stay in both). What R² do you get on the test set? Will the colleague's model work for pricing a new flat?</p>",
  "dane": "DataFrame <code>df_flats</code> (add the column <code>tax_k</code> = 2% of <code>price_k</code>), ready on the page; test set 25%, <code>random_state=0</code>.",
  "odpowiedz": "R² on the test set with the tax and without it (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "With the tax R² is 1.000, because the tax is a hidden price (data leakage); the honest model without it has 0.881 — only this one can be used before the sale.",
  "html": "<p>A colleague boasts about a flat pricing model that \"hits perfectly\". Among the features he added a column with the purchase tax (2% of the price). This tax is paid only at the sale — when the price is already known.</p><p>Build a model with the tax and without it (area and distance stay in both). What R² do you get on the test set? Will the colleague's model work for pricing a new flat?</p><p><b>Data:</b> DataFrame <code>df_flats</code> (add the column <code>tax_k</code> = 2% of <code>price_k</code>), ready on the page; test set 25%, <code>random_state=0</code>.</p><p><b>Answer:</b> R² on the test set with the tax and without it (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "# df_flats — 30 flats (DataFrame ready on the page)\n\ndf = df_flats.copy()\n# TODO: add the column tax_k = 2% of the price\ndf[\"tax_k\"] = ___\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df[\"price_k\"]\n# TODO: in a loop over two sets of columns (with tax / without): split 25% (random_state=0),\n#       linear regression, print R² on the test set\n",
  "solution": "# df_flats — 30 flats (DataFrame ready on the page)\n\ndf = df_flats.copy()\ndf[\"tax_k\"] = df[\"price_k\"] * 0.02\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df[\"price_k\"]\nfor name, columns in [(\"with tax\", [\"area\", \"distance_km\", \"tax_k\"]), (\"without tax\", [\"area\", \"distance_km\"])]:\n    X_train, X_test, y_train, y_test = train_test_split(df[columns], y, test_size=0.25, random_state=0)\n    model = LinearRegression().fit(X_train, y_train)\n    print(f\"R² {name}: {model.score(X_test, y_test):.3f}\")\n",
  "stopnie": {
   "1": "# df_flats — 30 flats (DataFrame ready on the page)\n\n",
   "2": "# df_flats — 30 flats (DataFrame ready on the page)\n\ndf = df_flats.copy()\n# TODO: add the column tax_k = 2% of the price\ndf[\"tax_k\"] = ___\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df[\"price_k\"]\n# TODO: in a loop over two sets of columns (with tax / without): split 25% (random_state=0),\n#       linear regression, print R² on the test set\n",
   "3": "# df_flats — 30 flats (DataFrame ready on the page)\n\ndf = df_flats.copy()\ndf[\"tax_k\"] = df[\"price_k\"] * ___\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df[\"price_k\"]\nfor name, columns in [(\"with tax\", [\"area\", \"distance_km\", \"tax_k\"]), (\"without tax\", [\"area\", \"distance_km\"])]:\n    X_train, X_test, y_train, y_test = train_test_split(df[___], y, test_size=0.25, random_state=0)\n    model = LinearRegression().___(X_train, y_train)\n    print(f\"R² {name}: {model.score(___, y_test):.3f}\")\n",
   "4": "# df_flats — 30 flats (DataFrame ready on the page)\n\ndf = df_flats.copy()\n# 2% = times 0.02\ndf[\"tax_k\"] = df[\"price_k\"] * ___\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\ny = df[\"price_k\"]\n# two passes of the loop: first the columns with the tax, then without\nfor name, columns in [(\"with tax\", [\"area\", \"distance_km\", \"tax_k\"]), (\"without tax\", [\"area\", \"distance_km\"])]:\n    X_train, X_test, y_train, y_test = train_test_split(df[columns], y, test_size=___, random_state=0)\n    model = LinearRegression().fit(X_train, ___)\n    # score on the TEST SET (X_test, y_test), not on the training data\n    print(f\"R² {name}: {model.___(X_test, y_test):.3f}\")\n"
  },
  "wynik": "R² with tax: 1.000\nR² without tax: 0.881\n"
 }
});
