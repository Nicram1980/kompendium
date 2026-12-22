# Kompendium — Python · Data Analysis · Machine Learning

About the project: what it is, what it does, how it was built and where it is going.
Status: December 2026.

## 1. What it is and where to start

Kompendium is an interactive website for learning data analysis and machine learning in Python.
It grew out of my own DA/ML study notes, rebuilt into a site where every example can be run and changed.

The site answers three questions:
- **I want to understand** — the Compendium tab: theory, Concept glossary, model cards, guides.
- **I am looking for a tool** — the Lexicon tab: a function, method or model with working code.
- **I want to practise** — Workshop (exercises) and Lab (Live formulas, Block builder, Sandbox).

**Where to start:** on first launch the **“Start here”** screen opens.
It leads in 9 steps from a question to a decision, with links to entries and exercises.
Complete beginners get their own path: installation → first steps in the Block builder.

The whole site works in two languages — the **PL | EN** switch in the top right corner.

### In numbers
| what | how many |
|---|---|
| Lexicon entries (each with a “What if…” panel) | 997 |
| all entries (tools, concepts, theory, guides) | 2369 |
| concepts in the Concept glossary | 330 |
| parameters and attributes in the Parameter glossary | 732 + 171 |
| model cards | 30 |
| Live formulas | 43 |
| exercises in the pool (no AI) | 311 |
| entries in English | 2750 |
| links between entries (0 broken) | 12,118 |

## 2. What is inside and how it works

### An entry — one standard for all
Every entry is built the same way:
1. **The idea in plain words** — what it does and why, on small data.
2. **One short piece of code** that you can change and run straight away.
3. **A “What if…” panel** — knobs and 2–3 traps. Every trap is checked by running it, and its cause is visible in the code.
4. **“Under the hood”** — the formula, a NumPy version or plain Python.
5. **“Next”** — what you usually do right after.

Only the entry’s summary and the knobs are visible at first. Description, code and tables are collapsed, and the site remembers what you expanded.

### ML models
- Every model has its own entry with a **table of all parameters and attributes** (★ important / sometimes / rare).
- The tables are **read from the installed libraries**, with the library version next to the table — not copied by hand.
- The **➕** button in the table adds a parameter to the code with its default value.
- **Shared charts** computed from the user’s code: decision boundary (classification), points with a line and R² (regression), cluster colours (clustering), “before → after”.
- The **Parameter glossary** works both ways: from a parameter to every entry that uses it.
- **Model cards** answer “is this the model for me and how does it think”. The entry answers “how do I set it up in code”.
- Learning path: concept → card → entry → Live formula → exercise.

### Libraries
scikit-learn, pandas, NumPy, SciPy, statsmodels, matplotlib / seaborn, SQL (SQLite), XGBoost, LightGBM, CatBoost, Keras, PyTorch, torchvision, YOLO / SAM, Hugging Face, Prophet, MLflow, stable-baselines3.

### Python in the browser and beyond
- Examples run on **Python in the browser** (Pyodide). It loads only when you first run code, so reading alone is fast.
- Libraries that do not run in the browser (Keras, PyTorch, XGBoost…) show **real results computed in advance** by that library in their panels.
- Your own code with those libraries runs via **“▶ Run on my computer”** (local Python) or **Colab** / an `.ipynb` notebook.
- The site checks the computer itself. If a library is missing, it offers a one-click install or Colab.
- Errors are explained in plain language: line number, “Typo? Did you mean `result`”, the closest column or parameter name.

### Workshop — exercises
- **Pool without AI** — 311 exercises with their own data, including ML, neural networks and longer tasks “from a messy export to a conclusion for the boss”.
- Two separate choices: **difficulty level** and **level of help** (4 levels, switch in the editor).
- Grading **by result** — what counts is the outcome, not identical code.
- **Exercise generator with Claude** (for people with their own Claude Code): every new exercise is checked like the pool — the model solution is run, and the help levels match the solution.

### Lab
- **Live formulas** (43) — statistics, regression, classification, neural networks, text. A slider changes the data, and the chart and result update live. Next to it: library code and plain Python.
- **Block builder** — `def` and `class` assembled from blocks, live code and step-by-step execution (function memory, objects), with challenges.
- Chart builder and Sandbox.

### Toolbox — environment, Git, deployment
Step-by-step guides, one topic per screen:
- **Git** — from the first commit to a Pull Request.
- **From model to user** — saving the model → FastAPI → tests → Docker container → cloud → monitoring and drift.

Command output comes from real runs, and typical mistakes are shown in boxes.

### Search
- Words, typos, PL / EN synonyms.
- **Search by meaning** — text vectors (multilingual-e5-small model) computed once by a script. The model runs only for the query, with no vector database.
- “All ways” mode and the pair “entry + glossary concept”.

### Feedback
The **💬 Feedback** button sends a note about the whole site or a single entry as an issue on GitHub. No key in the page and no personal data.

## 3. Behind the scenes — how it was built

To be honest about who does what: **the content (descriptions, examples, panels) is written by AI (Claude) on my instructions**.
I set the standard, decide and accept every step.
Scripts do the tedious part: they look for gaps, assemble, link and check.

- **A GitHub repository instead of packages.** Changes go in small steps, each with history in git. For a bigger change: first a sample on one entry, then the rest.
- **Tests after every save (GitHub Actions).** JS syntax, duplicates, broken links, glossary, “every model has a table”, search on a set of test queries, walls of text, HTML tags.
- **Code radar.** It scans all the code in Kompendium (AST) and extracts library names: functions, methods, parameters, attributes, models. It checks that each one has a description, and gaps go to a list.
- **Parameter tables straight from the libraries** — sklearn, Keras, PyTorch, statsmodels, XGBoost, LightGBM, CatBoost, torchvision, ultralytics.
- **Generated parts.** Parameter glossary, search index (PL and EN), “See also”, table of contents, Colab notebooks, search vectors.
- **Every example is run.** The output under the code comes from a real run. “What if…” panels are tested in every combination of switches and in the browser (Playwright: screenshots, JS and Python errors).
- **Readability checks.** Meaningful names in code, sentences up to 30 words, a screen test at two window widths — all measured by scripts.
- **A site without a server.** HTML / JS + Python in the browser. AI features go through a local bridge to the user’s own Claude Code.
- **The English version lives in separate files** next to the Polish one, with automatic checks (code matches the Polish version, no Polish letters, decimal points).

### Decisions and why
- **Repository and tests after every change** — with over 2000 entries, checking by hand is not enough.
- **Parameters from the libraries, not copied** — a table will not silently go out of date with a new version.
- **Only traps checked by running them** — numbers in descriptions come from the output, not from memory.
- **Idea first, formulas last** — the site should be clear even to a complete beginner.
- **One standard first, automation later** — the auto-author is meant to imitate a finished standard, so it waits until everything is written in it.
- **Acceptance gate** — nothing goes on the site without a human decision.
- **No own language model** — we use a ready one (Claude) and small models where they are enough.

## 4. Plans (goals, not current state)

- **Auto-author** — finds missing information (official library documentation only), turns it into the Kompendium standard and adds it in the right place. For an ML model, everything at once: table, example, panel with traps, glossary, “Next”.
  Gate: the entry waits in a queue for acceptance, and search by meaning checks that the concept is really missing. A prototype exists.
- **Review model** — a small model predicts which concept a person will forget soonest and suggests it for review. It will start once there is enough data.
- **Data collection — local only.** Exercise results, time, opened entries, searches, no personal data. Nothing is sent automatically. In Workshop → “Your learning” the user sees the records, can clear them or turn them off, and decides whether to pass anything on.
- More content based on feedback: new ideas in the Block builder (“Find the bug”), more results from the cloud, model variants that today only get a mention.

## 5. What to install and what it unlocks

| you have | what works |
|---|---|
| just a browser + internet | reading, search, all “What if…” panels, running examples (Python in the browser), pool exercises, Lab |
| + Python 3 | start via `START-Kompendium` (local server), “▶ Run on my computer” for plain Python |
| + Keras / TensorFlow / PyTorch (install from the site) | your own neural network code on your computer; without them — Colab for free |
| + Node.js and your own Claude Code (Claude account) | AI exercise generator, help with code, grading solutions |

What is installed and what is missing is shown in **Workshop → 🔧 This computer**.
Details: `WYMAGANIA.txt` (in Polish).

## Licence
[CC BY-NC-SA 4.0](LICENSE) — free for self-study and for classes that are free for participants.
Paid courses, training and other commercial use — please contact the author (address in the `LICENSE` file).

Author: Marcin Bętkowski (GitHub: Nicram1980).
