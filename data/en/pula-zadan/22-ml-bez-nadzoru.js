// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-ml-bez-nadzoru-01": {
  "title": "Two groups of café customers",
  "sytuacja": "<p>A café wants to split its regular customers into two groups to send each a different offer. Nobody knows in advance who belongs to which group — the algorithm has to find two \"piles\" of similar customers by itself (spending in PLN per month, number of visits).</p><p>Who ended up in which group, where are the group centres and which group does a new customer (60 PLN, 8 visits) fit?</p>",
  "dane": "the DataFrame <code>customers</code> (<code>spending</code>, <code>visits</code>, 6 people) in the starter code; 2 groups, <code>n_init=10</code>, <code>random_state=0</code>.",
  "odpowiedz": "the group numbers of the customers, the group centres and the group of the new customer + a one-sentence conclusion.",
  "wniosek": "The first three customers form the \"rarely and cheaply\" group (centre 25 PLN, 3 visits), the others — \"often and expensively\" (85 PLN, 11 visits); the new customer is closer to the latter, so they go to group 0.",
  "kartkaDodatek": {
   "cel": "<p><b>What do we calculate?</b> The centre of each group (a plain mean of its customers) and the distance of the new customer from both centres — they go where it is closer. This is exactly how k-means works.</p>",
   "tabela": {
    "naglowki": [
     "Customer",
     "Spending (PLN)",
     "Visits",
     "Group"
    ],
    "wiersze": [
     [
      "1",
      "20",
      "2",
      "A"
     ],
     [
      "2",
      "30",
      "3",
      "A"
     ],
     [
      "3",
      "25",
      "4",
      "A"
     ],
     [
      "4",
      "80",
      "10",
      "B"
     ],
     [
      "5",
      "90",
      "12",
      "B"
     ],
     [
      "6",
      "85",
      "11",
      "B"
     ],
     [
      "new",
      "60",
      "8",
      "?"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. Centre of group A",
     "opis": "<ol><li>Mean spending of customers 1–3.</li><li>Mean visits of customers 1–3.</li></ol>",
     "linie": [
      {
       "dz": "(20 + 30 + 25) : 3",
       "odp": 25,
       "skad": "spending"
      },
      {
       "dz": "(2 + 3 + 4) : 3",
       "odp": 3,
       "skad": "visits"
      }
     ],
     "znaczy": "Centre A = (25 PLN, 3 visits)."
    },
    {
     "tytul": "Step 2. Centre of group B",
     "opis": "<ol><li>The same for customers 4–6.</li></ol>",
     "linie": [
      {
       "dz": "(80 + 90 + 85) : 3",
       "odp": 85,
       "skad": "spending"
      },
      {
       "dz": "(10 + 12 + 11) : 3",
       "odp": 11,
       "skad": "visits"
      }
     ],
     "znaczy": "Centre B = (85 PLN, 11 visits)."
    },
    {
     "tytul": "Step 3. Distance of the new customer",
     "opis": "<ol><li>The difference in spending and the difference in visits from the centre.</li><li>Multiply each by itself, add them up, take the square root.</li></ol>",
     "linie": [
      {
       "dz": "√(35 × 35 + 5 × 5)",
       "odp": 35.36,
       "skad": "to A: 60 − 25 = 35, 8 − 3 = 5"
      },
      {
       "dz": "√(25 × 25 + 3 × 3)",
       "odp": 25.18,
       "skad": "to B: 85 − 60 = 25, 11 − 8 = 3"
      }
     ],
     "znaczy": "B is closer (25.18 < 35.36) — the new customer goes to the \"often and expensively\" group."
    }
   ],
   "wniosek": "<p>K-means alternates: it assigns everyone to the nearest centre, then recalculates the centres as means. The group number (0 or 1) means nothing — it is only a label.</p>",
   "dalej": "<p><b>What usually comes next:</b> you describe the groups (feature means, group sizes) and check whether the number of groups was right (the elbow on <code>inertia_</code>, <code>silhouette_score</code>). With features in different units — scale them first.</p>"
  },
  "html": "<p>A café wants to split its regular customers into two groups to send each a different offer. Nobody knows in advance who belongs to which group — the algorithm has to find two \"piles\" of similar customers by itself (spending in PLN per month, number of visits).</p><p>Who ended up in which group, where are the group centres and which group does a new customer (60 PLN, 8 visits) fit?</p><p><b>Data:</b> the DataFrame <code>customers</code> (<code>spending</code>, <code>visits</code>, 6 people) in the starter code; 2 groups, <code>n_init=10</code>, <code>random_state=0</code>.</p><p><b>Answer:</b> the group numbers of the customers, the group centres and the group of the new customer + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\ncustomers = pd.DataFrame({\"spending\": [20, 30, 25, 80, 90, 85], \"visits\": [2, 3, 4, 10, 12, 11]})\n\nfrom sklearn.cluster import KMeans\nkm = KMeans(n_clusters=2, n_init=10, random_state=0)\n\n# TODO: find the groups (fit on the customers DataFrame)\n___\n\n# TODO: print the group numbers (labels_), the group centres (cluster_centers_)\n# TODO: which group will a new customer go to: 60 PLN, 8 visits\n",
  "solution": "import pandas as pd\ncustomers = pd.DataFrame({\"spending\": [20, 30, 25, 80, 90, 85], \"visits\": [2, 3, 4, 10, 12, 11]})\n\nfrom sklearn.cluster import KMeans\nkm = KMeans(n_clusters=2, n_init=10, random_state=0)\nkm.fit(customers)\nprint(\"Customer groups:\", km.labels_)\nprint(\"Group centres:\")\nprint(km.cluster_centers_)\nnew_customer = pd.DataFrame({\"spending\": [60], \"visits\": [8]})\nprint(\"New customer goes to group:\", km.predict(new_customer)[0])\n",
  "stopnie": {
   "1": "import pandas as pd\ncustomers = pd.DataFrame({\"spending\": [20, 30, 25, 80, 90, 85], \"visits\": [2, 3, 4, 10, 12, 11]})\n\n",
   "2": "import pandas as pd\ncustomers = pd.DataFrame({\"spending\": [20, 30, 25, 80, 90, 85], \"visits\": [2, 3, 4, 10, 12, 11]})\n\nfrom sklearn.cluster import KMeans\nkm = KMeans(n_clusters=2, n_init=10, random_state=0)\n\n# TODO: find the groups (fit on the customers DataFrame)\n___\n\n# TODO: print the group numbers (labels_), the group centres (cluster_centers_)\n# TODO: which group will a new customer go to: 60 PLN, 8 visits\n",
   "3": "import pandas as pd\ncustomers = pd.DataFrame({\"spending\": [20, 30, 25, 80, 90, 85], \"visits\": [2, 3, 4, 10, 12, 11]})\n\nfrom sklearn.cluster import KMeans\nkm = KMeans(n_clusters=___, n_init=10, random_state=0)\nkm.fit(customers)\nprint(\"Customer groups:\", km.___)\nprint(\"Group centres:\")\nprint(km.___)\nnew_customer = pd.DataFrame({\"spending\": [60], \"visits\": [8]})\nprint(\"New customer goes to group:\", km.predict(new_customer)[0])\n",
   "4": "import pandas as pd\ncustomers = pd.DataFrame({\"spending\": [20, 30, 25, 80, 90, 85], \"visits\": [2, 3, 4, 10, 12, 11]})\n\nfrom sklearn.cluster import KMeans\n# n_clusters = how many groups; n_init = how many times to start again (it picks the best start)\nkm = KMeans(n_clusters=2, n_init=10, random_state=0)\n# fit without y — nobody gives the answers\nkm.___(customers)\n# labels_ = group number of each customer\nprint(\"Customer groups:\", km.labels_)\nprint(\"Group centres:\")\nprint(km.cluster_centers_)\nnew_customer = pd.DataFrame({\"spending\": [60], \"visits\": [___]})\n# predict = the nearest centre\nprint(\"New customer goes to group:\", km.___(new_customer)[0])\n"
  },
  "wynik": "Customer groups: [1 1 1 0 0 0]\nGroup centres:\n[[85. 11.]\n [25.  3.]]\nNew customer goes to group: 0\n"
 },
 "pz-ml-bez-nadzoru-02": {
  "title": "How many groups are really in the data? The elbow method",
  "sytuacja": "<p>You have points (e.g. order locations on a map) and you do not know how many clusters to form. The \"inertia\" measure tells how far the points lie from the centres of their groups — it falls with each extra group, but at some point the drop suddenly weakens (the \"elbow\").</p><p>Calculate it for 1–6 groups. Where is the elbow?</p>",
  "dane": "the array <code>X</code> (150 points, <code>make_blobs</code>) in the starter code; <code>n_init=10</code>, <code>random_state=0</code>.",
  "odpowiedz": "inertia for k from 1 to 6 (no decimal places) + a one-sentence conclusion.",
  "wniosek": "Inertia falls sharply from 6047 to 849 and 256 (k=3), and then only a little (217, 187, 162) — the elbow is at 3 groups.",
  "html": "<p>You have points (e.g. order locations on a map) and you do not know how many clusters to form. The \"inertia\" measure tells how far the points lie from the centres of their groups — it falls with each extra group, but at some point the drop suddenly weakens (the \"elbow\").</p><p>Calculate it for 1–6 groups. Where is the elbow?</p><p><b>Data:</b> the array <code>X</code> (150 points, <code>make_blobs</code>) in the starter code; <code>n_init=10</code>, <code>random_state=0</code>.</p><p><b>Answer:</b> inertia for k from 1 to 6 (no decimal places) + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\nfrom sklearn.cluster import KMeans\n\n# TODO: for k from 1 to 6: KMeans (n_init=10, random_state=0), print inertia_\nfor k in range(1, 7):\n    ___\n",
  "solution": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\nfrom sklearn.cluster import KMeans\nfor k in range(1, 7):\n    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)\n    print(f\"k={k}: inertia {km.inertia_:.0f}\")\n",
  "stopnie": {
   "1": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\n",
   "2": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\nfrom sklearn.cluster import KMeans\n\n# TODO: for k from 1 to 6: KMeans (n_init=10, random_state=0), print inertia_\nfor k in range(1, 7):\n    ___\n",
   "3": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\nfrom sklearn.cluster import KMeans\nfor k in range(1, ___):\n    km = KMeans(n_clusters=___, n_init=10, random_state=0).fit(X)\n    print(f\"k={k}: inertia {km.___:.0f}\")\n",
   "4": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=150, centers=3, cluster_std=1.0, random_state=1)\n\nfrom sklearn.cluster import KMeans\n# range(1, 7) = 1, 2, 3, 4, 5, 6\nfor k in range(1, 7):\n    km = ___(n_clusters=k, n_init=10, random_state=0).fit(X)\n    # inertia_ = sum of squared distances of the points from the centres of their groups\n    print(f\"k={k}: inertia {km.___:.0f}\")\n"
  },
  "wynik": "k=1: inertia 6047\nk=2: inertia 849\nk=3: inertia 256\nk=4: inertia 217\nk=5: inertia 187\nk=6: inertia 162\n"
 },
 "pz-ml-bez-nadzoru-03": {
  "title": "Number of groups by the silhouette measure",
  "sytuacja": "<p>The elbow is sometimes unclear. A second measure, silhouette (from −1 to 1), checks for each point whether it is closer to its own group than to the neighbouring one — the higher the mean, the more clearly separated the groups are.</p><p>For how many groups is the silhouette the highest?</p>",
  "dane": "the array <code>X</code> (200 points, <code>make_blobs</code>) in the starter code; k from 2 to 6; <code>n_init=10</code>, <code>random_state=0</code>.",
  "odpowiedz": "silhouette for each k (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "The highest silhouette (0.676) comes for 4 groups; with 5 and 6 groups it drops (0.586, 0.507), because the algorithm starts cutting real clusters into pieces.",
  "html": "<p>The elbow is sometimes unclear. A second measure, silhouette (from −1 to 1), checks for each point whether it is closer to its own group than to the neighbouring one — the higher the mean, the more clearly separated the groups are.</p><p>For how many groups is the silhouette the highest?</p><p><b>Data:</b> the array <code>X</code> (200 points, <code>make_blobs</code>) in the starter code; k from 2 to 6; <code>n_init=10</code>, <code>random_state=0</code>.</p><p><b>Answer:</b> silhouette for each k (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\n# TODO: for k = 2…6: labels from KMeans (fit_predict), silhouette (3 decimal places)\nfor k in [2, 3, 4, 5, 6]:\n    labels = ___\n",
  "solution": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfor k in [2, 3, 4, 5, 6]:\n    labels = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)\n    print(f\"k={k}: silhouette {silhouette_score(X, labels):.3f}\")\n",
  "stopnie": {
   "1": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\n",
   "2": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\n# TODO: for k = 2…6: labels from KMeans (fit_predict), silhouette (3 decimal places)\nfor k in [2, 3, 4, 5, 6]:\n    labels = ___\n",
   "3": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfor k in [2, 3, 4, 5, 6]:\n    labels = KMeans(n_clusters=k, n_init=10, random_state=0).___(X)\n    print(f\"k={k}: silhouette {___(X, labels):.3f}\")\n",
   "4": "from sklearn.datasets import make_blobs\nX, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=3)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfor k in [2, 3, 4, 5, 6]:\n    # fit_predict = find the groups and immediately return the group number of each point\n    labels = KMeans(n_clusters=___, n_init=10, random_state=0).fit_predict(X)\n    # silhouette needs the points and their group numbers\n    print(f\"k={k}: silhouette {silhouette_score(X, ___):.3f}\")\n"
  },
  "wynik": "k=2: silhouette 0.604\nk=3: silhouette 0.600\nk=4: silhouette 0.676\nk=5: silhouette 0.586\nk=6: silhouette 0.507\n"
 },
 "pz-ml-bez-nadzoru-04": {
  "title": "Groups by age or by zlotys?",
  "sytuacja": "<p>A survey was answered by 30 young people (about 25 years old) and 30 older people (about 60 years old); the incomes of both groups are similar. You look for two groups with the k-means algorithm. Age differs by tens of years, and income — by thousands of zlotys.</p><p>What is the mean age in the groups found without scaling the features and with scaling? Which version discovered the young and the older people?</p>",
  "dane": "the DataFrame <code>people</code> (<code>age</code>, <code>income_pln</code>, 60 people) in the starter code; 2 groups, <code>n_init=10</code>, <code>random_state=0</code>.",
  "odpowiedz": "the mean age in each group (1 decimal place) in both versions + a one-sentence conclusion.",
  "wniosek": "Without scaling both groups have a mean of 42.7 years — the algorithm split people by income, because zlotys give huge distances; after scaling the groups are 24.6 and 60.7 years, i.e. exactly the young and the older people.",
  "html": "<p>A survey was answered by 30 young people (about 25 years old) and 30 older people (about 60 years old); the incomes of both groups are similar. You look for two groups with the k-means algorithm. Age differs by tens of years, and income — by thousands of zlotys.</p><p>What is the mean age in the groups found without scaling the features and with scaling? Which version discovered the young and the older people?</p><p><b>Data:</b> the DataFrame <code>people</code> (<code>age</code>, <code>income_pln</code>, 60 people) in the starter code; 2 groups, <code>n_init=10</code>, <code>random_state=0</code>.</p><p><b>Answer:</b> the mean age in each group (1 decimal place) in both versions + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nyoung = pd.DataFrame({\"age\": rng.normal(25, 3, 30), \"income_pln\": rng.normal(6000, 1500, 30)})\nolder = pd.DataFrame({\"age\": rng.normal(60, 4, 30), \"income_pln\": rng.normal(6500, 1500, 30)})\npeople = pd.concat([young, older], ignore_index=True)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# TODO: groups without scaling (fit_predict on the people DataFrame)\nraw_groups = ___\n\n# TODO: groups in a StandardScaler + KMeans pipeline\n# TODO: mean age in each group for both versions (groupby on the group numbers)\n",
  "solution": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nyoung = pd.DataFrame({\"age\": rng.normal(25, 3, 30), \"income_pln\": rng.normal(6000, 1500, 30)})\nolder = pd.DataFrame({\"age\": rng.normal(60, 4, 30), \"income_pln\": rng.normal(6500, 1500, 30)})\npeople = pd.concat([young, older], ignore_index=True)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nraw_groups = KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(people)\nscaled_groups = make_pipeline(StandardScaler(), KMeans(n_clusters=2, n_init=10, random_state=0)).fit_predict(people)\nprint(\"Without scaling — mean age in groups:\", people.groupby(raw_groups)[\"age\"].mean().round(1).tolist())\nprint(\"With scaling    — mean age in groups:\", people.groupby(scaled_groups)[\"age\"].mean().round(1).tolist())\n",
  "stopnie": {
   "1": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nyoung = pd.DataFrame({\"age\": rng.normal(25, 3, 30), \"income_pln\": rng.normal(6000, 1500, 30)})\nolder = pd.DataFrame({\"age\": rng.normal(60, 4, 30), \"income_pln\": rng.normal(6500, 1500, 30)})\npeople = pd.concat([young, older], ignore_index=True)\n\n",
   "2": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nyoung = pd.DataFrame({\"age\": rng.normal(25, 3, 30), \"income_pln\": rng.normal(6000, 1500, 30)})\nolder = pd.DataFrame({\"age\": rng.normal(60, 4, 30), \"income_pln\": rng.normal(6500, 1500, 30)})\npeople = pd.concat([young, older], ignore_index=True)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# TODO: groups without scaling (fit_predict on the people DataFrame)\nraw_groups = ___\n\n# TODO: groups in a StandardScaler + KMeans pipeline\n# TODO: mean age in each group for both versions (groupby on the group numbers)\n",
   "3": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nyoung = pd.DataFrame({\"age\": rng.normal(25, 3, 30), \"income_pln\": rng.normal(6000, 1500, 30)})\nolder = pd.DataFrame({\"age\": rng.normal(60, 4, 30), \"income_pln\": rng.normal(6500, 1500, 30)})\npeople = pd.concat([young, older], ignore_index=True)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nraw_groups = KMeans(n_clusters=2, n_init=10, random_state=0).___(people)\nscaled_groups = make_pipeline(___, KMeans(n_clusters=2, n_init=10, random_state=0)).fit_predict(people)\nprint(\"Without scaling — mean age in groups:\", people.groupby(___)[\"age\"].mean().round(1).tolist())\nprint(\"With scaling    — mean age in groups:\", people.groupby(scaled_groups)[\"age\"].___().round(1).tolist())\n",
   "4": "import pandas as pd\nimport numpy as np\nrng = np.random.default_rng(0)\nyoung = pd.DataFrame({\"age\": rng.normal(25, 3, 30), \"income_pln\": rng.normal(6000, 1500, 30)})\nolder = pd.DataFrame({\"age\": rng.normal(60, 4, 30), \"income_pln\": rng.normal(6500, 1500, 30)})\npeople = pd.concat([young, older], ignore_index=True)\n\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nraw_groups = KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(people)\n# scaler before KMeans — age and income on the same scale\nscaled_groups = ___(StandardScaler(), KMeans(n_clusters=2, n_init=10, random_state=0)).fit_predict(people)\n# groupby(group numbers) — the numbers from KMeans work like a column to group by\nprint(\"Without scaling — mean age in groups:\", people.groupby(raw_groups)[___].mean().round(1).tolist())\nprint(\"With scaling    — mean age in groups:\", people.___(scaled_groups)[\"age\"].mean().round(1).tolist())\n"
  },
  "wynik": "Without scaling — mean age in groups: [42.7, 42.7]\nWith scaling    — mean age in groups: [60.7, 24.6]\n"
 },
 "pz-ml-bez-nadzoru-05": {
  "title": "13 wine features in a few numbers — PCA",
  "sytuacja": "<p>Each wine is described by 13 measurements, and many of them say similar things. PCA builds new \"super-features\" (components) from them, ordered from the most to the least informative. You want to know how many components are enough to keep at least 80% of the variance in the data.</p>",
  "dane": "the public <b>wine</b> dataset (sklearn, 13 features) in the starter code; the features are scaled first.",
  "odpowiedz": "the share of the first 5 components and the cumulative share (3 decimal places) and the number of components needed for 80% + a one-sentence conclusion.",
  "wniosek": "The first component carries 0.362 of the variance, the first two together 0.554, and the 80% threshold is only passed with five components (0.802) — 5 of 13 numbers are enough to keep most of the information about the wine.",
  "html": "<p>Each wine is described by 13 measurements, and many of them say similar things. PCA builds new \"super-features\" (components) from them, ordered from the most to the least informative. You want to know how many components are enough to keep at least 80% of the variance in the data.</p><p><b>Data:</b> the public <b>wine</b> dataset (sklearn, 13 features) in the starter code; the features are scaled first.</p><p><b>Answer:</b> the share of the first 5 components and the cumulative share (3 decimal places) and the number of components needed for 80% + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX_scaled = StandardScaler().fit_transform(X)\n\n# TODO: PCA on the scaled data; shares of the components (explained_variance_ratio_)\npca = ___\n\n# TODO: print the first 5 shares, the cumulative sum (cumsum) and how many components give 80%\n",
  "solution": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX_scaled = StandardScaler().fit_transform(X)\npca = PCA().fit(X_scaled)\nshares = pca.explained_variance_ratio_\nprint(\"Share of the first 5 components:\", shares[:5].round(3))\ncumulative = shares.cumsum()\nprint(\"Cumulative:\", cumulative[:5].round(3))\nprint(\"Components needed for 80%:\", int((cumulative < 0.8).sum()) + 1, \"of\", len(shares))\n",
  "stopnie": {
   "1": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX_scaled = StandardScaler().fit_transform(X)\n\n# TODO: PCA on the scaled data; shares of the components (explained_variance_ratio_)\npca = ___\n\n# TODO: print the first 5 shares, the cumulative sum (cumsum) and how many components give 80%\n",
   "3": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX_scaled = StandardScaler().fit_transform(X)\npca = ___().fit(X_scaled)\nshares = pca.___\nprint(\"Share of the first 5 components:\", shares[:5].round(3))\ncumulative = shares.___()\nprint(\"Cumulative:\", cumulative[:5].round(3))\nprint(\"Components needed for 80%:\", int((cumulative < ___).sum()) + 1, \"of\", len(shares))\n",
   "4": "from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\n\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nX_scaled = StandardScaler().fit_transform(X)\npca = PCA().fit(X_scaled)\n# explained_variance_ratio_ = what part of the variance each component carries\nshares = pca.explained_variance_ratio_\nprint(\"Share of the first 5 components:\", shares[:___].round(3))\n# cumsum = cumulative sum: 1st, 1st+2nd, 1st+2nd+3rd …\ncumulative = shares.cumsum()\nprint(\"Cumulative:\", cumulative[:5].round(3))\n# how many sums are still below 0.8 — the next component passes the threshold\nprint(\"Components needed for 80%:\", int((cumulative < 0.8).___()) + 1, \"of\", len(shares))\n"
  },
  "wynik": "Share of the first 5 components: [0.362 0.192 0.111 0.071 0.066]\nCumulative: [0.362 0.554 0.665 0.736 0.802]\nComponents needed for 80%: 5 of 13\n"
 },
 "pz-ml-bez-nadzoru-06": {
  "title": "Suspicious card transactions",
  "sytuacja": "<p>A bank has 203 transactions of one customer: she usually spends about 120 PLN during the day. There is no list of labelled frauds — you have to find what \"does not fit the rest\". An isolation forest looks for points that are easy to cut off from the others with a few random cuts.</p><p>Which transactions did it mark as suspicious (assuming there are about 1.5% of them)?</p>",
  "dane": "the DataFrame <code>transactions</code> (<code>amount_pln</code>, <code>hour</code>) in the starter code; <code>contamination=0.015</code>, <code>random_state=0</code>.",
  "odpowiedz": "the number of suspicious transactions and their rows + a one-sentence conclusion.",
  "wniosek": "The model flagged 4 transactions: two huge amounts at night (2500.0 and 1800.0 PLN), an ordinary amount of 130.0 PLN at 4 at night and one late in the evening (22.3) — the last one is worth checking, but it may be a false alarm.",
  "html": "<p>A bank has 203 transactions of one customer: she usually spends about 120 PLN during the day. There is no list of labelled frauds — you have to find what \"does not fit the rest\". An isolation forest looks for points that are easy to cut off from the others with a few random cuts.</p><p>Which transactions did it mark as suspicious (assuming there are about 1.5% of them)?</p><p><b>Data:</b> the DataFrame <code>transactions</code> (<code>amount_pln</code>, <code>hour</code>) in the starter code; <code>contamination=0.015</code>, <code>random_state=0</code>.</p><p><b>Answer:</b> the number of suspicious transactions and their rows + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransactions = pd.DataFrame({\"amount_pln\": rng.normal(120, 30, 200).round(2), \"hour\": rng.normal(14, 3, 200).round(1)})\ntransactions.loc[200] = [2500, 3.0]\ntransactions.loc[201] = [1800, 2.5]\ntransactions.loc[202] = [130, 4.0]\n\nfrom sklearn.ensemble import IsolationForest\nforest = IsolationForest(contamination=0.015, random_state=0)\n\n# TODO: column suspicious = result of fit_predict on amount and hour (-1 = anomaly, 1 = normal)\ntransactions[\"suspicious\"] = ___\n\n# TODO: how many -1 values there are and which rows they are\n",
  "solution": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransactions = pd.DataFrame({\"amount_pln\": rng.normal(120, 30, 200).round(2), \"hour\": rng.normal(14, 3, 200).round(1)})\ntransactions.loc[200] = [2500, 3.0]\ntransactions.loc[201] = [1800, 2.5]\ntransactions.loc[202] = [130, 4.0]\n\nfrom sklearn.ensemble import IsolationForest\nforest = IsolationForest(contamination=0.015, random_state=0)\ntransactions[\"suspicious\"] = forest.fit_predict(transactions[[\"amount_pln\", \"hour\"]])\nprint(\"Suspicious:\", (transactions[\"suspicious\"] == -1).sum())\nprint(transactions[transactions[\"suspicious\"] == -1])\n",
  "stopnie": {
   "1": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransactions = pd.DataFrame({\"amount_pln\": rng.normal(120, 30, 200).round(2), \"hour\": rng.normal(14, 3, 200).round(1)})\ntransactions.loc[200] = [2500, 3.0]\ntransactions.loc[201] = [1800, 2.5]\ntransactions.loc[202] = [130, 4.0]\n\n",
   "2": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransactions = pd.DataFrame({\"amount_pln\": rng.normal(120, 30, 200).round(2), \"hour\": rng.normal(14, 3, 200).round(1)})\ntransactions.loc[200] = [2500, 3.0]\ntransactions.loc[201] = [1800, 2.5]\ntransactions.loc[202] = [130, 4.0]\n\nfrom sklearn.ensemble import IsolationForest\nforest = IsolationForest(contamination=0.015, random_state=0)\n\n# TODO: column suspicious = result of fit_predict on amount and hour (-1 = anomaly, 1 = normal)\ntransactions[\"suspicious\"] = ___\n\n# TODO: how many -1 values there are and which rows they are\n",
   "3": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransactions = pd.DataFrame({\"amount_pln\": rng.normal(120, 30, 200).round(2), \"hour\": rng.normal(14, 3, 200).round(1)})\ntransactions.loc[200] = [2500, 3.0]\ntransactions.loc[201] = [1800, 2.5]\ntransactions.loc[202] = [130, 4.0]\n\nfrom sklearn.ensemble import IsolationForest\nforest = IsolationForest(contamination=___, random_state=0)\ntransactions[\"suspicious\"] = forest.___(transactions[[\"amount_pln\", \"hour\"]])\nprint(\"Suspicious:\", (transactions[\"suspicious\"] == ___).sum())\nprint(transactions[transactions[\"suspicious\"] == -1])\n",
   "4": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(5)\ntransactions = pd.DataFrame({\"amount_pln\": rng.normal(120, 30, 200).round(2), \"hour\": rng.normal(14, 3, 200).round(1)})\ntransactions.loc[200] = [2500, 3.0]\ntransactions.loc[201] = [1800, 2.5]\ntransactions.loc[202] = [130, 4.0]\n\nfrom sklearn.ensemble import IsolationForest\n# contamination = what part of the data is (roughly) anomalies\nforest = ___(contamination=0.015, random_state=0)\n# fit_predict returns -1 for anomalies and 1 for normal ones\ntransactions[\"suspicious\"] = forest.fit_predict(transactions[[\"amount_pln\", ___]])\nprint(\"Suspicious:\", (transactions[\"suspicious\"] == -1).___())\n# mask: only the rows with -1\nprint(transactions[transactions[\"suspicious\"] == ___])\n"
  },
  "wynik": "Suspicious: 4\n     amount_pln  hour  suspicious\n20         98.6  22.3          -1\n200      2500.0   3.0          -1\n201      1800.0   2.5          -1\n202       130.0   4.0          -1\n"
 },
 "pz-ml-bez-nadzoru-07": {
  "title": "Are the groups the species? Cluster vs class",
  "sytuacja": "<p>A botanist splits 150 irises into 3 groups with an algorithm that does not know the species — it looks only at the sizes of the petals and sepals. Then she compares the groups with the real species.</p><p>Show in a cross-tabulation how many flowers of each species ended up in each group. Do the groups match the species?</p>",
  "dane": "the <b>iris</b> dataset (sklearn: DataFrame <code>X</code> with 4 measurements, Series <code>species</code> with names) in the starter code; 3 groups, <code>n_init=10</code>, <code>random_state=0</code>.",
  "odpowiedz": "a species × group cross-tabulation + a one-sentence conclusion.",
  "wniosek": "Setosa went entirely into one group (50 of 50), but versicolor and virginica mix: 14 virginica flowers landed in a group with 48 versicolors — a group means \"similar sizes\", not a species.",
  "html": "<p>A botanist splits 150 irises into 3 groups with an algorithm that does not know the species — it looks only at the sizes of the petals and sepals. Then she compares the groups with the real species.</p><p>Show in a cross-tabulation how many flowers of each species ended up in each group. Do the groups match the species?</p><p><b>Data:</b> the <b>iris</b> dataset (sklearn: DataFrame <code>X</code> with 4 measurements, Series <code>species</code> with names) in the starter code; 3 groups, <code>n_init=10</code>, <code>random_state=0</code>.</p><p><b>Answer:</b> a species × group cross-tabulation + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\nspecies = iris.target.map(dict(enumerate(iris.target_names)))\n\nfrom sklearn.cluster import KMeans\n\n# TODO: 3 groups (fit_predict on X)\ngroup = ___\n\n# TODO: cross-tabulation: rows = species, columns = group\n",
  "solution": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\nspecies = iris.target.map(dict(enumerate(iris.target_names)))\n\nfrom sklearn.cluster import KMeans\ngroup = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(X)\nprint(pd.crosstab(species, group, rownames=[\"species\"], colnames=[\"group\"]))\n",
  "stopnie": {
   "1": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\nspecies = iris.target.map(dict(enumerate(iris.target_names)))\n\n",
   "2": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\nspecies = iris.target.map(dict(enumerate(iris.target_names)))\n\nfrom sklearn.cluster import KMeans\n\n# TODO: 3 groups (fit_predict on X)\ngroup = ___\n\n# TODO: cross-tabulation: rows = species, columns = group\n",
   "3": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\nspecies = iris.target.map(dict(enumerate(iris.target_names)))\n\nfrom sklearn.cluster import KMeans\ngroup = KMeans(n_clusters=___, n_init=10, random_state=0).fit_predict(___)\nprint(pd.___(species, group, rownames=[\"species\"], colnames=[\"group\"]))\n",
   "4": "import pandas as pd\nfrom sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX = iris.data\nspecies = iris.target.map(dict(enumerate(iris.target_names)))\n\nfrom sklearn.cluster import KMeans\n# KMeans gets only X — it does not see the species\ngroup = KMeans(n_clusters=3, n_init=10, random_state=0).___(X)\n# crosstab counts how many times each (species, group) pair occurred\nprint(pd.crosstab(___, group, rownames=[\"species\"], colnames=[\"group\"]))\n"
  },
  "wynik": "group        0   1   2\nspecies               \nsetosa       0  50   0\nversicolor  48   0   2\nvirginica   14   0  36\n"
 }
});
