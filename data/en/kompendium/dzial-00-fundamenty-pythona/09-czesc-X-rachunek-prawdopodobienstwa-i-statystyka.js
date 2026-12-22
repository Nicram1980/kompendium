// EN — nakładka na data/kompendium/dzial-00-fundamenty-pythona/09-czesc-X-rachunek-prawdopodobienstwa-i-statystyka.js
// Tylko pola po angielsku; null = zostaw polskie (np. kod na przycisku). Kontrola: _dev/narzedzia/en/spojnosc.py
Object.assign(window.EN_NAKLADKI = window.EN_NAKLADKI || {}, {
 "czesc-x-rachunek-prawdopodobienstwa-i-statystyka": {
  "title": "Statistics",
  "html": "<p>Statistics lets us tell a signal (a real relationship) apart from random noise caused by sample variability.</p>"
 },
 "lex-st-przewodnik": {
  "title": "🧭 Guide: which distribution, which test?",
  "html": "<p>Not sure where to start? Answer 2–3 questions about your data — the tree will point to a distribution or a test, a scipy function and an entry with an example. For tests you also get a ready recipe: the steps, how to read the result and a conclusion sentence.</p>"
 },
 "lex-st-opis": {
  "title": "Describing a distribution"
 },
 "lex-st-dyskretne": {
  "title": "Discrete distributions"
 },
 "lex-st-ciagle": {
  "title": "Continuous distributions"
 },
 "lex-st-korelacja": {
  "title": "Correlation"
 },
 "lex-st-testy": {
  "title": "Tests of means"
 },
 "lex-st-normalnosc": {
  "title": "Normality"
 },
 "lex-st-tabele": {
  "title": "Tables and categories"
 },
 "lex-st-przedzialy": {
  "title": "A/B and confidence intervals"
 },
 "drzewko-rozklad": {
  "title": "Which distribution? — answer 2–3 questions",
  "html": "<p>Click the answers that fit the task; at the end you get the distribution, the scipy function and a link to the entry.</p>",
  "drzewo": {
   "start": {
    "q": "What do you count in the task?",
    "a": [
     [
      "the number of successes / events (0, 1, 2, …)",
      null
     ],
     [
      "a measured quantity (time, weight, height — with a decimal point)",
      null
     ]
    ]
   },
   "dysk": {
    "q": "What do the trials look like?",
    "a": [
     [
      "a fixed number of trials n, each with the same p, independent",
      null
     ],
     [
      "I draw WITHOUT replacement from a small pool (a batch, cards, lotto)",
      null
     ],
     [
      "I count the trials until the FIRST success",
      null
     ],
     [
      "events in an interval of time / space, I know only the mean",
      null
     ],
     [
      "one yes / no trial",
      null
     ]
    ]
   },
   "binom": {
    "q": "How large is n and what is p?",
    "a": [
     [
      "n small or medium — I compute exactly",
      null
     ],
     [
      "a rare event (p ≤ about 0.05, e.g. 1000 trials, p = 0.002)",
      null
     ],
     [
      "n large, p not extreme (n·p and n·(1−p) ≥ 5)",
      null
     ]
    ]
   },
   "ciag": {
    "q": "What do you know about the situation?",
    "a": [
     [
      "waiting time until an event at a constant rate",
      null
     ],
     [
      "every value in the interval equally likely",
      null
     ],
     [
      "a sum / mean of many small factors, a \"bell\"",
      null
     ],
     [
      "positive values, a long right tail (salaries, service times)",
      null
     ]
    ]
   }
  },
  "wyniki": {
   "hypergeom": [
    "hypergeometric distribution",
    null,
    null
   ],
   "geom": [
    "geometric distribution",
    null,
    null
   ],
   "poisson": [
    "Poisson distribution",
    null,
    null
   ],
   "bernoulli": [
    "Bernoulli distribution",
    null,
    null
   ],
   "binom": [
    "binomial distribution",
    null,
    null
   ],
   "poisson_przybl": [
    "Poisson as an approximation of the binomial (mu = n·p)",
    null,
    null
   ],
   "normal_przybl": [
    "normal distribution as an approximation (μ = n·p, σ = √(n·p·(1−p)), correction ±0.5)",
    null,
    null
   ],
   "expon": [
    "exponential distribution",
    null,
    null
   ],
   "uniform": [
    "uniform distribution",
    null,
    null
   ],
   "norm": [
    "normal distribution",
    null,
    null
   ],
   "lognorm": [
    "log-normal distribution (normal after log(x))",
    null,
    null
   ]
  }
 },
 "drzewko-test": {
  "title": "Which test? — and how to do it step by step",
  "html": "<p>Answer 2–3 questions. At the end you get a <b>recipe</b>: in plain words, the steps (each one line), how to read the result and a ready conclusion sentence. The formulas \"under the hood\" — behind the 🔍 link at a step.</p>",
  "drzewo": {
   "start": {
    "q": "What do you compare?",
    "a": [
     [
      "the mean of one group with a value (a norm, a claim)",
      null
     ],
     [
      "the means of two groups",
      null
     ],
     [
      "the means of three or more groups",
      null
     ],
     [
      "percentages / counts in categories (a table)",
      null
     ],
     [
      "the relationship of two numeric variables",
      null
     ],
     [
      "whether the data are normal",
      null
     ]
    ]
   },
   "jedna": {
    "q": "Do you know σ of the whole population?",
    "a": [
     [
      "yes (rare — given in the task)",
      null
     ],
     [
      "no, I compute the standard deviation from the sample",
      null
     ]
    ]
   },
   "dwie": {
    "q": "What are the groups like?",
    "a": [
     [
      "independent (different people / different factories)",
      null
     ],
     [
      "the same objects twice (before / after)",
      null
     ]
    ]
   },
   "dwie_n": {
    "q": "What are the data like?",
    "a": [
     [
      "roughly normal or large groups (≥ 30)",
      null
     ],
     [
      "small groups, strongly skewed / with outliers",
      null
     ],
     [
      "I do not want to assume a normal distribution",
      null
     ]
    ]
   },
   "kat": {
    "q": "What does the question look like?",
    "a": [
     [
      "are two categorical variables related (a k × m table)",
      null
     ],
     [
      "two percentages (conversion A vs B)",
      null
     ],
     [
      "does the distribution fit the expected one (e.g. a fair die)",
      null
     ]
    ]
   },
   "zw": {
    "q": "What kind of relationship?",
    "a": [
     [
      "linear, without large outliers",
      null
     ],
     [
      "monotonic / outliers / ordinal data",
      null
     ]
    ]
   },
   "norm": {
    "q": "How many observations do you have?",
    "a": [
     [
      "few / medium (up to a few thousand)",
      null
     ],
     [
      "many (hundreds and more)",
      null
     ],
     [
      "I want to see WHERE they deviate",
      null
     ]
    ]
   }
  },
  "wyniki": {
   "anova": [
    "ANOVA",
    null,
    null
   ],
   "z1": [
    "z test (σ known)",
    null,
    null
   ],
   "t1": [
    "one-sample t test",
    null,
    null
   ],
   "tpar": [
    "paired t test (dependent)",
    null,
    null
   ],
   "welch": [
    "Welch t test",
    null,
    null
   ],
   "mann": [
    "Mann-Whitney test (non-parametric)",
    null,
    null
   ],
   "perm": [
    "permutation test",
    null,
    null
   ],
   "chi2": [
    "chi-square test of independence",
    null,
    null
   ],
   "zprop": [
    "z-test for two proportions",
    null,
    "z = difference / se"
   ],
   "chi2gof": [
    "chi-square goodness-of-fit test (df = k − 1 − number of estimated parameters)",
    null,
    null
   ],
   "pearson": [
    "Pearson correlation",
    null,
    null
   ],
   "spearman": [
    "Spearman correlation",
    null,
    null
   ],
   "shapiro": [
    "Shapiro-Wilk test",
    null,
    null
   ],
   "jb": [
    "Jarque-Bera test",
    null,
    null
   ],
   "qq": [
    "Q-Q plot",
    null,
    null
   ]
  },
  "przepisy": {
   "dwie": {
    "tytul": "Do two groups differ in their mean?",
    "po_ludzku": "You see a difference of means (e.g. the survivors were 2 years younger on average). The question: is it blind luck, or something that really mattered? And if it is not chance — is it a large or a small difference?",
    "kroki": [
     [
      "What I see: the means of both groups",
      null,
      null
     ],
     [
      "Is it chance? — Welch t test (always equal_var=False, no F test)",
      null,
      null
     ],
     [
      "(or / additionally) the same without formulas: shuffling the labels",
      null,
      null
     ],
     [
      "(small groups, strongly skewed) — Mann-Whitney instead of t",
      null,
      null
     ],
     [
      "How large? — Cohen's d",
      null,
      null
     ]
    ],
    "scenariusze": [
     [
      "p < 0.05 and |d| ≥ 0.8",
      "the difference is statistically significant and large",
      "the main conclusion of the analysis; an important feature for the model"
     ],
     [
      "p < 0.05 and |d| < 0.8",
      "the difference is significant, but small or medium",
      "you write that it works, but it is not key"
     ],
     [
      "p ≥ 0.05",
      "no difference visible above the noise",
      "you do not announce a difference; with small groups — too little data"
     ]
    ],
    "wniosek": "Group [A] had on average [x̄₁], and group [B] [x̄₂] (difference [Δ]). Welch t test: p = [p] → the difference [is / is not] statistically significant. Cohen's d = [d] → a [small / medium / large] effect."
   },
   "para": {
    "tytul": "Did something change in the same people (before / after)?",
    "po_ludzku": "The same people measured twice (weight before and after a diet, shop sales before and after a promotion). What counts is the change in EACH one separately, not two independent groups.",
    "kroki": [
     [
      "The change in each one",
      null,
      null
     ],
     [
      "The mean change",
      null,
      null
     ],
     [
      "Is the change not chance? — paired t test",
      null,
      null
     ]
    ],
    "scenariusze": [
     [
      "p < 0.05",
      "a statistically significant change",
      "give the mean change and its direction"
     ],
     [
      "p ≥ 0.05",
      "the change is within the noise",
      "no evidence of an effect"
     ]
    ],
    "wniosek": "On average [quantity] changed by [Δ] (from [before] to [after]). Paired t test: p = [p] → the change [is / is not] significant."
   },
   "jedna": {
    "tytul": "Does the mean differ from a given value (a norm, a claim)?",
    "po_ludzku": "The producer promises 500 g in a pack, you weighed 10 packs. Is a mean of 497 g chance, or are the packs too light?",
    "kroki": [
     [
      "What I see",
      null,
      null
     ],
     [
      "Is it chance? — one-sample t test",
      null,
      null
     ],
     [
      "Where is the mean really? — confidence interval",
      null,
      null
     ]
    ],
    "scenariusze": [
     [
      "p < 0.05 (the norm OUTSIDE the interval)",
      "the mean differs from the norm",
      "a complaint / a process correction"
     ],
     [
      "p ≥ 0.05 (the norm IN the interval)",
      "no evidence of a difference",
      "with a small n — collect more measurements"
     ]
    ],
    "wniosek": "The mean of [n] measurements = [x̄] (95% interval: [from]–[to]). t test: p = [p] → the mean [differs / does not differ] significantly from [norm]."
   },
   "wiele": {
    "tytul": "Do three or more groups differ in their mean?",
    "po_ludzku": "Sales in the morning, at noon and in the evening. Instead of comparing in pairs (each comparison is another chance of a false alarm), one question: does ANY group stand out?",
    "kroki": [
     [
      "What I see: the group means",
      null,
      null
     ],
     [
      "Does any stand out? — ANOVA",
      null,
      null
     ],
     [
      "Which one? — pairwise comparisons with a correction",
      null,
      null
     ]
    ],
    "scenariusze": [
     [
      "p < 0.05",
      "at least one group differs",
      "check in pairs (Tukey / Bonferroni) which one"
     ],
     [
      "p ≥ 0.05",
      "the groups do not differ above the noise",
      "stop — do not hunt for pairs by force"
     ]
    ],
    "wniosek": "Group means: [list]. ANOVA: p = [p] → [at least one group differs / no significant differences]. Pairwise comparisons: [which pairs]."
   },
   "zwiazek": {
    "tytul": "Are two numbers related to each other?",
    "po_ludzku": "More advertising — more sales? More hours of study — a better grade? We ask whether they grow together, how strongly, and whether it is not chance. (We do not ask what the cause is!)",
    "kroki": [
     [
      "First look at the plot",
      null,
      null
     ],
     [
      "How strong and is it not noise? — Pearson (a straight line)",
      null,
      null
     ],
     [
      "When curved or with outliers — Spearman",
      null,
      null
     ]
    ],
    "scenariusze": [
     [
      "|r| ≥ 0.7 and p < 0.05",
      "a strong relationship",
      "check the plot (is it not one outlier); a candidate feature for the model"
     ],
     [
      "0.3 ≤ |r| < 0.7",
      "moderate",
      "worth taking into account"
     ],
     [
      "|r| < 0.3 or p ≥ 0.05",
      "weak / no evidence",
      "do not build decisions on it"
     ]
    ],
    "wniosek": "Between [x] and [y] there is a [weak / moderate / strong] [positive / negative] relationship (r = [r], p = [p]). It is a relationship, not proof of a cause."
   },
   "kategorie": {
    "tytul": "Are two categories related (a table)?",
    "po_ludzku": "Is gender related to the choice of product? Is the region related to complaints? You have two \"text\" columns and want to know whether they go together.",
    "kroki": [
     [
      "A table of counts",
      null,
      null
     ],
     [
      "Row percentages (what I see)",
      null,
      null
     ],
     [
      "Is it not chance? — chi-square",
      null,
      null
     ],
     [
      "How strong is the relationship? — Cramér's V",
      null,
      null
     ]
    ],
    "scenariusze": [
     [
      "p < 0.05 and V ≥ 0.3",
      "a clear relationship",
      "describe which categories stand out (percentages)"
     ],
     [
      "p < 0.05 and V < 0.1",
      "the relationship exists, but is negligible",
      "usually of no practical importance"
     ],
     [
      "p ≥ 0.05",
      "no evidence of a relationship",
      null
     ]
    ],
    "wniosek": "The percentage of [event] is [x%] in group [A] and [y%] in group [B]. Chi-square test: p = [p], Cramér's V = [V] → the relationship is [significant / not significant], [weak / moderate / strong]."
   },
   "ab": {
    "tytul": "A/B test: which version has the better conversion?",
    "po_ludzku": "Two versions of a page, you count visits and purchases. Version B has 12% purchases, A — 10%. Is it the better version or blind luck?",
    "kroki": [
     [
      "Conversions",
      null,
      null
     ],
     [
      "Is the difference not chance? — z-test of proportions",
      null,
      null
     ],
     [
      "(simpler) the chance that B is better — Bayes",
      null,
      null
     ],
     [
      "How much data is needed? (before the test)",
      "see: power analysis",
      null
     ]
    ],
    "scenariusze": [
     [
      "p < 0.05 (or P(B better) > 95%)",
      "B is better (significant difference)",
      "you roll out B"
     ],
     [
      "p ≥ 0.05",
      "no difference visible above the noise",
      "do not roll out B; if there were fewer visits than planned, collect only up to the planned number and compute p then"
     ]
    ],
    "wniosek": "Conversion A = [pA], B = [pB]. z-test: p = [p] → the difference is [significant / not significant]. [We roll out B / We do not — no evidence of a difference]."
   },
   "normalnosc": {
    "tytul": "Are the data normal (a bell shape)?",
    "po_ludzku": "Many methods assume a bell. Before you use them, you check: are the data not strongly skewed and do they not have too many extremes.",
    "kroki": [
     [
      "Look: a histogram",
      null,
      null
     ],
     [
      "How much do they deviate? — skewness and kurtosis",
      null,
      null
     ],
     [
      "A test: little data — Shapiro, a lot — Jarque-Bera",
      null,
      null
     ]
    ],
    "scenariusze": [
     [
      "p ≥ 0.05",
      "no grounds to reject normality",
      "\"bell\" methods (t test) are OK"
     ],
     [
      "p < 0.05, but |S| < 0.5 and |K| < 1",
      "a small deviation (often because of a large sample)",
      "you can usually keep using the t test"
     ],
     [
      "p < 0.05 and S or K large",
      "the data are not a bell",
      "median, log(x), Mann-Whitney / permutation, bootstrap"
     ]
    ],
    "wniosek": "The distribution of [variable] is [almost symmetric / right-skewed] (S = [S], K = [K]); [Shapiro / JB] test: p = [p] → normality [can / should not] be assumed."
   }
  }
 },
 "lex-st-k-opis": {
  "title": "The shape of the data",
  "intro": "<p>Are the data symmetric, or do they have a long tail, and how often do extremes occur. The mean, median, standard deviation and percentiles — in NumPy and pandas.</p>"
 },
 "metoda-st-skew": {
  "_nazwy": {
   "czasy": "times",
   "zwykłych": "normal",
   "dni": "days",
   "z": "with",
   "korkiem": "traffic",
   "każdy": "each",
   "po": "of",
   "minut": "minutes",
   "średnia": "mean",
   "mediana": "median",
   "skośność": "skewness"
  },
  "nazwa": "stats.skew(data)",
  "regula": "stats.skew tells you whether the data are symmetric or a long tail pulls them to one side: 0 — symmetry, plus — a tail to the right (a few very large values), minus — a tail to the left.",
  "sens": "<p>How to read it: |skewness| &lt; 0.5 — almost symmetric; 0.5–1 — a moderate tail; &gt; 1 — a strong tail. With a strong tail give the median next to the mean (or instead of it).</p>",
  "opis": "<code>bias=False</code> — a correction for a small sample (this is how pandas <code>.skew()</code> computes; the default is <code>bias=True</code>, so the results differ a little); <code>nan_policy=\"omit\"</code> — skips missing values.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "the mean — pulled up by 13"
    ],
    [
     null,
     null,
     "how far each number is from the mean"
    ],
    [
     null,
     null,
     "the cube keeps the sign: the big plus from 13 outweighs the small minuses"
    ],
    [
     null,
     null,
     "we divide by σ³ so the result has no units"
    ]
   ],
   "wniosek": "S > 1: one large value pulls the tail to the right — a strong positive skew."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "commute time on a day with a traffic jam (min)"
    },
    {
     "etykieta": "how many days with a traffic jam"
    }
   ],
   "dane": "_l, _g = np.histogram(czasy, bins=np.arange(0, 66, 3))\n_sr, _me, _s = float(czasy.mean()), float(np.median(czasy)), float(stats.skew(czasy))\n_oc = \"almost symmetric — the mean and the median say the same\" if abs(_s) < 0.5 else (\"a moderate tail — give the median too\" if abs(_s) < 1 else \"a strong tail to the right — the median, not the mean, describes a typical day\")\n_rys = {\"l\": _l.tolist(), \"g\": _g.tolist(), \"linie\": [{\"x\": _sr, \"etykieta\": f\"mean {_sr:.1f}\", \"kolor\": \"#a8442f\"}, {\"x\": _me, \"etykieta\": f\"median {_me:.1f}\", \"kolor\": \"#4f7a5c\", \"kreski\": True}],\n        \"opis\": f\"<p>Skewness = <b>{_s:.2f}</b> → {_oc}.</p><p>The mean moved away from the median by <b>{_sr - _me:.1f} min</b>. The median barely moves, because it looks only at the middle day; the mean feels every minute of the jam. Move the jam days to 0 — the data become symmetric and both lines meet.</p>\"}",
   "pulapki": [
    {
     "etykieta": "no traffic jams",
     "uwaga": "Only normal days: skewness 0.00, mean = median = 6.5 min. Symmetric data — both measures say the same."
    },
    {
     "etykieta": "one 60-min jam",
     "uwaga": "One 60-min day is enough: skewness 2.65, mean 11.8 min with a median of 6.8. One extreme point pulls the mean — the median describes a \"typical day\"."
    },
    {
     "etykieta": "4 jams of 60 min",
     "uwaga": "A paradox: there are more jams, yet the skewness DROPS to 0.83 (from 2.65 with one). 4 days out of 13 are no longer a \"rare tail\", but a second group. Skewness does not measure \"how bad it is\", only asymmetry — look at the histogram too."
    }
   ]
  },
  "dalej": [
   [
    null,
    "kurtosis"
   ],
   null,
   null
  ]
 },
 "metoda-st-kurtosis": {
  "_nazwy": {
   "dane": "data",
   "kurtoza": "kurtosis"
  },
  "nazwa": "stats.kurtosis(data)",
  "regula": "stats.kurtosis tells you whether extreme values occur more often than in the \"bell\" (the normal distribution): plus — heavy tails (more surprises), minus — thin tails (flat data, no extremes), about 0 — like the bell.",
  "opis": "<code>fisher=True</code> (default) — bell = 0, i.e. excess kurtosis; <code>fisher=False</code> — bell = 3; <code>bias=False</code> — a correction for a small sample (like pandas <code>.kurt()</code>).",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "deviations from the mean"
    ],
    [
     null,
     null,
     "the fourth power HUGELY boosts a large deviation (13)"
    ],
    [
     null,
     null,
     "comparison with the bell (for the bell it comes out 0)"
    ]
   ],
   "wniosek": "K ≈ 5 — one extreme value with the rest \"squeezed\" = very heavy tails. (With only 5 numbers K almost always comes out close to 0 — kurtosis needs a lot of data.)"
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "bell (200 numbers)"
      ],
      [
       "bell + 2 extremes"
      ],
      [
       "flat (uniform)"
      ]
     ]
    },
    null
   ],
   "dane": "_l, _g = np.histogram(dane, bins=24)\n_k = float(stats.kurtosis(dane, fisher={FI})); _z = _k - (0 if {FI} else 3)\n_oc = \"heavy tails — extreme values more often than in the bell\" if _z > 0.5 else (\"thin tails — extremes rarer than in the bell (a flat shape)\" if _z < -0.5 else \"like in the normal distribution\")\n_rys = {\"l\": _l.tolist(), \"g\": _g.tolist(), \"opis\": f\"<p>Kurtosis = <b>{_k:.2f}</b>\" + (\" (fisher=True mode: bell = 0)\" if {FI} else \" (fisher=False mode: bell = 3)\") + f\" → {_oc}.</p><p>Kurtosis looks at the TAILS: how many values are very far from the mean. Switch the data and compare the shapes.</p>\"}",
   "pulapki": [
    {
     "etykieta": "fisher=False",
     "uwaga": "The same bell, yet the result is 2.6 instead of −0.4. <code>fisher=False</code> is the \"plain\" kurtosis, in which the bell has 3; by default scipy and pandas subtract 3 (excess kurtosis). When comparing numbers from different sources, check which version they give."
    },
    {
     "etykieta": "2 extreme points",
     "uwaga": "200 numbers from the bell + 2 values of 8: kurtosis jumps to 14.3. Two points out of 200 (1%) are enough — kurtosis is very sensitive to single extremes, so always look at the histogram."
    },
    {
     "etykieta": "flat data",
     "uwaga": "Numbers spread evenly from −3 to 3 (uniform): kurtosis −1.2 — negative, because there are no tails at all."
    }
   ]
  },
  "dalej": [
   [
    null,
    "skewness"
   ],
   null,
   [
    null,
    "heavy tails"
   ],
   null
  ]
 },
 "metoda-st-zscore": {
  "_nazwy": {
   "czasy": "times",
   "dni": "days",
   "dojazdu": "of_commute",
   "ostatni": "last",
   "dzień": "day",
   "ostatniego": "of_last",
   "dnia": "day",
   "największe": "largest",
   "możliwe": "possible",
   "przy": "with",
   "liczbach": "numbers"
  },
  "regula": "stats.zscore turns each number into \"how many standard deviations from the mean\": 0 — exactly the mean, 2 — clearly above, −2 — clearly below.",
  "sens": "<p>Thanks to this, different units (minutes, money) can be compared on one scale.</p><p>A typical rule: |z| &gt; 3 — a suspicious (outlier) value. Note: <code>stats.zscore</code> divides by the standard deviation with <code>ddof=0</code>, and pandas <code>.std()</code> — with <code>ddof=1</code>, so a manual <code>(x − x.mean()) / x.std()</code> in pandas gives slightly different numbers.</p>",
  "opis": "<code>ddof=0</code> — dividing by n (default); <code>ddof=1</code> — by n − 1 (like pandas); <code>axis=0</code> — separately for each column of a 2D array; <code>nan_policy=\"omit\"</code> — skips missing values.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "the centre"
    ],
    [
     null,
     null,
     "the typical deviation (ddof=0, as in stats.zscore)"
    ],
    [
     null,
     null,
     "how many \"sigmas\" each number is from the centre"
    ]
   ],
   "wniosek": "90 is about 1.4 σ above the mean, 50 — the same below; 70 = 0 (exactly the mean)."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "time on an unusual day (min)"
    },
    {
     "etykieta": "how many days in the data",
     "opcje": [
      [
       "5 days"
      ],
      null,
      null,
      null
     ]
    }
   ],
   "dane": "_m, _s = float(czasy.mean()), float(czasy.std())\n_zo = float(z[-1]); _lim = float(np.sqrt({N} - 1))\n_rys = {\"min\": 0, \"max\": 120, \"przedzial\": [_m - 3 * _s, _m + 3 * _s], \"punkty\": [{\"x\": float(v), \"et\": \"\", \"kolor\": \"#4a7a96\"} for v in czasy[:-1]] + [{\"x\": float({OUT}), \"et\": f\"z = {_zo:.1f}\", \"kolor\": \"#a8442f\"}, {\"x\": _m, \"et\": \"mean\", \"kolor\": \"#8a6d2f\"}],\n        \"opis\": f\"<p>The golden band = mean ± 3σ, i.e. the zone |z| &lt; 3. The unusual day ({OUT} min) has z = <b>{_zo:.2f}</b> → \" + (\"<b>outside the band</b>: the |z| &gt; 3 rule will catch it.\" if abs(_zo) > 3 else \"<b>inside the band</b>: the |z| &gt; 3 rule will NOT catch it.\") + \"</p>\" + (f\"<p>⚠ With {N} numbers z cannot exceed {_lim:.2f} — even an absurd time will not give z &gt; 3. The outlier itself inflates σ (here σ = {_s:.1f} min).</p>\" if _lim <= 3 else f\"<p>With {N} numbers z can reach {_lim:.1f}. The more the last day stands out, the wider the band (σ grows) — that is why the IQR rule is better for small data.</p>\")}",
   "pulapki": [
    {
     "etykieta": "5 days, an absurd jam",
     "uwaga": "With 5 numbers z cannot exceed 2.00 (the formula √(n−1), because zscore uses the ddof=0 deviation). A 110-min day has z = 1.97 — almost the maximum, and the |z| &gt; 3 rule will not catch it anyway. The extreme value itself inflates the standard deviation. With small data use the IQR rule."
    },
    {
     "etykieta": "100 days, a 60-min jam",
     "uwaga": "With 100 days the same kind of jam has z = 5.73 — the |z| &gt; 3 rule works, because one value no longer inflates the standard deviation so much."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "IQR rule"
   ],
   [
    null,
    "skewness"
   ],
   [
    null,
    "robust z-score (median and MAD)"
   ],
   [
    null,
    "outliers — an overview"
   ]
  ]
 },
 "metoda-st-sem": {
  "_nazwy": {
   "osób": "people",
   "rozrzut": "spread",
   "ludzi": "of_people",
   "wzrost": "height",
   "od": "low",
   "do": "high",
   "odchylenie": "std_dev",
   "ludzie": "people",
   "średnia": "mean",
   "przedział": "interval",
   "średniej": "of_mean"
  },
  "regula": "stats.sem (the standard error of the mean) tells you by how much the sample mean can typically be wrong compared with the true mean.",
  "sens": "<p>The standard deviation describes the spread of PEOPLE, SEM — the uncertainty of the MEAN; the more data, the smaller the SEM.</p><p>The formula under the hood: SEM = standard deviation / √n (with <code>ddof=1</code>). 4 times more data → SEM 2 times smaller. SEM is the \"building block\" of confidence intervals and t tests.</p><p>How many measurements to collect so that the mean has an error of at most ±ε (at 95%): n = (1.96 · σ / ε)² rounded up. With a spread σ = 10: ±2 → 97 measurements, ±1 → 385 — twice as precise costs four times more data. You take σ from a pilot study or earlier data. When the result is to be given for subgroups, each one needs its own n.</p>",
  "opis": "<code>ddof=1</code> — default (the sample standard deviation); <code>axis</code> — the direction for a 2D array; <code>nan_policy=\"omit\"</code> — skips missing values.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "the spread of SINGLE people (about 5 years)"
    ],
    [
     null,
     null,
     "how many people"
    ],
    [
     null,
     null,
     "how much the MEAN of 5 people \"floats\" — less than a single person"
    ]
   ],
   "wniosek": "The mean of 5 people is typically wrong by about ±2.2 years; with 20 people it would be about ±1.1."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "how many people measured",
     "opcje": [
      [
       "5 people"
      ],
      null,
      null,
      null,
      null
     ]
    },
    {
     "etykieta": "spread of people's height (cm)"
    }
   ],
   "dane": "_rys = {\"min\": 160, \"max\": 184, \"przedzial\": [max(160.0, float(od)), min(184.0, float(do))], \"punkty\": [{\"x\": float(wzrost.mean()), \"et\": \"sample mean\", \"kolor\": \"#a8442f\"}, {\"x\": 172.0, \"et\": \"true 172\", \"kolor\": \"#4f7a5c\"}],\n        \"opis\": f\"<p>The band = the 95% interval for the mean, width <b>{float(do - od):.1f} cm</b>. SEM = {float(sem):.2f} cm with a standard deviation of people of {float(wzrost.std(ddof=1)):.1f} cm.</p><p>Each step of the switch is <b>4 times more people</b> — the band narrows by roughly a half (√4 = 2). A larger spread of people → a wider band with the same number of people.</p>\"}",
   "pulapki": [
    {
     "etykieta": "only 5 people",
     "uwaga": "5 people: SEM 1.62 cm, the interval of the mean is 9 cm wide (165.4 … 174.4). With such a small sample the mean can be far from the truth."
    },
    {
     "etykieta": "1280 people",
     "uwaga": "1280 people: the standard deviation of people is still about 7.6 cm (people did not become more alike!), but the SEM dropped to 0.21 cm. More data reduce the uncertainty of the MEAN, not the spread of people — do not confuse std with SEM in a report."
    }
   ]
  },
  "dalej": [
   [
    null,
    "confidence interval"
   ],
   null,
   null,
   [
    null,
    "sample size in an A/B test"
   ]
  ]
 },
 "metoda-pojecia-podstawowe-statystyki-5": {
  "_nazwy": {
   "czasy": "times",
   "krawedzie": "edges",
   "słupków": "bars",
   "szerokość": "width"
  },
  "nazwa": "np.histogram_bin_edges(data, bins=\"fd\")",
  "regula": "np.histogram_bin_edges computes the bin edges of a histogram from the data itself — instead of guessing \"bins=10\".",
  "sens": "The \"fd\" (Freedman-Diaconis) rule matches the bin width to the spread of the middle of the data and to the number of observations.",
  "opis": "<code>bins=\"fd\"</code> / <code>\"sturges\"</code> / <code>\"auto\"</code> / a number — the selection method; <code>range=(from, to)</code> — the range (values outside are skipped). The same strings work in <code>plt.hist(data, bins=\"fd\")</code>.",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "outlier",
     "opcje": [
      [
       "none"
      ],
      [
       "300 min"
      ]
     ]
    }
   ],
   "dane": "_l, _g = np.histogram(czasy, bins=krawedzie)\n_n = len(_l)\n_rys = {\"l\": _l.tolist(), \"g\": _g.tolist(), \"opis\": f\"<p>{_n} bins of {krawedzie[1] - krawedzie[0]:.2f} min. \" + (\"The <b>fd</b> rule computes the width from the interquartile range (IQR) — robust to outliers, but the range still reaches the farthest value.\" if {B} == \"fd\" else \"The <b>sturges</b> rule looks only at the amount of data (log₂ n + 1), not at its shape.\" if {B} == \"sturges\" else \"<b>auto</b> = the larger number of bins from fd and sturges.\" if {B} == \"auto\" else \"A fixed number of bins — the width follows from the range of the data.\") + \"</p>\" + (\"<p>One time of 300 min stretched the range: most bins are empty, and all normal days crowded into the first few.</p>\" if {OUT} else \"\")}",
   "pulapki": [
    {
     "etykieta": "one outlier of 300 min",
     "uwaga": "With one time of 300 min the fd rule makes 172 bins, almost all empty. The width is chosen well, but the range reaches the outlier — trim the tail (e.g. to the 99th percentile) or give <code>range=</code>."
    },
    {
     "etykieta": "bins=\"sturges\"",
     "uwaga": "Sturges gives 9 bins regardless of the shape of the data (it computes only log₂ 201 + 1). For large or skewed data that is too few — the details of the shape blur together."
    },
    {
     "etykieta": "outlier + sturges",
     "uwaga": "Sturges and an outlier: still 9 bins, but each one about 30 min wide — all normal days in 1–2 bins. The histogram no longer shows the shape."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "ECDF — no bins to choose"
   ]
  ]
 },
 "metoda-st-ecdf": {
  "_nazwy": {
   "czas": "days",
   "udzial": "share",
   "dni": "days",
   "dostawy": "of_delivery",
   "ułamek": "share",
   "zamówień": "of_orders"
  },
  "nazwa": "stats.ecdf(data) — the empirical distribution function",
  "regula": "stats.ecdf(data) builds the empirical cumulative distribution function: for each value x it says what FRACTION of the observations is ≤ x.",
  "sens": "<p>It answers questions like \"what percentage of orders arrived in 3 days or faster?\" directly from the data, without assuming a distribution. On the X axis the values (sorted), on the Y axis from 0 to 1: each observation raises the step by 1/n. You read it both ways: from X to Y (\"what percent ≤ 3 days\") and from Y to X (\"in how many days 90% of orders arrive\" — that is a percentile).</p><p>Unlike a histogram, you do not have to choose bins. Two ECDFs on one plot (two groups) are compared by the Kolmogorov–Smirnov test — its result is the largest vertical distance between the steps. Without scipy: <code>np.mean(dane &lt;= x)</code> or <code>np.arange(1, n + 1) / n</code> for sorted data; a ready plot in seaborn: <code>sns.ecdfplot(data, x)</code>.</p>",
  "opis": "<p><code>e = stats.ecdf(dane)</code>; <code>e.cdf.quantiles</code> — the sorted unique values; <code>e.cdf.probabilities</code> — the fraction ≤ each of them; <code>e.cdf.evaluate(x)</code> — the ECDF at any point; <code>e.cdf.plot(ax)</code> — the steps on a plot.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "x (days)"
    },
    {
     "etykieta": "I compute"
    },
    {
     "etykieta": "steps"
    }
   ],
   "dane": "_u = float(udzial); _ok = float(np.mean(czas <= X))\n_o = f'{_u:.0%} of orders arrived in {X} days or faster (out of 5 orders: {int(round(_u * 5))}).'\nif _u != _ok: _o = f'<span class=\"zle\">{_u:.0%} instead of {_ok:.0%}</span> — the &lt; sign skipped the orders with exactly {X} days.'\nif X < czas.min(): _o += ' x smaller than the shortest time → 0.'\nif X >= czas.max(): _o += ' x from the longest time upwards → 1 (all).'\nif '{W}' == 'pre': _o += ' <span class=\"zle\">Steps where=\"pre\"</span> — the plot rises before the value (20% before day 1).'\n_rys = {'opis': _o, 'porownaj': {'fraction ≤ x': round(_u, 2)}}",
   "pulapki": [
    {
     "etykieta": "< instead of ≤",
     "uwaga": "The question \"in 4 days or faster\" is ≤ 4. The &lt; sign skips orders with exactly 4 days: 60% instead of 80%. The ECDF always counts ≤."
    },
    {
     "etykieta": "steps where=\"pre\"",
     "uwaga": "With <code>where=\"pre\"</code> the step jumps BEFORE the value — the plot shows that 20% of orders arrived before day 1, and there were none. For a distribution function: <code>where=\"post\"</code>."
    },
    {
     "etykieta": "x outside the data",
     "uwaga": "For x smaller than the shortest time ECDF = 0, and for x larger than the longest = 1. It says nothing about what is outside the range of the data."
    }
   ]
  },
  "dalej": [
   [
    null,
    "stats.norm.cdf — the theoretical distribution function"
   ],
   [
    null,
    "K-S test (compares two distribution functions)"
   ],
   [
    null,
    "np.percentile — the reverse question"
   ],
   [
    null,
    "ax.step — drawing steps"
   ],
   [
    null,
    "density and distribution function"
   ]
  ]
 },
 "lex-st-k-dyskretne": {
  "title": "Counts",
  "intro": "<p>How many successes, how many events: the result is an integer.</p>"
 },
 "metoda-27-rozklady-zmiennych-dyskretnych-1": {
  "_nazwy": {
   "wynik": "result"
  },
  "regula": "stats.binom computes chances in the situation \"n trials, each succeeds with the same probability p\": pmf(k) — exactly k successes, cdf(k) — at most k, sf(k) — more than k.",
  "sens": "<p>How you know it is binomial: there is a fixed number of trials n (\"in 5 throws\", \"out of 20 customers\"), each with the same chance p, and the question is \"how many successes?\". Other words in the task → a different distribution:</p><ul><li>\"until the first success / on which attempt\" → <code>stats.geom</code>;</li><li>\"on average λ per hour / per page\" (no fixed number of trials) → <code>stats.poisson</code>;</li><li>\"from a batch / from an urn, without replacement\" → <code>stats.hypergeom</code>.</li></ul><p>A wrong choice is a wrong answer despite correct arithmetic. For basketball throws (p = 0.5) \"three\" has a chance of 0.31 in binom(5), 0.13 in geom and 0.18 in Poisson with a mean of 2.</p><p>Many trials and p not near the edge (n·p and n·(1−p) at least about 10) → you can compute with the bell N(n·p, √(n·p·(1−p))) with a ±0.5 correction. When p is very small (a rare event) → with Poisson with mu = n·p.</p><p>The number of successes is an integer, so the chance sits only at the points 0, 1, 2…: <code>pmf(2.5)</code> = 0, and <code>cdf(2.5)</code> = <code>cdf(2)</code> — the distribution function is a staircase.</p>",
  "opis": "<code>n</code> — the number of trials; <code>p</code> — the chance of success in one trial; <code>k</code> — the number of successes; <code>.mean(n, p)</code> = n·p; <code>.rvs(n, p, size=…)</code> — drawing.",
  "inne_kody": [
   {
    "opis": "another example — adds: k="
   }
  ],
  "na5": {
   "kroki": [
    [
     null,
     null,
     "how many arrangements give 2 heads: HHT, HTH, THH"
    ],
    [
     null,
     null,
     "the chance of one arrangement (2 heads and 1 tail)"
    ],
    [
     null,
     null,
     "in total"
    ],
    [
     null,
     null,
     "the same from the library"
    ]
   ],
   "wniosek": "3 of the 8 possible outcomes are \"exactly 2 heads\" → 0.375."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "n (trials)"
    },
    {
     "etykieta": "p (success)"
    },
    {
     "etykieta": "function",
     "opcje": [
      [
       "pmf — exactly 3"
      ],
      [
       "cdf — at most 3"
      ],
      [
       "sf — more than 3"
      ]
     ]
    }
   ],
   "dane": "_ile = {\"pmf\": k == 3, \"cdf\": k <= 3, \"sf\": k > 3}[\"{F}\"]\n_rys = {\"slupki\": [[str(i), round(float(p) * 100, 1), \"#c9a15a\" if z else \"#4a7a96\"] for i, p, z in zip(k, P, _ile)],\n        \"opis\": f\"<p>A bar = the chance (%) of exactly k successes in {N} trials (p = {PR}). Golden bars = what <code>{'{F}'}(3)</code> computed: \" + {\"pmf\": \"EXACTLY 3.\", \"cdf\": \"3 or fewer (0, 1, 2, 3).\", \"sf\": \"MORE than 3 (4, 5, …) — without the 3 itself!\"}[\"{F}\"] + f\" In total {float(stats.binom.{F}(3, n={N}, p={PR})):.1%}.</p><p>The peak is around n·p = {{N} * {PR}:.1f}.</p>\"}",
   "pulapki": [
    {
     "etykieta": "\"at least 3\" with sf(3)",
     "uwaga": "<code>sf(3)</code> is MORE than 3, i.e. 4 and more — the 3 is not included (here 12.1% instead of 32.2%). \"At least 3\" = <code>sf(2)</code> or <code>1 − cdf(2)</code>."
    },
    {
     "etykieta": "\"at most 3\" = cdf",
     "uwaga": "<code>cdf(3)</code> sums 0, 1, 2 and 3 successes: 87.9%. Exactly 3 is only 20.1% — do not confuse pmf with cdf."
    },
    {
     "etykieta": "p = 0.95",
     "uwaga": "With p = 0.95 and 30 trials the peak is at 29, and the chance of exactly 3 successes is practically 0. The bars are crowded at the right end (a tail to the left)."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "without replacement"
   ],
   [
    null,
    "which distribution?"
   ],
   [
    null,
    "bell + ±0.5 correction"
   ]
  ]
 },
 "metoda-27-rozklady-zmiennych-dyskretnych-2": {
  "_nazwy": {
   "wzięte": "taken",
   "dwumianowego": "binomial",
   "jako": "via",
   "zwykłe": "plain",
   "zliczenia": "counts",
   "bez": "no",
   "prób": "trials",
   "dokładnie": "exact"
  },
  "regula": "stats.poisson computes the chance that exactly k events happen in a fixed time (an hour, a day) when there are mu of them on average — requests, customers, failures arriving randomly and independently.",
  "sens": "<p>How you know it is Poisson: the task says \"on average λ per hour / per page / per km\", and there is no fixed number of trials. There can be any number of events (the binomial cannot give more than n). Requests, failures, customers, typos per page.</p><p>A rare event in many trials (p at most about 0.05: defects, failures, ad clicks) is also computed with Poisson — with one number mu = n·p instead of two. Example: 300 blocks with 1% cracks → mu = 3, P(exactly 2) = 0.224 in both distributions. With a larger p the shortcut fails (the \"p = 0.5\" pitfall).</p><p>A quick test whether Poisson fits: mean ≈ variance of the number of events (the ratio variance / mean close to 1). When the variance is much larger — the events come in waves or there are different groups in the data (day and night), and Poisson underestimates the risk.</p>",
  "opis": "<code>mu</code> — the mean number of events in the interval (λ); <code>pmf(k)</code> — exactly k; <code>cdf(k)</code> — at most k; <code>sf(k)</code> — more than k.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "the chance of zero requests"
    ],
    [
     null,
     null,
     "exactly one"
    ],
    [
     null,
     null,
     "exactly two (formula: μᵏ · e^−μ / k!)"
    ],
    [
     null,
     null,
     "the same from the library"
    ]
   ],
   "wniosek": "0, 1 and 2 requests: about 14%, 27%, 27% — most often 1 or 2."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "mu (on average per hour)"
    },
    {
     "opcje": [
      [
       "sf(6) — 7 and more"
      ],
      [
       "sf(7) — 8 and more"
      ]
     ]
    },
    {
     "etykieta": "mu from the binomial (n·p)",
     "opcje": [
      [
       "— plain counts"
      ],
      null,
      null
     ]
    }
   ],
   "dane": "_rys = {\"slupki\": [[str(i), round(float(p) * 100, 1), \"#c9a15a\" if i > {S} else \"#4a7a96\"] for i, p in zip(k, P)],\n        \"opis\": f\"<p>A bar = the chance (%) of exactly k requests in an hour with a mean of {MU}. Golden = more than {S}, i.e. from {{S} + 1} upwards: in total <b>{float(stats.poisson.sf({S}, mu={MU})):.1%}</b>.</p><p>Most often: k = {int(k[P.argmax()])}. A larger mu → the bars move to the right and widen (variance = mean).</p>\"}\nif p:\n    _kk = np.arange(0, n + 1)\n    _tv = float(0.5 * np.abs(stats.binom.pmf(_kk, n, p) - stats.poisson.pmf(_kk, {MU})).sum() + 0.5 * stats.poisson.sf(n, {MU}))\n    _b = float(stats.binom.sf({S}, n, p)); _po = float(stats.poisson.sf({S}, mu={MU}))\n    _zn = '✓' if _tv < 0.01 else ('•' if _tv < 0.03 else '⚠')\n    _rada = 'A rare event — the Poisson shortcut with mu = n·p works.' if _tv < 0.01 else 'The event is not rare (p = ' + format(p, 'g') + ') — compute with the binomial (with a large n: with the normal distribution).'\n    _rys['opis'] += '<p>' + _zn + ' The same mean as ' + str(n) + ' trials with p = ' + format(p, 'g') + ': exactly (binomial) more than {S} = <b>' + format(_b, '.1%') + '</b>, Poisson ' + format(_po, '.1%') + '; Poisson distributes differently ' + format(_tv, '.1%') + ' of the chances. ' + _rada + '</p>'\n# 3a-porownaj\ntry:\n    _po4 = float(stats.poisson.sf({S}, mu={MU}))\n    _rys['porownaj'] = {'chance (Poisson)': round(_po4, 4), 'exact': round(float(stats.binom.sf({S}, n, p)), 4) if p else round(_po4, 4), 'most frequent k': int(k[P.argmax()])}\nexcept Exception:\n    pass",
   "pulapki": [
    {
     "etykieta": "\"7 and more\" with sf(7)",
     "uwaga": "<code>sf(7)</code> counts MORE than 7 (8, 9, …) = 5.1%, not 7 and more (11.1%). \"At least 7\" = <code>sf(6)</code>."
    },
    {
     "etykieta": "mu = 0.5",
     "uwaga": "With half a request per hour on average, most often there are 0 (61%). The chance of 7+ is 0.0001% — Poisson with a small mu is strongly skewed."
    },
    {
     "etykieta": "mu = 10",
     "uwaga": "With mu = 10 \"7 and more\" is already 87% — the distribution moved to the right and looks almost like a bell."
    },
    {
     "etykieta": "p = 0.5 — not rare",
     "uwaga": "On average 4, but as 8 trials with p = 0.5: exactly \"7 and more\" is 3.5%, while Poisson gives 11.1% — 16.9% of the chances land in the wrong places. The shortcut mu = n·p works only for rare events: with p = 0.01 (400 trials) the difference is 0.3% of the chances."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "waiting time"
   ],
   [
    null,
    "which distribution?"
   ],
   [
    null,
    "geom (how many trials)"
   ]
  ]
 },
 "metoda-st-bernoulli-geom": {
  "_nazwy": {
   "średnio": "mean"
  },
  "regula": "stats.bernoulli describes one trial: a success (1) with chance p or a failure (0).",
  "sens": "<p>stats.geom computes how many trials are needed until the FIRST success — e.g. how many phone calls until the first sale.</p><p>How you know it is geometric: the question \"on which attempt is the first success?\", \"how many calls until the first sale?\" — you wait for the first success, and do not count successes in n trials (that is the binomial).</p><p>A 0/1 variable (bernoulli: clicked / not, spam / not) has a variance of p·(1 − p). The largest, 0.25, is at p = 0.5 — a \"fifty-fifty\" result is the hardest to predict. It is zero at p = 0 or 1. On a 0/1 column <code>np.var</code> gives the same: 3 clicks out of 10 → 0.3 · 0.7 = 0.21.</p>",
  "opis": "<code>p</code> — the chance of success in one trial; <code>loc=-1</code> — a shift: you count failures instead of trials; <code>.mean(p)</code> = 1/p.",
  "inne_kody": [
   {
    "opis": "another example — adds: bernoulli"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "p (success)"
    },
    {
     "etykieta": "you count",
     "opcje": [
      [
       "trials (scipy)"
      ],
      [
       "failures (loc=-1)"
      ]
     ]
    }
   ],
   "dane": "_k0 = np.arange(0, 16); _P0 = stats.geom.pmf(_k0, p={PR}, loc={L})\n_rys = {\"slupki\": [[str(i), round(float(p) * 100, 1), \"#4a7a96\"] for i, p in zip(_k0, _P0)],\n        \"opis\": f\"<p>A bar = the chance (%) that \" + (\"the FIRST success falls exactly on trial k (k from 1).\" if {L} == 0 else \"there will be exactly k failures before the first success (k from 0) — that is <code>loc=-1</code>.\") + f\" On average: <b>{float(stats.geom.mean(p={PR}, loc={L})):.2f}</b>.</p><p>The highest bar is always at the start — right away is the most likely, even with a small p.</p>\"}",
   "pulapki": [
    {
     "etykieta": "you count failures (loc=-1)",
     "uwaga": "scipy counts TRIALS (k = 1, 2, …), and some textbooks count FAILURES before the success (k = 0, 1, …). With <code>loc=-1</code> the mean drops from 5 to 4, and pmf(1) from 0.2 to 0.16. Check which version the task uses."
    },
    {
     "etykieta": "p = 0.05",
     "uwaga": "With a 5% chance, on average 20 trials until the first success — but the highest bar is still at k = 1 (5%). \"Most likely\" ≠ \"typical\"."
    }
   ]
  },
  "dalej": [
   [
    null,
    "binom (n trials)"
   ],
   [
    null,
    "expon (continuous time)"
   ],
   [
    null,
    "which distribution?"
   ],
   [
    null,
    "Poisson (how many events)"
   ]
  ]
 },
 "metoda-st-hypergeom": {
  "_nazwy": {
   "partia": "batch",
   "sztuk": "items",
   "wadliwych": "defective",
   "do": "into",
   "kontroli": "inspection",
   "bierzesz": "you_take",
   "bez": "without",
   "ze": "withrep",
   "zwracania": "replacement"
  },
  "regula": "stats.hypergeom computes chances when drawing WITHOUT replacement from a small pool — e.g. how many defective items get into an inspection when you take a few items from a batch and do not put them back.",
  "sens": "<p>How you know: \"from a batch\", \"from an urn\", \"we choose a committee\", \"an inspection of N items\" — you do not put back what you drew. In a small pool each draw changes the chances of the next one: a bag of 5 sweets, 2 sour, you take 2 → P(exactly 1 sour) = 0.60, while the binomial with p = 2/5 gives 0.48. When the pool is huge and you draw a few items, the binomial is enough.</p><p>Watch the letters: in scipy <code>M</code> = the whole batch, <code>n</code> = the \"hits\" in the batch, <code>N</code> = how many you draw; in many textbooks it is the other way round (N = batch). Write the arguments with their names.</p>",
  "opis": "<code>M</code> — the size of the whole pool; <code>n</code> — how many \"hits\" are in it (e.g. defective); <code>N</code> — how many you draw; <code>k</code> — how many hits among those drawn.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "batch M"
    },
    {
     "etykieta": "you draw N"
    }
   ],
   "dane": "_rys = {\"slupki\": [[f\"{i} bez\", round(float(b) * 100, 1), \"#4a7a96\"] for i, b in zip(k, bez)] + [[f\"{i} binom\", round(float(z) * 100, 1), \"#c9a15a\"] for i, z in zip(k, ze)],\n        \"opis\": f\"<p>Blue = hypergeometric (you draw without replacement), golden = binomial (as if you put the item back). The chance that the inspection finds NO defective item: {bez[0]:.1%} vs {ze[0]:.1%}.</p><p>\" + (\"You take a large part of the batch — the distributions clearly differ; here only hypergeom is correct.\" if {NN} / {M} > 0.1 else \"The sample is a small fraction of the batch — the binomial is already a good approximation.\") + \"</p>\"}",
   "pulapki": [
    {
     "etykieta": "inspecting 25 of 50",
     "uwaga": "You take half the batch: the chance of 0 defective is 2.5% (hypergeom) vs 7.2% (binom). With a large fraction binom is wrong — only hypergeom is correct."
    },
    {
     "etykieta": "batch of 1000",
     "uwaga": "A batch of 1000 items (5 defective), an inspection of 10: hypergeom and binom give almost the same (95.1% vs 95.1%). With a small fraction you can compute with the binomial."
    }
   ]
  },
  "dalej": [
   [
    null,
    "binom (with replacement)"
   ],
   null,
   [
    null,
    "which distribution?"
   ]
  ]
 },
 "lex-st-k-ciagle": {
  "title": "Bell, waiting time, chi²",
  "intro": "<p>Density (the shape), distribution function (the percentage below) and quantile (the value for a percentage) — for the normal, exponential and chi-square distributions.</p>"
 },
 "metoda-28-rozklad-normalny-i-ciaglosc-2": {
  "regula": "stats.norm.pdf gives the height of the \"bell\" (the density) at the point x — where values are dense and where they are rare.",
  "sens": "It is NOT a probability; the chance is given by the area under the curve (cdf).",
  "opis": "<code>loc</code> — the mean (the middle of the bell); <code>scale</code> — the standard deviation (the width), NOT the variance; without them: the standard bell N(0, 1).<p><code>loc, scale = stats.norm.fit(dane)</code> — fits a bell to the data (by maximum likelihood; it is the mean and the standard deviation with ddof=0); likewise <code>stats.expon.fit</code>, <code>stats.lognorm.fit</code>.</p>",
  "sterowanie": {
   "dane": "_x = np.linspace(100, 240, 141); _y = stats.norm.pdf(_x, loc=170, scale={SC})\n_v = float(stats.norm.pdf(170, loc=170, scale={SC}))\n_rys = {\"punkty\": [], \"linie\": [{\"xy\": [[float(a), float(b)] for a, b in zip(_x, _y)], \"kolor\": \"#4a7a96\", \"etykieta\": \"density\"}], \"znacznik\": [170, _v],\n        \"opis\": f\"<p>The height of the bell at 170 cm = <b>{_v:.4f}</b>. It is a DENSITY, not a chance: the chance is the area under the curve over a segment (e.g. from 165 to 175 = {float(stats.norm.cdf(175, 170, {SC}) - stats.norm.cdf(165, 170, {SC})):.1%}).</p>\" + (\"<p>With a narrow bell the density exceeds 1 — and that is fine, because the area under the whole curve is still 1.</p>\" if _v > 1 else \"\") + \"<p>A smaller scale → a narrower and taller bell, a larger one → lower and wider.</p>\"}",
   "pulapki": [
    {
     "uwaga": "A very narrow bell: the density in the middle = 3.99 — greater than 1! Proof that pdf is not a probability (a chance cannot exceed 1)."
    },
    {
     "etykieta": "scale = variance (49)",
     "uwaga": "When σ = 7, the variance = 49. Typing <code>scale=49</code> makes the bell 7 times wider: the density in the middle is 0.0081 instead of 0.057. scale is ALWAYS the standard deviation."
    }
   ]
  },
  "dalej": [
   [
    null,
    "norm.cdf (area)"
   ],
   null,
   [
    null,
    "density ↔ distribution function"
   ],
   null,
   [
    null,
    "maximum likelihood estimation"
   ]
  ]
 },
 "metoda-28-rozklad-normalny-i-ciaglosc-1": {
  "regula": "stats.norm.cdf(x) tells you what percentage of values is NOT greater than x — the area under the bell to the left of x.",
  "sens": "It answers questions like \"what percentage has less than…\".",
  "opis": "<code>loc</code> — the mean; <code>scale</code> — the standard deviation (σ); <code>norm.sf(x)</code> = 1 − cdf(x) — \"more than x\"; an interval from a to b = <code>cdf(b) − cdf(a)</code>.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "550 is 1 σ above the mean"
    ],
    [
     null,
     null,
     "the area under the bell to the left of z"
    ],
    [
     null,
     null,
     "the same from the library"
    ]
   ],
   "wniosek": "about 84% of the results are below 550."
  },
  "sterowanie": {
   "kontrolki": [
    null,
    null,
    {
     "etykieta": "function",
     "opcje": [
      [
       "cdf — at most x"
      ],
      [
       "sf — more than x"
      ]
     ]
    }
   ],
   "dane": "_p = float(stats.norm.{F}({X}, loc=500, scale={SIG}))\n_rys = {\"opis\": f\"<p>The shaded area = <b>{_p:.1%}</b> of the results \" + (\"NOT greater than {X} (cdf — the area to the left).\" if \"{F}\" == \"cdf\" else \"GREATER than {X} (sf = 1 − cdf — the area to the right).\") + f\" x lies {({X} - 500) / {SIG}:+.1f} σ from the mean.</p><p>A larger σ → a wider bell, the same x covers a different percentage.</p>\"}",
   "pulapki": [
    {
     "etykieta": "x = mean",
     "uwaga": "cdf(500) = 0.5 — exactly half is below the mean. A good check that you gave loc correctly."
    },
    {
     "etykieta": "\"more than 550\" = sf",
     "uwaga": "cdf gives \"at most x\" (84.1%). \"More than 550\" = <code>norm.sf(550, 500, 50)</code> = <code>1 − cdf</code> = 15.9%. An answer to the wrong question looks just as credible — check the direction."
    },
    {
     "uwaga": "With a narrower bell (σ = 20) 99.4% is already below 550 — the same test result is much rarer. Do not forget scale: by default scipy takes σ = 1."
    }
   ]
  },
  "dalej": [
   [
    null,
    "norm.ppf (the reverse)"
   ],
   null,
   [
    null,
    "continuity correction"
   ]
  ]
 },
 "metoda-st-norm-ppf": {
  "regula": "stats.norm.ppf is cdf \"in reverse\": you give a percentage (e.g. 0.9), you get the value below which that percentage lies — the threshold of the best 10%, the critical value of a test (1.96).",
  "opis": "<code>q</code> — a fraction from 0 to 1 (not a percentage!); <code>loc</code>, <code>scale</code> — the mean and σ; <code>isf(q)</code> = ppf(1 − q) — the threshold from the right.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "the value below which 97.5% of the standard bell lies"
    ],
    [
     null,
     null,
     "cdf undoes ppf — we are back at 0.975"
    ]
   ],
   "wniosek": "1.96 — that is where this number in 95% confidence intervals comes from (2.5% cut off on each side)."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "q (fraction below)"
    }
   ],
   "dane": "_v = float(stats.norm.ppf({Q}, loc=500, scale=50))\n_rys = {'min': 350, 'max': 650, 'przedzial': [350, _v], 'punkty': [{'x': 500.0, 'et': 'mean', 'kolor': '#4a7a96'}, {'x': _v, 'et': f'{_v:.0f}', 'kolor': '#a8442f'}],\n        'opis': f'{float({Q}):.0%} of the results are below <b>{_v:.1f}</b>. ppf is the inverse of cdf: you give a percentage, you get a value. q = 0.975 with the standard bell gives 1.96 — that is where this number in confidence intervals comes from.'}",
   "pulapki": [
    {
     "uwaga": "ppf(0.5) = 500 — the median of the bell is its mean."
    },
    {
     "etykieta": "\"best 10%\" = ppf(0.1)?",
     "uwaga": "ppf(0.1) = 435.9 is the threshold of the WORST 10%. The threshold of the best 10% is <code>ppf(0.9)</code> = 564.1 (or <code>isf(0.1)</code>). ppf always counts from the left."
    },
    {
     "uwaga": "ppf(0.99) = 616.3 — 1% of the results are above. With q close to 0 or 1 the threshold runs away quickly, because the tails of the bell are thin."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "confidence interval"
   ],
   [
    null,
    "quantile (from data)"
   ],
   null
  ]
 },
 "metoda-st-uniform": {
  "_nazwy": {
   "czekanie": "waiting",
   "wynik": "result"
  },
  "regula": "stats.uniform(loc, scale) is the uniform distribution: every value from loc to loc + scale is equally likely — e.g. a bus arrives at a random moment of a 10-minute window.",
  "sens": "<p>The chance of falling into a piece of the interval = its length / the length of the whole interval: waiting at most 3 minutes with a 10-minute window = 30%. The mean lies exactly in the middle. In DA/ML practice: the model \"we only know from–to\", and in model tuning — drawing a parameter value from an interval, e.g. <code>param_distributions={\"C\": stats.uniform(0.1, 10)}</code> in RandomizedSearchCV.</p>",
  "opis": "<ul><li><code>loc</code> — the start of the interval (default 0)</li><li><code>scale</code> — its LENGTH (end = loc + scale; default 1)</li><li><code>cdf(x)</code> — the chance that the result ≤ x</li><li><code>rvs(size=…, random_state=…)</code> — drawing</li><li><code>mean()</code> — the middle of the interval</li></ul>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "loc (start)"
    },
    {
     "etykieta": "scale (length)"
    },
    null
   ],
   "dane": "ZI, NB, RD, ZL, SZ = '#4f7a5c', '#4a7a96', '#a8442f', '#c9a15a', '#b9b2a2'\n_p = float(czekanie.cdf({X})); _a, _b = {L}, {L} + {SC}\nif {X} < _a: _o = f'x = {X} lies BEFORE the interval ({_a}–{_b}) — chance 0.'\nelif {X} > _b: _o = f'<span class=\"zle\">x = {X} lies AFTER the interval ({_a}–{_b})</span> — cdf = 1: the result is surely smaller.'\nelse: _o = f'The interval {_a}–{_b} (loc + scale = end). P(result ≤ {X}) = ({X} − {_a}) / {SC} = <b>{_p:.0%}</b>.'\n_rys = {'min': 0, 'max': 30, 'przedzial': [float(_a), float(_b)], 'punkty': [{'x': float({X}), 'et': 'x = ' + str({X}), 'kolor': RD}, {'x': float(czekanie.mean()), 'et': 'mean', 'kolor': NB}], 'opis': _o}",
   "pulapki": [
    {
     "etykieta": "scale is the length, not the end",
     "uwaga": "loc=5, scale=10 is the interval from 5 to 15 (5 + 10), not from 5 to 10. That is why the chance of \"at most 7\" is 2/10 = 20%, not 2/5."
    },
    {
     "etykieta": "x outside the interval",
     "uwaga": "For x past the end of the interval cdf = 1 (it has surely happened already), and pdf = 0 — the distribution has no values there."
    }
   ]
  },
  "dalej": [
   [
    null,
    "rng.uniform (drawing)"
   ],
   [
    null,
    "expon (waiting time)"
   ],
   null,
   [
    null,
    "RandomizedSearchCV (drawing parameters)"
   ]
  ]
 },
 "metoda-st-expon": {
  "_nazwy": {
   "klient": "customer",
   "w": "within",
   "ciągu": "the_next"
  },
  "nazwa": "stats.expon (waiting time)",
  "regula": "stats.expon describes the waiting time for the next event when events arrive randomly at a constant average rate — e.g. in how many minutes the next customer comes in, when one comes in every 4 minutes on average.",
  "sens": "<p>How you know: \"how long do I wait for the next event\" (a customer, a failure), when events arrive randomly at a constant average rate. It is the partner of Poisson: Poisson counts the events in a window, the exponential — the time between them. No memory: if you have already waited 4 min, the chance that a customer comes in the next 2 min is the same as at the start (39%).</p><p>\"A random moment in an interval, every instant equally possible\" (a bus \"sometime within 10 minutes\") is a different distribution — the uniform. The chance of a window = its length / the length of the interval (2 min out of 10 → 0.2). In scipy <code>stats.uniform(loc, scale)</code> is the interval from loc to loc + scale, so <code>uniform(2, 10)</code> is 2…12, not 2…10.</p>",
  "opis": "<code>scale</code> — the mean time between events (= 1/λ); <code>cdf(t)</code> — the chance that it happens within t; <code>sf(t)</code> — the chance that you have to wait longer than t.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "t (minutes)"
    },
    {
     "etykieta": "scale (on average every how many min)"
    }
   ],
   "dane": "_p = stats.expon.cdf({T}, scale={SC})\n_rys = {'min': 0, 'max': 15, 'przedzial': [0, float({T})], 'punkty': [{'x': float({SC}), 'et': 'mean gap', 'kolor': '#4a7a96'}],\n        'opis': f'Customers arrive on average every {SC} min. The chance that the next one comes within {T} min = <b>{_p:.1%}</b>. At t = scale always about 63% (not 50%) — the distribution is skewed.'}",
   "pulapki": [
    {
     "etykieta": "t = mean gap",
     "uwaga": "The chance that a customer comes within the mean gap (4 min) is 63.2%, not 50%. The distribution is skewed: many short gaps, a few very long ones."
    },
    {
     "etykieta": "scale is the mean, not the rate",
     "uwaga": "<code>scale</code> = the mean GAP (4 min), not the rate (0.25 customers/min). With scale = 1 it comes out that a customer almost surely (100%) comes within 15 min — a completely different situation. Rate λ → <code>scale=1/λ</code>."
    }
   ]
  },
  "dalej": [
   [
    null,
    "Poisson (how many events)"
   ],
   [
    null,
    "geom (how many trials)"
   ],
   [
    null,
    "rng.uniform (uniform)"
   ],
   [
    null,
    "which distribution?"
   ]
  ]
 },
 "metoda-st-chi2": {
  "nazwa": "stats.chi2 (the chi-square distribution)",
  "regula": "stats.chi2 is the distribution of a \"sum of squared deviations\".",
  "sens": "<p>It is rarely used on its own — it serves to turn the result of a chi-square test (or Jarque-Bera) into a p-value: the further to the right, the rarer the case.</p><p>How many degrees of freedom: in a goodness-of-fit test (do the counts fit the distribution) df = the number of classes − 1 − the number of parameters computed from the same data. A fair die, 6 classes: df = 5, threshold 11.07. Poisson with λ computed from the data, 6 classes: df = 4, threshold 9.49. The function <code>stats.chisquare</code> does not know this by itself — you give the estimated parameters in <code>ddof=</code>. In a table of two features (<code>chi2_contingency</code>): df = (rows − 1)·(columns − 1).</p><p>χ² is also used for a confidence interval for the spread (variance) — then df = n − 1 and two different bars, because the distribution is not symmetric.</p>",
  "opis": "<code>df</code> — degrees of freedom; <code>sf(x)</code> — p-value (the area to the right); <code>ppf(0.95)</code> — the significance threshold at α = 0.05.<p><code>stats.chi2.sf(x, df)</code> = 1 − <code>cdf</code> (\"survival function\"): the probability of a result at least as large. This is the p-value of chi-square tests (e.g. the Breusch–Pagan test: <code>stats.chi2.sf(lm, df=liczba_cech)</code>). All scipy distributions have the <code>sf</code> method, and it is more accurate than <code>1 - cdf</code> for very small p.</p>",
  "_nazwy": {
   "próg": "threshold",
   "przy": "at"
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "chi² (the test result)"
    },
    null,
    {
     "etykieta": "function",
     "opcje": [
      [
       "sf (p-value)"
      ],
      null
     ]
    }
   ],
   "dane": "_x = np.linspace(0.01, 25, 200); _y = stats.chi2.pdf(_x, df={DF}); _y = np.minimum(_y, 0.6)\n_p = float(stats.chi2.sf({X}, df={DF})); _w = float(stats.chi2.{F}({X}, df={DF})); _prog = float(stats.chi2.ppf(0.95, df={DF}))\n_rys = {\"punkty\": [], \"linie\": [{\"xy\": [[float(a), float(b)] for a, b in zip(_x, _y)], \"kolor\": \"#4a7a96\", \"etykieta\": f\"df = {DF}\"}, {\"xy\": [[_prog, 0], [_prog, 0.6]], \"kolor\": \"#a8442f\", \"etykieta\": \"5% threshold\"}, {\"xy\": [[{X}, 0], [{X}, 0.6]], \"kolor\": \"#c9a15a\", \"etykieta\": \"your chi²\"}],\n        \"opis\": (\"<p><span class='zle'>cdf is the area to the LEFT</span> — \" + f\"{_w:.4f} is not the p-value. p-value = sf = {_p:.4f}.</p>\" if \"{F}\" == \"cdf\" else \"\") + f\"<p>chi² = {X} at df = {DF}: p = <b>{_p:.4f}</b> → \" + (\"to the right of the threshold ({:.2f}) — a significant result.\".format(_prog) if _p < 0.05 else \"before the threshold ({:.2f}) — such a result often happens by chance.\".format(_prog)) + \"</p><p>More degrees of freedom → the curve moves to the right, and the threshold grows (df = 1: 3.84, df = 4: 9.49).</p>\"}",
   "pulapki": [
    {
     "etykieta": "wrong df",
     "uwaga": "The same chi² = 5.7, but df = 4: p = 0.22 instead of 0.017 — the opposite conclusion. Df depends on the table: (rows − 1) · (columns − 1); in a goodness-of-fit test: the number of categories − 1."
    },
    {
     "etykieta": "cdf instead of sf",
     "uwaga": "The p-value is the area to the RIGHT of the result: <code>sf(5.7)</code> = 0.017. <code>cdf(5.7)</code> = 0.983 is the opposite — a classic mistake when computing by hand."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "t.interval (interval of the mean)"
   ]
  ]
 },
 "metoda-28-rozklad-normalny-i-ciaglosc-3": {
  "_nazwy": {
   "dokladnie": "exact",
   "przyblizenie": "approx",
   "dokładnie": "exactly",
   "normalnym": "normal"
  },
  "nazwa": "continuity correction (±0.5)",
  "regula": "The continuity correction: when you compute the binomial distribution (integers) with the normal approximation (a continuous curve), you shift the bound by 0.5 — \"at most 12\" is computed as the area up to 12.5.",
  "sens": "<p>When you may replace the binomial with the bell: many trials, and p not near the edge — n·p and n·(1 − p) at least about 10. The bell has the middle n·p and the width √(n·p·(1 − p)) (not n·p!). 100 children, every tenth prefers strawberries, \"from 6 to 13\": exactly 0.819, with the bell and the correction 0.812. With a small n·p Poisson is better.</p>",
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "k (at most)"
    },
    {
     "etykieta": "correction",
     "opcje": [
      null,
      [
       "none"
      ],
      null
     ]
    }
   ],
   "dane": "_b = abs(float(przyblizenie) - float(dokladnie))\n_rys = {\"min\": 0, \"max\": {N}, \"przedzial\": [0, {K} + {PO}], \"punkty\": [{\"x\": float(mu), \"et\": \"n·p\", \"kolor\": \"#4a7a96\"}, {\"x\": {K} + {PO}, \"et\": f\"bound {{K} + {PO}}\", \"kolor\": \"#a8442f\"}],\n        \"opis\": f\"<p>You turn the number at most {K} into a segment up to <b>{{K} + {PO}}</b>. The approximation error: <b>{_b:.4f}</b>\" + (\" — small.\" if _b < 0.01 else \" — clear!\") + \"</p><p>In the continuous world each integer k is the interval from k − 0.5 to k + 0.5 — hence the correction.</p>\"}",
   "pulapki": [
    {
     "etykieta": "no correction",
     "uwaga": "Without +0.5 the approximation gives 0.1367 instead of 0.1808 — an error of 4.4 percentage points. With the correction the error is only 0.0001."
    },
    {
     "etykieta": "small sample, no correction",
     "uwaga": "n = 10, \"at most 4\": without the correction 0.2635 instead of 0.377 — an error of over 11 percentage points (with the correction 0.3759). The smaller n, the more important the correction."
    },
    {
     "etykieta": "wrong side (−0.5)",
     "uwaga": "\"At most 12\" is the area up to 12.5, not up to 11.5 — with −0.5 you lose the whole 12 (0.1 instead of 0.18). For \"at least k\" the bound goes to k − 0.5."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "Poisson (small p)"
   ]
  ]
 },
 "lex-st-k-korelacja": {
  "title": "The relationship of two variables",
  "intro": "<p>Do two variables grow together — and is it visible above the noise.</p>"
 },
 "metoda-29-korelacja-i-korelacje-rangowe-1": {
  "_nazwy": {
   "reklama": "ads",
   "sprzedaz": "sales",
   "odstajacy": "outlier",
   "tys": "thousand",
   "zł": "PLN",
   "szum": "noise",
   "tydzień": "week"
  },
  "regula": "stats.pearsonr measures how closely two variables line up along a STRAIGHT line.",
  "sens": "<p>r = 1 — they grow together perfectly, −1 — one grows, the other falls, 0 — no linear relationship. The second result (p) tells you whether such a relationship could have come out by chance.</p><p>How to read |r|: 0.9+ very strong, 0.7–0.9 strong, 0.3–0.7 moderate, 0.1–0.3 weak, below 0.1 practically none (a rule of thumb). The coefficient r talks only about a straight line. A relationship \"along an arc\" or U-shaped can give r ≈ 0.</p>",
  "opis": "returns <code>.statistic</code> (r) and <code>.pvalue</code>; <code>alternative=\"greater\"</code> / <code>\"less\"</code> — a one-sided test; <code>.confidence_interval(0.95)</code> — the interval for r.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "is x above / below its mean"
    ],
    [
     null,
     null,
     "the same for y"
    ],
    [
     null,
     null,
     "plus when both are above or both below at the same time"
    ],
    [
     null,
     null,
     "we scale to −1…1"
    ]
   ],
   "wniosek": "r ≈ 0.77 — a strong positive relationship: more study, usually a better grade."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "noise in sales"
    },
    {
     "etykieta": "outlier",
     "opcje": [
      [
       "none"
      ],
      [
       "a weak week (0)"
      ],
      [
       "a record (150)"
      ]
     ]
    }
   ],
   "dane": "_a, _b = np.polyfit(reklama, sprzedaz, 1)\n_r, _p = float(w.statistic), float(w.pvalue)\n_oc = \"very strong\" if abs(_r) >= 0.9 else \"strong\" if abs(_r) >= 0.7 else \"moderate\" if abs(_r) >= 0.3 else \"weak\" if abs(_r) >= 0.1 else \"practically no\"\n_rys = {\"punkty\": [[float(a), float(b)] for a, b in zip(reklama, sprzedaz)], \"linie\": [{\"xy\": [[1, _a + _b], [11, 11 * _a + _b]], \"kolor\": \"#a8442f\", \"etykieta\": \"line\"}], \"zakres_y\": [-10, 160],\n        \"opis\": f\"<p>r = <b>{_r:.3f}</b> — {_oc} linear relationship; p = {_p:.4f} → \" + (\"it is visible above the noise.\" if _p < 0.05 else \"with this number of points <b>it may be chance</b>.\") + \"</p><p>More noise → the points scatter around the line, r drops, p grows. \" + (\"One outlier moved the line and r — compare with none. Spearman (on positions in the ranking) reacts much more weakly.\" if odstajacy is not None else \"Turn on the outlier and see how one week changes the result.\") + \"</p>\"}",
   "pulapki": [
    {
     "etykieta": "one point at 0",
     "uwaga": "One week with a result of 0 (e.g. an error in the data) knocks r down from 0.87 to 0.315, and p jumps to 0.35 — \"no relationship\". Spearman drops less. Always look at the scatter plot."
    },
    {
     "etykieta": "outlier 150",
     "uwaga": "One huge week also spoils Pearson: r = 0.692 (Spearman 0.873). Pearson counts distances, so an extreme point pulls the line towards itself."
    },
    {
     "etykieta": "a lot of noise",
     "uwaga": "With noise ±20 r = 0.493 and p = 0.15 — with 10 points that is too little to tell a relationship from chance, although the true relationship is the same."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "scatter plot"
   ],
   [
    null,
    "correlation ≠ cause"
   ]
  ]
 },
 "metoda-29-korelacja-i-korelacje-rangowe-2": {
  "_nazwy": {
   "rośnie": "grows",
   "im": "the",
   "wyższy": "higher",
   "wykładnik": "exponent",
   "tym": "the",
   "bardziej": "more",
   "krzywo": "curved",
   "odstajacy": "outlier",
   "dopisany": "added",
   "punkt": "point"
  },
  "regula": "stats.spearmanr checks whether, when one variable grows, the other grows too (or falls) — along any curve, as long as it keeps rising or keeps falling, not only along a straight line.",
  "sens": "It computes on positions in the ranking, so it is robust to outliers.",
  "opis": "returns <code>.statistic</code> (ρ) and <code>.pvalue</code>; in pandas: <code>df.corr(method=\"spearman\")</code>; <code>alternative=</code> — a one-sided test.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "positions of x in the ranking"
    ],
    [
     null,
     null,
     "positions of y: 100 is simply 5th place"
    ],
    [
     null,
     null,
     "Spearman = an ordinary correlation, but on POSITIONS"
    ],
    [
     null,
     null,
     "Pearson on the values — for comparison"
    ]
   ],
   "wniosek": "Spearman = 1 (exactly the same order), Pearson weaker — 100 spoils it."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "exponent (1 = a straight line)"
    },
    {
     "etykieta": "outlier",
     "opcje": [
      [
       "none"
      ],
      [
       "very high (20000)"
      ],
      [
       "low (0)"
      ]
     ]
    }
   ],
   "dane": "_r = float(stats.pearsonr(x, y).statistic); _s = float(stats.spearmanr(x, y).statistic)\n_rys = {\"slupki\": [[\"Pearson\", round(_r, 3), \"#4a7a96\"], [\"Spearman\", round(_s, 3), \"#c9a15a\"]],\n        \"opis\": f\"<p>Pearson = <b>{_r:.3f}</b>, Spearman = <b>{_s:.3f}</b>.</p><p>\" + (\"The curve grows, so the order is perfect — Spearman stays at 1, and Pearson drops, because the points look less and less like a straight line. \" if odstajacy is None else \"\") + (\"A record at the end does not spoil the order (still the highest) — Spearman unchanged; Pearson pulled by one number. \" if odstajacy == 20000 else \"\") + (\"A low point at the end BREAKS the order — now Spearman drops too. Ranks protect against huge values, but not against a change of direction. \" if odstajacy == 0 else \"\") + \"</p>\"}",
   "pulapki": [
    {
     "etykieta": "the x⁴ curve",
     "uwaga": "With y = x⁴ the relationship is perfectly increasing: Spearman = 1.0, and Pearson only 0.887, because the points do not lie on a straight line."
    },
    {
     "etykieta": "outlier 20,000",
     "uwaga": "A huge 9th point does not change the order, so Spearman stays 1.0; Pearson drops to 0.55."
    },
    {
     "etykieta": "outlier 0",
     "uwaga": "A point of 0 at the end breaks the order: Spearman drops to 0.4 (Pearson 0.553). \"Robust\" does not mean \"blind\" — a point in the wrong place in the ranking hurts too."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "scatter plot"
   ]
  ]
 },
 "lex-st-k-testy": {
  "title": "Is the difference not chance",
  "intro": "<p>Every test gives p: how rare such a result would be if there were no difference. Next to it, always the effect size.</p>"
 },
 "metoda-30-testowanie-hipotez-testy-ab-6": {
  "_nazwy": {
   "średnia": "mean",
   "wagi": "weights",
   "wynik": "result"
  },
  "nazwa": "stats.ttest_1samp(data, popmean)",
  "regula": "stats.ttest_1samp checks whether the sample mean differs from a given value (a norm, the producer's claim) more than it could by chance.",
  "sens": "<p>A small p (usually &lt; 0.05) → the difference is \"statistically significant\": if the norm were true, such a large difference would happen rarely. It is not yet proof that the difference is real or important.</p><p>How to read it: t tells you by how many standard errors the mean moved away from the norm (the sign = the direction); p — how often a difference at least this large would happen by chance if the norm (hypothesis H0) were true.</p>",
  "opis": "<code>popmean</code> — the value you compare with; <code>alternative=\"less\"</code> / <code>\"greater\"</code> — a one-sided test (e.g. \"is the weight TOO LOW\"); <code>.confidence_interval()</code> — the interval of the mean.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "we are 4 years \"off\" 30"
    ],
    [
     null,
     null,
     "the mean of 5 people floats by about 2.2 years"
    ],
    [
     null,
     null,
     "the gap is just under 2 \"floats\""
    ],
    [
     null,
     null,
     "in about 15% of random samples it would come out this far or further"
    ]
   ],
   "wniosek": "p ≈ 0.15 > 0.05 — with 5 people a 4-year difference may be chance."
  },
  "sterowanie": {
   "dane": "_rys = {'opis': f'The sample mean = 497. You compare with the claim <b>{M}</b>: ' + ('p < 0.05 → a significant difference.' if wynik.pvalue < 0.05 else 'p ≥ 0.05 → the difference is within the noise.') + ' The further popmean is from 497, the larger |t| and the smaller p. The sign of t: + when the sample has a mean GREATER than popmean.'}",
   "pulapki": [
    {
     "etykieta": "norm = sample mean",
     "uwaga": "popmean = 497 (exactly the mean of the weights): t = 0, p = 1. No evidence of a difference — but it is NOT proof that the true mean is 497."
    },
    {
     "etykieta": "norm 499",
     "uwaga": "The difference is only 2 g, yet p = 0.037 — \"significant\". With a small spread of weights even a small difference comes out significant. Significant ≠ important: ask whether 2 g matter in practice."
    }
   ]
  },
  "dalej": [
   [
    null,
    "ttest_ind (2 groups)"
   ],
   [
    null,
    "confidence interval"
   ],
   null,
   [
    null,
    "which test?"
   ]
  ]
 },
 "metoda-30-testowanie-hipotez-testy-ab-1": {
  "_nazwy": {
   "wynik": "result",
   "mały": "small",
   "rozrzut": "spread",
   "dużo": "lots_of",
   "danych": "data",
   "inny": "different",
   "i": "plus",
   "liczność": "size"
  },
  "regula": "stats.ttest_ind compares the means of two INDEPENDENT groups (e.g. the old and the new system): is the difference larger than random noise would give.",
  "sens": "<p>With equal_var=False it is the Welch test — safe when the groups have a different spread or size.</p><p>Note: the same people measured twice (before/after) are NOT independent groups — then <code>stats.ttest_rel</code>.</p>",
  "opis": "<code>equal_var=False</code> — Welch (does not assume equal spreads; the default is True!); <code>alternative=</code> — one-sided; <code>nan_policy=\"omit\"</code> — skips missing values; before/after pairs → <code>ttest_rel</code>.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "B on average 8 less"
    ],
    [
     null,
     null,
     "how much the difference \"floats\": spread A / n + spread B / n, under the square root"
    ],
    [
     null,
     null,
     "the difference = about 3 \"floats\""
    ],
    [
     null,
     null,
     "such a large difference rarely happens by chance"
    ]
   ],
   "wniosek": "p < 0.05 — the groups differ above the noise."
  },
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "spread of B"
    },
    {
     "etykieta": "n in group B"
    }
   ],
   "dane": "_w = stats.ttest_ind(A, B, equal_var=not {EV})\n_rys = {'opis': f'The same test with the other equal_var value would give p = <b>{_w.pvalue:.4f}</b>. ' + ('<code>equal_var=False</code> (Welch) does not assume equal spreads — a safe choice. ' if not {EV} else '<code>equal_var=True</code> (the classic Student) assumes equal spreads. ') + ('The groups have VERY different spreads and sizes — here the versions can diverge a lot; trust Welch.' if float({SD}) >= 2.5 and int({N}) <= 15 else 'With similar spreads both versions give a similar p.')}",
   "pulapki": [
    {
     "etykieta": "equal_var=True, different groups",
     "uwaga": "Group B: 5 people and a huge spread. The classic Student (equal_var=True) gives p = 0.16, Welch p = 0.59. The versions can diverge a lot — by default scipy takes True, so write <code>equal_var=False</code>."
    },
    {
     "etykieta": "lots of data, small spread",
     "uwaga": "40 people in B and a small spread: p = 0.0025 — a difference of 0.7 min clearly above the noise."
    }
   ]
  },
  "dalej": [
   [
    null,
    "Cohen's d"
   ],
   [
    null,
    "permutation test"
   ],
   [
    null,
    "ANOVA (3+ groups)"
   ],
   [
    null,
    "which test?"
   ]
  ]
 },
 "metoda-st-permutation": {
  "_nazwy": {
   "czas": "service",
   "obsługi": "time",
   "stary": "old",
   "nowy": "new",
   "szybszy": "faster",
   "o": "by",
   "roznica": "difference",
   "wynik": "result",
   "prawdziwa": "real",
   "różnica": "difference"
  },
  "nazwa": "stats.permutation_test(data, statistic)",
  "regula": "stats.permutation_test checks the difference between groups without assumptions about the distribution.",
  "sens": "It shuffles the group labels at random thousands of times and looks at how often a random split gives a difference at least as large as the real one. That percentage is p.",
  "opis": "<code>(A, B)</code> — a tuple of groups; the statistic — a function with an <code>axis</code> parameter; <code>n_resamples</code> — how many shuffles; <code>random_state</code> — repeatability; <code>alternative=</code> — one-sided.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "the true difference: 3"
    ],
    [
     null,
     "[20 elements]",
     "ALL the ways of choosing 3 numbers for \"group A\" out of 6: 20"
    ],
    null,
    [
     null,
     "[20 elements]",
     "the difference for each split"
    ],
    [
     null,
     null,
     "the percentage of splits at least as extreme"
    ]
   ],
   "wniosek": "Only 2 of the 20 splits (the true one and the reverse) give a difference of 3 → p = 0.1."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "how much faster the new system is (min)"
    },
    {
     "etykieta": "measurements per group"
    },
    null
   ],
   "dane": "_nd = wynik.null_distribution; _st = float(wynik.statistic); _m = max(float(np.abs(_nd).max()), abs(_st)) * 1.05\n_l, _g = np.histogram(_nd, bins=np.linspace(-_m, _m, 31))\n_ile = int((np.abs(_nd) >= abs(_st)).sum())\n_rys = {\"l\": _l.tolist(), \"g\": _g.tolist(), \"linie\": [{\"x\": _st, \"etykieta\": f\"true {_st:.2f}\", \"kolor\": \"#a8442f\"}, {\"x\": -_st, \"kolor\": \"#a8442f\", \"kreski\": True}],\n        \"opis\": f\"<p>Bars = differences after {len(_nd)} shuffles of the labels (the world where the system does not matter). The red line = the true difference, the dashed one = the same on the other side (a two-sided test).</p><p>Equally extreme or more were <b>{_ile}</b> of {len(_nd)} shuffles → p = <b>{float(wynik.pvalue):.4f}</b>\" + (\" (SciPy doubles the smaller tail, so p differs slightly from this fraction). \" if abs(_ile / len(_nd) - float(wynik.pvalue)) > 0.0005 else (\" — here these are all the possible splits into two groups. \" if len(_nd) != {NR} else \". \")) + (\"The true difference lies far in the tail — it is not chance.\" if wynik.pvalue < 0.05 else \"The true difference gets lost among the bars — it may be chance.\") + \" More measurements → narrower bars, the same difference sticks out more easily.</p>\"}",
   "pulapki": [
    {
     "etykieta": "no difference",
     "uwaga": "True difference 0, drawn −0.19, p = 0.58 — such differences happen by chance every other time."
    },
    {
     "etykieta": "4 people per group",
     "uwaga": "Even a large difference (1.2 min) gives p = 0.057: with 4 people there are only 70 different splits, so p cannot drop very low. Too small a sample = a test with no chance."
    },
    {
     "etykieta": "50 people per group",
     "uwaga": "With 50 people a smaller difference (0.5 min) gives p = 0.002 — more data means more sensitivity."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null
  ]
 },
 "metoda-30-testowanie-hipotez-testy-ab-5": {
  "_nazwy": {
   "czas": "service",
   "obsługi": "time",
   "stary": "old",
   "nowy": "new",
   "szybszy": "faster",
   "o": "by",
   "Cohena": "Cohen"
  },
  "nazwa": "Cohen's d (effect size)",
  "regula": "Cohen's d tells you how LARGE the difference of means is, in units of standard deviation: 0.2 — small, 0.5 — medium, 0.8+ — large. p says \"is there surely a difference\", d — \"is it worth caring about\".",
  "sens": "<p>The formula under the hood: d = (mean A − mean B) / pooled standard deviation, where pooled = √((var A + var B) / 2), with <code>ddof=1</code>.</p>",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "the typical spread in both groups (about 4)"
    ],
    [
     null,
     null,
     "by how many \"typical spreads\" the means differ"
    ]
   ],
   "wniosek": "d ≈ 2 — a very large effect (the \"large\" threshold is 0.8)."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "difference of means (min)"
    },
    {
     "etykieta": "spread within groups (min)"
    },
    {
     "etykieta": "people per group"
    }
   ],
   "dane": "_s = float(np.sqrt((A.var(ddof=1) + B.var(ddof=1)) / 2)); _xs = np.linspace(4, 18, 120)\n_ka = stats.norm.pdf(_xs, A.mean(), _s); _kb = stats.norm.pdf(_xs, B.mean(), _s)\n_oc = \"negligible\" if abs(d) < 0.2 else \"small\" if abs(d) < 0.5 else \"medium\" if abs(d) < 0.8 else \"large\"\n_rys = {\"linie\": [{\"xy\": [[float(x), float(v)] for x, v in zip(_xs, _ka)], \"kolor\": \"#4a7a96\", \"etykieta\": \"old (A)\"}, {\"xy\": [[float(x), float(v)] for x, v in zip(_xs, _kb)], \"kolor\": \"#c9a15a\", \"etykieta\": \"new (B)\"}],\n        \"opis\": f\"<p>d = <b>{float(d):.2f}</b> → effect: {_oc}; p = <b>{float(p):.4f}</b> → \" + (\"significant.\" if p < 0.05 else \"not significant.\") + \"</p><p>The bells show how much the groups overlap: d says how far apart (it depends on the difference and the spread), p — whether it is visible above the noise (it also depends on the number of people). A larger spread with the same difference → a smaller d and a larger p.</p>\" + (\"<p>⚠ Significant, but negligible: with so many people the test detects even a trifle with no practical meaning.</p>\" if (p < 0.05 and abs(d) < 0.2) else \"\") + (\"<p>A large effect, but p ≥ 0.05: too few people for the test to see it.</p>\" if (p >= 0.05 and abs(d) >= 0.8) else \"\")}",
   "pulapki": [
    {
     "etykieta": "2000 people, difference 0.05",
     "uwaga": "Huge groups and a negligible difference: d = 0.04 (practically zero effect). Here p = 0.17, but with even more data it would drop below 0.05 — that is why you always give d next to p."
    },
    {
     "etykieta": "large spread",
     "uwaga": "The same difference of 0.5 min, but a spread of 3 min: d = 0.15 and p = 0.56. The difference gets lost in the variability of people."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "sample size"
   ],
   null
  ]
 },
 "metoda-30-testowanie-hipotez-testy-ab-7": {
  "_nazwy": {
   "czas": "waiting",
   "oczekiwania": "time",
   "w": "at",
   "trzech": "three",
   "porach": "times",
   "dnia": "of_day",
   "rano": "morning",
   "poludnie": "noon",
   "wieczor": "evening",
   "wynik": "result"
  },
  "nazwa": "stats.f_oneway(*groups)  (ANOVA)",
  "regula": "stats.f_oneway (ANOVA) checks at once whether the means of 3 or more groups differ more than the spread within the groups explains.",
  "sens": "<p>F = the spread BETWEEN groups / the spread WITHIN groups — a large F and a small p → at least one group stands out.</p><p>ANOVA does not tell you WHICH group stands out — after a significant result compare the groups in pairs (e.g. <code>stats.tukey_hsd</code>). Doing many t tests instead of ANOVA multiplies false alarms.</p>",
  "opis": "<code>*groups</code> — each group as a separate argument; returns <code>.statistic</code> (F) and <code>.pvalue</code>; for non-bell data — <code>stats.kruskal</code>.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "group means: 2, 5, 8"
    ],
    [
     null,
     null,
     "the spread BETWEEN groups (the means far apart)"
    ],
    [
     null,
     null,
     "the spread WITHIN groups (small: 1)"
    ],
    [
     null,
     null,
     "how many times the differences between groups exceed the noise within groups"
    ]
   ],
   "wniosek": "F = 27 — the groups clearly differ (p ≈ 0.001)."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "how much longer at noon (min)"
    },
    {
     "etykieta": "spread within a time of day (min)"
    }
   ],
   "dane": "_gr = [rano, poludnie, wieczor]; _pkt = [[i + 1 + (j - 2.5) * 0.06, float(v)] for i, g in enumerate(_gr) for j, v in enumerate(g)]\n_lin = [{\"xy\": [[i + 0.75, float(g.mean())], [i + 1.25, float(g.mean())]], \"kolor\": \"#a8442f\", \"etykieta\": [\"morning\", \"noon\", \"evening\"][i]} for i, g in enumerate(_gr)]\n_F, _p = float(wynik.statistic), float(wynik.pvalue)\n_rys = {\"punkty\": _pkt, \"linie\": _lin, \"zakres_y\": [2, 26],\n        \"opis\": f\"<p>Dots = measurements at each time of day (1 = morning, 2 = noon, 3 = evening), red lines = means. F = <b>{_F:.2f}</b>, p = <b>{_p:.4f}</b> → \" + (\"at least one time of day stands out — check in pairs (tukey_hsd).\" if _p < 0.05 else \"the differences between times of day get lost in the noise.\") + \"</p><p>You move the means apart (slider 1) → the spread BETWEEN grows → F goes up. You increase the spread within (slider 2) → the dots overlap → F goes down, although the means stay in place.</p>\"}",
   "pulapki": [
    {
     "etykieta": "equal means",
     "uwaga": "Without a real difference: F = 0.98, p = 0.40 — the lines of the means differ slightly, but that much comes from noise alone."
    },
    {
     "etykieta": "large spread within groups",
     "uwaga": "The same means as by default, but a spread of 4 min: F drops to 1.87, p = 0.19 — the dots of the groups overlap and the difference gets lost."
    }
   ]
  },
  "dalej": [
   [
    null,
    "ttest_ind (2 groups)"
   ],
   null,
   null,
   [
    null,
    "which test?"
   ]
  ]
 },
 "metoda-30-testowanie-hipotez-testy-ab-bonferroni": {
  "_nazwy": {
   "ile": "how_many",
   "testów": "tests",
   "naraz": "at_once",
   "alfa": "alpha",
   "próg": "threshold",
   "na": "per",
   "jeden": "one",
   "szansa": "chance",
   "fałszywego": "false",
   "alarmu": "alarms",
   "BEZ": "WITHOUT",
   "korekty": "correction"
  },
  "nazwa": "Bonferroni correction",
  "regula": "The Bonferroni correction: when you do many tests at once, you divide the significance threshold by their number (α / m).",
  "sens": "Without it, with 20 tests one of them almost surely \"comes out significant\" by chance.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "number of tests m"
    }
   ],
   "dane": "_rys = {'opis': f'Each test with α = 0.05 has a 5% chance of a false alarm. With {M} tests the chance that at least ONE gives a false alarm grows to <b>{1 - 0.95 ** int({M}):.0%}</b>. Bonferroni divides the threshold: p must be < 0.05 / {M} = {0.05 / int({M}):.4f}. Cautious — with many tests it is easy to miss real effects.'}",
   "pulapki": [
    {
     "uwaga": "With one test nothing changes: threshold 0.05, chance of a false alarm 5%."
    },
    {
     "etykieta": "20 tests without correction",
     "uwaga": "20 tests on data WITHOUT any differences: the chance that at least one gives p &lt; 0.05 is 64%. The correction lowers the threshold to 0.0025."
    },
    {
     "etykieta": "50 tests",
     "uwaga": "With 50 tests a false alarm is almost certain (92%), and the threshold after the correction is 0.001 — the correction is harsh and can miss real effects."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "which test?"
   ],
   [
    null,
    "multiple comparisons and p-hacking"
   ]
  ]
 },
 "lex-st-k-normalnosc": {
  "title": "Are the data a \"bell\"",
  "intro": "<p>Checking an assumption of many methods: a test (p) and a plot (where they deviate).</p>"
 },
 "metoda-31-test-normalnosci-rozkladu-1": {
  "_nazwy": {
   "dane": "data",
   "wynik": "result"
  },
  "nazwa": "stats.jarque_bera(data)",
  "regula": "stats.jarque_bera checks whether the data can come from the normal distribution (the bell), by looking at skewness and the heaviness of the tails at once.",
  "sens": "A small p → the data are not a bell. It works well with large samples (hundreds of observations).",
  "opis": "returns <code>.statistic</code> and <code>.pvalue</code>; no parameters to set. For small samples <code>stats.shapiro</code> is better. In the example <code>rng.lognormal(mean, sigma, size)</code> makes skewed data — <code>mean</code> and <code>sigma</code> are parameters of the LOGARITHM of the data, not the mean and standard deviation of the times themselves.",
  "inne_kody": [
   {
    "opis": "another example — adds: statistic"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    },
    {
     "etykieta": "amount of data"
    }
   ],
   "dane": "_l, _g = np.histogram(dane, bins=20)\n_p = float(stats.jarque_bera(dane).pvalue)\n_rys = {\"l\": _l.tolist(), \"g\": _g.tolist(), \"opis\": f\"<p>p = <b>{_p:.4f}</b> → \" + (\"you reject normality: the data do NOT look like a bell.\" if _p < 0.05 else \"no grounds to reject normality (it is not proof that they are normal).\") + f\"</p><p>Skewness {float(stats.skew(dane)):.2f}, kurtosis {float(stats.kurtosis(dane)):.2f}. With little data the test does not see deviations, with a lot it detects even small ones — look at the histogram and the Q-Q plot too.</p>\"}",
   "pulapki": [
    {
     "etykieta": "skewed, only 15 numbers",
     "uwaga": "A clearly skewed distribution, yet p = 0.61 — with 15 numbers the test has no power to detect it. Not rejecting ≠ normal data."
    },
    {
     "etykieta": "heavy tails, 3000 numbers",
     "uwaga": "Almost a bell (slightly heavy tails) and 3000 numbers: p ≈ 0. With large data the test rejects normality because of trifles that do not hurt t tests or regression — look at the Q-Q plot, not only at p."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "Q-Q plot"
   ],
   [
    null,
    "skewness"
   ],
   [
    null,
    "kurtosis"
   ]
  ]
 },
 "metoda-st-shapiro": {
  "_nazwy": {
   "dane": "data",
   "wynik": "result"
  },
  "nazwa": "stats.shapiro(data)",
  "regula": "stats.shapiro (the Shapiro-Wilk test) checks whether the data can come from the normal distribution — the most sensitive with small and medium samples.",
  "sens": "A small p → the data are not a bell; a large p → no evidence against (it is not yet proof of normality).",
  "opis": "returns <code>.statistic</code> (W, closer to 1 = more normal) and <code>.pvalue</code>; above 5000 numbers scipy warns that p may be inaccurate.",
  "inne_kody": [
   {
    "opis": "another example — adds: statistic"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "bell"
      ],
      [
       "slightly heavy tails"
      ],
      [
       "skewed (times)"
      ]
     ]
    },
    {
     "etykieta": "amount of data"
    }
   ],
   "dane": "_l, _g = np.histogram(dane, bins=20)\n_p = float(stats.shapiro(dane).pvalue)\n_rys = {\"l\": _l.tolist(), \"g\": _g.tolist(), \"opis\": f\"<p>p = <b>{_p:.4f}</b> → \" + (\"you reject normality: the data do NOT look like a bell.\" if _p < 0.05 else \"no grounds to reject normality (it is not proof that they are normal).\") + f\"</p><p>Skewness {float(stats.skew(dane)):.2f}, kurtosis {float(stats.kurtosis(dane)):.2f}. With little data the test does not see deviations, with a lot it detects even small ones — look at the histogram and the Q-Q plot too.</p>\"}",
   "pulapki": [
    {
     "etykieta": "skewed, only 15 numbers",
     "uwaga": "A clearly skewed distribution, yet p = 0.75 — with 15 numbers the test has no power to detect it. Not rejecting ≠ normal data."
    },
    {
     "etykieta": "heavy tails, 3000 numbers",
     "uwaga": "Almost a bell (slightly heavy tails) and 3000 numbers: p ≈ 0. With large data the test rejects normality because of trifles that do not hurt t tests or regression — look at the Q-Q plot, not only at p."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "Q-Q plot"
   ],
   null,
   [
    null,
    "which test?"
   ],
   [
    null,
    "normaltest and anderson"
   ]
  ]
 },
 "metoda-st-normaltest-anderson": {
  "_nazwy": {
   "dane": "data",
   "rodzaj": "kind",
   "normalne": "normal",
   "skośne": "skewed",
   "dwie": "two",
   "grupy": "groups",
   "prawie": "almost",
   "próg": "threshold"
  },
  "nazwa": "stats.normaltest(data)  /  stats.anderson(data)",
  "regula": "stats.normaltest(data) and stats.anderson(data) check whether the data look like the normal distribution (a bell). normaltest gives a p-value (small → not a bell); anderson gives a statistic and thresholds — when the statistic exceeds the threshold, you reject normality.",
  "sens": "<p>Normality is sometimes an assumption of a method (the t test, confidence intervals for small samples, regression residuals). The <code>normaltest</code> test (D'Agostino) combines skewness and kurtosis into one p-value. The <code>anderson</code> test (Anderson–Darling) looks harder at the tails and instead of a p-value gives thresholds for the levels 15%, 10%, 5%, 2.5%, 1% (<code>critical_values[2]</code> = 5%).</p><p>Siblings: <code>stats.shapiro</code> (the most powerful with small samples), <code>stats.jarque_bera</code>, <code>stats.kstest</code>. What you do after the result: the data are not normal → a non-parametric test (Mann–Whitney, permutation), a transformation (log), bootstrap — or with a large sample you calmly stay with the t test (CLT).</p>",
  "opis": "<p><code>stats.normaltest(dane)</code> → statistic, pvalue (needs at least 20 observations, otherwise a warning); <code>stats.anderson(dane, dist=\"norm\")</code> → statistic, critical_values, significance_level; <code>dist</code> — also \"expon\", \"logistic\". Since SciPy 1.17 the thresholds are being phased out and the p-value comes from <code>anderson(x, method=\"interpolate\").pvalue</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data"
    },
    null
   ],
   "dane": "_odrz = p < 0.05; _ad = ad.statistic > ad.critical_values[2]\n_o = f'normaltest p = {p:.3f} → ' + ('I reject normality' if _odrz else 'no grounds to reject') + f'; Anderson {ad.statistic:.2f} ' + ('&gt;' if _ad else '≤') + f' próg {ad.critical_values[2]}.'\nif rodzaj == 'skośne' and not _odrz: _o = f'<span class=\"zle\">The test did not detect the skewness</span> (p = {p:.3f}) — with n = {n} the tests are weak. The histogram and Q-Q show more.'\nif rodzaj == 'dwie grupy': _o += ' Two humps: each group is a bell, together — not. Test within groups.'\nif rodzaj == 'prawie normalne' and _odrz and n >= 2000: _o = f'<span class=\"zle\">Rejected for an almost-bell</span> (p = {p:.3f}) — with {n} observations the test catches small differences in the tails.'\n_rys = {'opis': _o, 'porownaj': {'p-value': round(float(p), 3), 'Anderson': round(float(ad.statistic), 2)}}",
   "pulapki": [
    {
     "etykieta": "a small sample (20) of skewed data",
     "uwaga": "The data are clearly skewed (prices), and with 20 observations the test does not reject normality (p ≈ 0.6). \"No evidence\" is not proof of normality — with a small sample the tests are weak; look at the Q-Q plot."
    },
    {
     "etykieta": "two groups in one dataset",
     "uwaga": "The height of women and men together gives two humps — the test rightly rejects normality, although EACH group on its own is a bell. Test within groups if the method assumes normality within groups (e.g. the t test)."
    },
    {
     "etykieta": "a huge sample, heavy tails",
     "uwaga": "With 2000 observations the test catches every small difference from the bell (here slightly heavier tails) — p ≈ 0, although the histogram looks almost normal. With large samples what counts is the plot and the size of the deviation, not the p-value alone."
    }
   ]
  },
  "dalej": [
   [
    null,
    "stats.shapiro (small samples)"
   ],
   null,
   [
    null,
    "Q-Q plot (probplot)"
   ],
   [
    null,
    "skewness"
   ],
   [
    null,
    "kurtosis"
   ],
   [
    null,
    "normal distribution"
   ]
  ]
 },
 "metoda-31-test-normalnosci-rozkladu-2": {
  "_nazwy": {
   "dane_x": "data_x",
   "teor": "theor",
   "dan": "actual",
   "nach": "slope",
   "wyr": "intercept"
  },
  "nazwa": "stats.probplot(data)  (Q-Q plot)",
  "regula": "stats.probplot prepares a Q-Q plot: it puts each number next to the place where it \"should\" be in the bell.",
  "sens": "Dots on a straight line → normal data; an arc → skewness; the letter S → heavy tails. It is a quick, visual check of normality.",
  "opis": "returns <code>(theoretical, data), (slope, intercept, r)</code>; <code>dist=\"norm\"</code> — what you compare with; <code>plot=plt</code> — draws the plot right away. The same plot in statsmodels: <code>sm.qqplot(dane, line=\"s\")</code>. After a Q-Q plot you usually check it numerically — <code>stats.shapiro</code>.<p>The same in statsmodels: <code>sm.qqplot(model.resid, line=\"s\")</code> (regression residuals); <code>line=\"45\"</code> — the line y = x (with <code>fit=True</code> the data are standardised first), <code>\"s\"</code> — a line fitted to the standard deviation, <code>\"r\"</code> — a regression line. In scipy: <code>stats.probplot(x, dist=\"norm\", plot=ax)</code>.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "bell"
      ],
      [
       "slightly heavy tails"
      ],
      [
       "skewed (times)"
      ]
     ]
    },
    {
     "etykieta": "amount of data"
    }
   ],
   "dane": "_rys = {\"punkty\": [[float(a), float(b)] for a, b in zip(teor, dan)], \"linie\": [{\"xy\": [[float(teor[0]), float(nach * teor[0] + wyr)], [float(teor[-1]), float(nach * teor[-1] + wyr)]], \"kolor\": \"#a8442f\", \"etykieta\": \"line\"}],\n        \"opis\": f\"<p>Each dot is one number: horizontally — where it should be in the bell, vertically — where it really is. r = <b>{r:.4f}</b>.</p><p>\" + (\"The dots lie along the line — the data look normal.\" if r > 0.995 else \"The dots bend away from the line: an arc bent upwards on the right = a tail to the right (skewness), an S shape = heavy tails.\") + \"</p>\"}",
   "pulapki": [
    {
     "etykieta": "skewed data",
     "uwaga": "Times (skewed): the dots form an arc bent upwards on the right, r = 0.93. The longest times are much further away than the bell \"allows\"."
    },
    {
     "etykieta": "bell, only 15 numbers",
     "uwaga": "Even a true bell with 15 numbers gives dots that \"wander\" slightly around the line (r = 0.984). Small deviations at the ends with a small sample are normal — do not draw conclusions from them."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "residual diagnostics"
   ]
  ]
 },
 "metoda-31-test-normalnosci-rozkladu-3": {
  "_nazwy": {
   "dane": "data",
   "wynik": "result"
  },
  "regula": "stats.kstest (Kolmogorov-Smirnov) measures the largest difference between the distribution of the data and a reference distribution.",
  "sens": "ks_2samp compares two samples with each other in this way (e.g. training data and new data). A small p → the distributions differ.",
  "opis": "<code>kstest(dane, stats.norm(mean, σ).cdf)</code> — against a reference distribution (the old form <code>kstest(dane, \"norm\", args=(mean, σ))</code> gives an error on the new SciPy 1.18); <code>ks_2samp(a, b)</code> — two samples; <code>alternative=</code> — the direction.<p><b>Note — the mean and σ from the same data:</b> a bell fitted to the data fits them better than it should, so the p from <code>kstest</code> comes out <b>too large</b> (the test is too lenient). Then use <code>stats.goodness_of_fit(stats.norm, dane, statistic=\"ks\")</code> — it fits the bell itself and computes the correct p (by simulation; <code>random_state=0</code> always gives the same result). An example with skewed data: kstest p = 0.38, goodness_of_fit p ≈ 0.05.</p>",
  "inne_kody": [
   {
    "opis": "another example — adds: exponential, ks_2samp"
   }
  ],
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "data",
     "opcje": [
      [
       "bell, mean 30"
      ],
      [
       "skewed"
      ]
     ]
    },
    {
     "opcje": [
      [
       "kstest, bell from the data"
      ],
      [
       "kstest without a reference"
      ],
      null
     ]
    }
   ],
   "dane": "_p = float(wynik.pvalue)\n_t = '''{A}'''\n_rys = {\"opis\": f\"<p>D = the largest distance between the distribution function of the data and that of the reference distribution; p = <b>{_p:.4f}</b>.</p>\" + (\"<p><span class='zle'>Without a reference</span> you compare with a bell with mean 0 and σ = 1 — data with a mean of about 30 cannot fit, even when they are a perfect bell.</p>\" if '\"norm\"' in _t else \"<p>goodness_of_fit fits the bell and checks by simulation how large a D happens with a true bell — this p is correct.</p>\" if 'goodness_of_fit' in _t else \"<p>A comparison with a bell whose mean and σ are taken from the same data — p comes out <span class='zle'>too large</span> (compare with goodness_of_fit).</p>\")}",
   "pulapki": [
    {
     "etykieta": "without a reference",
     "uwaga": "<code>kstest(dane, \"norm\")</code> without a reference compares with the bell N(0, 1). Data from a bell with a mean of 30: D = 1.0, p = 0 — \"reject normality\", although the data are normal. Give the bell: <code>stats.norm(mean, σ).cdf</code>."
    },
    {
     "etykieta": "skewed — KS does not see it",
     "uwaga": "Clearly skewed data (log-normal), a bell from the same data: kstest gives p = 0.38 — \"all right\". It is the fault of the form, not of the data: a bell fitted to the data fits too well. Switch the test to <b>goodness_of_fit</b>: p ≈ 0.05 (on the edge). Shapiro on the same data: p = 0.0014 — still the best for normality itself."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "Q-Q plot"
   ],
   null,
   [
    null,
    "stats.ecdf — the empirical distribution function"
   ]
  ]
 },
 "lex-st-k-tabele": {
  "title": "Category × category",
  "intro": "<p>Tables of counts: are two categorical variables related, and how strongly.</p>"
 },
 "metoda-33-test-chi-kwadrat-1": {
  "_nazwy": {
   "tabela": "table",
   "kampania": "campaign",
   "kupił": "bought",
   "nie": "no",
   "wynik": "result"
  },
  "nazwa": "stats.chi2_contingency(table)",
  "regula": "stats.chi2_contingency checks whether two categorical features are related — e.g. whether the percentage of buyers depends on the campaign.",
  "sens": "<p>It compares the numbers in the table with what you would expect if there were no relationship. A small p → there is a relationship.</p><p>You give the test COUNTS (how many people), not percentages. Each cell should have at least 5 in the \"expected\" ones (<code>wynik.expected_freq</code>) — otherwise the result is uncertain.</p>",
  "opis": "<code>correction=True</code> — the Yates correction for 2×2 (default); returns <code>.statistic</code>, <code>.pvalue</code>, <code>.dof</code>, <code>.expected_freq</code>. For a 2×2 table with expected values below 5: <code>stats.fisher_exact(tabela)</code> (an exact test).",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "how many would be in each cell if the campaign did NOT matter"
    ],
    [
     null,
     null,
     "how much each cell deviates from \"does not matter\""
    ],
    [
     null,
     null,
     "the sum of deviations"
    ],
    [
     null,
     null,
     "how rare such a result would be with no relationship"
    ],
    [
     null,
     null,
     "the function applies the Yates correction by default (correction=True) — that is why not 0.197; with correction=False you get 0.197"
    ],
    [
     null,
     null,
     "the expected values are only 2 and 3 (less than 5) — with such a small table compute Fisher's exact test"
    ]
   ],
   "wniosek": "p ≈ 0.2 by hand (without the correction), about 0.52 with the function and with Fisher — with 10 people a difference of 60% vs 20% may be chance. This example only shows the arithmetic: the expected values 2 and 3 are below 5, so in practice — Fisher."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "bought in A (out of 100)"
    },
    null
   ],
   "dane": "_w2 = stats.chi2_contingency(tabela, correction=not {K})\n_rys = {'opis': f'Percentages: A {int({A})}% vs B 45%. ' + ('<code>correction=True</code> (Yates, the default for 2×2) — more cautious: a smaller chi², a larger p.' if {K} else '<code>correction=False</code> — the result straight from the formula.') + f' The other version would give p = <b>{_w2.pvalue:.4f}</b>. When A ≈ 45 — there is no difference, p ≈ 1.'}",
   "pulapki": [
    {
     "uwaga": "By default, for a 2×2 table scipy applies the Yates correction (more cautious): p = 0.041. Without it p = 0.029. With a result close to the 0.05 threshold this one option changes the conclusion — say which version you compute."
    },
    {
     "etykieta": "percentages almost equal",
     "uwaga": "A 35% vs B 45%: p = 0.19 — with 100 people per group a difference of 10 percentage points is still too little."
    }
   ]
  },
  "dalej": [
   [
    null,
    "Cramér's V (strength)"
   ],
   [
    null,
    "chi² distribution"
   ],
   null,
   [
    null,
    "z-test of proportions"
   ]
  ]
 },
 "metoda-33-test-chi-kwadrat-3": {
  "_nazwy": {
   "tabela": "table",
   "Craméra": "Cramer"
  },
  "nazwa": "stats.contingency.association(table)  (Cramér's V)",
  "regula": "Cramér's V tells you how STRONGLY two categorical features are related: 0 — no relationship, 1 — one feature fully determines the other.",
  "sens": "<p>It is a \"correlation for categories\": chi-square says WHETHER there is a relationship, V — HOW large it is.</p><p>How to read V (a 2×2 table): below 0.1 — none, 0.1–0.3 — weak, 0.3–0.5 — moderate, above 0.5 — a strong relationship.</p>",
  "opis": "<code>method=\"cramer\"</code> (default) / <code>\"tschuprow\"</code> / <code>\"pearson\"</code> — the variant of the measure; a table with COUNTS, not percentages.",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "A: bought (out of 100)"
    },
    {
     "etykieta": "people × "
    }
   ],
   "dane": "_v = float(association(tabela, method=\"cramer\"))\n_oc = \"no\" if _v < 0.1 else \"a weak\" if _v < 0.3 else \"a moderate\" if _v < 0.5 else \"a strong\"\n_rys = {\"slupki\": [[\"A bought %\", {A}, \"#4a7a96\"], [\"B bought %\", 45, \"#c9a15a\"]], \"opis\": f\"<p>V = <b>{_v:.3f}</b> — {_oc} relationship between the campaign and buying. In each group {100 * {K}} people.</p><p>V describes the STRENGTH of the relationship and does not depend on the number of people; p (significance) — does.</p>\"}",
   "pulapki": [
    {
     "etykieta": "10 times more people",
     "uwaga": "The same percentages, 10 times more people: V stays at 0.155 (a weak relationship), and p drops from 0.04 to almost 0. Large data will make every small relationship \"significant\" — whether it is important is told by V."
    },
    {
     "etykieta": "equal percentages",
     "uwaga": "A 45% = B 45%: V = 0 — the campaign changes nothing."
    }
   ]
  },
  "dalej": [
   null,
   null,
   [
    null,
    "correlation (numbers)"
   ]
  ]
 },
 "lex-st-k-przedzialy": {
  "title": "Uncertainty of the result",
  "intro": "<p>The range in which the true value lies, comparing conversions and planning the sample size.</p>"
 },
 "metoda-st-t-interval": {
  "_nazwy": {
   "wagi": "weights",
   "od": "low",
   "do": "high",
   "liczone": "computed",
   "próby": "sample",
   "rozkład": "distribution",
   "jak": "pretend",
   "gdyby": "that",
   "było": "were",
   "znane": "known",
   "góry": "advance",
   "normalny": "normal",
   "szerokość": "width"
  },
  "regula": "stats.t.interval computes a confidence interval for the mean: the range in which — at a given confidence level — the true mean of the whole population lies.",
  "sens": "<p>More precisely than in the sentence above: \"95%\" refers to the METHOD: if the study were repeated many times, 95% of intervals computed this way would contain the true mean. The interval does NOT describe where 95% of the single weights lie.</p><p>A narrow interval = the mean is known precisely, a wide one = a lot of uncertainty.</p><p>Which distribution gives the bar:</p><ul><li>a mean, and you compute the spread from the same sample (almost always) → t with df = n − 1;</li><li>σ of the population known in advance (e.g. the producer's norm) → z, i.e. <code>stats.norm</code>;</li><li>a question about the spread itself (the variance) → <code>stats.chi2</code> with df = n − 1.</li></ul><p> With 6 measurements t = 2.57 instead of z = 1.96; with 30 — 2.05, with 1000 — 1.96, so with a large sample the difference disappears. A two-sided 95% interval is ppf(0.975), not ppf(0.95) — 2.5% for each tail.</p>",
  "opis": "<code>confidence</code> — the confidence level (0.95); <code>df</code> — degrees of freedom = n − 1; <code>loc</code> — the sample mean; <code>scale</code> — the SEM (<code>stats.sem</code>), NOT the standard deviation.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "how the mean floats"
    ],
    [
     null,
     null,
     "with 5 people the multiplier is 2.78 (instead of 1.96 — little data)"
    ],
    [
     null,
     null,
     "the lower bound"
    ],
    [
     null,
     null,
     "the upper bound"
    ]
   ],
   "wniosek": "The mean age of the population: about 28…40 years. 30 is in the middle → no evidence that it ≠ 30 (consistent with the t test)."
  },
  "sterowanie": {
   "kontrolki": [
    null,
    {
     "etykieta": "the bar",
     "opcje": [
      [
       "t (σ from the sample)"
      ],
      [
       "z (σ known)"
      ]
     ]
    }
   ],
   "dane": "_rys = {'min': 490, 'max': 504, 'przedzial': [float(od), float(do)], 'punkty': [{'x': float(wagi.mean()), 'et': 'mean', 'kolor': '#4a7a96'}, {'x': 500.0, 'et': 'norm 500', 'kolor': '#a8442f'}],\n        'opis': f'A higher confidence level = a <b>wider</b> interval (more certain, but less precise). ' + ('The 500 g norm lies OUTSIDE the interval → a significant difference at this level.' if do < 500 else 'The 500 g norm fits in the interval → at this level there is no evidence that the packs are too light.')}\nif \"{R}\" == \"norm\":\n    _t = stats.t.interval({C}, len(wagi) - 1, wagi.mean(), stats.sem(wagi))\n    _rys['opis'] += '<p>⚠ The z bar instead of t: width ' + format(float(do - od), '.2f') + ' g instead of ' + format(float(_t[1] - _t[0]), '.2f') + ' g with the t distribution — the interval is overconfident, because σ computed from 10 weights is uncertain too.</p>'",
   "pulapki": [
    {
     "etykieta": "99.9% confidence",
     "uwaga": "You want to be more certain → a wider interval: 493.1 … 500.9 (width 7.8 g instead of 3.7). You buy certainty with precision."
    },
    {
     "etykieta": "80% confidence",
     "uwaga": "80%: the interval is only 2.3 g, but every fifth such interval will miss the true mean."
    },
    {
     "etykieta": "z instead of t",
     "uwaga": "The same 10 weights, but the z bar (1.96) instead of t (2.26): the interval 495.4 … 498.6 — width 3.2 g instead of 3.7. Narrower means \"overconfident\": the spread computed from 10 weights is uncertain too, and t takes this into account. Use z only when you know σ in advance or the sample is large."
    }
   ]
  },
  "dalej": [
   null,
   null,
   null,
   [
    null,
    "chi² (interval for the spread)"
   ],
   [
    null,
    "norm.ppf (the z bar)"
   ]
  ]
 },
 "metoda-34-ab-testing-i-przedzialy-ufnosci-1": {
  "_nazwy": {
   "wizyty": "visits",
   "zakupy_a": "buys_a",
   "zakupy_b": "buys_b",
   "wspolna": "pooled"
  },
  "nazwa": "z-test for two proportions",
  "regula": "The z-test for two proportions checks whether the percentage of \"successes\" (purchases, clicks) in two versions of a page differs more than chance would give.",
  "sens": "<p>It is the basic A/B test for conversion.</p><p>In the statsmodels library the same is done by <code>proportions_ztest(count=[zakupy_a, zakupy_b], nobs=[wizyty_a, wizyty_b])</code> — <code>count</code> = the numbers of successes, <code>nobs</code> = the numbers of trials in the groups.</p>",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "conversions: 30% and 45%"
    ],
    [
     null,
     null,
     "the conversion \"if there were no difference\": 37.5%"
    ],
    [
     null,
     null,
     "how the difference of percentages floats"
    ],
    [
     null,
     null,
     "the difference in \"floats\""
    ],
    [
     null,
     null,
     "p-value"
    ]
   ],
   "wniosek": "z ≈ 2.2, p ≈ 0.03 — with 100 visits per group 15 percentage points are already significant."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "visits per group"
    }
   ],
   "dane": "_p = 2 * stats.norm.sf(abs(z))\n_rys = {'opis': f'Always 10% vs 12%, only the number of visits changes. p = <b>{_p:.4f}</b> → ' + ('significant.' if _p < 0.05 else 'the difference is not visible above the noise.') + ' The same difference of percentages is \"significant\" or not — depending on the amount of data.'}",
   "pulapki": [
    {
     "etykieta": "200 people per group",
     "uwaga": "10% vs 12% with 200 people: p = 0.52. A difference of 2 percentage points with such small groups is noise — an A/B test stopped too early."
    },
    {
     "etykieta": "10,000 people",
     "uwaga": "The same percentages, 10,000 people per group: z = 4.5, p ≈ 0. The difference did not grow — the certainty did."
    }
   ]
  },
  "dalej": [
   [
    null,
    "interval of the difference"
   ],
   [
    null,
    "how many people are needed?"
   ],
   null,
   [
    null,
    "the Bayesian version"
   ],
   [
    null,
    "percentage points vs lift"
   ]
  ]
 },
 "metoda-34-ab-testing-i-przedzialy-ufnosci-2": {
  "_nazwy": {
   "osób": "people",
   "w": "in",
   "każdej": "each",
   "grupie": "group",
   "konwersja": "conversion",
   "i": "and",
   "od": "low",
   "do": "high",
   "różnica": "difference"
  },
  "nazwa": "confidence interval of the difference (Wald)",
  "regula": "The confidence interval for the difference of proportions (Wald) shows not only WHETHER version B is better, but by HOW MUCH: the range of the possible difference in conversion.",
  "sens": "<p>When the interval includes 0 — it is not even known which version wins.</p><p>The formula under the hood: (pB − pA) ± 1.96 · √(pA(1−pA)/nA + pB(1−pB)/nB). With very small percentages (e.g. 0.5%) or small groups this approximate formula breaks down — then bootstrap.</p>",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "B better by 15 percentage points"
    ],
    [
     null,
     null,
     "how much the difference of two percentages \"floats\" with 100 people"
    ],
    [
     null,
     null,
     "95%: ±13 p.p."
    ],
    [
     null,
     null,
     "the interval: from +1.7 to +28.3 p.p."
    ]
   ],
   "wniosek": "The whole interval is above 0 → B is better; but by how much — from almost nothing (2 p.p.) to a lot (28 p.p.). 100 people are too few for a precise answer."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "people per group"
    },
    {
     "etykieta": "conversion of B (A = 0.10)"
    }
   ],
   "dane": "_od, _do = float(od) * 100, float(do) * 100\n_rys = {\"min\": -10, \"max\": 14, \"przedzial\": [max(-10.0, _od), min(14.0, _do)], \"punkty\": [{\"x\": 0.0, \"et\": \"0 = no difference\", \"kolor\": \"#4a7a96\"}, {\"x\": float(pB - pA) * 100, \"et\": \"difference\", \"kolor\": \"#a8442f\"}],\n        \"opis\": f\"<p>The band = the 95% interval of the difference B − A (percentage points), width <b>{_do - _od:.1f} p.p.</b> \" + (\"The whole band &gt; 0 → <b>B is better</b>.\" if _od > 0 else (\"The whole band &lt; 0 → <b>B is worse</b>.\" if _do < 0 else \"The band includes 0 → <b>it is not known</b> which version is better.\")) + \"</p><p>Each step of the switch is 4× more people → the band roughly 2× narrower. The same difference of 2 p.p. gets lost in the noise with 250 people, with 16,000 — it is certain.</p>\"}",
   "pulapki": [
    {
     "etykieta": "250 people",
     "uwaga": "A difference of +2 p.p., but the interval from −3.5 to +7.5 p.p. — B may just as well be worse. A small sample = a wide interval."
    },
    {
     "etykieta": "16,000 people",
     "uwaga": "The same difference, the interval +1.3 … +2.7 p.p. — you know that B wins and roughly by how much."
    }
   ]
  },
  "dalej": [
   [
    null,
    "z-test of proportions"
   ],
   [
    null,
    "how many people are needed?"
   ],
   [
    null,
    "interval of the mean"
   ]
  ]
 },
 "metoda-34-ab-testing-i-przedzialy-ufnosci-3": {
  "_nazwy": {
   "konwersja": "conversion",
   "i": "and",
   "oczekiwana": "expected",
   "alfa": "alpha",
   "moc": "power",
   "potrzeba": "needed",
   "w": "in",
   "KAŻDEJ": "EACH",
   "grupie": "group"
  },
  "nazwa": "power analysis — sample size",
  "regula": "Power analysis computes how many people are needed in each group of an A/B test to detect a difference of a given size.",
  "sens": "<p>You compute it BEFORE the test — too small a sample is a test that will not show anything anyway.</p><p>Power = the chance that the test detects a difference if it really exists (usually 80%). α = the chance of a false alarm (usually 5%). The result is most strongly affected by the size of the difference you want to detect.</p><p>The panel and \"On 5 numbers\" compute with the same formula (the mean percentage p̄ of both groups). Other calculators (e.g. with p1(1 − p1) + p2(1 − p2) or statsmodels with Cohen's h) give a result differing by a few people — that is not an error, just another variant of the approximation.</p>",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "α = 5%, two-sided"
    ],
    [
     null,
     null,
     "power 80%"
    ],
    [
     null,
     null,
     "the mean percentage in both groups"
    ],
    [
     null,
     null,
     "the \"noise\" of the percentages in both groups (the same formula as in the panel)"
    ],
    null,
    [
     null,
     null,
     "a half as large effect (30% → 37.5%, p_sr = 0.3375) → almost 4× more people"
    ]
   ],
   "wniosek": "A large effect (15 p.p.) can be checked on about 164 people per group; half of that effect — on about 624."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "effect (difference in conversion)"
    },
    {
     "etykieta": "power"
    }
   ],
   "dane": "_rys = {'opis': f'To detect a rise in conversion from 10% to {(0.10 + float({E})):.1%} with a power of {float({MOC}):.0%}, you need about <b>{int(np.ceil(n))}</b> people in each group. A half as large effect → about FOUR times more data. Power = the chance of detecting an effect that really exists.'}",
   "pulapki": [
    {
     "etykieta": "a difference of 0.5 p.p.",
     "uwaga": "You want to detect 10% → 10.5%: you need 57,764 people in EACH group. Detecting a 4 times smaller difference costs about 16 times more data (a square!)."
    },
    {
     "etykieta": "power 90%",
     "uwaga": "Power 90% instead of 80% (you miss a real difference less often): 5144 instead of 3843 people per group."
    }
   ]
  },
  "dalej": [
   [
    null,
    "z-test of proportions"
   ],
   [
    null,
    "Cohen's d"
   ],
   [
    null,
    "choosing n"
   ],
   [
    null,
    "test power, type I and II errors"
   ]
  ]
 },
 "metoda-34-ab-testing-i-przedzialy-ufnosci-4": {
  "_nazwy": {
   "czasów": "times_of",
   "obsługi": "service",
   "prawoskośne": "right_skewed",
   "czasy": "times",
   "wynik": "result",
   "od": "low",
   "do": "high",
   "z": "of",
   "próby": "sample",
   "przedział": "interval",
   "szerokość": "width"
  },
  "nazwa": "stats.bootstrap(data, statistic)",
  "regula": "stats.bootstrap computes a confidence interval without formulas.",
  "sens": "It draws a \"new sample\" from your data thousands of times (with replacement), computes the statistic on it and looks at how much it varies. It works for the median, percentiles and other measures for which there is no simple formula.",
  "opis": "<code>(dane,)</code> — a tuple (even with one sample, with a comma!); <code>confidence_level</code> — the confidence; <code>n_resamples</code> — how many draws; <code>method=\"percentile\"</code> / <code>\"BCa\"</code> (default); <code>random_state</code> — repeatability.",
  "na5": {
   "kroki": [
    [
     null,
     null,
     "drawing WITH replacement: the same number can come up several times"
    ],
    [
     null,
     null,
     "another \"new sample\" from the same data"
    ],
    [
     null,
     "[1000 elements]",
     "1000 such samples → 1000 medians"
    ],
    [
     null,
     null,
     "the middle 95% of the medians = the interval"
    ]
   ],
   "wniosek": "The interval comes out wide (2…13): with 5 numbers the drawing sometimes takes 13 three times — little data = large uncertainty. With hundreds of data points the interval narrows."
  },
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "how many customers in the data"
    },
    {
     "etykieta": "statistic",
     "opcje": [
      [
       "median"
      ],
      [
       "mean"
      ]
     ]
    },
    null,
    null
   ],
   "dane": "_bd = wynik.bootstrap_distribution\n_l, _g = np.histogram(np.clip(_bd, 4, 18), bins=np.linspace(4, 18, 57))\n_rys = {\"l\": _l.tolist(), \"g\": _g.tolist(), \"pasmo\": [float(od), float(do)], \"linie\": [{\"x\": float({ST}(czasy)), \"etykieta\": \"from the sample\", \"kolor\": \"#a8442f\"}],\n        \"opis\": f\"<p>Bars = the results ({'median' if {ST} is np.median else 'mean'}) z {NR} new samples drawn with replacement from your {N} times. The blue band = the middle {round({CL} * 100)}% = the confidence interval, width <b>{float(do - od):.2f} min</b>.</p><p>Each step of the switch is 4× more customers → the band about 2× narrower. With 10 customers the histogram of the median is ragged (the median can take only a few values) — the interval is then uncertain. The mean gives a smoother histogram, but with skewed data it is larger than the median (the tail pulls it).</p>\"}\n_rys['opis'] += '<p>' + ('More confidence (<b>confidence_level</b>) = a wider band: to hit the true value more often, you have to cover more possibilities.' if {CL} > 0.95 else 'Less confidence = a narrower band, but it misses the true value more often (every 10th time at 90%).' if {CL} < 0.95 else 'The standard in reports: 95%.') + (' Only 200 draws (<b>n_resamples</b>): the edges of the band are ragged and with another random_state they would come out different — for a report 2000+ (scipy default 9999).' if {NR} < 1000 else '') + '</p>'",
   "pulapki": [
    {
     "etykieta": "only 10 times",
     "uwaga": "With 10 numbers the interval of the median is 7.4 min wide (6.5 … 13.9). Bootstrap will not \"conjure up\" information — with a small sample the interval is wide."
    },
    {
     "etykieta": "mean instead of median",
     "uwaga": "For the same 40 times the mean is 12.2, and the median 11.2 — with skewed data these are two different answers. Bootstrap computes the interval for whatever you ask it about."
    },
    {
     "etykieta": "99% confidence",
     "uwaga": "<code>confidence_level=0.99</code>: the interval 9.07 … 14.16 (width 5.08) instead of 9.33 … 13.61 (4.28) at 95%. More confidence = a wider band — to miss less often, you have to cover more."
    }
   ]
  },
  "dalej": [
   null,
   [
    null,
    "permutation test"
   ],
   null
  ]
 },
 "metoda-34-ab-testing-i-przedzialy-ufnosci-5": {
  "_nazwy": {
   "rozkład": "distribution",
   "konwersji": "of_conversion",
   "lepsze": "better",
   "od": "than"
  },
  "nazwa": "Bayesian A/B test (Beta distribution)",
  "regula": "A Bayesian A/B test, instead of a p-value, directly gives the chance that version B is better than A (e.g. 96%).",
  "sens": "<p>The conversion of each version is described by the distribution Beta(1 + successes, 1 + failures), and the chance is computed by drawing.</p><p>\"P(B better) = 0.96\" is not the same as p = 0.04 from a z test. Bayes answers the question that business usually asks; the p-value — the question \"how strange would the data be if there were no difference\".</p><p><b>Two caveats.</b> (1) \"B is better\" does not say by HOW MUCH — a 99% chance of a gain of 0.1 p.p. may not be worth rolling out. Look also at the mean difference and the chance of a gain that pays off (panel: \"at least 1 p.p.\"). (2) Do not end the test the moment the result first crosses 95% — with frequent peeking chance easily \"wins\". Decide in advance how many people you collect (power analysis), and decide after collecting.</p>",
  "sterowanie": {
   "kontrolki": [
    {
     "etykieta": "purchases A (out of 1000)"
    },
    {
     "etykieta": "purchases B (out of 1000)"
    }
   ],
   "dane": "_p = (B > A).mean()\n_r = float((B - A).mean() * 100)\n_p1 = float((B - A > 0.01).mean())\n_rys = {'opis': f'P(B better) = <b>{_p:.1%}</b> — directly the chance that B has a higher true conversion. ' + ('> 95% → roll out B.' if _p > 0.95 else '< 5% → A is better.' if _p < 0.05 else 'Uncertain — collect only up to the number of people planned in advance.') + f'<p>By how much: B on average <b>{_r:+.1f} p.p.</b>; the chance that B is better by at least 1 p.p.: <b>{_p1:.0%}</b>.</p>'}",
   "pulapki": [
    {
     "etykieta": "the same number of purchases",
     "uwaga": "With equal results P(B better) = 0.5 — a coin. It is not 0, because the data do not prove that the versions are identical."
    },
    {
     "etykieta": "B is worse",
     "uwaga": "80 purchases in B with 100 in A: P(B better) = 0.06 — i.e. a 94% chance that A is better. The same number answers both questions."
    }
   ]
  },
  "dalej": [
   [
    null,
    "z-test of proportions"
   ],
   [
    null,
    "interval of the difference"
   ],
   [
    null,
    "drawing with rng"
   ]
  ]
 }
});
