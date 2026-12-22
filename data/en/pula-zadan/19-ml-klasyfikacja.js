// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-ml-klasyfikacja-01": {
  "title": "What are your chances of passing the exam?",
  "sytuacja": "<p>A tutor wrote down how many hours 12 students studied before an exam and whether they passed. Three new students ask about their chances: one studies 2 hours, the second 5, the third 8.</p><p>What chance of passing does the model give each of them, and what does it answer \"yes / no\"?</p>",
  "dane": "DataFrame <code>students</code> (<code>hours</code>, <code>passed</code> — 1 = passed) in the starter code.",
  "odpowiedz": "chance of passing for the three students (2 decimal places) and the 0/1 decision + a one-sentence conclusion.",
  "wniosek": "With 2 hours the chance is only 0.09, with 5 hours 0.57 (just above half, so the model says \"will pass\"), and with 8 hours 0.94.",
  "html": "<p>A tutor wrote down how many hours 12 students studied before an exam and whether they passed. Three new students ask about their chances: one studies 2 hours, the second 5, the third 8.</p><p>What chance of passing does the model give each of them, and what does it answer \"yes / no\"?</p><p><b>Data:</b> DataFrame <code>students</code> (<code>hours</code>, <code>passed</code> — 1 = passed) in the starter code.</p><p><b>Answer:</b> chance of passing for the three students (2 decimal places) and the 0/1 decision + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\nstudents = pd.DataFrame({\n    \"hours\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"passed\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\nfrom sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression()\n\n# TODO: train the model: feature hours (DataFrame), target passed\n___\n\n# TODO: new DataFrame with hours 2, 5, 8 — print the chance of passing (column 1 of predict_proba) and the decision\n",
  "solution": "import pandas as pd\nstudents = pd.DataFrame({\n    \"hours\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"passed\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\nfrom sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression()\nmodel.fit(students[[\"hours\"]], students[\"passed\"])\nnew_students = pd.DataFrame({\"hours\": [2, 5, 8]})\nprint(\"Chance of passing:\", model.predict_proba(new_students)[:, 1].round(2))\nprint(\"Model decision:\", model.predict(new_students))\n",
  "stopnie": {
   "1": "import pandas as pd\nstudents = pd.DataFrame({\n    \"hours\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"passed\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\n",
   "2": "import pandas as pd\nstudents = pd.DataFrame({\n    \"hours\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"passed\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\nfrom sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression()\n\n# TODO: train the model: feature hours (DataFrame), target passed\n___\n\n# TODO: new DataFrame with hours 2, 5, 8 — print the chance of passing (column 1 of predict_proba) and the decision\n",
   "3": "import pandas as pd\nstudents = pd.DataFrame({\n    \"hours\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"passed\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\nfrom sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression()\nmodel.fit(students[[\"hours\"]], students[___])\nnew_students = pd.DataFrame({\"hours\": [2, 5, 8]})\nprint(\"Chance of passing:\", model.___(new_students)[:, 1].round(2))\nprint(\"Model decision:\", model.___(new_students))\n",
   "4": "import pandas as pd\nstudents = pd.DataFrame({\n    \"hours\": [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9],\n    \"passed\":    [0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1],\n})\n\nfrom sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression()\nmodel.fit(students[[\"hours\"]], students[\"passed\"])\nnew_students = pd.DataFrame({\"hours\": [2, 5, 8]})\n# predict_proba gives two columns: [chance of 0, chance of 1]; [:, 1] = chance of \"passed\"\nprint(\"Chance of passing:\", model.predict_proba(new_students)[:, ___].round(2))\n# predict = 0/1 decision (threshold 0.5)\nprint(\"Model decision:\", model.___(new_students))\n"
  },
  "wynik": "Chance of passing: [0.09 0.57 0.94]\nModel decision: [0 1 1]\n"
 },
 "pz-ml-klasyfikacja-02": {
  "title": "How well does the filter catch spam?",
  "sytuacja": "<p>You are testing a spam filter on 10 emails for which you know whether they were spam. You care about two things: how many emails marked as spam really were spam, and how much of the spam the filter caught at all.</p>",
  "dane": "lists <code>truth</code> (1 = spam) and <code>spam_filter</code> (the filter's decision) in the starter code.",
  "odpowiedz": "confusion matrix, precision and recall + a one-sentence conclusion.",
  "wniosek": "The filter caught three quarters of the spam (recall 0.75) and three quarters of its alarms are correct (precision 0.75); it let one spam through and put one good email into spam.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> Four kinds of filter answers and two measures: <b>precision</b> (how many alarms were correct) and <b>recall</b> (how much spam was caught).</p>",
   "tabela": {
    "naglowki": [
     "Email",
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8",
     "9",
     "10"
    ],
    "wiersze": [
     [
      "truth",
      "1",
      "1",
      "1",
      "1",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0"
     ],
     [
      "filter",
      "1",
      "1",
      "1",
      "0",
      "1",
      "0",
      "0",
      "0",
      "0",
      "0"
     ]
    ],
    "podpis": "1 = spam, 0 = normal email"
   },
   "kroki": [
    {
     "tytul": "Step 1. Count the four kinds of answers",
     "opis": "<ol><li>TP (caught spam): truth 1 and filter 1.</li><li>FN (missed spam): truth 1, filter 0.</li><li>FP (false alarm): truth 0, filter 1.</li><li>TN (good email left alone): truth 0 and filter 0.</li></ol>",
     "linie": [
      {
       "dz": "1 + 1 + 1",
       "odp": 3,
       "skad": "TP — emails 1, 2, 3"
      },
      {
       "dz": "1",
       "odp": 1,
       "skad": "FN — email 4"
      },
      {
       "dz": "1 + 0",
       "odp": 1,
       "skad": "FP — email 5"
      },
      {
       "dz": "10 − 3 − 1 − 1",
       "odp": 5,
       "skad": "TN — the other emails"
      }
     ],
     "znaczy": "The confusion matrix is these 4 numbers: [[TN, FP], [FN, TP]] = [[5, 1], [1, 3]]."
    },
    {
     "tytul": "Step 2. Precision and recall",
     "opis": "<ol><li>Precision = TP : (TP + FP) — of the alarms, how many were correct.</li><li>Recall = TP : (TP + FN) — of the spam, how much was caught.</li></ol>",
     "linie": [
      {
       "dz": "3 : (3 + 1)",
       "odp": 0.75,
       "skad": "precision: TP and FP from step 1"
      },
      {
       "dz": "3 : (3 + 1)",
       "odp": 0.75,
       "skad": "recall: TP and FN from step 1"
      }
     ],
     "znaczy": "Both measures are 0.75: every fourth alarm is false and every fourth spam gets through."
    }
   ],
   "wniosek": "<p>Precision answers the question \"can I trust the Spam folder?\", recall answers \"does spam stay out of the inbox?\". Here both are the same, but usually improving one lowers the other.</p>",
   "dalej": "<p><b>What you do right after:</b> you combine both measures into one (F1) or move the filter's decision threshold, depending on what is worse: a lost important email or spam that got through.</p>"
  },
  "html": "<p>You are testing a spam filter on 10 emails for which you know whether they were spam. You care about two things: how many emails marked as spam really were spam, and how much of the spam the filter caught at all.</p><p><b>Data:</b> lists <code>truth</code> (1 = spam) and <code>spam_filter</code> (the filter's decision) in the starter code.</p><p><b>Answer:</b> confusion matrix, precision and recall + a one-sentence conclusion.</p>",
  "starter": "truth = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nspam_filter  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\n\n# TODO: confusion matrix (first the truth, then the filter's decision)\nprint(___)\n\n# TODO: precision and recall\n",
  "solution": "truth = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nspam_filter  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\nprint(confusion_matrix(truth, spam_filter))\nprint(\"Precision:\", precision_score(truth, spam_filter))\nprint(\"Recall:\", recall_score(truth, spam_filter))\n",
  "stopnie": {
   "1": "truth = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nspam_filter  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\n",
   "2": "truth = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nspam_filter  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\n\n# TODO: confusion matrix (first the truth, then the filter's decision)\nprint(___)\n\n# TODO: precision and recall\n",
   "3": "truth = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nspam_filter  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\nprint(___(truth, spam_filter))\nprint(\"Precision:\", precision_score(truth, ___))\nprint(\"Recall:\", ___(truth, spam_filter))\n",
   "4": "truth = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\nspam_filter  = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\n# rows = truth (0, 1), columns = decision (0, 1)\nprint(confusion_matrix(___, spam_filter))\n# precision = of the emails marked as spam, how many really were spam\nprint(\"Precision:\", ___(truth, spam_filter))\n# recall = of all the spam, how much was caught\nprint(\"Recall:\", recall_score(truth, ___))\n"
  },
  "wynik": "[[5 1]\n [1 3]]\nPrecision: 0.75\nRecall: 0.75\n"
 },
 "pz-ml-klasyfikacja-03": {
  "title": "Apple or lemon? Ask the neighbours",
  "sytuacja": "<p>A fruit sorting plant has 6 labelled fruits (weight and sweetness on a 1–10 scale). A fruit arrives that weighs 145 g and has sweetness 4. The machine should decide the way the three most similar fruits would decide.</p><p>How far away are the three nearest neighbours, what are they, and what will the machine decide?</p>",
  "dane": "DataFrame <code>fruits</code> (<code>weight_g</code>, <code>sweetness</code>, <code>fruit</code>) in the starter code; 3 neighbours.",
  "odpowiedz": "distances to the 3 neighbours (2 decimal places), their kinds and the verdict + a one-sentence conclusion.",
  "wniosek": "The two nearest neighbours (5.39 and 5.83) are apples, the third (15.03) is a lemon, so the machine decides \"apple\" — although sweetness 4 fits a lemon better, the distance is driven mainly by weight.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> The distance from the new fruit to each known one: <b>√(weight difference² + sweetness difference²)</b> — like the diagonal of a rectangle. Then the 3 nearest ones vote.</p>",
   "tabela": {
    "naglowki": [
     "Fruit",
     "Weight (g)",
     "Sweetness",
     "Kind"
    ],
    "wiersze": [
     [
      "A",
      "150",
      "6",
      "apple"
     ],
     [
      "B",
      "170",
      "7",
      "apple"
     ],
     [
      "C",
      "140",
      "7",
      "apple"
     ],
     [
      "D",
      "130",
      "3",
      "lemon"
     ],
     [
      "E",
      "120",
      "2",
      "lemon"
     ],
     [
      "F",
      "160",
      "3",
      "lemon"
     ],
     [
      "new",
      "145",
      "4",
      "?"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. Distances",
     "opis": "<ol><li>Weight difference: 145 minus the fruit's weight (a minus sign does not matter — you multiply it by itself anyway).</li><li>Sweetness difference the same way.</li><li>You multiply each difference by itself, add them up and take the square root.</li></ol>",
     "linie": [
      {
       "dz": "√(5 × 5 + 2 × 2)",
       "odp": 5.39,
       "skad": "A: 150 − 145 = 5, 6 − 4 = 2"
      },
      {
       "dz": "√(25 × 25 + 3 × 3)",
       "odp": 25.18,
       "skad": "B: 170 − 145, 7 − 4"
      },
      {
       "dz": "√(5 × 5 + 3 × 3)",
       "odp": 5.83,
       "skad": "C: 145 − 140, 7 − 4"
      },
      {
       "dz": "√(15 × 15 + 1 × 1)",
       "odp": 15.03,
       "skad": "D: 145 − 130, 4 − 3"
      },
      {
       "dz": "√(25 × 25 + 2 × 2)",
       "odp": 25.08,
       "skad": "E: 145 − 120, 4 − 2"
      },
      {
       "dz": "√(15 × 15 + 1 × 1)",
       "odp": 15.03,
       "skad": "F: 160 − 145, 4 − 3"
      }
     ],
     "znaczy": "Closest are A (5.39) and C (5.83); third place is shared by D and F (15.03) — both are lemons."
    },
    {
     "tytul": "Step 2. Vote of the three nearest",
     "opis": "<ol><li>You take the 3 smallest distances.</li><li>You count the votes for each kind.</li></ol>",
     "linie": [
      {
       "dz": "1 + 1",
       "odp": 2,
       "skad": "votes for apple: A and C"
      },
      {
       "dz": "1",
       "odp": 1,
       "skad": "vote for lemon: D or F"
      }
     ],
     "znaczy": "Apple wins 2 to 1."
    }
   ],
   "wniosek": "<p>The weight differences (5, 15, 25) are much bigger than the sweetness differences (1–3), so weight decides who is a \"neighbour\". Sweetness hardly counts.</p>",
   "dalej": "<p><b>What you do right after:</b> before kNN you scale the features (e.g. <code>StandardScaler</code>), so that a gram and a point of sweetness weigh the same — the result may then change.</p>"
  },
  "html": "<p>A fruit sorting plant has 6 labelled fruits (weight and sweetness on a 1–10 scale). A fruit arrives that weighs 145 g and has sweetness 4. The machine should decide the way the three most similar fruits would decide.</p><p>How far away are the three nearest neighbours, what are they, and what will the machine decide?</p><p><b>Data:</b> DataFrame <code>fruits</code> (<code>weight_g</code>, <code>sweetness</code>, <code>fruit</code>) in the starter code; 3 neighbours.</p><p><b>Answer:</b> distances to the 3 neighbours (2 decimal places), their kinds and the verdict + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\nfruits = pd.DataFrame({\n    \"weight_g\":  [150, 170, 140, 130, 120, 160],\n    \"sweetness\": [6, 7, 7, 3, 2, 3],\n    \"fruit\":    [\"apple\", \"apple\", \"apple\", \"lemon\", \"lemon\", \"lemon\"],\n})\n\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = KNeighborsClassifier(n_neighbors=3)\n\n# TODO: train the model on weight and sweetness, target = fruit\n___\n\n# TODO: new fruit (145 g, sweetness 4) — distances to the neighbours (kneighbors), their kinds and the verdict\n",
  "solution": "import pandas as pd\nfruits = pd.DataFrame({\n    \"weight_g\":  [150, 170, 140, 130, 120, 160],\n    \"sweetness\": [6, 7, 7, 3, 2, 3],\n    \"fruit\":    [\"apple\", \"apple\", \"apple\", \"lemon\", \"lemon\", \"lemon\"],\n})\n\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = KNeighborsClassifier(n_neighbors=3)\nmodel.fit(fruits[[\"weight_g\", \"sweetness\"]], fruits[\"fruit\"])\nnew_fruit = pd.DataFrame({\"weight_g\": [145], \"sweetness\": [4]})\ndist, idx = model.kneighbors(new_fruit)\nprint(\"Distances to 3 neighbours:\", dist.round(2))\nprint(\"Neighbours:\", fruits[\"fruit\"].iloc[idx[0]].tolist())\nprint(\"Verdict:\", model.predict(new_fruit)[0])\n",
  "stopnie": {
   "1": "import pandas as pd\nfruits = pd.DataFrame({\n    \"weight_g\":  [150, 170, 140, 130, 120, 160],\n    \"sweetness\": [6, 7, 7, 3, 2, 3],\n    \"fruit\":    [\"apple\", \"apple\", \"apple\", \"lemon\", \"lemon\", \"lemon\"],\n})\n\n",
   "2": "import pandas as pd\nfruits = pd.DataFrame({\n    \"weight_g\":  [150, 170, 140, 130, 120, 160],\n    \"sweetness\": [6, 7, 7, 3, 2, 3],\n    \"fruit\":    [\"apple\", \"apple\", \"apple\", \"lemon\", \"lemon\", \"lemon\"],\n})\n\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = KNeighborsClassifier(n_neighbors=3)\n\n# TODO: train the model on weight and sweetness, target = fruit\n___\n\n# TODO: new fruit (145 g, sweetness 4) — distances to the neighbours (kneighbors), their kinds and the verdict\n",
   "3": "import pandas as pd\nfruits = pd.DataFrame({\n    \"weight_g\":  [150, 170, 140, 130, 120, 160],\n    \"sweetness\": [6, 7, 7, 3, 2, 3],\n    \"fruit\":    [\"apple\", \"apple\", \"apple\", \"lemon\", \"lemon\", \"lemon\"],\n})\n\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = KNeighborsClassifier(n_neighbors=___)\nmodel.fit(fruits[[\"weight_g\", \"sweetness\"]], fruits[\"fruit\"])\nnew_fruit = pd.DataFrame({\"weight_g\": [145], \"sweetness\": [4]})\ndist, idx = model.___(new_fruit)\nprint(\"Distances to 3 neighbours:\", dist.round(2))\nprint(\"Neighbours:\", fruits[\"fruit\"].iloc[___[0]].tolist())\nprint(\"Verdict:\", model.predict(new_fruit)[0])\n",
   "4": "import pandas as pd\nfruits = pd.DataFrame({\n    \"weight_g\":  [150, 170, 140, 130, 120, 160],\n    \"sweetness\": [6, 7, 7, 3, 2, 3],\n    \"fruit\":    [\"apple\", \"apple\", \"apple\", \"lemon\", \"lemon\", \"lemon\"],\n})\n\nfrom sklearn.neighbors import KNeighborsClassifier\n# n_neighbors = how many neighbours vote\nmodel = KNeighborsClassifier(n_neighbors=3)\nmodel.___(fruits[[\"weight_g\", \"sweetness\"]], fruits[\"fruit\"])\nnew_fruit = pd.DataFrame({\"weight_g\": [145], \"sweetness\": [4]})\n# kneighbors returns two things: distances and the row numbers of the neighbours\ndist, idx = model.kneighbors(___)\nprint(\"Distances to 3 neighbours:\", dist.round(2))\n# iloc[numbers] = rows with these numbers\nprint(\"Neighbours:\", fruits[\"fruit\"].___[idx[0]].tolist())\nprint(\"Verdict:\", model.___(new_fruit)[0])\n"
  },
  "wynik": "Distances to 3 neighbours: [[ 5.39  5.83 15.03]]\nNeighbours: ['apple', 'apple', 'lemon']\nVerdict: apple\n"
 },
 "pz-ml-klasyfikacja-04": {
  "title": "95% accuracy, and not a single fraudster",
  "sytuacja": "<p>A vendor boasts that its payment fraud detection system has \"95% accuracy\". You suspect a trick: there are very few frauds, so a system that always says \"everything is fine\" will also look great.</p><p>Check it: what accuracy does a model that always picks the most frequent answer have, and how many frauds does it detect?</p>",
  "dane": "arrays <code>X</code> (4 payment features) and <code>y</code> (1 = fraud, about 5%) in the starter code; 30% test set with <code>stratify</code>, <code>random_state=0</code>.",
  "odpowiedz": "number of frauds in the test set, accuracy (3 decimal places) and recall + a one-sentence conclusion.",
  "wniosek": "The \"always fine\" model has accuracy 0.95, but detects 0.0 of the frauds (3 out of 60 missed) — with a rare class accuracy alone says nothing, you have to look at recall.",
  "html": "<p>A vendor boasts that its payment fraud detection system has \"95% accuracy\". You suspect a trick: there are very few frauds, so a system that always says \"everything is fine\" will also look great.</p><p>Check it: what accuracy does a model that always picks the most frequent answer have, and how many frauds does it detect?</p><p><b>Data:</b> arrays <code>X</code> (4 payment features) and <code>y</code> (1 = fraud, about 5%) in the starter code; 30% test set with <code>stratify</code>, <code>random_state=0</code>.</p><p><b>Answer:</b> number of frauds in the test set, accuracy (3 decimal places) and recall + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: a model that always picks the most frequent class; predictions on the test set\nlazy = ___\n\n# TODO: how many frauds in the test set, accuracy (3 decimal places), recall\n",
  "solution": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nlazy = DummyClassifier(strategy=\"most_frequent\").fit(X_train, y_train)\npred = lazy.predict(X_test)\nprint(\"Frauds in the test set:\", y_test.sum(), \"out of\", len(y_test))\nprint(\"Accuracy:\", round(accuracy_score(y_test, pred), 3))\nprint(\"Detected frauds (recall):\", recall_score(y_test, pred))\n",
  "stopnie": {
   "1": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\n",
   "2": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: a model that always picks the most frequent class; predictions on the test set\nlazy = ___\n\n# TODO: how many frauds in the test set, accuracy (3 decimal places), recall\n",
   "3": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nlazy = DummyClassifier(strategy=___).fit(X_train, y_train)\npred = lazy.predict(___)\nprint(\"Frauds in the test set:\", y_test.sum(), \"out of\", len(y_test))\nprint(\"Accuracy:\", round(___(y_test, pred), 3))\nprint(\"Detected frauds (recall):\", recall_score(y_test, ___))\n",
   "4": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=200, n_features=4, weights=[0.95], random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.metrics import accuracy_score, recall_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n# \"most_frequent\" = always the most frequent class from training\nlazy = DummyClassifier(strategy=\"most_frequent\").fit(X_train, ___)\npred = lazy.predict(X_test)\n# y_test is zeros and ones — the sum = the number of frauds\nprint(\"Frauds in the test set:\", y_test.___(), \"out of\", len(y_test))\nprint(\"Accuracy:\", round(accuracy_score(y_test, pred), ___))\n# recall = of the real frauds, how many were detected\nprint(\"Detected frauds (recall):\", ___(y_test, pred))\n"
  },
  "wynik": "Frauds in the test set: 3 out of 60\nAccuracy: 0.95\nDetected frauds (recall): 0.0\n"
 },
 "pz-ml-klasyfikacja-05": {
  "title": "Who should be called in for an extra test?",
  "sytuacja": "<p>A model assessed 8 patients: for each one it gave the chance of disease. By default, those whose chance is at least one half are called in for a test. The doctor would rather call in a few people too many than miss a sick one, and suggests lowering the threshold to 0.3.</p><p>How many people will be called in at each threshold, and what will precision and recall be? Is the doctor right?</p>",
  "dane": "arrays <code>truth</code> (1 = sick) and <code>chance</code> (from the model) in the starter code.",
  "odpowiedz": "for thresholds 0.5 and 0.3: number of people called in, precision and recall (2 decimal places) + a one-sentence conclusion.",
  "wniosek": "At threshold 0.5 we call in 2 people and both are sick (precision 1.00), but we catch only half of the sick (recall 0.50); at threshold 0.3 we call in 6 people, precision drops to 0.67 and recall rises to 1.00 — no sick person is missed, so the doctor is right.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> Whom to call in at two thresholds, and how precision (how many of those called in are sick) and recall (how many of the sick were called in) change.</p>",
   "tabela": {
    "naglowki": [
     "Patient",
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8"
    ],
    "wiersze": [
     [
      "chance",
      "0.92",
      "0.71",
      "0.45",
      "0.40",
      "0.35",
      "0.30",
      "0.12",
      "0.05"
     ],
     [
      "sick?",
      "1",
      "1",
      "1",
      "0",
      "1",
      "0",
      "0",
      "0"
     ]
    ],
    "podpis": "4 patients are sick in total"
   },
   "kroki": [
    {
     "tytul": "Step 1. Threshold 0.5",
     "opis": "<ol><li>You call in those who have a chance of 0.5 or more.</li><li>You count how many of those called in are sick.</li><li>Precision = sick among those called in : those called in. Recall = sick among those called in : all the sick (4).</li></ol>",
     "linie": [
      {
       "dz": "1 + 1",
       "odp": 2,
       "skad": "called in: patients 1 and 2"
      },
      {
       "dz": "2 : 2",
       "odp": 1,
       "skad": "precision — both are sick"
      },
      {
       "dz": "2 : 4",
       "odp": 0.5,
       "skad": "recall"
      }
     ],
     "znaczy": "Every call is correct, but half of the sick stay at home."
    },
    {
     "tytul": "Step 2. Threshold 0.3",
     "opis": "<ol><li>Now you call in everyone with a chance of 0.3 or more.</li><li>The same two divisions.</li></ol>",
     "linie": [
      {
       "dz": "6",
       "odp": 6,
       "skad": "called in: patients 1–6"
      },
      {
       "dz": "4 : 6",
       "odp": 0.67,
       "skad": "precision — the sick are 1, 2, 3 and 5"
      },
      {
       "dz": "4 : 4",
       "odp": 1,
       "skad": "recall"
      }
     ],
     "znaczy": "All the sick are caught, at the cost of two healthy people called in for nothing."
    }
   ],
   "wniosek": "<p>Lower threshold = more calls: recall goes up, precision goes down. The threshold is chosen by the cost of an error — with a disease, missing it is worse than an unnecessary test.</p>",
   "dalej": "<p><b>What you do right after:</b> you draw the precision–recall curve or the ROC curve for all thresholds at once and pick the threshold that gives the required recall.</p>"
  },
  "html": "<p>A model assessed 8 patients: for each one it gave the chance of disease. By default, those whose chance is at least one half are called in for a test. The doctor would rather call in a few people too many than miss a sick one, and suggests lowering the threshold to 0.3.</p><p>How many people will be called in at each threshold, and what will precision and recall be? Is the doctor right?</p><p><b>Data:</b> arrays <code>truth</code> (1 = sick) and <code>chance</code> (from the model) in the starter code.</p><p><b>Answer:</b> for thresholds 0.5 and 0.3: number of people called in, precision and recall (2 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\ntruth = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nchance = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\nfrom sklearn.metrics import precision_score, recall_score\n\n# TODO: for thresholds 0.5 and 0.3: decision = 1 when chance >= threshold; print the number called in, precision and recall\nfor threshold in [0.5, 0.3]:\n    decision = ___\n",
  "solution": "import numpy as np\ntruth = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nchance = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\nfrom sklearn.metrics import precision_score, recall_score\nfor threshold in [0.5, 0.3]:\n    decision = (chance >= threshold).astype(int)\n    print(f\"threshold {threshold}: called in {decision.sum()}, precision {precision_score(truth, decision):.2f}, recall {recall_score(truth, decision):.2f}\")\n",
  "stopnie": {
   "1": "import numpy as np\ntruth = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nchance = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\n",
   "2": "import numpy as np\ntruth = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nchance = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\nfrom sklearn.metrics import precision_score, recall_score\n\n# TODO: for thresholds 0.5 and 0.3: decision = 1 when chance >= threshold; print the number called in, precision and recall\nfor threshold in [0.5, 0.3]:\n    decision = ___\n",
   "3": "import numpy as np\ntruth = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nchance = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\nfrom sklearn.metrics import precision_score, recall_score\nfor threshold in [0.5, 0.3]:\n    decision = (chance >= ___).astype(int)\n    print(f\"threshold {threshold}: called in {decision.___()}, precision {precision_score(truth, decision):.2f}, recall {___(truth, decision):.2f}\")\n",
   "4": "import numpy as np\ntruth = np.array([1, 1, 1, 0, 1, 0, 0, 0])\nchance = np.array([0.92, 0.71, 0.45, 0.40, 0.35, 0.30, 0.12, 0.05])\n\nfrom sklearn.metrics import precision_score, recall_score\nfor threshold in [0.5, 0.3]:\n    # chance >= threshold gives True/False; astype(int) turns it into 1/0\n    decision = (chance ___ threshold).astype(int)\n    # first the truth, then the decision\n    print(f\"threshold {threshold}: called in {decision.sum()}, precision {___(truth, decision):.2f}, recall {recall_score(truth, ___):.2f}\")\n"
  },
  "wynik": "threshold 0.5: called in 2, precision 1.00, recall 0.50\nthreshold 0.3: called in 6, precision 0.67, recall 1.00\n"
 },
 "pz-ml-klasyfikacja-06": {
  "title": "Who will buy a holiday home? A decision tree",
  "sytuacja": "<p>A developer sells holiday homes and wants simple rules for the sales team, like \"if income is above X and age is above Y, call\". They have data on 10 customers (income in thousand PLN per month) and know who bought.</p><p>Build a tree with at most two levels of questions. What rules came out, and how many customers does the tree classify correctly?</p>",
  "dane": "DataFrame <code>customers</code> (<code>age</code>, <code>income</code>, <code>bought</code>) in the starter code; <code>max_depth=2</code>; <code>random_state=0</code>.",
  "odpowiedz": "the tree's rules as text and the accuracy on the training data + a one-sentence conclusion.",
  "wniosek": "The tree first asks about income (threshold 6.50) and splits the richer ones further by age (threshold 32.50): buyers are people with income above that threshold and older than the age threshold; on this data it is right in 1.0 of cases — but this is data it has already seen.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> The \"mess\" in a group (gini) — the tree picks the question after which the groups are the least mixed. <b>Gini = 1 − (share of buyers)² − (share of non-buyers)²</b>: 0 = only one kind, 0.5 = half and half.</p>",
   "tabela": {
    "naglowki": [
     "Group",
     "Customers",
     "Bought"
    ],
    "wiersze": [
     [
      "everyone",
      "10",
      "4"
     ],
     [
      "income ≤ 6.5",
      "5",
      "0"
     ],
     [
      "income > 6.5",
      "5",
      "4"
     ],
     [
      "income > 6.5 and age ≤ 32.5",
      "1",
      "0"
     ],
     [
      "income > 6.5 and age > 32.5",
      "4",
      "4"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. The mess at the start",
     "opis": "<ol><li>Share of buyers: 4 : 10 = 0.4; of non-buyers: 0.6.</li><li>You multiply each share by itself and subtract it from 1.</li></ol>",
     "linie": [
      {
       "dz": "1 − 0.4 × 0.4 − 0.6 × 0.6",
       "odp": 0.48,
       "skad": "all customers"
      }
     ],
     "znaczy": "0.48 — almost half and half, a big mess."
    },
    {
     "tytul": "Step 2. After the income question",
     "opis": "<ol><li>Group \"income ≤ 6.5\": 0 out of 5 bought.</li><li>Group \"income > 6.5\": 4 out of 5 bought (shares 0.8 and 0.2).</li></ol>",
     "linie": [
      {
       "dz": "1 − 0 × 0 − 1 × 1",
       "odp": 0,
       "skad": "income ≤ 6.5 — only non-buyers"
      },
      {
       "dz": "1 − 0.8 × 0.8 − 0.2 × 0.2",
       "odp": 0.32,
       "skad": "income > 6.5"
      }
     ],
     "znaczy": "The left group is already pure, the right one has a small mess (0.32) — that is why the tree asks a second question there."
    },
    {
     "tytul": "Step 3. After the age question",
     "opis": "<ol><li>In the richer group: age ≤ 32.5 is 1 person (did not buy), age > 32.5 is 4 people (all bought).</li></ol>",
     "linie": [
      {
       "dz": "1 − 1 × 1 − 0 × 0",
       "odp": 0,
       "skad": "age > 32.5 — only buyers"
      }
     ],
     "znaczy": "All leaves are pure (gini 0) — the tree is right for every training customer."
    }
   ],
   "wniosek": "<p>The tree asks the questions that reduce the mess the fastest: first income (from 0.48 to 0 and 0.32), then age (to 0).</p>",
   "dalej": "<p><b>What you do right after:</b> you check the tree on new customers — pure leaves on 10 people easily mean overfitting; limiting <code>max_depth</code> or <code>min_samples_leaf</code> helps.</p>"
  },
  "html": "<p>A developer sells holiday homes and wants simple rules for the sales team, like \"if income is above X and age is above Y, call\". They have data on 10 customers (income in thousand PLN per month) and know who bought.</p><p>Build a tree with at most two levels of questions. What rules came out, and how many customers does the tree classify correctly?</p><p><b>Data:</b> DataFrame <code>customers</code> (<code>age</code>, <code>income</code>, <code>bought</code>) in the starter code; <code>max_depth=2</code>; <code>random_state=0</code>.</p><p><b>Answer:</b> the tree's rules as text and the accuracy on the training data + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"age\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"income\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"bought\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\nfrom sklearn.tree import DecisionTreeClassifier, export_text\ntree_model = DecisionTreeClassifier(max_depth=2, random_state=0)\n\n# TODO: train the tree on age and income\n___\n\n# TODO: print the rules as text (export_text with feature names) and the accuracy on the training data\n",
  "solution": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"age\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"income\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"bought\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\nfrom sklearn.tree import DecisionTreeClassifier, export_text\ntree_model = DecisionTreeClassifier(max_depth=2, random_state=0)\ntree_model.fit(customers[[\"age\", \"income\"]], customers[\"bought\"])\nprint(export_text(tree_model, feature_names=[\"age\", \"income\"]))\nprint(\"Accuracy on the training data:\", tree_model.score(customers[[\"age\", \"income\"]], customers[\"bought\"]))\n",
  "stopnie": {
   "1": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"age\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"income\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"bought\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\n",
   "2": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"age\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"income\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"bought\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\nfrom sklearn.tree import DecisionTreeClassifier, export_text\ntree_model = DecisionTreeClassifier(max_depth=2, random_state=0)\n\n# TODO: train the tree on age and income\n___\n\n# TODO: print the rules as text (export_text with feature names) and the accuracy on the training data\n",
   "3": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"age\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"income\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"bought\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\nfrom sklearn.tree import DecisionTreeClassifier, export_text\ntree_model = DecisionTreeClassifier(max_depth=___, random_state=0)\ntree_model.fit(customers[[\"age\", \"income\"]], customers[\"bought\"])\nprint(___(tree_model, feature_names=[\"age\", \"income\"]))\nprint(\"Accuracy on the training data:\", tree_model.___(customers[[\"age\", \"income\"]], customers[\"bought\"]))\n",
   "4": "import pandas as pd\ncustomers = pd.DataFrame({\n    \"age\":   [22, 25, 47, 52, 46, 56, 24, 41, 60, 30],\n    \"income\": [2.5, 3.0, 8.0, 9.5, 4.0, 10.0, 9.0, 7.5, 3.5, 5.5],\n    \"bought\":  [0, 0, 1, 1, 0, 1, 0, 1, 0, 0],\n})\n\nfrom sklearn.tree import DecisionTreeClassifier, export_text\n# max_depth = at most how many questions in a row\ntree_model = DecisionTreeClassifier(max_depth=2, random_state=0)\ntree_model.___(customers[[\"age\", \"income\"]], customers[\"bought\"])\n# feature_names = feature names in the same order as the columns\nprint(export_text(tree_model, feature_names=[___, \"income\"]))\nprint(\"Accuracy on the training data:\", tree_model.score(customers[[\"age\", \"income\"]], customers[___]))\n"
  },
  "wynik": "|--- income <= 6.50\n|   |--- class: 0\n|--- income >  6.50\n|   |--- age <= 32.50\n|   |   |--- class: 0\n|   |--- age >  32.50\n|   |   |--- class: 1\n\nAccuracy on the training data: 1.0\n"
 },
 "pz-ml-klasyfikacja-07": {
  "title": "Rare failures: don't let the model ignore them",
  "sytuacja": "<p>A factory wants to predict machine failures from sensor readings. Failures are rare (about one case in ten), so the model \"learns\" that almost always everything is fine, and misses failures. You can tell it to take the rare class more seriously — give it a bigger weight.</p><p>How do recall and precision change when the class weights are balanced?</p>",
  "dane": "arrays <code>X</code> (5 readings) and <code>y</code> (1 = failure) in the starter code; 30% test set with <code>stratify</code>, <code>random_state=0</code>.",
  "odpowiedz": "recall and precision (2 decimal places) without weights and with <code>class_weight=\"balanced\"</code> + a one-sentence conclusion.",
  "wniosek": "Without weights the model catches only 0.46 of the failures; with balanced weights as much as 0.92, although precision drops from 0.67 to 0.38 — more false alarms, but almost no failure slips through.",
  "html": "<p>A factory wants to predict machine failures from sensor readings. Failures are rare (about one case in ten), so the model \"learns\" that almost always everything is fine, and misses failures. You can tell it to take the rare class more seriously — give it a bigger weight.</p><p>How do recall and precision change when the class weights are balanced?</p><p><b>Data:</b> arrays <code>X</code> (5 readings) and <code>y</code> (1 = failure) in the starter code; 30% test set with <code>stratify</code>, <code>random_state=0</code>.</p><p><b>Answer:</b> recall and precision (2 decimal places) without weights and with <code>class_weight=\"balanced\"</code> + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: for weights None and \"balanced\": logistic regression, predictions, recall and precision (2 decimal places)\nfor balance_mode in [None, \"balanced\"]:\n    model = ___\n",
  "solution": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nfor balance_mode in [None, \"balanced\"]:\n    model = LogisticRegression(class_weight=balance_mode).fit(X_train, y_train)\n    pred = model.predict(X_test)\n    print(f\"class_weight={balance_mode}: recall {recall_score(y_test, pred):.2f}, precision {precision_score(y_test, pred):.2f}\")\n",
  "stopnie": {
   "1": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\n",
   "2": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: for weights None and \"balanced\": logistic regression, predictions, recall and precision (2 decimal places)\nfor balance_mode in [None, \"balanced\"]:\n    model = ___\n",
   "3": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nfor balance_mode in [None, ___]:\n    model = LogisticRegression(class_weight=___).fit(X_train, y_train)\n    pred = model.predict(X_test)\n    print(f\"class_weight={balance_mode}: recall {___(y_test, pred):.2f}, precision {precision_score(y_test, pred):.2f}\")\n",
   "4": "from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=400, n_features=5, n_informative=3, weights=[0.9], flip_y=0.02, random_state=3)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nfor balance_mode in [None, \"balanced\"]:\n    # class_weight=\"balanced\" = an error on the rare class \"costs\" more\n    model = LogisticRegression(class_weight=balance_mode).___(X_train, y_train)\n    pred = model.predict(___)\n    print(f\"class_weight={balance_mode}: recall {recall_score(y_test, pred):.2f}, precision {___(y_test, pred):.2f}\")\n"
  },
  "wynik": "class_weight=None: recall 0.46, precision 0.67\nclass_weight=balanced: recall 0.92, precision 0.38\n"
 },
 "pz-ml-klasyfikacja-08": {
  "title": "Which model recognises cancer better?",
  "sytuacja": "<p>A hospital compares two models that judge from cell tests whether a tumour is benign. Doctors care not only about how often a model is right at one threshold, but also how well it orders patients from \"most likely benign\" to \"most likely malignant\" — this is measured by the area under the ROC curve (AUC, from 0.5 = a coin toss to 1 = perfect).</p><p>Which model is better on both measures?</p>",
  "dane": "public dataset <b>breast_cancer</b> (sklearn, 569 tumours, 30 features; <code>y</code> = 1 benign) in the starter code; 30% test set with <code>stratify</code>, <code>random_state=0</code>.",
  "odpowiedz": "accuracy and AUC of both models (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "Logistic regression clearly wins: accuracy 0.959 and AUC 0.996 versus 0.901 and 0.904 for the tree — it orders patients from the least to the most risky almost perfectly.",
  "html": "<p>A hospital compares two models that judge from cell tests whether a tumour is benign. Doctors care not only about how often a model is right at one threshold, but also how well it orders patients from \"most likely benign\" to \"most likely malignant\" — this is measured by the area under the ROC curve (AUC, from 0.5 = a coin toss to 1 = perfect).</p><p>Which model is better on both measures?</p><p><b>Data:</b> public dataset <b>breast_cancer</b> (sklearn, 569 tumours, 30 features; <code>y</code> = 1 benign) in the starter code; 30% test set with <code>stratify</code>, <code>random_state=0</code>.</p><p><b>Answer:</b> accuracy and AUC of both models (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import roc_auc_score, accuracy_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nmodels = {\n    \"logistic regression\": make_pipeline(StandardScaler(), LogisticRegression()),\n    \"tree (depth 3)\": DecisionTreeClassifier(max_depth=3, random_state=0),\n}\n\n# TODO: for each model: train it, compute the chances of class 1 on the test set,\n#       print accuracy and AUC (3 decimal places)\nfor name, model in models.items():\n    ___\n",
  "solution": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import roc_auc_score, accuracy_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nmodels = {\n    \"logistic regression\": make_pipeline(StandardScaler(), LogisticRegression()),\n    \"tree (depth 3)\": DecisionTreeClassifier(max_depth=3, random_state=0),\n}\nfor name, model in models.items():\n    model.fit(X_train, y_train)\n    chance = model.predict_proba(X_test)[:, 1]\n    print(f\"{name}: accuracy {accuracy_score(y_test, model.predict(X_test)):.3f}, AUC {roc_auc_score(y_test, chance):.3f}\")\n",
  "stopnie": {
   "1": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import roc_auc_score, accuracy_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nmodels = {\n    \"logistic regression\": make_pipeline(StandardScaler(), LogisticRegression()),\n    \"tree (depth 3)\": DecisionTreeClassifier(max_depth=3, random_state=0),\n}\n\n# TODO: for each model: train it, compute the chances of class 1 on the test set,\n#       print accuracy and AUC (3 decimal places)\nfor name, model in models.items():\n    ___\n",
   "3": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import roc_auc_score, accuracy_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nmodels = {\n    \"logistic regression\": make_pipeline(StandardScaler(), ___()),\n    \"tree (depth 3)\": DecisionTreeClassifier(max_depth=3, random_state=0),\n}\nfor name, model in models.___():\n    model.fit(X_train, y_train)\n    chance = model.predict_proba(X_test)[:, ___]\n    print(f\"{name}: accuracy {accuracy_score(y_test, model.predict(X_test)):.3f}, AUC {___(y_test, chance):.3f}\")\n",
   "4": "from sklearn.datasets import load_breast_cancer\nX, y = load_breast_cancer(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import roc_auc_score, accuracy_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nmodels = {\n    \"logistic regression\": make_pipeline(StandardScaler(), LogisticRegression()),\n    \"tree (depth 3)\": DecisionTreeClassifier(max_depth=___, random_state=0),\n}\n# items() gives pairs (name, model)\nfor name, model in models.items():\n    model.___(X_train, y_train)\n    # AUC needs CHANCES (predict_proba), not 0/1 decisions\n    chance = model.___(X_test)[:, 1]\n    print(f\"{name}: accuracy {accuracy_score(y_test, model.predict(X_test)):.3f}, AUC {roc_auc_score(___, chance):.3f}\")\n"
  },
  "wynik": "logistic regression: accuracy 0.959, AUC 0.996\ntree (depth 3): accuracy 0.901, AUC 0.904\n"
 },
 "pz-ml-klasyfikacja-09": {
  "title": "Wines: why does kNN go wrong without scaling?",
  "sytuacja": "<p>A winery wants to recognise the wine variety (3 varieties) from 13 chemical measurements with the \"nearest neighbours\" method. One of the features (proline) has values in the hundreds and thousands, another (hue) — below 2.</p><p>Compare the ranges of these two features and the accuracy of kNN without and with scaling. Where does the difference come from?</p>",
  "dane": "public dataset <b>wine</b> (sklearn, 178 wines, 13 features, DataFrame <code>X</code>) in the starter code; 30% test set with <code>stratify</code>, <code>random_state=0</code>; 5 neighbours.",
  "odpowiedz": "range of proline and hue, accuracy of both versions (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "Proline goes from 278.0 to 1680.0, hue only from 0.48 to 1.71, so without scaling the distance is computed almost by proline alone and accuracy is 0.722; after scaling all features count and accuracy rises to 0.963.",
  "html": "<p>A winery wants to recognise the wine variety (3 varieties) from 13 chemical measurements with the \"nearest neighbours\" method. One of the features (proline) has values in the hundreds and thousands, another (hue) — below 2.</p><p>Compare the ranges of these two features and the accuracy of kNN without and with scaling. Where does the difference come from?</p><p><b>Data:</b> public dataset <b>wine</b> (sklearn, 178 wines, 13 features, DataFrame <code>X</code>) in the starter code; 30% test set with <code>stratify</code>, <code>random_state=0</code>; 5 neighbours.</p><p><b>Answer:</b> range of proline and hue, accuracy of both versions (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: min and max of the columns proline and hue\nprint(\"Proline range:\", ___)\n\n# TODO: kNN (5 neighbours) without scaling — accuracy on the test set\n# TODO: the same in a pipeline with StandardScaler — accuracy on the test set\n",
  "solution": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nprint(\"Proline range:\", X[\"proline\"].min(), \"–\", X[\"proline\"].max())\nprint(\"Hue range:\", X[\"hue\"].min(), \"–\", X[\"hue\"].max())\nraw_knn = KNeighborsClassifier(n_neighbors=5).fit(X_train, y_train)\nprint(f\"kNN without scaling: {raw_knn.score(X_test, y_test):.3f}\")\nscaled_knn = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5)).fit(X_train, y_train)\nprint(f\"kNN with scaling: {scaled_knn.score(X_test, y_test):.3f}\")\n",
  "stopnie": {
   "1": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\n",
   "2": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: min and max of the columns proline and hue\nprint(\"Proline range:\", ___)\n\n# TODO: kNN (5 neighbours) without scaling — accuracy on the test set\n# TODO: the same in a pipeline with StandardScaler — accuracy on the test set\n",
   "3": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nprint(\"Proline range:\", X[\"proline\"].min(), \"–\", X[\"proline\"].___())\nprint(\"Hue range:\", X[___].min(), \"–\", X[\"hue\"].max())\nraw_knn = KNeighborsClassifier(n_neighbors=5).fit(X_train, y_train)\nprint(f\"kNN without scaling: {raw_knn.score(X_test, y_test):.3f}\")\nscaled_knn = make_pipeline(___, KNeighborsClassifier(n_neighbors=5)).fit(X_train, y_train)\nprint(f\"kNN with scaling: {scaled_knn.___(X_test, y_test):.3f}\")\n",
   "4": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True, as_frame=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nprint(\"Proline range:\", X[\"proline\"].___(), \"–\", X[\"proline\"].max())\nprint(\"Hue range:\", X[\"hue\"].min(), \"–\", X[\"hue\"].max())\nraw_knn = KNeighborsClassifier(n_neighbors=___).fit(X_train, y_train)\n# score for classification = accuracy\nprint(f\"kNN without scaling: {raw_knn.score(X_test, y_test):.3f}\")\n# make_pipeline(scaler, model) — the scaler learns only on X_train\nscaled_knn = ___(StandardScaler(), KNeighborsClassifier(n_neighbors=5)).fit(X_train, y_train)\nprint(f\"kNN with scaling: {scaled_knn.score(X_test, ___):.3f}\")\n"
  },
  "wynik": "Proline range: 278.0 – 1680.0\nHue range: 0.48 – 1.71\nkNN without scaling: 0.722\nkNN with scaling: 0.963\n"
 }
});
