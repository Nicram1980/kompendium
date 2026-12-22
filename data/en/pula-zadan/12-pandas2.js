// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-pandas2-01": {
  "title": "What is the fastest way to get to work?",
  "sytuacja": "<p>Five friends recorded their trips to work for a few weeks: how they travelled and how long it took. They argue whether the bus is really slower than the car.</p><p>What is the mean travel time for each means of transport, from the fastest to the slowest?</p>",
  "dane": "DataFrame <code>df_commute</code> (among others <code>mode</code> = means of transport, <code>time_min</code> = time in minutes), ready on the page.",
  "odpowiedz": "the mean time (1 decimal place) for each means of transport, from the shortest + a one-sentence conclusion.",
  "wniosek": "The bike is the fastest (13.0 min), the bus is the slowest (31.7 min) — even slower than the car (29.0 min).",
  "html": "<p>Five friends recorded their trips to work for a few weeks: how they travelled and how long it took. They argue whether the bus is really slower than the car.</p><p>What is the mean travel time for each means of transport, from the fastest to the slowest?</p><p><b>Data:</b> DataFrame <code>df_commute</code> (among others <code>mode</code> = means of transport, <code>time_min</code> = time in minutes), ready on the page.</p><p><b>Answer:</b> the mean time (1 decimal place) for each means of transport, from the shortest + a one-sentence conclusion.</p>",
  "starter": "# df_commute — 20 trips (DataFrame ready on the page)\n\n# TODO: mean travel time in each group of means of transport (1 decimal place)\nmean_time = ___\n\n# TODO: print from the shortest time\n",
  "solution": "# df_commute — 20 trips (DataFrame ready on the page)\n\nmean_time = df_commute.groupby(\"mode\")[\"time_min\"].mean().round(1)\nprint(mean_time.sort_values())\n",
  "stopnie": {
   "1": "# df_commute — 20 trips (DataFrame ready on the page)\n\n",
   "2": "# df_commute — 20 trips (DataFrame ready on the page)\n\n# TODO: mean travel time in each group of means of transport (1 decimal place)\nmean_time = ___\n\n# TODO: print from the shortest time\n",
   "3": "# df_commute — 20 trips (DataFrame ready on the page)\n\nmean_time = df_commute.groupby(___)[\"time_min\"].___().round(1)\nprint(mean_time.___())\n",
   "4": "# df_commute — 20 trips (DataFrame ready on the page)\n\n# groupby(group_column)[column_to_compute].mean() = mean separately in each group\nmean_time = df_commute.groupby(\"mode\")[\"___\"].mean().round(___)\n# sort_values() = from the smallest to the largest\nprint(mean_time.___())\n"
  },
  "wynik": "mode\nbike    13.0\nwalk    17.5\ncar     29.0\nbus     31.7\nName: time_min, dtype: float64\n"
 },
 "pz-pandas2-02": {
  "title": "The three best days in the shop",
  "sytuacja": "<p>The owner of a local shop looks through 14 days of sales. She wants to see the days with the highest takings at the top of the list, to check whether it is always the weekend.</p><p>Which 3 days were the best?</p>",
  "dane": "DataFrame <code>df_shop</code> (<code>date</code>, <code>day</code>, <code>sales_pln</code> = sales in PLN, …), ready on the page.",
  "odpowiedz": "the 3 best days (date, day of the week, sales) + a one-sentence conclusion.",
  "wniosek": "The two best days are Saturdays (5480 and 5247 PLN), the third was a Friday (5113 PLN) — sales are best at the end of the week.",
  "html": "<p>The owner of a local shop looks through 14 days of sales. She wants to see the days with the highest takings at the top of the list, to check whether it is always the weekend.</p><p>Which 3 days were the best?</p><p><b>Data:</b> DataFrame <code>df_shop</code> (<code>date</code>, <code>day</code>, <code>sales_pln</code> = sales in PLN, …), ready on the page.</p><p><b>Answer:</b> the 3 best days (date, day of the week, sales) + a one-sentence conclusion.</p>",
  "starter": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\n# TODO: sort the days from the highest sales\ntop = ___\n\n# TODO: print the first 3 rows (data, day, sales_pln)\n",
  "solution": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\ntop = df_shop.sort_values(\"sales_pln\", ascending=False)\nprint(top[[\"date\", \"day\", \"sales_pln\"]].head(3))\n",
  "stopnie": {
   "1": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\n",
   "2": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\n# TODO: sort the days from the highest sales\ntop = ___\n\n# TODO: print the first 3 rows (data, day, sales_pln)\n",
   "3": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\ntop = df_shop.sort_values(\"sales_pln\", ascending=___)\nprint(top[[\"date\", \"day\", \"sales_pln\"]].___(3))\n",
   "4": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\n# sort_values(column, ascending=False) = from the largest\ntop = df_shop.___(\"sales_pln\", ascending=False)\n# head(n) = the first n rows\nprint(top[[\"date\", \"day\", \"___\"]].head(___))\n"
  },
  "wynik": "          date  day  sales_pln\n5   2026-03-07  sat       5480\n12  2026-03-14  sat       5247\n11  2026-03-13  fri       5113\n"
 },
 "pz-pandas2-03": {
  "title": "What was most often the hit of the day?",
  "sytuacja": "<p>In the shop's log, each day has the category that sold best that day (the \"hit of the day\"). The owner wants to know which category was the hit most often and how much the days with that hit brought in total.</p>",
  "dane": "DataFrame <code>df_shop</code> (<code>top_category</code> = top category, <code>sales_pln</code> = sales in PLN, …), ready on the page.",
  "odpowiedz": "the number of days and the sum of sales for each category + a one-sentence conclusion.",
  "wniosek": "Drinks were most often the hit of the day (5 days, 23655 PLN in total); vegetables won only once (2639 PLN).",
  "html": "<p>In the shop's log, each day has the category that sold best that day (the \"hit of the day\"). The owner wants to know which category was the hit most often and how much the days with that hit brought in total.</p><p><b>Data:</b> DataFrame <code>df_shop</code> (<code>top_category</code> = top category, <code>sales_pln</code> = sales in PLN, …), ready on the page.</p><p><b>Answer:</b> the number of days and the sum of sales for each category + a one-sentence conclusion.</p>",
  "starter": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\n# TODO: split the days into groups by the hit category\ng = ___\n\n# TODO: print the number of days in each group and the sum of sales in each group\n",
  "solution": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\ng = df_shop.groupby(\"top_category\")\nprint(g.size())\nprint(g[\"sales_pln\"].sum())\n",
  "stopnie": {
   "1": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\n",
   "2": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\n# TODO: split the days into groups by the hit category\ng = ___\n\n# TODO: print the number of days in each group and the sum of sales in each group\n",
   "3": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\ng = df_shop.groupby(___)\nprint(g.___())\nprint(g[___].sum())\n",
   "4": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\n# groups by category\ng = df_shop.groupby(\"top_category\")\n# size() = how many rows (days) in each group\nprint(g.___())\n# sum of sales separately in each group\nprint(g[\"sales_pln\"].___())\n"
  },
  "wynik": "top_category\nbread         3\ndairy         3\ndrinks        5\nsweets        2\nvegetables    1\ndtype: int64\ntop_category\nbread         13060\ndairy         11688\ndrinks        23655\nsweets         9069\nvegetables     2639\nName: sales_pln, dtype: int64\n"
 },
 "pz-pandas2-04": {
  "title": "Tips day by day",
  "sytuacja": "<p>A waiter wonders on which day it pays to take a shift. He has 244 bills with tips.</p><p>For each day: how many bills were there, what was the mean tip and what was the highest one?</p>",
  "dane": "the <b>tips</b> dataset (<code>sns.load_dataset(\"tips\")</code>; columns <code>day</code>, <code>tip</code> — tip in $).",
  "odpowiedz": "a small table: count, mean and maximum tip for each day (2 decimal places) + a one-sentence conclusion.",
  "wniosek": "The highest mean tip is on Sunday (3.26 $), and the record one — 10.00 $ — was on Saturday, when there are the most bills (87).",
  "html": "<p>A waiter wonders on which day it pays to take a shift. He has 244 bills with tips.</p><p>For each day: how many bills were there, what was the mean tip and what was the highest one?</p><p><b>Data:</b> the <b>tips</b> dataset (<code>sns.load_dataset(\"tips\")</code>; columns <code>day</code>, <code>tip</code> — tip in $).</p><p><b>Answer:</b> a small table: count, mean and maximum tip for each day (2 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: for each day compute the count, mean and maximum tip at once (2 decimal places)\nresult = ___\n\nprint(result)\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nresult = tips.groupby(\"day\", observed=True)[\"tip\"].agg([\"count\", \"mean\", \"max\"]).round(2)\nprint(result)\n",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: for each day compute the count, mean and maximum tip at once (2 decimal places)\nresult = ___\n\nprint(result)\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\nresult = tips.groupby(\"day\", observed=True)[___].agg([ ___ ]).round(2)\nprint(result)\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# agg([list]) = several statistics at once; observed=True = only the days that are in the data\nresult = tips.groupby(\"___\", observed=True)[\"tip\"].___([\"count\", \"mean\", \"max\"]).round(2)\nprint(result)\n"
  },
  "wynik": "      count  mean    max\nday                     \nFri      19  2.73   4.73\nSat      87  2.99  10.00\nSun      76  3.26   6.50\nThur     62  2.77   6.70\n"
 },
 "pz-pandas2-05": {
  "title": "Grades described in words",
  "sytuacja": "<p>A form teacher prepares a summary for parents: instead of digits she wants words. A grade (on the Polish school scale 1–6) of 5 and above is \"high\", 4 is \"good\", and lower ones are \"weak\". She has 24 grades (8 students × 3 subjects).</p><p>How many grades are high, good and weak?</p>",
  "dane": "DataFrame <code>df_grades</code> (<code>student</code>, <code>subject</code>, <code>grade</code>, …), ready on the page.",
  "odpowiedz": "the number of grades in each word group + a one-sentence conclusion.",
  "wniosek": "There are 14 high grades, 7 good ones and only 3 weak ones — the class is doing well.",
  "html": "<p>A form teacher prepares a summary for parents: instead of digits she wants words. A grade (on the Polish school scale 1–6) of 5 and above is \"high\", 4 is \"good\", and lower ones are \"weak\". She has 24 grades (8 students × 3 subjects).</p><p>How many grades are high, good and weak?</p><p><b>Data:</b> DataFrame <code>df_grades</code> (<code>student</code>, <code>subject</code>, <code>grade</code>, …), ready on the page.</p><p><b>Answer:</b> the number of grades in each word group + a one-sentence conclusion.</p>",
  "starter": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\n# TODO: a function that returns \"high\", \"good\" or \"weak\" for one grade\ndef describe(o):\n    ___\n\n# TODO: a copy of the DataFrame + a new column label (the function used on every grade)\n# TODO: count the grades in each group\n",
  "solution": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\ndef describe(o):\n    if o >= 5:\n        return \"high\"\n    if o == 4:\n        return \"good\"\n    return \"weak\"\n\ndf = df_grades.copy()\ndf[\"label\"] = df[\"grade\"].apply(describe)\nprint(df[\"label\"].value_counts())\n",
  "stopnie": {
   "1": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\n",
   "2": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\n# TODO: a function that returns \"high\", \"good\" or \"weak\" for one grade\ndef describe(o):\n    ___\n\n# TODO: a copy of the DataFrame + a new column label (the function used on every grade)\n# TODO: count the grades in each group\n",
   "3": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\ndef describe(o):\n    if o >= ___:\n        return \"high\"\n    if o == ___:\n        return \"good\"\n    return \"weak\"\n\ndf = df_grades.copy()\ndf[\"label\"] = df[\"grade\"].___(describe)\nprint(df[\"label\"].___())\n",
   "4": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\ndef describe(o):\n    if o >= 5:\n        return \"high\"\n    if o == 4:\n        return \"___\"\n    # all the other grades end up here\n    return \"___\"\n\ndf = df_grades.copy()\n# apply(function) = use the function on every value of the column\ndf[\"label\"] = df[\"grade\"].apply(___)\nprint(df[\"label\"].value_counts())\n"
  },
  "wynik": "label\nhigh    14\ngood     7\nweak     3\nName: count, dtype: int64\n"
 },
 "pz-pandas2-06": {
  "title": "Ticket classes instead of digits",
  "sytuacja": "<p>In the Titanic passenger list, the ticket class is a digit 1, 2 or 3. For a presentation for museum visitors you need words: \"first\", \"second\", \"third\".</p><p>How many passengers travelled in each class?</p>",
  "dane": "file <code>titanic.csv</code> (column <code>Pclass</code> — class 1–3).",
  "odpowiedz": "the number of passengers in each class (names in words) + a one-sentence conclusion.",
  "wniosek": "Most people travelled in third class (491) — more than in first (216) and second (184) together.",
  "html": "<p>In the Titanic passenger list, the ticket class is a digit 1, 2 or 3. For a presentation for museum visitors you need words: \"first\", \"second\", \"third\".</p><p>How many passengers travelled in each class?</p><p><b>Data:</b> file <code>titanic.csv</code> (column <code>Pclass</code> — class 1–3).</p><p><b>Answer:</b> the number of passengers in each class (names in words) + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: new column class_name: 1 → \"first\", 2 → \"second\", 3 → \"third\"\ndf[\"class_name\"] = ___\n\n# TODO: count the passengers in each class\n",
  "solution": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\ndf[\"class_name\"] = df[\"Pclass\"].map({1: \"first\", 2: \"second\", 3: \"third\"})\nprint(df[\"class_name\"].value_counts())\n",
  "stopnie": {
   "1": "import pandas as pd\n\n",
   "2": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: new column class_name: 1 → \"first\", 2 → \"second\", 3 → \"third\"\ndf[\"class_name\"] = ___\n\n# TODO: count the passengers in each class\n",
   "3": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\ndf[\"class_name\"] = df[\"Pclass\"].map({1: \"first\", 2: ___, 3: ___})\nprint(df[\"class_name\"].___())\n",
   "4": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# map({old: new, …}) replaces every value according to the dictionary\ndf[\"class_name\"] = df[\"Pclass\"].___({1: \"first\", 2: \"second\", 3: \"___\"})\nprint(df[\"___\"].value_counts())\n"
  },
  "wynik": "class_name\nthird     491\nfirst     216\nsecond    184\nName: count, dtype: int64\n"
 },
 "pz-pandas2-07": {
  "title": "Orders and customers' cities",
  "sytuacja": "<p>You have two tables: orders (customer number, amount) and a list of customers (customer number, city). You want to see the city next to each order. The problem: one customer from the orders has no entry in the customer list.</p><p>What happens to their order with an ordinary join, and what with a join that keeps all orders?</p>",
  "dane": "tables <code>orders</code> and <code>customers</code> (common column <code>customer_id</code>) in the starter code.",
  "odpowiedz": "both joined tables and their number of rows + a one-sentence conclusion.",
  "wniosek": "The ordinary join leaves 4 orders — it loses the order of customer 4, who is not on the list; the \"left\" join keeps all 5, and their city is missing (NaN).",
  "html": "<p>You have two tables: orders (customer number, amount) and a list of customers (customer number, city). You want to see the city next to each order. The problem: one customer from the orders has no entry in the customer list.</p><p>What happens to their order with an ordinary join, and what with a join that keeps all orders?</p><p><b>Data:</b> tables <code>orders</code> and <code>customers</code> (common column <code>customer_id</code>) in the starter code.</p><p><b>Answer:</b> both joined tables and their number of rows + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\norders = pd.DataFrame({\"customer_id\": [1, 2, 1, 3, 4], \"amount\": [120, 80, 45, 200, 60]})\ncustomers = pd.DataFrame({\"customer_id\": [1, 2, 3], \"city\": [\"Gdansk\", \"Sopot\", \"Gdynia\"]})\n\n# TODO: join the tables on customer_id (only matching rows stay)\ninner_join = ___\n\n# TODO: join so that ALL orders stay\n# TODO: print both tables and the number of rows of each\n",
  "solution": "import pandas as pd\norders = pd.DataFrame({\"customer_id\": [1, 2, 1, 3, 4], \"amount\": [120, 80, 45, 200, 60]})\ncustomers = pd.DataFrame({\"customer_id\": [1, 2, 3], \"city\": [\"Gdansk\", \"Sopot\", \"Gdynia\"]})\n\ninner_join = pd.merge(orders, customers, on=\"customer_id\")\nleft_join = pd.merge(orders, customers, on=\"customer_id\", how=\"left\")\nprint(inner_join)\nprint(\"Rows:\", len(inner_join))\nprint(left_join)\nprint(\"Rows:\", len(left_join))\n",
  "stopnie": {
   "1": "import pandas as pd\norders = pd.DataFrame({\"customer_id\": [1, 2, 1, 3, 4], \"amount\": [120, 80, 45, 200, 60]})\ncustomers = pd.DataFrame({\"customer_id\": [1, 2, 3], \"city\": [\"Gdansk\", \"Sopot\", \"Gdynia\"]})\n\n",
   "2": "import pandas as pd\norders = pd.DataFrame({\"customer_id\": [1, 2, 1, 3, 4], \"amount\": [120, 80, 45, 200, 60]})\ncustomers = pd.DataFrame({\"customer_id\": [1, 2, 3], \"city\": [\"Gdansk\", \"Sopot\", \"Gdynia\"]})\n\n# TODO: join the tables on customer_id (only matching rows stay)\ninner_join = ___\n\n# TODO: join so that ALL orders stay\n# TODO: print both tables and the number of rows of each\n",
   "3": "import pandas as pd\norders = pd.DataFrame({\"customer_id\": [1, 2, 1, 3, 4], \"amount\": [120, 80, 45, 200, 60]})\ncustomers = pd.DataFrame({\"customer_id\": [1, 2, 3], \"city\": [\"Gdansk\", \"Sopot\", \"Gdynia\"]})\n\ninner_join = pd.merge(orders, customers, on=___)\nleft_join = pd.merge(orders, customers, on=\"customer_id\", how=___)\nprint(inner_join)\nprint(\"Rows:\", ___)\nprint(left_join)\nprint(\"Rows:\", len(left_join))\n",
   "4": "import pandas as pd\norders = pd.DataFrame({\"customer_id\": [1, 2, 1, 3, 4], \"amount\": [120, 80, 45, 200, 60]})\ncustomers = pd.DataFrame({\"customer_id\": [1, 2, 3], \"city\": [\"Gdansk\", \"Sopot\", \"Gdynia\"]})\n\n# merge(left, right, on=column) — by default only rows with a pair on both sides stay\ninner_join = pd.merge(orders, customers, on=\"customer_id\")\n# how=\"left\" = all rows from the LEFT table (orders) stay\nleft_join = pd.merge(orders, customers, on=\"customer_id\", how=\"___\")\nprint(inner_join)\nprint(\"Rows:\", len(___))\nprint(left_join)\nprint(\"Rows:\", ___(left_join))\n"
  },
  "wynik": "   customer_id  amount    city\n0            1     120  Gdansk\n1            2      80   Sopot\n2            1      45  Gdansk\n3            3     200  Gdynia\nRows: 4\n   customer_id  amount    city\n0            1     120  Gdansk\n1            2      80   Sopot\n2            1      45  Gdansk\n3            3     200  Gdynia\n4            4      60     NaN\nRows: 5\n"
 },
 "pz-pandas2-08": {
  "title": "How much does snow cost us?",
  "sytuacja": "<p>Five friends recorded their travel times in different weather: sun, rain, snow. They want to see one small table: person (rows) × weather (columns) → mean travel time.</p><p>How much longer, on average, is the trip in snow than in sun?</p>",
  "dane": "DataFrame <code>df_commute</code> (<code>person</code>, <code>weather</code>, <code>time_min</code> = time in minutes, …), ready on the page.",
  "odpowiedz": "a person × weather table with the mean time (1 decimal place) and the mean difference snow − sun + a one-sentence conclusion.",
  "wniosek": "Snow makes the trip 10.4 min longer on average than sun; Ivy feels it most (from 11.5 to 25.0 min).",
  "html": "<p>Five friends recorded their travel times in different weather: sun, rain, snow. They want to see one small table: person (rows) × weather (columns) → mean travel time.</p><p>How much longer, on average, is the trip in snow than in sun?</p><p><b>Data:</b> DataFrame <code>df_commute</code> (<code>person</code>, <code>weather</code>, <code>time_min</code> = time in minutes, …), ready on the page.</p><p><b>Answer:</b> a person × weather table with the mean time (1 decimal place) and the mean difference snow − sun + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\n# df_commute — 20 trips (DataFrame ready on the page)\n\n# TODO: table: rows = person, columns = weather, inside the mean time_min\nt = ___\n\n# TODO: print the table (1 decimal place) and the mean difference snow − sun\n",
  "solution": "import pandas as pd\n# df_commute — 20 trips (DataFrame ready on the page)\n\nt = pd.pivot_table(df_commute, index=\"person\", columns=\"weather\", values=\"time_min\", aggfunc=\"mean\")\nprint(t.round(1))\nprint(f\"Snow vs sun: +{(t['snow'] - t['sun']).mean():.1f} min\")\n",
  "stopnie": {
   "1": "import pandas as pd\n# df_commute — 20 trips (DataFrame ready on the page)\n\n",
   "2": "import pandas as pd\n# df_commute — 20 trips (DataFrame ready on the page)\n\n# TODO: table: rows = person, columns = weather, inside the mean time_min\nt = ___\n\n# TODO: print the table (1 decimal place) and the mean difference snow − sun\n",
   "3": "import pandas as pd\n# df_commute — 20 trips (DataFrame ready on the page)\n\nt = pd.pivot_table(df_commute, index=___, columns=___, values=\"time_min\", aggfunc=___)\nprint(t.round(1))\nprint(f\"Snow vs sun: +{(t['snow'] - t[___]).mean():.1f} min\")\n",
   "4": "import pandas as pd\n# df_commute — 20 trips (DataFrame ready on the page)\n\n# pivot_table: index = what goes in rows, columns = what goes in columns, values = what we compute, aggfunc = how\nt = pd.pivot_table(df_commute, index=\"person\", columns=\"___\", values=\"time_min\", aggfunc=\"mean\")\nprint(t.round(___))\n# difference of two columns for each person, then the mean of these differences\nprint(f\"Snow vs sun: +{(t['snow'] - t['sun']).___():.1f} min\")\n"
  },
  "wynik": "weather  rain  snow   sun\nperson                   \nIvy       8.0  25.0  11.5\nJack     35.0  44.0  29.5\nMark     27.0  35.0  27.0\nOlivia   16.0  27.0  15.5\nZoe      16.0  21.0  16.5\nSnow vs sun: +10.4 min\n"
 },
 "pz-pandas2-09": {
  "title": "Does the weekend sell better?",
  "sytuacja": "<p>The shop owner is sure that takings are clearly higher at the weekend, and she wants more staff at the till then. But in the log the date is stored as plain text.</p><p>What are the mean sales on working days, and what at the weekend?</p>",
  "dane": "DataFrame <code>df_shop</code> (<code>date</code> = date as text, <code>sales_pln</code> = sales in PLN, …), ready on the page.",
  "odpowiedz": "the mean sales for working days (False) and the weekend (True), in whole PLN + a one-sentence conclusion.",
  "wniosek": "At the weekend the shop sells 4239.0 PLN on average, on working days 4316.0 PLN — almost the same, so the belief in a better weekend is not confirmed.",
  "html": "<p>The shop owner is sure that takings are clearly higher at the weekend, and she wants more staff at the till then. But in the log the date is stored as plain text.</p><p>What are the mean sales on working days, and what at the weekend?</p><p><b>Data:</b> DataFrame <code>df_shop</code> (<code>date</code> = date as text, <code>sales_pln</code> = sales in PLN, …), ready on the page.</p><p><b>Answer:</b> the mean sales for working days (False) and the weekend (True), in whole PLN + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\n# TODO: turn the text in the data column into real dates\ndf[\"date\"] = ___\n\n# TODO: day of the week number (0 = Monday) and a weekend column (Saturday, Sunday)\n# TODO: mean sales separately for the weekend and working days\n",
  "solution": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\ndf[\"date\"] = pd.to_datetime(df[\"date\"])\ndf[\"weekday\"] = df[\"date\"].dt.day_of_week\ndf[\"weekend\"] = df[\"weekday\"] >= 5\nprint(df.groupby(\"weekend\")[\"sales_pln\"].mean().round(0))\n",
  "stopnie": {
   "1": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\n",
   "2": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\n# TODO: turn the text in the data column into real dates\ndf[\"date\"] = ___\n\n# TODO: day of the week number (0 = Monday) and a weekend column (Saturday, Sunday)\n# TODO: mean sales separately for the weekend and working days\n",
   "3": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\ndf[\"date\"] = pd.___(df[\"date\"])\ndf[\"weekday\"] = df[\"date\"].dt.___\ndf[\"weekend\"] = df[\"weekday\"] >= ___\nprint(df.groupby(___)[\"sales_pln\"].mean().round(0))\n",
   "4": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\n# to_datetime turns text into a date\ndf[\"date\"] = pd.to_datetime(df[\"date\"])\n# .dt = parts of a date; day_of_week: 0 = Monday … 6 = Sunday (the old name dayofweek disappears in pandas 3)\ndf[\"weekday\"] = df[\"date\"].dt.day_of_week\n# Saturday = 5, Sunday = 6\ndf[\"weekend\"] = df[\"weekday\"] >= ___\nprint(df.groupby(\"weekend\")[\"___\"].mean().round(0))\n"
  },
  "wynik": "weekend\nFalse    4316.0\nTrue     4239.0\nName: sales_pln, dtype: float64\n"
 },
 "pz-pandas2-10": {
  "title": "When are guests the most generous?",
  "sytuacja": "<p>A waiter wants to know when guests leave the biggest tip <b>as a percent of the bill</b> — separately for each day and time (lunch, dinner).</p><p>On which day and at what time is the tip percent the highest?</p>",
  "dane": "the <b>tips</b> dataset (<code>day</code>, <code>time</code>, <code>tip</code>, <code>total_bill</code>).",
  "odpowiedz": "the mean tip percent for each day + time pair (1 decimal place) and the highest value + a one-sentence conclusion.",
  "wniosek": "Friday lunch has the highest mean percentage (18.9% of the bill), but that is only seven bills — too few for a firm conclusion; the least is left on Saturday evening (15.3%).",
  "html": "<p>A waiter wants to know when guests leave the biggest tip <b>as a percent of the bill</b> — separately for each day and time (lunch, dinner).</p><p>On which day and at what time is the tip percent the highest?</p><p><b>Data:</b> the <b>tips</b> dataset (<code>day</code>, <code>time</code>, <code>tip</code>, <code>total_bill</code>).</p><p><b>Answer:</b> the mean tip percent for each day + time pair (1 decimal place) and the highest value + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: new column pct = tip / bill × 100\ntips[\"pct\"] = ___\n\n# TODO: mean pct for each (day, time) pair — 1 decimal place\n# TODO: print the result and the highest value\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\ntips[\"pct\"] = tips[\"tip\"] / tips[\"total_bill\"] * 100\ng = tips.groupby([\"day\", \"time\"], observed=True)[\"pct\"].mean().round(1)\nprint(g)\nprint(\"Highest:\", g.max())\n",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\n# TODO: new column pct = tip / bill × 100\ntips[\"pct\"] = ___\n\n# TODO: mean pct for each (day, time) pair — 1 decimal place\n# TODO: print the result and the highest value\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\ntips[\"pct\"] = tips[\"tip\"] / tips[___] * 100\ng = tips.groupby([ ___ ], observed=True)[\"pct\"].mean().round(1)\nprint(g)\nprint(\"Highest:\", g.___())\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\ntips = sns.load_dataset(\"tips\")\ntips[\"pct\"] = tips[\"tip\"] / tips[\"total_bill\"] * ___\n# groupby([two columns]) = groups from each pair of values\ng = tips.groupby([\"day\", \"___\"], observed=True)[\"pct\"].mean().round(1)\nprint(g)\nprint(\"Highest:\", g.___())\n"
  },
  "wynik": "day   time  \nFri   Dinner    15.9\n      Lunch     18.9\nSat   Dinner    15.3\nSun   Dinner    16.7\nThur  Dinner    16.0\n      Lunch     16.1\nName: pct, dtype: float64\nHighest: 18.9\n"
 },
 "pz-pandas2-11": {
  "title": "Takings day by day",
  "sytuacja": "<p>The shop owner wants to see, for each day, by how many PLN and by how many percent the takings changed compared to the previous day. For a start, the first 5 days are enough.</p><p>When was the biggest jump up?</p>",
  "dane": "DataFrame <code>df_shop</code> (<code>date</code>, <code>sales_pln</code> = sales in PLN, …), ready on the page.",
  "odpowiedz": "the first 5 days: date, sales, change in PLN and in % (1 decimal place) + a one-sentence conclusion.",
  "wniosek": "The biggest jump was on the third day: +745.0 PLN, that is 19.6% more than the day before; on the second day takings fell slightly (-41.0 PLN, -1.1%).",
  "html": "<p>The shop owner wants to see, for each day, by how many PLN and by how many percent the takings changed compared to the previous day. For a start, the first 5 days are enough.</p><p>When was the biggest jump up?</p><p><b>Data:</b> DataFrame <code>df_shop</code> (<code>date</code>, <code>sales_pln</code> = sales in PLN, …), ready on the page.</p><p><b>Answer:</b> the first 5 days: date, sales, change in PLN and in % (1 decimal place) + a one-sentence conclusion.</p>",
  "starter": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\n# TODO: change in PLN compared to the previous day\ndf[\"change\"] = ___\n\n# TODO: change in % compared to the previous day (1 decimal place)\n# TODO: print the first 5 rows (data, sales_pln, change, change_pct)\n",
  "solution": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\ndf[\"change\"] = df[\"sales_pln\"].diff()\ndf[\"change_pct\"] = (df[\"sales_pln\"].pct_change() * 100).round(1)\nprint(df[[\"date\", \"sales_pln\", \"change\", \"change_pct\"]].head())\n",
  "stopnie": {
   "1": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\n",
   "2": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\n# TODO: change in PLN compared to the previous day\ndf[\"change\"] = ___\n\n# TODO: change in % compared to the previous day (1 decimal place)\n# TODO: print the first 5 rows (data, sales_pln, change, change_pct)\n",
   "3": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\ndf[\"change\"] = df[\"sales_pln\"].___()\ndf[\"change_pct\"] = (df[\"sales_pln\"].___() * 100).round(1)\nprint(df[[\"date\", \"sales_pln\", \"change\", \"change_pct\"]].___())\n",
   "4": "# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\n# diff() = value minus the value from the previous row (first row: missing)\ndf[\"change\"] = df[\"sales_pln\"].diff()\n# pct_change() = change as a fraction of the previous value (× 100 → percent)\ndf[\"change_pct\"] = (df[\"sales_pln\"].___() * ___).round(1)\n# head() without a number = the first 5 rows\nprint(df[[\"date\", \"sales_pln\", \"change\", \"___\"]].head())\n"
  },
  "wynik": "         date  sales_pln  change  change_pct\n0  2026-03-02       3851     NaN         NaN\n1  2026-03-03       3810   -41.0        -1.1\n2  2026-03-04       4555   745.0        19.6\n3  2026-03-05       4439  -116.0        -2.5\n4  2026-03-06       5020   581.0        13.1\n"
 },
 "pz-pandas2-12": {
  "title": "The best in each subject",
  "sytuacja": "<p>The school gives diplomas to the best students in each subject. If several people have the same top grade, each of them gets a diploma.</p><p>Who will get a diploma in which subject?</p>",
  "dane": "DataFrame <code>df_grades</code> (<code>student</code>, <code>subject</code>, <code>grade</code>, …), ready on the page.",
  "odpowiedz": "a list: subject, student, grade — only the people in first place, ordered by subject + a one-sentence conclusion.",
  "wniosek": "In maths only Chloe gets a diploma (grade 6); in biology and English five students each have a grade of 5 and they all share first place.",
  "html": "<p>The school gives diplomas to the best students in each subject. If several people have the same top grade, each of them gets a diploma.</p><p>Who will get a diploma in which subject?</p><p><b>Data:</b> DataFrame <code>df_grades</code> (<code>student</code>, <code>subject</code>, <code>grade</code>, …), ready on the page.</p><p><b>Answer:</b> a list: subject, student, grade — only the people in first place, ordered by subject + a one-sentence conclusion.</p>",
  "starter": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\ndf = df_grades.copy()\n# TODO: place in the ranking separately in each subject (highest grade = 1, tie = the same place)\ndf[\"place\"] = ___\n\n# TODO: keep the people with place 1, order by subject and student\n# TODO: print the subject, the student and the grade\n",
  "solution": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\ndf = df_grades.copy()\ndf[\"place\"] = df.groupby(\"subject\")[\"grade\"].rank(ascending=False, method=\"min\")\nbest = df[df[\"place\"] == 1].sort_values([\"subject\", \"student\"])\nprint(best[[\"subject\", \"student\", \"grade\"]])\n",
  "stopnie": {
   "1": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\n",
   "2": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\ndf = df_grades.copy()\n# TODO: place in the ranking separately in each subject (highest grade = 1, tie = the same place)\ndf[\"place\"] = ___\n\n# TODO: keep the people with place 1, order by subject and student\n# TODO: print the subject, the student and the grade\n",
   "3": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\ndf = df_grades.copy()\ndf[\"place\"] = df.groupby(\"subject\")[\"grade\"].rank(ascending=___, method=___)\nbest = df[df[\"place\"] == ___].sort_values([\"subject\", \"student\"])\nprint(best[[\"subject\", \"student\", \"grade\"]])\n",
   "4": "# df_grades — 8 students × 3 subjects (DataFrame ready on the page)\n\ndf = df_grades.copy()\n# rank(ascending=False) = the highest grade gets 1; method=\"min\" = in a tie everyone gets the same place\ndf[\"place\"] = df.groupby(\"___\")[\"grade\"].rank(ascending=False, method=\"min\")\nbest = df[df[\"place\"] == 1].___([\"subject\", \"student\"])\nprint(best[[\"subject\", \"student\", \"___\"]])\n"
  },
  "wynik": "    subject student  grade\n2   biology    Anna      5\n5   biology     Ben      5\n8   biology   Chloe      5\n11  biology   David      5\n17  biology   Felix      5\n1   english    Anna      5\n4   english     Ben      5\n7   english   Chloe      5\n13  english    Emma      5\n16  english   Felix      5\n6      math   Chloe      6\n"
 },
 "pz-pandas2-13": {
  "title": "Which game genre rules the market?",
  "sytuacja": "<p>You are writing an article about video games. You have sales data for almost 6 thousand games and want to show what part of all sales (in percent) each genre takes.</p><p>Which 5 genres have the biggest share?</p>",
  "dane": "file <code>game-sales.csv</code> (<code>Genre</code> — genre, <code>Global_Sales</code> — sales in millions of copies).",
  "odpowiedz": "the 5 genres with the biggest share in % (1 decimal place) + a one-sentence conclusion.",
  "wniosek": "Action games are 20.3% of all sales, and sports games 16.4% — together these two genres are more than a third of the market.",
  "html": "<p>You are writing an article about video games. You have sales data for almost 6 thousand games and want to show what part of all sales (in percent) each genre takes.</p><p>Which 5 genres have the biggest share?</p><p><b>Data:</b> file <code>game-sales.csv</code> (<code>Genre</code> — genre, <code>Global_Sales</code> — sales in millions of copies).</p><p><b>Answer:</b> the 5 genres with the biggest share in % (1 decimal place) + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\n\ndf = pd.read_csv(\"game-sales.csv\")\n# TODO: sum of sales for each genre\ntotal = ___\n\n# TODO: share of each genre in % (genre sum / sum of everything × 100), 1 decimal place\n# TODO: print the 5 biggest shares\n",
  "solution": "import pandas as pd\n\ndf = pd.read_csv(\"game-sales.csv\")\ntotal = df.groupby(\"Genre\")[\"Global_Sales\"].sum()\nshare = (total / total.sum() * 100).round(1)\nprint(share.sort_values(ascending=False).head(5))\n",
  "stopnie": {
   "1": "import pandas as pd\n\n",
   "2": "import pandas as pd\n\ndf = pd.read_csv(\"game-sales.csv\")\n# TODO: sum of sales for each genre\ntotal = ___\n\n# TODO: share of each genre in % (genre sum / sum of everything × 100), 1 decimal place\n# TODO: print the 5 biggest shares\n",
   "3": "import pandas as pd\n\ndf = pd.read_csv(\"game-sales.csv\")\ntotal = df.groupby(___)[\"Global_Sales\"].sum()\nshare = (total / total.___() * 100).round(1)\nprint(share.sort_values(ascending=___).head(5))\n",
   "4": "import pandas as pd\n\ndf = pd.read_csv(\"game-sales.csv\")\ntotal = df.groupby(\"Genre\")[\"___\"].sum()\n# total.sum() = sales of all genres together\nshare = (total / total.sum() * ___).round(1)\n# from the largest, the first 5\nprint(share.sort_values(ascending=False).___(5))\n"
  },
  "wynik": "Genre\nAction          20.3\nSports          16.4\nShooter         12.0\nRole-Playing    10.4\nMisc             8.5\nName: Global_Sales, dtype: float64\n"
 },
 "pz-pandas2-14": {
  "title": "Two weeks in one table",
  "sytuacja": "<p>A bakery records its sales in a separate table every week. Now you want both weeks in one table — so that each row shows which week it is from — and count how much of each product was sold in total.</p>",
  "dane": "tables <code>t1</code> and <code>t2</code> (<code>product</code>, <code>qty</code>) in the starter code.",
  "odpowiedz": "the joined table with a <code>week</code> column and the sum of pieces for each product + a one-sentence conclusion.",
  "wniosek": "In two weeks 75 loaves of bread and 55 cartons of milk were sold; soft cheese appeared only in the second week (8 pcs).",
  "html": "<p>A bakery records its sales in a separate table every week. Now you want both weeks in one table — so that each row shows which week it is from — and count how much of each product was sold in total.</p><p><b>Data:</b> tables <code>t1</code> and <code>t2</code> (<code>product</code>, <code>qty</code>) in the starter code.</p><p><b>Answer:</b> the joined table with a <code>week</code> column and the sum of pieces for each product + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\nt1 = pd.DataFrame({\"product\": [\"bread\", \"milk\"], \"qty\": [40, 25]})\nt2 = pd.DataFrame({\"product\": [\"bread\", \"milk\", \"soft cheese\"], \"qty\": [35, 30, 8]})\n\n# TODO: add a week column (1 and 2) to each table\nt1[\"week\"] = ___\n\n# TODO: join the tables one below the other (row numbers from scratch)\n# TODO: print the joined table and the sum of pieces per product\n",
  "solution": "import pandas as pd\nt1 = pd.DataFrame({\"product\": [\"bread\", \"milk\"], \"qty\": [40, 25]})\nt2 = pd.DataFrame({\"product\": [\"bread\", \"milk\", \"soft cheese\"], \"qty\": [35, 30, 8]})\n\nt1[\"week\"] = 1\nt2[\"week\"] = 2\ncombined = pd.concat([t1, t2], ignore_index=True)\nprint(combined)\nprint(combined.groupby(\"product\")[\"qty\"].sum())\n",
  "stopnie": {
   "1": "import pandas as pd\nt1 = pd.DataFrame({\"product\": [\"bread\", \"milk\"], \"qty\": [40, 25]})\nt2 = pd.DataFrame({\"product\": [\"bread\", \"milk\", \"soft cheese\"], \"qty\": [35, 30, 8]})\n\n",
   "2": "import pandas as pd\nt1 = pd.DataFrame({\"product\": [\"bread\", \"milk\"], \"qty\": [40, 25]})\nt2 = pd.DataFrame({\"product\": [\"bread\", \"milk\", \"soft cheese\"], \"qty\": [35, 30, 8]})\n\n# TODO: add a week column (1 and 2) to each table\nt1[\"week\"] = ___\n\n# TODO: join the tables one below the other (row numbers from scratch)\n# TODO: print the joined table and the sum of pieces per product\n",
   "3": "import pandas as pd\nt1 = pd.DataFrame({\"product\": [\"bread\", \"milk\"], \"qty\": [40, 25]})\nt2 = pd.DataFrame({\"product\": [\"bread\", \"milk\", \"soft cheese\"], \"qty\": [35, 30, 8]})\n\nt1[\"week\"] = 1\nt2[\"week\"] = ___\ncombined = pd.concat([ ___ ], ignore_index=___)\nprint(combined)\nprint(combined.groupby(\"product\")[\"qty\"].___())\n",
   "4": "import pandas as pd\nt1 = pd.DataFrame({\"product\": [\"bread\", \"milk\"], \"qty\": [40, 25]})\nt2 = pd.DataFrame({\"product\": [\"bread\", \"milk\", \"soft cheese\"], \"qty\": [35, 30, 8]})\n\nt1[\"week\"] = 1\nt2[\"week\"] = 2\n# concat([tables]) joins one below the other; ignore_index=True = row numbers 0, 1, 2… from scratch\ncombined = pd.___([t1, t2], ignore_index=True)\nprint(combined)\nprint(combined.groupby(\"___\")[\"qty\"].sum())\n"
  },
  "wynik": "       product  qty  week\n0        bread   40     1\n1         milk   25     1\n2        bread   35     2\n3         milk   30     2\n4  soft cheese    8     2\nproduct\nbread          75\nmilk           55\nsoft cheese     8\nName: qty, dtype: int64\n"
 },
 "pz-pandas2-15": {
  "title": "Airlines: the real trend without the holidays",
  "sytuacja": "<p>An airline has the number of passengers for every month in 1949–1960. There is always a peak in summer and a dip in winter — so it is hard to see whether the company is growing. An analyst suggests the mean of the last 12 months, which \"smooths out\" the holidays.</p><p>What does this mean look like at the end of the data, and in which year did the number of passengers grow the most compared to the previous one?</p>",
  "dane": "the <b>flights</b> dataset (<code>sns.load_dataset(\"flights\")</code>; <code>year</code>, <code>month</code>, <code>passengers</code> — in thousands).",
  "odpowiedz": "the last 3 months with the 12-month mean (1 decimal place) and the year of the biggest growth + a one-sentence conclusion.",
  "wniosek": "At the end of 1960 the 12-month mean was still rising (from 471.6 to 476.2 thousand), and the biggest yearly growth in passengers was in 1960 itself — the company is growing faster and faster.",
  "html": "<p>An airline has the number of passengers for every month in 1949–1960. There is always a peak in summer and a dip in winter — so it is hard to see whether the company is growing. An analyst suggests the mean of the last 12 months, which \"smooths out\" the holidays.</p><p>What does this mean look like at the end of the data, and in which year did the number of passengers grow the most compared to the previous one?</p><p><b>Data:</b> the <b>flights</b> dataset (<code>sns.load_dataset(\"flights\")</code>; <code>year</code>, <code>month</code>, <code>passengers</code> — in thousands).</p><p><b>Answer:</b> the last 3 months with the 12-month mean (1 decimal place) and the year of the biggest growth + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\n# TODO: mean of the last 12 months (window moved every month), 1 decimal place\nfl[\"mean_12\"] = ___\n\n# TODO: print the last 3 rows (year, month, passengers, mean)\n# TODO: sum of passengers in each year → the year with the biggest growth\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\nfl[\"mean_12\"] = fl[\"passengers\"].rolling(12).mean().round(1)\nprint(fl[[\"year\", \"month\", \"passengers\", \"mean_12\"]].tail(3))\nyearly = fl.groupby(\"year\")[\"passengers\"].sum()\nprint(\"Biggest growth in year:\", yearly.diff().idxmax())\n",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\n# TODO: mean of the last 12 months (window moved every month), 1 decimal place\nfl[\"mean_12\"] = ___\n\n# TODO: print the last 3 rows (year, month, passengers, mean)\n# TODO: sum of passengers in each year → the year with the biggest growth\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\nfl[\"mean_12\"] = fl[\"passengers\"].rolling(___).mean().round(1)\nprint(fl[[\"year\", \"month\", \"passengers\", \"mean_12\"]].___(3))\nyearly = fl.groupby(___)[\"passengers\"].sum()\nprint(\"Biggest growth in year:\", yearly.diff().___())\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\nfl = sns.load_dataset(\"flights\")\n# rolling(12).mean() = mean of the current month and the 11 previous ones\nfl[\"mean_12\"] = fl[\"passengers\"].___(12).mean().round(1)\n# tail(n) = the last n rows\nprint(fl[[\"year\", \"month\", \"passengers\", \"mean_12\"]].tail(___))\nyearly = fl.groupby(\"year\")[\"passengers\"].sum()\n# diff() = growth compared to the previous year; idxmax() = the LABEL (year) of the largest value\nprint(\"Biggest growth in year:\", yearly.___().idxmax())\n"
  },
  "wynik": "     year month  passengers  mean_12\n141  1960   Oct         461    471.6\n142  1960   Nov         390    473.9\n143  1960   Dec         432    476.2\nBiggest growth in year: 1960\n"
 },
 "pz-pandas2-16": {
  "title": "Who spent the most in the little shop?",
  "sytuacja": "<p>A small online shop keeps its data in three tables: orders (who ordered), items (what and how many pieces in each order) and a price list. The boss asks which customer spent the most.</p><p>Join the tables, compute the value of each item and give the customers' total spending from the largest.</p>",
  "dane": "tables <code>orders</code>, <code>items</code>, <code>prices</code> in the starter code.",
  "odpowiedz": "the total value of each customer's purchases, descending (2 decimal places) + a one-sentence conclusion.",
  "wniosek": "Eve spent the most (99.96 PLN) — in one order; Olivia spent 75.44 PLN, and John only 24.99 PLN.",
  "html": "<p>A small online shop keeps its data in three tables: orders (who ordered), items (what and how many pieces in each order) and a price list. The boss asks which customer spent the most.</p><p>Join the tables, compute the value of each item and give the customers' total spending from the largest.</p><p><b>Data:</b> tables <code>orders</code>, <code>items</code>, <code>prices</code> in the starter code.</p><p><b>Answer:</b> the total value of each customer's purchases, descending (2 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\norders = pd.DataFrame({\"order_id\": [1, 2, 3, 4], \"customer\": [\"Olivia\", \"John\", \"Olivia\", \"Eve\"]})\nitems = pd.DataFrame({\"order_id\": [1, 1, 2, 3, 3, 4], \"product\": [\"coffee\", \"milk\", \"coffee\", \"cheese\", \"milk\", \"coffee\"], \"qty\": [2, 1, 1, 1, 3, 4]})\nprices = pd.DataFrame({\"product\": [\"coffee\", \"milk\", \"cheese\"], \"price\": [24.99, 3.49, 11.5]})\n\n# TODO: add the prices to the items (common column: product)\npriced_items = ___\n\n# TODO: item value = pieces × price\n# TODO: add the orders (common column: order_id) to know who bought\n# TODO: sum of values per customer, descending, 2 decimal places\n",
  "solution": "import pandas as pd\norders = pd.DataFrame({\"order_id\": [1, 2, 3, 4], \"customer\": [\"Olivia\", \"John\", \"Olivia\", \"Eve\"]})\nitems = pd.DataFrame({\"order_id\": [1, 1, 2, 3, 3, 4], \"product\": [\"coffee\", \"milk\", \"coffee\", \"cheese\", \"milk\", \"coffee\"], \"qty\": [2, 1, 1, 1, 3, 4]})\nprices = pd.DataFrame({\"product\": [\"coffee\", \"milk\", \"cheese\"], \"price\": [24.99, 3.49, 11.5]})\n\npriced_items = items.merge(prices, on=\"product\")\npriced_items[\"value\"] = priced_items[\"qty\"] * priced_items[\"price\"]\nfull = priced_items.merge(orders, on=\"order_id\")\nprint(full.groupby(\"customer\")[\"value\"].sum().sort_values(ascending=False).round(2))\n",
  "stopnie": {
   "1": "import pandas as pd\norders = pd.DataFrame({\"order_id\": [1, 2, 3, 4], \"customer\": [\"Olivia\", \"John\", \"Olivia\", \"Eve\"]})\nitems = pd.DataFrame({\"order_id\": [1, 1, 2, 3, 3, 4], \"product\": [\"coffee\", \"milk\", \"coffee\", \"cheese\", \"milk\", \"coffee\"], \"qty\": [2, 1, 1, 1, 3, 4]})\nprices = pd.DataFrame({\"product\": [\"coffee\", \"milk\", \"cheese\"], \"price\": [24.99, 3.49, 11.5]})\n\n",
   "2": "import pandas as pd\norders = pd.DataFrame({\"order_id\": [1, 2, 3, 4], \"customer\": [\"Olivia\", \"John\", \"Olivia\", \"Eve\"]})\nitems = pd.DataFrame({\"order_id\": [1, 1, 2, 3, 3, 4], \"product\": [\"coffee\", \"milk\", \"coffee\", \"cheese\", \"milk\", \"coffee\"], \"qty\": [2, 1, 1, 1, 3, 4]})\nprices = pd.DataFrame({\"product\": [\"coffee\", \"milk\", \"cheese\"], \"price\": [24.99, 3.49, 11.5]})\n\n# TODO: add the prices to the items (common column: product)\npriced_items = ___\n\n# TODO: item value = pieces × price\n# TODO: add the orders (common column: order_id) to know who bought\n# TODO: sum of values per customer, descending, 2 decimal places\n",
   "3": "import pandas as pd\norders = pd.DataFrame({\"order_id\": [1, 2, 3, 4], \"customer\": [\"Olivia\", \"John\", \"Olivia\", \"Eve\"]})\nitems = pd.DataFrame({\"order_id\": [1, 1, 2, 3, 3, 4], \"product\": [\"coffee\", \"milk\", \"coffee\", \"cheese\", \"milk\", \"coffee\"], \"qty\": [2, 1, 1, 1, 3, 4]})\nprices = pd.DataFrame({\"product\": [\"coffee\", \"milk\", \"cheese\"], \"price\": [24.99, 3.49, 11.5]})\n\npriced_items = items.merge(prices, on=___)\npriced_items[\"value\"] = priced_items[\"qty\"] * ___\nfull = priced_items.merge(orders, on=___)\nprint(full.groupby(\"customer\")[\"value\"].sum().sort_values(ascending=___).round(2))\n",
   "4": "import pandas as pd\norders = pd.DataFrame({\"order_id\": [1, 2, 3, 4], \"customer\": [\"Olivia\", \"John\", \"Olivia\", \"Eve\"]})\nitems = pd.DataFrame({\"order_id\": [1, 1, 2, 3, 3, 4], \"product\": [\"coffee\", \"milk\", \"coffee\", \"cheese\", \"milk\", \"coffee\"], \"qty\": [2, 1, 1, 1, 3, 4]})\nprices = pd.DataFrame({\"product\": [\"coffee\", \"milk\", \"cheese\"], \"price\": [24.99, 3.49, 11.5]})\n\n# table.merge(other, on=column) = add the columns of the other table by a common column\npriced_items = items.merge(prices, on=\"product\")\npriced_items[\"value\"] = priced_items[\"___\"] * priced_items[\"price\"]\nfull = priced_items.___(orders, on=\"order_id\")\nprint(full.groupby(\"___\")[\"value\"].sum().sort_values(ascending=False).round(2))\n"
  },
  "wynik": "customer\nEve       99.96\nOlivia    75.44\nJohn      24.99\nName: value, dtype: float64\n"
 },
 "pz-pandas2-17": {
  "title": "Weather: a \"long\" and a \"wide\" table",
  "sytuacja": "<p>You want to draw the temperatures from 14 days on one chart with a \"min / max\" legend. The plotting library prefers \"long\" data: one column with the number and another with the name of the measurement. For a report for people you need a \"wide\" table instead: the date in a row, the measurements side by side.</p><p>Turn the table into a long one, and then back into a wide one. How many rows does each have and what are the mean temperatures?</p>",
  "dane": "DataFrame <code>df_weather</code> (<code>date</code>, <code>temp_min</code>, <code>temp_max</code>, …), ready on the page.",
  "odpowiedz": "the size and first 4 rows of the long table, the size of the wide table and the mean temperatures (2 decimal places) + a one-sentence conclusion.",
  "wniosek": "The long table has 28 rows (each day twice), the wide one goes back to 14 rows and 2 columns; on average the maximum temperature is 10.16 and the minimum 3.31 degrees.",
  "html": "<p>You want to draw the temperatures from 14 days on one chart with a \"min / max\" legend. The plotting library prefers \"long\" data: one column with the number and another with the name of the measurement. For a report for people you need a \"wide\" table instead: the date in a row, the measurements side by side.</p><p>Turn the table into a long one, and then back into a wide one. How many rows does each have and what are the mean temperatures?</p><p><b>Data:</b> DataFrame <code>df_weather</code> (<code>date</code>, <code>temp_min</code>, <code>temp_max</code>, …), ready on the page.</p><p><b>Answer:</b> the size and first 4 rows of the long table, the size of the wide table and the mean temperatures (2 decimal places) + a one-sentence conclusion.</p>",
  "starter": "# df_weather — 14 days of measurements (DataFrame ready on the page)\n\n# TODO: columns data, temp_min, temp_max → long table (columns: data, measure, degrees)\nlong_df = ___\n\n# TODO: print the size and the first 4 rows\n# TODO: back to wide (rows = data, columns = measure); size and column means\n",
  "solution": "# df_weather — 14 days of measurements (DataFrame ready on the page)\n\nlong_df = df_weather[[\"date\", \"temp_min\", \"temp_max\"]].melt(id_vars=\"date\", var_name=\"measure\", value_name=\"degrees\")\nprint(long_df.shape)\nprint(long_df.head(4))\nwide_df = long_df.pivot(index=\"date\", columns=\"measure\", values=\"degrees\")\nprint(wide_df.shape)\nprint(wide_df.mean().round(2))\n",
  "stopnie": {
   "1": "# df_weather — 14 days of measurements (DataFrame ready on the page)\n\n",
   "2": "# df_weather — 14 days of measurements (DataFrame ready on the page)\n\n# TODO: columns data, temp_min, temp_max → long table (columns: data, measure, degrees)\nlong_df = ___\n\n# TODO: print the size and the first 4 rows\n# TODO: back to wide (rows = data, columns = measure); size and column means\n",
   "3": "# df_weather — 14 days of measurements (DataFrame ready on the page)\n\nlong_df = df_weather[[\"date\", \"temp_min\", \"temp_max\"]].melt(id_vars=___, var_name=\"measure\", value_name=\"degrees\")\nprint(long_df.shape)\nprint(long_df.head(___))\nwide_df = long_df.pivot(index=___, columns=___, values=\"degrees\")\nprint(wide_df.shape)\nprint(wide_df.mean().round(2))\n",
   "4": "# df_weather — 14 days of measurements (DataFrame ready on the page)\n\n# melt: id_vars = the column that stays; the rest \"flows\" into two columns: name (var_name) and number (value_name)\nlong_df = df_weather[[\"date\", \"temp_min\", \"temp_max\"]].___(id_vars=\"date\", var_name=\"measure\", value_name=\"degrees\")\nprint(long_df.shape)\nprint(long_df.head(4))\n# pivot = the opposite: index = rows, columns = what the columns come from, values = numbers\nwide_df = long_df.pivot(index=\"date\", columns=\"___\", values=\"degrees\")\nprint(wide_df.___)\nprint(wide_df.mean().round(2))\n"
  },
  "wynik": "(28, 3)\n         date   measure  degrees\n0  2026-04-06  temp_min      5.3\n1  2026-04-07  temp_min      5.7\n2  2026-04-08  temp_min      3.9\n3  2026-04-09  temp_min      5.5\n(14, 2)\nmeasure\ntemp_max    10.16\ntemp_min     3.31\ndtype: float64\n"
 },
 "pz-pandas2-18": {
  "title": "The shop week by week",
  "sytuacja": "<p>The shop owner does not want to look at each day separately — she asks for a weekly summary: total sales and number of customers in each week, and how much one customer spent on average.</p><p>Which week was better?</p>",
  "dane": "DataFrame <code>df_shop</code> (<code>date</code> = date as text, <code>sales_pln</code> = sales in PLN, <code>customers</code>), ready on the page.",
  "odpowiedz": "a weekly table: sales, customers and sales per customer (2 decimal places) + a one-sentence conclusion.",
  "wniosek": "The weeks are similar (29794 and 30317 PLN), but in the second one a customer spent more: 33.80 PLN instead of 32.78 PLN.",
  "html": "<p>The shop owner does not want to look at each day separately — she asks for a weekly summary: total sales and number of customers in each week, and how much one customer spent on average.</p><p>Which week was better?</p><p><b>Data:</b> DataFrame <code>df_shop</code> (<code>date</code> = date as text, <code>sales_pln</code> = sales in PLN, <code>customers</code>), ready on the page.</p><p><b>Answer:</b> a weekly table: sales, customers and sales per customer (2 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\n# TODO: text in the data column into real dates\ndf[\"date\"] = ___\n\n# TODO: date as the row label → sums of sales and customers in each week\n# TODO: column per_customer = sales / customers (2 decimal places); print the table\n",
  "solution": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\ndf[\"date\"] = pd.to_datetime(df[\"date\"])\nweekly = df.set_index(\"date\").resample(\"W\")[[\"sales_pln\", \"customers\"]].sum()\nweekly[\"per_customer\"] = (weekly[\"sales_pln\"] / weekly[\"customers\"]).round(2)\nprint(weekly)\n",
  "stopnie": {
   "1": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\n",
   "2": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\n# TODO: text in the data column into real dates\ndf[\"date\"] = ___\n\n# TODO: date as the row label → sums of sales and customers in each week\n# TODO: column per_customer = sales / customers (2 decimal places); print the table\n",
   "3": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\ndf[\"date\"] = pd.to_datetime(df[\"date\"])\nweekly = df.set_index(___).resample(___)[[\"sales_pln\", \"customers\"]].sum()\nweekly[\"per_customer\"] = (weekly[\"sales_pln\"] / weekly[___]).round(2)\nprint(weekly)\n",
   "4": "import pandas as pd\n# df_shop — 14 days of sales (DataFrame ready on the page)\n\ndf = df_shop.copy()\ndf[\"date\"] = pd.___(df[\"date\"])\n# resample(\"W\") = weekly groups; works when the row labels are dates (set_index)\nweekly = df.set_index(\"date\").___(\"W\")[[\"sales_pln\", \"customers\"]].sum()\nweekly[\"per_customer\"] = (weekly[\"sales_pln\"] / weekly[\"customers\"]).round(___)\nprint(weekly)\n"
  },
  "wynik": "            sales_pln  customers  per_customer\ndate                                          \n2026-03-08      29794        909         32.78\n2026-03-15      30317        897         33.80\n"
 },
 "pz-pandas2-19": {
  "title": "Which penguin species is the most varied?",
  "sytuacja": "<p>A biologist compares three penguin species by body mass. She is interested in the mean, the typical deviation from the mean and the difference between the heaviest and the lightest bird (the range). Penguins without a measured mass must be skipped.</p><p>Which species has the biggest range of masses?</p>",
  "dane": "the <b>penguins</b> dataset (<code>species</code> — species, <code>body_mass_g</code> — mass in g; there are missing values).",
  "odpowiedz": "a small table: mean, standard deviation and range of mass for each species (whole grams) and the species with the biggest range + a one-sentence conclusion.",
  "wniosek": "Gentoo penguins are the heaviest (5076.0 g on average) and they have the biggest range of masses — 2350.0 g.",
  "html": "<p>A biologist compares three penguin species by body mass. She is interested in the mean, the typical deviation from the mean and the difference between the heaviest and the lightest bird (the range). Penguins without a measured mass must be skipped.</p><p>Which species has the biggest range of masses?</p><p><b>Data:</b> the <b>penguins</b> dataset (<code>species</code> — species, <code>body_mass_g</code> — mass in g; there are missing values).</p><p><b>Answer:</b> a small table: mean, standard deviation and range of mass for each species (whole grams) and the species with the biggest range + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\nimport seaborn as sns\n\n# TODO: load the penguins and remove the rows without body mass\np = ___\n\n# TODO: for each species: mean, standard deviation and range (max − min) of mass, no decimal places\n# TODO: print the small table and the species with the biggest range\n",
  "solution": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\").dropna(subset=[\"body_mass_g\"])\nw = p.groupby(\"species\")[\"body_mass_g\"].agg(mean_mass=\"mean\", std_dev=\"std\", value_range=lambda x: x.max() - x.min()).round(0)\nprint(w)\nprint(\"Biggest range:\", w[\"value_range\"].idxmax())\n",
  "stopnie": {
   "1": "import pandas as pd\nimport seaborn as sns\n\n",
   "2": "import pandas as pd\nimport seaborn as sns\n\n# TODO: load the penguins and remove the rows without body mass\np = ___\n\n# TODO: for each species: mean, standard deviation and range (max − min) of mass, no decimal places\n# TODO: print the small table and the species with the biggest range\n",
   "3": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\").dropna(subset=[ ___ ])\nw = p.groupby(\"species\")[\"body_mass_g\"].agg(mean_mass=___, std_dev=___, value_range=lambda x: x.max() - ___).round(0)\nprint(w)\nprint(\"Biggest range:\", w[\"value_range\"].___())\n",
   "4": "import pandas as pd\nimport seaborn as sns\n\np = sns.load_dataset(\"penguins\").dropna(subset=[\"body_mass_g\"])\n# agg(name=statistic, …): \"mean\" = mean, \"std\" = standard deviation; lambda = your own small function\nw = p.groupby(\"species\")[\"body_mass_g\"].agg(mean_mass=\"mean\", std_dev=\"___\", value_range=lambda x: x.___() - x.min()).round(0)\nprint(w)\n# idxmax() = the label of the row with the largest value\nprint(\"Biggest range:\", w[\"___\"].idxmax())\n"
  },
  "wynik": "           mean_mass  std_dev  value_range\nspecies                                   \nAdelie        3701.0    459.0       1925.0\nChinstrap     3733.0    384.0       2100.0\nGentoo        5076.0    504.0       2350.0\nBiggest range: Gentoo\n"
 },
 "pz-pandas2-20": {
  "title": "Who had a chance to survive the disaster?",
  "sytuacja": "<p>The Titanic museum is preparing a board: what part of the passengers survived — separately for women and men in each of the three ticket classes. The result should be in percent.</p><p>Which group had the biggest chance and which the smallest?</p>",
  "dane": "file <code>titanic.csv</code> (<code>Sex</code>, <code>Pclass</code>, <code>Survived</code> 0/1).",
  "odpowiedz": "a sex × class table with the percent of survivors (1 decimal place) and the group with the lowest result + a one-sentence conclusion.",
  "wniosek": "Women in 1st class almost all survived (96.8%), and men in 3rd class survived least often — only 13.5%.",
  "html": "<p>The Titanic museum is preparing a board: what part of the passengers survived — separately for women and men in each of the three ticket classes. The result should be in percent.</p><p>Which group had the biggest chance and which the smallest?</p><p><b>Data:</b> file <code>titanic.csv</code> (<code>Sex</code>, <code>Pclass</code>, <code>Survived</code> 0/1).</p><p><b>Answer:</b> a sex × class table with the percent of survivors (1 decimal place) and the group with the lowest result + a one-sentence conclusion.</p>",
  "starter": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: table: rows = sex, columns = class, inside the mean of Survived × 100 (1 decimal place)\nt = ___\n\n# TODO: print the table and the group with the lowest result\n",
  "solution": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\nt = (df.pivot_table(index=\"Sex\", columns=\"Pclass\", values=\"Survived\", aggfunc=\"mean\") * 100).round(1)\nprint(t)\nsex, pclass = t.stack().idxmin()\nprint(f\"Lowest: {sex}, class {pclass}\")\n",
  "stopnie": {
   "1": "import pandas as pd\n\n",
   "2": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# TODO: table: rows = sex, columns = class, inside the mean of Survived × 100 (1 decimal place)\nt = ___\n\n# TODO: print the table and the group with the lowest result\n",
   "3": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\nt = (df.pivot_table(index=___, columns=___, values=\"Survived\", aggfunc=\"mean\") * 100).round(___)\nprint(t)\nsex, pclass = t.stack().___()\nprint(f\"Lowest: {sex}, class {___}\")\n",
   "4": "import pandas as pd\n\ndf = pd.read_csv(\"titanic.csv\")\n# mean of 0/1 = share of survivors; × 100 → percent\nt = (df.pivot_table(index=\"Sex\", columns=\"___\", values=\"Survived\", aggfunc=\"___\") * 100).round(1)\nprint(t)\n# stack() turns the table into one list of (sex, class) pairs; idxmin() = the pair with the smallest value\nsex, pclass = t.stack().___()\nprint(f\"Lowest: {sex}, class {pclass}\")\n"
  },
  "wynik": "Pclass     1     2     3\nSex                     \nfemale  96.8  92.1  50.0\nmale    36.9  15.7  13.5\nLowest: male, class 3\n"
 }
});
