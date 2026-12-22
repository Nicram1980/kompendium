// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-ml-sieci-01": {
  "title": "First network: points in a circle",
  "sytuacja": "<p>There are 300 points on a target: some in the middle, others on a ring around them. No straight line will separate them. You check whether a small neural network with one hidden layer (10 neurons) can cope.</p><p>How many epochs did it train, what is its accuracy on training and on the test set, and what shapes do its weight arrays have?</p>",
  "dane": "the arrays <code>X</code> (2 coordinates) and <code>y</code> (0 = ring, 1 = middle) from <code>make_circles</code> in the starter code; test set 30%, <code>random_state=0</code>; <code>learning_rate_init=0.01</code>; <code>max_iter=2000</code>.",
  "odpowiedz": "the number of epochs, the accuracy on training and on the test set (3 decimal places) and the shapes of the weights + a one-sentence conclusion.",
  "wniosek": "After 349 epochs the network gets 0.989 of the test points right; it has two weight arrays — (2, 10): from 2 inputs to 10 neurons and (10, 1): from 10 neurons to one output.",
  "html": "<p>There are 300 points on a target: some in the middle, others on a ring around them. No straight line will separate them. You check whether a small neural network with one hidden layer (10 neurons) can cope.</p><p>How many epochs did it train, what is its accuracy on training and on the test set, and what shapes do its weight arrays have?</p><p><b>Data:</b> the arrays <code>X</code> (2 coordinates) and <code>y</code> (0 = ring, 1 = middle) from <code>make_circles</code> in the starter code; test set 30%, <code>random_state=0</code>; <code>learning_rate_init=0.01</code>; <code>max_iter=2000</code>.</p><p><b>Answer:</b> the number of epochs, the accuracy on training and on the test set (3 decimal places) and the shapes of the weights + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: a network with one layer of 10 neurons (learning_rate_init=0.01, max_iter=2000, random_state=0)\nnet = ___\n\n# TODO: train; print the number of epochs (n_iter_), accuracy on training and test set, weight shapes (coefs_)\n",
  "solution": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nnet = MLPClassifier(hidden_layer_sizes=(10,), learning_rate_init=0.01, max_iter=2000, random_state=0)\nnet.fit(X_train, y_train)\nprint(\"Training epochs:\", net.n_iter_)\nprint(f\"Accuracy — training: {net.score(X_train, y_train):.3f}, test: {net.score(X_test, y_test):.3f}\")\nprint(\"Weight shapes:\", [w.shape for w in net.coefs_])\n",
  "stopnie": {
   "1": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\n",
   "2": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: a network with one layer of 10 neurons (learning_rate_init=0.01, max_iter=2000, random_state=0)\nnet = ___\n\n# TODO: train; print the number of epochs (n_iter_), accuracy on training and test set, weight shapes (coefs_)\n",
   "3": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nnet = MLPClassifier(hidden_layer_sizes=(___,), learning_rate_init=0.01, max_iter=2000, random_state=0)\nnet.fit(X_train, y_train)\nprint(\"Training epochs:\", net.___)\nprint(f\"Accuracy — training: {net.score(X_train, y_train):.3f}, test: {net.score(___, y_test):.3f}\")\nprint(\"Weight shapes:\", [w.shape for w in net.___])\n",
   "4": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n# hidden_layer_sizes=(10,) = one hidden layer with 10 neurons (the comma = a tuple)\nnet = ___(hidden_layer_sizes=(10,), learning_rate_init=0.01, max_iter=2000, random_state=0)\nnet.fit(X_train, y_train)\n# n_iter_ = how many epochs (passes through the data) the training took\nprint(\"Training epochs:\", net.n_iter_)\nprint(f\"Accuracy — training: {net.___(X_train, y_train):.3f}, test: {net.score(X_test, y_test):.3f}\")\n# coefs_ = a list of weight arrays, one between each pair of layers\nprint(\"Weight shapes:\", [w.___ for w in net.coefs_])\n"
  },
  "wynik": "Training epochs: 349\nAccuracy — training: 0.986, test: 0.989\nWeight shapes: [(2, 10), (10, 1)]\n"
 },
 "pz-ml-sieci-02": {
  "title": "Without activation a network is just a straight line",
  "sytuacja": "<p>An activation function is a \"bend\" that a neuron applies to its result before passing it on. Without a bend (activation <code>identity</code>) the whole network, however many neurons it has, draws only a straight boundary.</p><p>Check it on the points in a circle: what accuracy does the same network give with four different activations?</p>",
  "dane": "the arrays <code>X</code>, <code>y</code> from <code>make_circles</code> in the starter code; test set 30%, <code>random_state=0</code>; 10 neurons, <code>solver=\"lbfgs\"</code>; <code>max_iter=3000</code>.",
  "odpowiedz": "the test accuracy for <code>identity</code>, <code>logistic</code>, <code>tanh</code>, <code>relu</code> (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "Without activation (identity) the network gets only 0.411 right — worse than a coin toss, because a straight line cannot separate the circle from the ring; with every \"bending\" activation (logistic and tanh 0.989 each, relu 0.978) the network almost never makes a mistake.",
  "kartkaDodatek": {
   "cel": "<p><b>What do we calculate?</b> One pass through a tiny network: 2 inputs → 2 neurons with ReLU → 1 output with a sigmoid (probability of class 1).</p><p><b>Why?</b> To see what an activation does: ReLU turns negatives into 0, the sigmoid turns any number into a probability from 0 to 1.</p>",
   "tabela": {
    "naglowki": [
     "What",
     "Value"
    ],
    "wiersze": [
     [
      "input x",
      "[2, 1]"
     ],
     [
      "neuron A: weights",
      "[0.5, −1.0], no bias"
     ],
     [
      "neuron B: weights",
      "[1.0, 2.0], no bias"
     ],
     [
      "output: weights",
      "[1.0, 0.5], bias −1"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. Hidden neurons — weighted sum",
     "opis": "<ol><li>Multiply each input by the neuron's weight.</li><li>Add up the results.</li></ol>",
     "linie": [
      {
       "dz": "0.5 × 2 + (−1) × 1",
       "odp": 0,
       "skad": "neuron A"
      },
      {
       "dz": "1 × 2 + 2 × 1",
       "odp": 4,
       "skad": "neuron B"
      }
     ],
     "znaczy": "Neuron A gave 0, neuron B gave 4."
    },
    {
     "tytul": "Step 2. ReLU",
     "opis": "<ol><li>ReLU: a negative number → 0, a positive number stays.</li></ol>",
     "linie": [
      {
       "dz": "0",
       "odp": 0,
       "skad": "ReLU(0) = 0"
      },
      {
       "dz": "4",
       "odp": 4,
       "skad": "ReLU(4) = 4"
      }
     ],
     "znaczy": "Nothing changed here, but if neuron A had given e.g. −3, ReLU would turn it into 0 — that is the \"bend\"."
    },
    {
     "tytul": "Step 3. Output and sigmoid",
     "opis": "<ol><li>Multiply the results from step 2 by the output weights, add them up, add the bias −1.</li><li>Sigmoid: 1 : (1 + e^(−z)) — on a calculator e^(−1) ≈ 0.368.</li></ol>",
     "linie": [
      {
       "dz": "1 × 0 + 0.5 × 4 − 1",
       "odp": 1,
       "skad": "z at the output"
      },
      {
       "dz": "1 : (1 + e^(−1))",
       "odp": 0.731,
       "skad": "probability of class 1",
       "tol": 0.002
      }
     ],
     "znaczy": "The network gives a probability of about 0.73 → with the threshold 0.5 it says \"class 1\"."
    }
   ],
   "wniosek": "<p>A network is multiplications and additions interleaved with activations. Without activations the successive multiplications could be folded into one — and the network would be a plain straight line (that is why <code>identity</code> loses on the circle).</p>",
   "dalej": "<p><b>What usually comes next:</b> the result is compared with the true class (the loss, e.g. cross-entropy) and the weights are corrected (backpropagation) — this is what <code>fit</code> does.</p>"
  },
  "html": "<p>An activation function is a \"bend\" that a neuron applies to its result before passing it on. Without a bend (activation <code>identity</code>) the whole network, however many neurons it has, draws only a straight boundary.</p><p>Check it on the points in a circle: what accuracy does the same network give with four different activations?</p><p><b>Data:</b> the arrays <code>X</code>, <code>y</code> from <code>make_circles</code> in the starter code; test set 30%, <code>random_state=0</code>; 10 neurons, <code>solver=\"lbfgs\"</code>; <code>max_iter=3000</code>.</p><p><b>Answer:</b> the test accuracy for <code>identity</code>, <code>logistic</code>, <code>tanh</code>, <code>relu</code> (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: for each activation: a network of 10 neurons (max_iter=3000, solver=\"lbfgs\", random_state=0), test accuracy\nfor act_name in [\"identity\", \"logistic\", \"tanh\", \"relu\"]:\n    ___\n",
  "solution": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor act_name in [\"identity\", \"logistic\", \"tanh\", \"relu\"]:\n    net = MLPClassifier(hidden_layer_sizes=(10,), activation=act_name, max_iter=3000, solver=\"lbfgs\", random_state=0)\n    net.fit(X_train, y_train)\n    print(f\"{act_name}: test {net.score(X_test, y_test):.3f}\")\n",
  "stopnie": {
   "1": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\n",
   "2": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: for each activation: a network of 10 neurons (max_iter=3000, solver=\"lbfgs\", random_state=0), test accuracy\nfor act_name in [\"identity\", \"logistic\", \"tanh\", \"relu\"]:\n    ___\n",
   "3": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor act_name in [\"identity\", \"logistic\", \"tanh\", \"relu\"]:\n    net = MLPClassifier(hidden_layer_sizes=(10,), activation=___, max_iter=3000, solver=\"lbfgs\", random_state=0)\n    net.___(X_train, y_train)\n    print(f\"{act_name}: test {net.score(X_test, ___):.3f}\")\n",
   "4": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nfor act_name in [\"identity\", \"logistic\", \"tanh\", \"relu\"]:\n    # activation = the activation function in the hidden layer (in sklearn you give it by name)\n    net = MLPClassifier(hidden_layer_sizes=(10,), activation=act_name, max_iter=3000, solver=___, random_state=0)\n    net.fit(X_train, y_train)\n    print(f\"{act_name}: test {net.___(X_test, y_test):.3f}\")\n"
  },
  "wynik": "identity: test 0.411\nlogistic: test 0.989\ntanh: test 0.989\nrelu: test 0.978\n"
 },
 "pz-ml-sieci-03": {
  "title": "Network and wines: scaling again",
  "sytuacja": "<p>A neural network learns in small steps, correcting the weights. When one wine feature has values in the thousands and another below one, the steps are tuned \"for\" the big one — and training falls apart.</p><p>Compare the network without scaling and with scaling: test accuracy and the number of training epochs.</p>",
  "dane": "the public <b>wine</b> dataset (sklearn) in the starter code; test set 30% with <code>stratify</code>, <code>random_state=0</code>; 20 neurons; <code>max_iter=2000</code>.",
  "odpowiedz": "accuracy (3 decimal places) and the number of epochs for both versions + a one-sentence conclusion.",
  "wniosek": "Without scaling the network gives up after 12 epochs with an accuracy of 0.389 (almost guessing between three cultivars), while with scaling it trains for 485 epochs and gets 1.000 — before a network, scaling is a must.",
  "html": "<p>A neural network learns in small steps, correcting the weights. When one wine feature has values in the thousands and another below one, the steps are tuned \"for\" the big one — and training falls apart.</p><p>Compare the network without scaling and with scaling: test accuracy and the number of training epochs.</p><p><b>Data:</b> the public <b>wine</b> dataset (sklearn) in the starter code; test set 30% with <code>stratify</code>, <code>random_state=0</code>; 20 neurons; <code>max_iter=2000</code>.</p><p><b>Answer:</b> accuracy (3 decimal places) and the number of epochs for both versions + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: a network of 20 neurons (max_iter=2000, random_state=0) without scaling\nraw_net = ___\n\n# TODO: the same network in a pipeline with StandardScaler\n# TODO: test accuracy and the number of epochs (n_iter_; in a pipeline: the last step [-1])\n",
  "solution": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nraw_net = MLPClassifier(hidden_layer_sizes=(20,), max_iter=2000, random_state=0).fit(X_train, y_train)\nscaled_net = make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=(20,), max_iter=2000, random_state=0)).fit(X_train, y_train)\nprint(f\"Without scaling: test {raw_net.score(X_test, y_test):.3f}, epochs {raw_net.n_iter_}\")\nprint(f\"With scaling:    test {scaled_net.score(X_test, y_test):.3f}, epochs {scaled_net[-1].n_iter_}\")\n",
  "stopnie": {
   "1": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\n",
   "2": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: a network of 20 neurons (max_iter=2000, random_state=0) without scaling\nraw_net = ___\n\n# TODO: the same network in a pipeline with StandardScaler\n# TODO: test accuracy and the number of epochs (n_iter_; in a pipeline: the last step [-1])\n",
   "3": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nraw_net = MLPClassifier(hidden_layer_sizes=(20,), max_iter=2000, random_state=0).fit(X_train, y_train)\nscaled_net = make_pipeline(___, MLPClassifier(hidden_layer_sizes=(20,), max_iter=2000, random_state=0)).fit(X_train, y_train)\nprint(f\"Without scaling: test {raw_net.score(X_test, y_test):.3f}, epochs {raw_net.___}\")\nprint(f\"With scaling:    test {scaled_net.score(X_test, y_test):.3f}, epochs {scaled_net[___].n_iter_}\")\n",
   "4": "from sklearn.datasets import load_wine\nX, y = load_wine(return_X_y=True)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nraw_net = MLPClassifier(hidden_layer_sizes=(___,), max_iter=2000, random_state=0).fit(X_train, y_train)\n# pipeline: first the scaler, then the network\nscaled_net = ___(StandardScaler(), MLPClassifier(hidden_layer_sizes=(20,), max_iter=2000, random_state=0)).fit(X_train, y_train)\nprint(f\"Without scaling: test {raw_net.score(X_test, y_test):.3f}, epochs {raw_net.n_iter_}\")\n# [-1] = the last step of the pipeline (the network)\nprint(f\"With scaling:    test {scaled_net.score(X_test, y_test):.3f}, epochs {scaled_net[-1].___}\")\n"
  },
  "wynik": "Without scaling: test 0.389, epochs 12\nWith scaling:    test 1.000, epochs 485\n"
 },
 "pz-ml-sieci-04": {
  "title": "Learning step size: too small, just right, too big",
  "sytuacja": "<p>A network corrects its weights in steps; the step size is set by <code>learning_rate_init</code>. Too short a step — training stands still; too long — the network \"jumps over\" a good solution and the error jumps around.</p><p>Train the same network for 40 epochs with four step sizes. How does the loss (error) change after the 1st, 10th and 40th epoch?</p>",
  "dane": "the arrays <code>X</code>, <code>y</code> from <code>make_circles</code> in the starter code; 10 neurons, training epoch by epoch (<code>partial_fit</code>, 40 times); steps 0.0001, 0.01, 0.1 and 10.0; <code>random_state=0</code>.",
  "odpowiedz": "the loss after the 1st, 10th and 40th epoch for each step (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "Step 0.0001 changes almost nothing (0.734 → 0.731), 0.01 learns slowly (0.588), 0.1 goes the lowest (0.051), and 10.0 starts with a huge loss of 5.896 and after 40 epochs has 0.603 — too long a step hurts just as much as too short.",
  "html": "<p>A network corrects its weights in steps; the step size is set by <code>learning_rate_init</code>. Too short a step — training stands still; too long — the network \"jumps over\" a good solution and the error jumps around.</p><p>Train the same network for 40 epochs with four step sizes. How does the loss (error) change after the 1st, 10th and 40th epoch?</p><p><b>Data:</b> the arrays <code>X</code>, <code>y</code> from <code>make_circles</code> in the starter code; 10 neurons, training epoch by epoch (<code>partial_fit</code>, 40 times); steps 0.0001, 0.01, 0.1 and 10.0; <code>random_state=0</code>.</p><p><b>Answer:</b> the loss after the 1st, 10th and 40th epoch for each step (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.neural_network import MLPClassifier\n\n# TODO: for each step: a network of 10 neurons (learning_rate_init=step, random_state=0),\n#       40 times partial_fit(X, y, classes=[0, 1]), then the loss after the 1st, 10th and last epoch (loss_curve_)\nfor step in [0.0001, 0.01, 0.1, 10.0]:\n    net = ___\n",
  "solution": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.neural_network import MLPClassifier\nfor step in [0.0001, 0.01, 0.1, 10.0]:\n    net = MLPClassifier(hidden_layer_sizes=(10,), learning_rate_init=step, random_state=0)\n    for epoch in range(40):\n        net.partial_fit(X, y, classes=[0, 1])\n    losses = net.loss_curve_\n    print(f\"step {step}: loss after epoch 1 {losses[0]:.3f}, after 10 {losses[9]:.3f}, after 40 {losses[-1]:.3f}\")\n",
  "stopnie": {
   "1": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\n",
   "2": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.neural_network import MLPClassifier\n\n# TODO: for each step: a network of 10 neurons (learning_rate_init=step, random_state=0),\n#       40 times partial_fit(X, y, classes=[0, 1]), then the loss after the 1st, 10th and last epoch (loss_curve_)\nfor step in [0.0001, 0.01, 0.1, 10.0]:\n    net = ___\n",
   "3": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.neural_network import MLPClassifier\nfor step in [0.0001, 0.01, 0.1, 10.0]:\n    net = MLPClassifier(hidden_layer_sizes=(10,), learning_rate_init=___, random_state=0)\n    for epoch in range(___):\n        net.___(X, y, classes=[0, 1])\n    losses = net.loss_curve_\n    print(f\"step {step}: loss after epoch 1 {losses[0]:.3f}, after 10 {losses[___]:.3f}, after 40 {losses[-1]:.3f}\")\n",
   "4": "from sklearn.datasets import make_circles\nX, y = make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=0)\n\nfrom sklearn.neural_network import MLPClassifier\nfor step in [0.0001, 0.01, 0.1, 10.0]:\n    # learning_rate_init = step size when correcting the weights\n    net = MLPClassifier(hidden_layer_sizes=(10,), learning_rate_init=step, random_state=0)\n    for epoch in range(40):\n        # partial_fit = ONE epoch of training; classes must be given on the first call\n        net.partial_fit(X, y, classes=[0, ___])\n    # loss_curve_ = list of losses after each epoch\n    losses = net.___\n    # [0] = the first epoch, [9] = the tenth, [-1] = the last\n    print(f\"step {step}: loss after epoch 1 {losses[___]:.3f}, after 10 {losses[9]:.3f}, after 40 {losses[-1]:.3f}\")\n"
  },
  "wynik": "step 0.0001: loss after epoch 1 0.734, after 10 0.734, after 40 0.731\nstep 0.01: loss after epoch 1 0.733, after 10 0.688, after 40 0.588\nstep 0.1: loss after epoch 1 0.721, after 10 0.515, after 40 0.051\nstep 10.0: loss after epoch 1 5.896, after 10 3.931, after 40 0.603\n"
 },
 "pz-ml-sieci-05": {
  "title": "A penalty for large weights: the alpha parameter",
  "sytuacja": "<p>You have only 60 points to train on and a fairly large network (two layers of 50 neurons). Such a network easily \"memorises\" every noisy point. The <code>alpha</code> parameter adds a penalty for large weights — the network has to draw a smoother boundary.</p><p>How does the accuracy on training and on the test set change with a growing penalty? Which penalty is the best?</p>",
  "dane": "the arrays <code>X</code>, <code>y</code> from <code>make_moons</code> (100 points, strong noise) in the starter code; test set 40%, <code>random_state=0</code>; network (50, 50); <code>alpha</code> = 0.0001, 0.1, 1.0 and 10.0; <code>max_iter=3000</code>.",
  "odpowiedz": "the accuracy on training and on the test set for four values of <code>alpha</code> (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "With almost no penalty the network knows the training data nearly by heart (0.983), but on the test set it has 0.775; at alpha=1.0 the test score grows to 0.900, and at 10.0 the penalty is already too strong and both scores drop (0.783, 0.800).",
  "html": "<p>You have only 60 points to train on and a fairly large network (two layers of 50 neurons). Such a network easily \"memorises\" every noisy point. The <code>alpha</code> parameter adds a penalty for large weights — the network has to draw a smoother boundary.</p><p>How does the accuracy on training and on the test set change with a growing penalty? Which penalty is the best?</p><p><b>Data:</b> the arrays <code>X</code>, <code>y</code> from <code>make_moons</code> (100 points, strong noise) in the starter code; test set 40%, <code>random_state=0</code>; network (50, 50); <code>alpha</code> = 0.0001, 0.1, 1.0 and 10.0; <code>max_iter=3000</code>.</p><p><b>Answer:</b> the accuracy on training and on the test set for four values of <code>alpha</code> (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=0)\n\n# TODO: for each penalty: network (50, 50), alpha=penalty, max_iter=3000, random_state=0; accuracy on training and test set\nfor alpha in [0.0001, 0.1, 1.0, 10.0]:\n    ___\n",
  "solution": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=0)\nfor alpha in [0.0001, 0.1, 1.0, 10.0]:\n    net = MLPClassifier(hidden_layer_sizes=(50, 50), alpha=alpha, max_iter=3000, random_state=0).fit(X_train, y_train)\n    print(f\"alpha={alpha}: training {net.score(X_train, y_train):.3f}, test {net.score(X_test, y_test):.3f}\")\n",
  "stopnie": {
   "1": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\n",
   "2": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=0)\n\n# TODO: for each penalty: network (50, 50), alpha=penalty, max_iter=3000, random_state=0; accuracy on training and test set\nfor alpha in [0.0001, 0.1, 1.0, 10.0]:\n    ___\n",
   "3": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=0)\nfor alpha in [0.0001, 0.1, 1.0, 10.0]:\n    net = MLPClassifier(hidden_layer_sizes=(50, ___), alpha=___, max_iter=3000, random_state=0).fit(X_train, y_train)\n    print(f\"alpha={alpha}: training {net.score(___, y_train):.3f}, test {net.score(X_test, y_test):.3f}\")\n",
   "4": "from sklearn.datasets import make_moons\nX, y = make_moons(n_samples=100, noise=0.35, random_state=1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=0)\nfor alpha in [0.0001, 0.1, 1.0, 10.0]:\n    # (50, 50) = two hidden layers of 50 neurons; alpha = strength of the L2 penalty for large weights\n    net = MLPClassifier(hidden_layer_sizes=___, alpha=alpha, max_iter=3000, random_state=0).fit(X_train, y_train)\n    print(f\"alpha={alpha}: training {net.score(X_train, ___):.3f}, test {net.___(X_test, y_test):.3f}\")\n"
  },
  "wynik": "alpha=0.0001: training 0.983, test 0.775\nalpha=0.1: training 0.950, test 0.825\nalpha=1.0: training 0.850, test 0.900\nalpha=10.0: training 0.783, test 0.800\n"
 },
 "pz-ml-sieci-06": {
  "title": "Digits: the network knows when to stop",
  "sytuacja": "<p>A network recognises handwritten digits (8×8 images, pixels from 0 to 1). Instead of guessing how many epochs to train, you set aside 10% of the training data as a \"preview\": the network checks its score on it after each epoch and stops when there is no improvement for 10 epochs in a row.</p><p>After how many epochs did it stop, what was the best score on the preview and what is it on the test set?</p>",
  "dane": "the public <b>digits</b> dataset (sklearn, 1797 images 8×8 as 64 numbers, divided by 16) in the starter code; test set 30% with <code>stratify</code>, <code>random_state=0</code>; 64 neurons; <code>max_iter=500</code>.",
  "odpowiedz": "the number of epochs, the best validation score and the test accuracy (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "The network stopped by itself after 60 epochs (instead of training up to the limit), the best preview score and the test score are both 0.952 — early stopping saves time and protects against overfitting.",
  "html": "<p>A network recognises handwritten digits (8×8 images, pixels from 0 to 1). Instead of guessing how many epochs to train, you set aside 10% of the training data as a \"preview\": the network checks its score on it after each epoch and stops when there is no improvement for 10 epochs in a row.</p><p>After how many epochs did it stop, what was the best score on the preview and what is it on the test set?</p><p><b>Data:</b> the public <b>digits</b> dataset (sklearn, 1797 images 8×8 as 64 numbers, divided by 16) in the starter code; test set 30% with <code>stratify</code>, <code>random_state=0</code>; 64 neurons; <code>max_iter=500</code>.</p><p><b>Answer:</b> the number of epochs, the best validation score and the test accuracy (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: a network of 64 neurons with early stopping: 10% for the preview, stop after 10 epochs without improvement,\n#       max_iter=500, random_state=0\nnet = ___\n\n# TODO: train; print the number of epochs, the best validation score (best_validation_score_) and the test accuracy\n",
  "solution": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nnet = MLPClassifier(hidden_layer_sizes=(64,), early_stopping=True, validation_fraction=0.1,\n                     n_iter_no_change=10, max_iter=500, random_state=0)\nnet.fit(X_train, y_train)\nprint(\"Stopped after epochs:\", net.n_iter_)\nprint(f\"Best validation score: {net.best_validation_score_:.3f}\")\nprint(f\"Test: {net.score(X_test, y_test):.3f}\")\n",
  "stopnie": {
   "1": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\n",
   "2": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n\n# TODO: a network of 64 neurons with early stopping: 10% for the preview, stop after 10 epochs without improvement,\n#       max_iter=500, random_state=0\nnet = ___\n\n# TODO: train; print the number of epochs, the best validation score (best_validation_score_) and the test accuracy\n",
   "3": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\nnet = MLPClassifier(hidden_layer_sizes=(64,), early_stopping=___, validation_fraction=0.1,\n                     n_iter_no_change=___, max_iter=500, random_state=0)\nnet.fit(X_train, y_train)\nprint(\"Stopped after epochs:\", net.n_iter_)\nprint(f\"Best validation score: {net.___:.3f}\")\nprint(f\"Test: {net.score(X_test, y_test):.3f}\")\n",
   "4": "from sklearn.datasets import load_digits\nX, y = load_digits(return_X_y=True)\nX = X / 16\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n# early_stopping=True turns on the preview; validation_fraction = what part of X_train goes to the preview;\n# n_iter_no_change = how many epochs without improvement to wait\nnet = MLPClassifier(hidden_layer_sizes=(64,), early_stopping=True, validation_fraction=___,\n                     n_iter_no_change=10, max_iter=500, random_state=0)\nnet.fit(X_train, y_train)\nprint(\"Stopped after epochs:\", net.___)\nprint(f\"Best validation score: {net.best_validation_score_:.3f}\")\nprint(f\"Test: {net.score(X_test, ___):.3f}\")\n"
  },
  "wynik": "Stopped after epochs: 60\nBest validation score: 0.952\nTest: 0.952\n"
 },
 "pz-ml-sieci-07": {
  "title": "Shop traffic during the day: a straight line or a network?",
  "sytuacja": "<p>The number of customers in a shop changes in a wave during the day: few at night, a peak in the afternoon, then a drop. You have 300 measurements (hour → number of customers). A straight line only knows \"goes up\" or \"goes down\", while a network can bend the curve.</p><p>Compare the R² of linear regression and of a network (two layers of 20 neurons) on the test set.</p>",
  "dane": "the arrays <code>X</code> (hour 0–24) and <code>y</code> (customers) in the starter code; test set 30%, <code>random_state=0</code>; network with scaling; <code>max_iter=3000</code>.",
  "odpowiedz": "the R² of both models on the test set (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "The straight line has R² -0.013 — it explains nothing, because on average there are as many customers in the morning as in the evening; the network has 0.929, because it bends the curve following the daily rhythm.",
  "html": "<p>The number of customers in a shop changes in a wave during the day: few at night, a peak in the afternoon, then a drop. You have 300 measurements (hour → number of customers). A straight line only knows \"goes up\" or \"goes down\", while a network can bend the curve.</p><p>Compare the R² of linear regression and of a network (two layers of 20 neurons) on the test set.</p><p><b>Data:</b> the arrays <code>X</code> (hour 0–24) and <code>y</code> (customers) in the starter code; test set 30%, <code>random_state=0</code>; network with scaling; <code>max_iter=3000</code>.</p><p><b>Answer:</b> the R² of both models on the test set (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.neural_network import MLPRegressor\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: linear regression\nline = ___\n\n# TODO: pipeline: StandardScaler + MLPRegressor((20, 20), max_iter=3000, random_state=0)\n# TODO: R² of both on the test set\n",
  "solution": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.neural_network import MLPRegressor\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nline = LinearRegression().fit(X_train, y_train)\nnet = make_pipeline(StandardScaler(), MLPRegressor(hidden_layer_sizes=(20, 20), max_iter=3000, random_state=0)).fit(X_train, y_train)\nprint(f\"R² line:    {line.score(X_test, y_test):.3f}\")\nprint(f\"R² network: {net.score(X_test, y_test):.3f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\n",
   "2": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.neural_network import MLPRegressor\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: linear regression\nline = ___\n\n# TODO: pipeline: StandardScaler + MLPRegressor((20, 20), max_iter=3000, random_state=0)\n# TODO: R² of both on the test set\n",
   "3": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.neural_network import MLPRegressor\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nline = LinearRegression().fit(X_train, y_train)\nnet = make_pipeline(StandardScaler(), ___(hidden_layer_sizes=(20, 20), max_iter=3000, random_state=0)).fit(X_train, y_train)\nprint(f\"R² line:    {line.___(X_test, y_test):.3f}\")\nprint(f\"R² network: {net.score(X_test, ___):.3f}\")\n",
   "4": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.uniform(0, 24, 300)\ny = 50 + 30 * np.sin((x - 6) / 24 * 2 * np.pi) + rng.normal(0, 5, 300)\nX = x.reshape(-1, 1)\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.neural_network import MLPRegressor\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)\nline = LinearRegression().___(X_train, y_train)\n# MLPRegressor = a network for predicting a number; (20, 20) = two layers of 20 neurons\nnet = make_pipeline(StandardScaler(), MLPRegressor(hidden_layer_sizes=(20, ___), max_iter=3000, random_state=0)).fit(X_train, y_train)\n# score for regression = R²\nprint(f\"R² line:    {line.score(X_test, y_test):.3f}\")\nprint(f\"R² network: {net.___(X_test, y_test):.3f}\")\n"
  },
  "wynik": "R² line:    -0.013\nR² network: 0.929\n"
 }
});
