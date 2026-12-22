// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-ml-keras-torch-01": {
  "title": "Keras: your first network and its weights",
  "sytuacja": "<p>Points on a plane have class 1 when the sum of their coordinates is positive, and 0 when it is negative. You build the smallest sensible network in Keras: 2 inputs → 8 neurons with ReLU → 1 output with a sigmoid (the chance of class 1).</p><p>How many parameters does each layer and the whole network have? Train it for 30 epochs and check the loss and accuracy on 100 test points.</p>",
  "dane": "arrays <code>X_train</code>, <code>y_train</code> (300 points) and <code>X_test</code>, <code>y_test</code> (100) in the starter code; seed 0; Adam optimizer, batch size 32; loss <code>\"binary_crossentropy\"</code>, metric <code>\"accuracy\"</code>.",
  "odpowiedz": "parameters of both layers and in total, test loss and accuracy (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "The first layer has 24 parameters (2·8 weights + 8 biases), the second 9, in total 33; after 30 epochs the network gets 1.000 of the test points right, although the loss of 0.374 shows it is still not very sure of its answers.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> The number of parameters of both layers.</p><p><b>Why?</b> This is how you check the \"Param #\" column in <code>model.summary()</code>.</p>",
   "tabela": {
    "naglowki": [
     "Layer",
     "Inputs",
     "Neurons"
    ],
    "wiersze": [
     [
      "Dense (hidden)",
      "2",
      "8"
     ],
     [
      "Dense (output)",
      "8",
      "1"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. Hidden layer",
     "opis": "<ol><li>Each of the 8 neurons has a weight for each of the 2 inputs.</li><li>On top of that, each neuron has 1 bias.</li></ol>",
     "linie": [
      {
       "dz": "2 × 8",
       "odp": 16,
       "skad": "weights"
      },
      {
       "dz": "16 + 8",
       "odp": 24,
       "skad": "with biases"
      }
     ],
     "znaczy": "Matches the printout for the first layer."
    },
    {
     "tytul": "Step 2. Output and total",
     "opis": "<ol><li>One neuron, 8 inputs + 1 bias.</li><li>You add up both layers.</li></ol>",
     "linie": [
      {
       "dz": "8 × 1 + 1",
       "odp": 9,
       "skad": "output layer"
      },
      {
       "dz": "24 + 9",
       "odp": 33,
       "skad": "whole network"
      }
     ],
     "znaczy": "These 33 numbers are what the network learns during fit."
    }
   ],
   "wniosek": "<p>A dense layer has (inputs + 1) × neurons parameters. The input (<code>Input</code>) has no parameters.</p>",
   "dalej": "<p><b>What you do right after:</b> you look at the learning curves (<code>history</code>) and choose the number of epochs so that the network does not overfit.</p>"
  },
  "html": "<p>Points on a plane have class 1 when the sum of their coordinates is positive, and 0 when it is negative. You build the smallest sensible network in Keras: 2 inputs → 8 neurons with ReLU → 1 output with a sigmoid (the chance of class 1).</p><p>How many parameters does each layer and the whole network have? Train it for 30 epochs and check the loss and accuracy on 100 test points.</p><p><b>Data:</b> arrays <code>X_train</code>, <code>y_train</code> (300 points) and <code>X_test</code>, <code>y_test</code> (100) in the starter code; seed 0; Adam optimizer, batch size 32; loss <code>\"binary_crossentropy\"</code>, metric <code>\"accuracy\"</code>.</p><p><b>Answer:</b> parameters of both layers and in total, test loss and accuracy (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\n# TODO: Sequential: input of 2 features → Dense 8 (relu) → Dense 1 (sigmoid)\nmodel = ___\n\n# TODO: print the parameters of each layer and the total; compile (adam, binary_crossentropy, accuracy); fit 30 epochs, batch size 32; evaluate on the test set\n",
  "solution": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\nmodel = keras.Sequential([\n    keras.Input(shape=(2,)),\n    layers.Dense(8, activation=\"relu\"),\n    layers.Dense(1, activation=\"sigmoid\"),\n])\nfor layer in model.layers:\n    print(layer.name, \"→ parameters:\", layer.count_params())\nprint(\"Total:\", model.count_params())\nmodel.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X_train, y_train, epochs=30, batch_size=32, verbose=0)\ntest_loss, test_accuracy = model.evaluate(X_test, y_test, verbose=0)\nprint(f\"Test: loss {test_loss:.3f}, accuracy {test_accuracy:.3f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\n",
   "2": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\n# TODO: Sequential: input of 2 features → Dense 8 (relu) → Dense 1 (sigmoid)\nmodel = ___\n\n# TODO: print the parameters of each layer and the total; compile (adam, binary_crossentropy, accuracy); fit 30 epochs, batch size 32; evaluate on the test set\n",
   "3": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\nmodel = keras.Sequential([\n    keras.Input(shape=(___,)),\n    layers.Dense(8, activation=\"relu\"),\n    layers.Dense(1, activation=___),\n])\nfor layer in model.layers:\n    print(layer.name, \"→ parameters:\", layer.count_params())\nprint(\"Total:\", model.___())\nmodel.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X_train, y_train, epochs=___, batch_size=32, verbose=0)\ntest_loss, test_accuracy = model.evaluate(X_test, y_test, verbose=0)\nprint(f\"Test: loss {test_loss:.3f}, accuracy {test_accuracy:.3f}\")\n",
   "4": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(400, 2)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] > 0).astype(\"float32\")\nX_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\n\nmodel = keras.Sequential([\n    # Input says how many features one example has (here 2 coordinates)\n    keras.Input(shape=(2,)),\n    layers.Dense(8, activation=___),\n    # 1 neuron with a sigmoid = chance of class 1\n    layers.Dense(___, activation=\"sigmoid\"),\n])\nfor layer in model.layers:\n    print(layer.name, \"→ parameters:\", layer.count_params())\nprint(\"Total:\", model.count_params())\n# binary_crossentropy = loss for two classes (0 / 1)\nmodel.compile(optimizer=\"adam\", loss=___, metrics=[\"accuracy\"])\n# verbose=0 — no progress bar\nmodel.___(X_train, y_train, epochs=30, batch_size=32, verbose=0)\n# evaluate returns [loss, accuracy] on data the network has not seen\ntest_loss, test_accuracy = model.___(X_test, y_test, verbose=0)\nprint(f\"Test: loss {test_loss:.3f}, accuracy {test_accuracy:.3f}\")\n"
  },
  "wynik": "dense → parameters: 24\ndense_1 → parameters: 9\nTotal: 33\nTest: loss 0.374, accuracy 1.000"
 },
 "pz-ml-keras-torch-02": {
  "title": "Keras: when to stop learning",
  "sytuacja": "<p>200 examples, 10 features, of which only two matter, and the labels are noisy. A big network (two layers of 64 neurons) quickly starts to memorize the noise: the training loss goes down, but the validation loss goes up after a while.</p><p>Train the network for 100 epochs with 30% of the data for validation and find the epoch with the lowest validation loss. Then train a new network with early stopping (patience of 10 epochs, going back to the best weights): after how many epochs does it stop?</p>",
  "dane": "arrays <code>X</code> (200×10), <code>y</code> and the function <code>new_net()</code> (a compiled network) in the starter code; seed 0 is set once, at the top of the code.",
  "odpowiedz": "training loss in epoch 1 and 100, the lowest validation loss and its epoch, validation loss in epoch 100, the number of epochs with EarlyStopping + a one-sentence conclusion.",
  "wniosek": "The training loss falls from 0.680 to 0.028, but the validation loss is lowest (0.410) already in epoch 22, and by epoch 100 it rises to 0.710 — overfitting; EarlyStopping ends training after just 34 epochs and goes back to the weights with val_loss 0.411 — almost as good as the best ones.",
  "html": "<p>200 examples, 10 features, of which only two matter, and the labels are noisy. A big network (two layers of 64 neurons) quickly starts to memorize the noise: the training loss goes down, but the validation loss goes up after a while.</p><p>Train the network for 100 epochs with 30% of the data for validation and find the epoch with the lowest validation loss. Then train a new network with early stopping (patience of 10 epochs, going back to the best weights): after how many epochs does it stop?</p><p><b>Data:</b> arrays <code>X</code> (200×10), <code>y</code> and the function <code>new_net()</code> (a compiled network) in the starter code; seed 0 is set once, at the top of the code.</p><p><b>Answer:</b> training loss in epoch 1 and 100, the lowest validation loss and its epoch, validation loss in epoch 100, the number of epochs with EarlyStopping + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef new_net():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\n# TODO: train a new network for 100 epochs, 30% for validation; take the val_loss list from the history\nhist = ___\n\n# TODO: epoch with the lowest val_loss (argmin + 1); print loss from epochs 1 and 100 and val_loss: the lowest and from epoch 100\n# TODO: EarlyStopping(monitor=\"val_loss\", patience=10, restore_best_weights=True) and a second network with this callback; how many epochs?\n",
  "solution": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef new_net():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\nhist = new_net().fit(X, y, epochs=100, validation_split=0.3, verbose=0)\nval = hist.history[\"val_loss\"]\nbest = int(np.argmin(val))\nprint(f\"loss: epoch 1 {hist.history['loss'][0]:.3f}, epoch 100 {hist.history['loss'][-1]:.3f}\")\nprint(f\"val_loss: lowest {val[best]:.3f} in epoch {best + 1}, in epoch 100 {val[-1]:.3f}\")\nstop = keras.callbacks.EarlyStopping(monitor=\"val_loss\", patience=10, restore_best_weights=True)\nhist2 = new_net().fit(X, y, epochs=100, validation_split=0.3, callbacks=[stop], verbose=0)\nprint(\"With EarlyStopping: epochs\", len(hist2.history[\"loss\"]), \"| val_loss after restoring\", round(min(hist2.history[\"val_loss\"]), 3))\n",
  "stopnie": {
   "1": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef new_net():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\n",
   "2": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef new_net():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\n# TODO: train a new network for 100 epochs, 30% for validation; take the val_loss list from the history\nhist = ___\n\n# TODO: epoch with the lowest val_loss (argmin + 1); print loss from epochs 1 and 100 and val_loss: the lowest and from epoch 100\n# TODO: EarlyStopping(monitor=\"val_loss\", patience=10, restore_best_weights=True) and a second network with this callback; how many epochs?\n",
   "3": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef new_net():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\nhist = new_net().fit(X, y, epochs=100, validation_split=___, verbose=0)\nval = hist.history[\"val_loss\"]\nbest = int(np.___(val))\nprint(f\"loss: epoch 1 {hist.history['loss'][0]:.3f}, epoch 100 {hist.history['loss'][-1]:.3f}\")\nprint(f\"val_loss: lowest {val[best]:.3f} in epoch {best + 1}, in epoch 100 {val[-1]:.3f}\")\nstop = keras.callbacks.EarlyStopping(monitor=\"val_loss\", patience=___, restore_best_weights=True)\nhist2 = new_net().fit(X, y, epochs=100, validation_split=0.3, callbacks=[___], verbose=0)\nprint(\"With EarlyStopping: epochs\", len(hist2.history[\"loss\"]), \"| val_loss after restoring\", round(min(hist2.history[\"val_loss\"]), 3))\n",
   "4": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\nX = rng.normal(size=(200, 10)).astype(\"float32\")\ny = (X[:, 0] - X[:, 1] + rng.normal(scale=1.0, size=200) > 0).astype(\"float32\")\ndef new_net():\n    m = keras.Sequential([keras.Input(shape=(10,)), layers.Dense(64, activation=\"relu\"), layers.Dense(64, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n    m.compile(optimizer=\"adam\", loss=\"binary_crossentropy\")\n    return m\n\n# validation_split=0.3 — the last 30% of the data only for checking (the network does not train on it)\nhist = new_net().fit(X, y, epochs=100, validation_split=0.3, verbose=0)\n# history is a dictionary of lists: one number per epoch\nval = hist.___[\"val_loss\"]\n# argmin = position of the smallest number (counted from 0)\nbest = int(np.argmin(val))\nprint(f\"loss: epoch 1 {hist.history['loss'][0]:.3f}, epoch 100 {hist.history['loss'][-1]:.3f}\")\nprint(f\"val_loss: lowest {val[best]:.3f} in epoch {best + ___}, in epoch 100 {val[-1]:.3f}\")\n# patience = how many epochs without improvement to wait; restore_best_weights = go back to the best weights\nstop = keras.callbacks.___(monitor=\"val_loss\", patience=10, restore_best_weights=___)\nhist2 = new_net().fit(X, y, epochs=100, validation_split=0.3, callbacks=[stop], verbose=0)\n# number of epochs = length of the loss list\nprint(\"With EarlyStopping: epochs\", ___(hist2.history[\"loss\"]), \"| val_loss after restoring\", round(min(hist2.history[\"val_loss\"]), 3))\n"
  },
  "wynik": "loss: epoch 1 0.680, epoch 100 0.028\nval_loss: lowest 0.410 in epoch 22, in epoch 100 0.710\nWith EarlyStopping: epochs 34 | val_loss after restoring 0.411"
 },
 "pz-ml-keras-torch-03": {
  "title": "Keras: a CNN recognizes the direction of a line",
  "sytuacja": "<p>You have 300 noisy 8×8 images: half of them show a vertical line, half a horizontal one, always in a different place. A small convolutional network: 4 filters 3×3 → pooling 2×2 → flattening → 1 output (the chance of \"horizontal\").</p><p>What shape does the output of each layer have and how many parameters does it have? Train the network on 200 images and check the accuracy on the remaining 100.</p>",
  "dane": "arrays <code>X</code> (300×8×8×1 — channel last) and <code>y</code> (0 = vertical, 1 = horizontal) in the starter code; seed 0; 40 epochs, batch size 16; ReLU in the filters, sigmoid at the output, Adam, loss <code>\"binary_crossentropy\"</code>.",
  "odpowiedz": "output shape and number of parameters of the 4 layers, accuracy on 100 images (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "The convolution turns 8×8 into 4 maps of 6×6 (40 parameters: 4 filters 3×3 + 4 biases), pooling shrinks them to 3×3, after flattening there are 36 numbers, and the output has 37 parameters; such a small network gets 0.960 of the new images right.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> The shapes after each layer and the parameters of the convolution and the output.</p><p><b>Why?</b> To know before running what <code>model.summary()</code> will print.</p>",
   "tabela": {
    "naglowki": [
     "Layer",
     "Setting"
    ],
    "wiersze": [
     [
      "input",
      "8×8, 1 channel"
     ],
     [
      "Conv2D",
      "4 filters 3×3, no padding"
     ],
     [
      "MaxPooling2D",
      "window 2"
     ],
     [
      "Dense",
      "1 neuron"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. Convolution",
     "opis": "<ol><li>Map side: 8 − 3 + 1.</li><li>Parameters: (3 × 3 × 1 + 1) × 4 filters.</li></ol>",
     "linie": [
      {
       "dz": "8 − 3 + 1",
       "odp": 6,
       "skad": "map side"
      },
      {
       "dz": "(3 × 3 × 1 + 1) × 4",
       "odp": 40,
       "skad": "Conv2D parameters"
      }
     ],
     "znaczy": "You get 4 maps of 6×6."
    },
    {
     "tytul": "Step 2. Pooling, flattening, output",
     "opis": "<ol><li>Pooling 2: you divide the side by 2.</li><li>Flatten: side × side × 4 maps.</li><li>Dense 1 neuron: inputs + 1.</li></ol>",
     "linie": [
      {
       "dz": "6 : 2",
       "odp": 3,
       "skad": "side after pooling"
      },
      {
       "dz": "3 × 3 × 4",
       "odp": 36,
       "skad": "numbers after Flatten"
      },
      {
       "dz": "36 + 1",
       "odp": 37,
       "skad": "Dense parameters"
      }
     ],
     "znaczy": "Pooling and Flatten have no parameters — they only rearrange numbers."
    }
   ],
   "wniosek": "<p>Shapes are calculated from the input, layer by layer. Only layers with weights (convolution, dense) have parameters.</p>",
   "dalej": "<p><b>What you do right after:</b> bigger images (MNIST 28×28, CIFAR 32×32×3), more filters and several Conv → Pool blocks one after another.</p>"
  },
  "html": "<p>You have 300 noisy 8×8 images: half of them show a vertical line, half a horizontal one, always in a different place. A small convolutional network: 4 filters 3×3 → pooling 2×2 → flattening → 1 output (the chance of \"horizontal\").</p><p>What shape does the output of each layer have and how many parameters does it have? Train the network on 200 images and check the accuracy on the remaining 100.</p><p><b>Data:</b> arrays <code>X</code> (300×8×8×1 — channel last) and <code>y</code> (0 = vertical, 1 = horizontal) in the starter code; seed 0; 40 epochs, batch size 16; ReLU in the filters, sigmoid at the output, Adam, loss <code>\"binary_crossentropy\"</code>.</p><p><b>Answer:</b> output shape and number of parameters of the 4 layers, accuracy on 100 images (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef line_image(vertical):\n    image = rng.normal(scale=0.2, size=(8, 8))\n    pos = rng.integers(1, 7)\n    if vertical:\n        image[1:7, pos] += 1\n    else:\n        image[pos, 1:7] += 1\n    return image\nX = np.array([line_image(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\n# TODO: network: input 8×8×1 → Conv2D 4 filters 3×3 (relu) → MaxPooling2D 2 → Flatten → Dense 1 (sigmoid)\nmodel = ___\n\n# TODO: for each layer print the output shape and the number of parameters\n# TODO: compile (adam, binary_crossentropy, accuracy), fit on the first 200 (40 epochs, batch size 16), accuracy on the last 100\n",
  "solution": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef line_image(vertical):\n    image = rng.normal(scale=0.2, size=(8, 8))\n    pos = rng.integers(1, 7)\n    if vertical:\n        image[1:7, pos] += 1\n    else:\n        image[pos, 1:7] += 1\n    return image\nX = np.array([line_image(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\nmodel = keras.Sequential([\n    keras.Input(shape=(8, 8, 1)),\n    layers.Conv2D(4, kernel_size=3, activation=\"relu\"),\n    layers.MaxPooling2D(pool_size=2),\n    layers.Flatten(),\n    layers.Dense(1, activation=\"sigmoid\"),\n])\nfor layer in model.layers:\n    print(f\"{layer.name}: output {layer.output.shape}, parameters {layer.count_params()}\")\nmodel.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X[:200], y[:200], epochs=40, batch_size=16, verbose=0)\nprint(f\"Accuracy on 100 new images: {model.evaluate(X[200:], y[200:], verbose=0)[1]:.3f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef line_image(vertical):\n    image = rng.normal(scale=0.2, size=(8, 8))\n    pos = rng.integers(1, 7)\n    if vertical:\n        image[1:7, pos] += 1\n    else:\n        image[pos, 1:7] += 1\n    return image\nX = np.array([line_image(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\n",
   "2": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef line_image(vertical):\n    image = rng.normal(scale=0.2, size=(8, 8))\n    pos = rng.integers(1, 7)\n    if vertical:\n        image[1:7, pos] += 1\n    else:\n        image[pos, 1:7] += 1\n    return image\nX = np.array([line_image(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\n# TODO: network: input 8×8×1 → Conv2D 4 filters 3×3 (relu) → MaxPooling2D 2 → Flatten → Dense 1 (sigmoid)\nmodel = ___\n\n# TODO: for each layer print the output shape and the number of parameters\n# TODO: compile (adam, binary_crossentropy, accuracy), fit on the first 200 (40 epochs, batch size 16), accuracy on the last 100\n",
   "3": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef line_image(vertical):\n    image = rng.normal(scale=0.2, size=(8, 8))\n    pos = rng.integers(1, 7)\n    if vertical:\n        image[1:7, pos] += 1\n    else:\n        image[pos, 1:7] += 1\n    return image\nX = np.array([line_image(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\nmodel = keras.Sequential([\n    keras.Input(shape=(8, 8, ___)),\n    layers.Conv2D(4, kernel_size=___, activation=\"relu\"),\n    layers.MaxPooling2D(pool_size=2),\n    layers.___(),\n    layers.Dense(1, activation=\"sigmoid\"),\n])\nfor layer in model.layers:\n    print(f\"{layer.name}: output {layer.output.shape}, parameters {layer.count_params()}\")\nmodel.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X[:200], y[:___], epochs=40, batch_size=16, verbose=0)\nprint(f\"Accuracy on 100 new images: {model.evaluate(X[200:], y[200:], verbose=0)[1]:.3f}\")\n",
   "4": "import numpy as np\nimport keras\nfrom keras import layers\nkeras.utils.set_random_seed(0)\nrng = np.random.default_rng(0)\ndef line_image(vertical):\n    image = rng.normal(scale=0.2, size=(8, 8))\n    pos = rng.integers(1, 7)\n    if vertical:\n        image[1:7, pos] += 1\n    else:\n        image[pos, 1:7] += 1\n    return image\nX = np.array([line_image(i % 2 == 0) for i in range(300)], dtype=\"float32\")[..., None]\ny = np.array([i % 2 for i in range(300)], dtype=\"float32\")\n\nmodel = keras.Sequential([\n    # 8×8 image, 1 channel (black and white) — channel last\n    keras.Input(shape=(8, 8, 1)),\n    # 4 filters 3×3 → 4 feature maps\n    layers.___(4, kernel_size=3, activation=\"relu\"),\n    layers.MaxPooling2D(pool_size=___),\n    # Flatten = all numbers of the maps in one row\n    layers.Flatten(),\n    layers.Dense(1, activation=\"sigmoid\"),\n])\nfor layer in model.layers:\n    # output.shape: None = any number of images in a batch\n    print(f\"{layer.name}: output {layer.___.shape}, parameters {layer.count_params()}\")\nmodel.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X[:200], y[:200], epochs=40, batch_size=16, verbose=0)\n# evaluate returns [loss, accuracy] → [1] = accuracy\nprint(f\"Accuracy on 100 new images: {model.evaluate(X[200:], y[200:], verbose=0)[___]:.3f}\")\n"
  },
  "wynik": "conv2d: output (None, 6, 6, 4), parameters 40\nmax_pooling2d: output (None, 3, 3, 4), parameters 0\nflatten: output (None, 36), parameters 0\ndense: output (None, 1), parameters 37\nAccuracy on 100 new images: 0.960"
 },
 "pz-ml-keras-torch-04": {
  "title": "Keras: Dropout against overfitting",
  "sytuacja": "<p>Only 150 examples for training, 30 features (2 of them matter) and a big network: two layers of 128 neurons. Such a network will memorize the data. During training, Dropout randomly \"switches off\" some of the neurons (here half), so the network cannot rely on single connections.</p><p>Compare the network without Dropout and with Dropout 0.5: accuracy and loss on training and on test.</p>",
  "dane": "arrays <code>X</code> (300×30) and <code>y</code> in the starter code; training = first 150, test = last 150; seed 0 before each network; 100 epochs, batch size 32; ReLU in the hidden layers, sigmoid at the output, Adam, loss <code>\"binary_crossentropy\"</code>.",
  "odpowiedz": "for both networks, in this order: accuracy on training and test, loss on training and test (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "Both networks get 1.000 on training, but without Dropout the test loss is 1.139 (the network is wrong with great confidence), and with Dropout it is 0.779, while the accuracy hardly changes (0.713 vs 0.727 is within chance) — Dropout will not cure too little data, but it calms down an overconfident network.",
  "html": "<p>Only 150 examples for training, 30 features (2 of them matter) and a big network: two layers of 128 neurons. Such a network will memorize the data. During training, Dropout randomly \"switches off\" some of the neurons (here half), so the network cannot rely on single connections.</p><p>Compare the network without Dropout and with Dropout 0.5: accuracy and loss on training and on test.</p><p><b>Data:</b> arrays <code>X</code> (300×30) and <code>y</code> in the starter code; training = first 150, test = last 150; seed 0 before each network; 100 epochs, batch size 32; ReLU in the hidden layers, sigmoid at the output, Adam, loss <code>\"binary_crossentropy\"</code>.</p><p><b>Answer:</b> for both networks, in this order: accuracy on training and test, loss on training and test (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\n# TODO: loop over dropout 0.0 and 0.5: seed 0, network 30 → 128 (relu) → Dropout → 128 (relu) → Dropout → 1 (sigmoid)\nfor dropout in [0.0, 0.5]:\n    ___\n\n# TODO: compile (adam, binary_crossentropy, accuracy), fit on the first 150 (100 epochs, batch size 32); evaluate on training and on test\n",
  "solution": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\nfor dropout in [0.0, 0.5]:\n    keras.utils.set_random_seed(0)\n    model = keras.Sequential([keras.Input(shape=(30,)),\n        layers.Dense(128, activation=\"relu\"), layers.Dropout(dropout),\n        layers.Dense(128, activation=\"relu\"), layers.Dropout(dropout),\n        layers.Dense(1, activation=\"sigmoid\")])\n    model.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\n    model.fit(X[:150], y[:150], epochs=100, batch_size=32, verbose=0)\n    train_loss, train_acc = model.evaluate(X[:150], y[:150], verbose=0)\n    test_loss, test_acc = model.evaluate(X[150:], y[150:], verbose=0)\n    print(f\"Dropout {dropout}: accuracy train {train_acc:.3f} / test {test_acc:.3f}, loss train {train_loss:.3f} / test {test_loss:.3f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\n",
   "2": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\n# TODO: loop over dropout 0.0 and 0.5: seed 0, network 30 → 128 (relu) → Dropout → 128 (relu) → Dropout → 1 (sigmoid)\nfor dropout in [0.0, 0.5]:\n    ___\n\n# TODO: compile (adam, binary_crossentropy, accuracy), fit on the first 150 (100 epochs, batch size 32); evaluate on training and on test\n",
   "3": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\nfor dropout in [0.0, 0.5]:\n    keras.utils.set_random_seed(0)\n    model = keras.Sequential([keras.Input(shape=(30,)),\n        layers.Dense(128, activation=\"relu\"), layers.___(dropout),\n        layers.Dense(128, activation=\"relu\"), layers.Dropout(dropout),\n        layers.Dense(1, activation=\"sigmoid\")])\n    model.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\n    model.fit(X[:150], y[:150], epochs=100, batch_size=32, verbose=0)\n    train_loss, train_acc = model.evaluate(X[:150], y[:___], verbose=0)\n    test_loss, test_acc = model.___(X[150:], y[150:], verbose=0)\n    print(f\"Dropout {dropout}: accuracy train {train_acc:.3f} / test {test_acc:.3f}, loss train {train_loss:.3f} / test {test_loss:.3f}\")\n",
   "4": "import numpy as np\nimport keras\nfrom keras import layers\nrng = np.random.default_rng(0)\nX = rng.normal(size=(300, 30)).astype(\"float32\")\ny = (X[:, 0] + X[:, 1] + rng.normal(scale=1.0, size=300) > 0).astype(\"float32\")\n\nfor dropout in [0.0, 0.5]:\n    # same seed = same starting weights in both networks (a fair comparison)\n    keras.utils.___(0)\n    model = keras.Sequential([keras.Input(shape=(30,)),\n        layers.Dense(128, activation=\"relu\"), layers.Dropout(dropout),\n        # Dropout(0.5) = during training randomly zeroes half of the outputs of the previous layer\n        layers.Dense(128, activation=\"relu\"), layers.Dropout(___),\n        layers.Dense(1, activation=\"sigmoid\")])\n    model.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\n    model.fit(X[:150], y[:150], epochs=100, batch_size=32, verbose=0)\n    # evaluate returns the loss first, then the accuracy\n    train_loss, train_acc = model.evaluate(X[:150], y[:150], verbose=0)\n    test_loss, test_acc = model.evaluate(X[___:], y[150:], verbose=0)\n    print(f\"Dropout {dropout}: accuracy train {train_acc:.3f} / test {test_acc:.3f}, loss train {train_loss:.3f} / test {test_loss:.3f}\")\n"
  },
  "wynik": "Dropout 0.0: accuracy train 1.000 / test 0.713, loss train 0.001 / test 1.139\nDropout 0.5: accuracy train 1.000 / test 0.727, loss train 0.015 / test 0.779"
 },
 "pz-ml-keras-torch-05": {
  "title": "PyTorch: what one layer calculates",
  "sytuacja": "<p>A dense layer in PyTorch has 3 inputs and 2 neurons. Instead of random weights you enter your own: the first neuron calculates \"the first feature minus the third\", the second — half the sum of all three plus 1.</p><p>What will the layer return for the example [1, 2, 3]? Check the same with matrix multiplication and count how many parameters the layer has.</p>",
  "dane": "no data — weights [[1, 0, −1], [0.5, 0.5, 0.5]], biases [0, 1], example [[1, 2, 3]] (from the task).",
  "odpowiedz": "layer output, manual result, weight shape and number of parameters + a one-sentence conclusion.",
  "wniosek": "The layer returns [-2.0, 4.0] — exactly the same as x @ W.T + b; the weights have shape (2, 3) (neurons × inputs), and together with the biases the layer has 8 parameters.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> The output of two neurons for the example [1, 2, 3].</p><p><b>Why?</b> To see that a layer is just ordinary \"multiply and add\".</p>",
   "tabela": {
    "naglowki": [
     "Neuron",
     "Weights",
     "Bias"
    ],
    "wiersze": [
     [
      "1",
      "1, 0, −1",
      "0"
     ],
     [
      "2",
      "0.5, 0.5, 0.5",
      "1"
     ]
    ],
    "podpis": "Example x = [1, 2, 3]."
   },
   "kroki": [
    {
     "tytul": "Step 1. Neuron 1",
     "opis": "<ol><li>You multiply each feature by its weight.</li><li>You add the results and the bias.</li></ol>",
     "linie": [
      {
       "dz": "1 × 1 + 0 × 2 + (−1) × 3 + 0",
       "odp": -2,
       "skad": "neuron 1"
      }
     ],
     "znaczy": "The first feature minus the third: 1 − 3."
    },
    {
     "tytul": "Step 2. Neuron 2 and parameters",
     "opis": "<ol><li>The same for the second neuron.</li><li>Parameters: 3 weights × 2 neurons + 2 biases.</li></ol>",
     "linie": [
      {
       "dz": "0.5 × 1 + 0.5 × 2 + 0.5 × 3 + 1",
       "odp": 4,
       "skad": "neuron 2"
      },
      {
       "dz": "3 × 2 + 2",
       "odp": 8,
       "skad": "parameters"
      }
     ],
     "znaczy": "Output [−2, 4] — two numbers, because two neurons."
    }
   ],
   "wniosek": "<p><code>nn.Linear</code> is <code>x @ W.T + b</code>. Without an activation (e.g. ReLU) several such layers could be merged into one.</p>",
   "dalej": "<p><b>What you do right after:</b> you stack layers in <code>nn.Sequential</code> with activations between them, and a training loop picks the weights.</p>"
  },
  "html": "<p>A dense layer in PyTorch has 3 inputs and 2 neurons. Instead of random weights you enter your own: the first neuron calculates \"the first feature minus the third\", the second — half the sum of all three plus 1.</p><p>What will the layer return for the example [1, 2, 3]? Check the same with matrix multiplication and count how many parameters the layer has.</p><p><b>Data:</b> no data — weights [[1, 0, −1], [0.5, 0.5, 0.5]], biases [0, 1], example [[1, 2, 3]] (from the task).</p><p><b>Answer:</b> layer output, manual result, weight shape and number of parameters + a one-sentence conclusion.</p>",
  "starter": "import torch\nfrom torch import nn\n\n# TODO: dense layer 3 inputs → 2 neurons; enter the weights and biases from the task (without computing gradients)\nlayer = ___\n\n# TODO: example [[1, 2, 3]]; print the layer result, the manual result x @ W.T + b, the weight shape and the number of parameters\n",
  "solution": "import torch\nfrom torch import nn\n\nlayer = nn.Linear(3, 2)\nwith torch.no_grad():\n    layer.weight.copy_(torch.tensor([[1.0, 0.0, -1.0], [0.5, 0.5, 0.5]]))\n    layer.bias.copy_(torch.tensor([0.0, 1.0]))\nx = torch.tensor([[1.0, 2.0, 3.0]])\nprint(\"Layer output:\", layer(x).tolist())\nprint(\"Manually x @ W.T + b:\", (x @ layer.weight.T + layer.bias).tolist())\nprint(\"Weight shape:\", tuple(layer.weight.shape), \"| parameters:\", sum(p.numel() for p in layer.parameters()))\n",
  "stopnie": {
   "1": "import torch\nfrom torch import nn\n\n",
   "2": "import torch\nfrom torch import nn\n\n# TODO: dense layer 3 inputs → 2 neurons; enter the weights and biases from the task (without computing gradients)\nlayer = ___\n\n# TODO: example [[1, 2, 3]]; print the layer result, the manual result x @ W.T + b, the weight shape and the number of parameters\n",
   "3": "import torch\nfrom torch import nn\n\nlayer = nn.Linear(3, ___)\nwith torch.no_grad():\n    layer.weight.copy_(torch.tensor([[1.0, 0.0, -1.0], [0.5, 0.5, 0.5]]))\n    layer.bias.copy_(torch.tensor([0.0, ___]))\nx = torch.tensor([[1.0, 2.0, 3.0]])\nprint(\"Layer output:\", layer(x).tolist())\nprint(\"Manually x @ W.T + b:\", (x @ layer.weight.___ + layer.bias).tolist())\nprint(\"Weight shape:\", tuple(layer.weight.shape), \"| parameters:\", sum(p.___() for p in layer.parameters()))\n",
   "4": "import torch\nfrom torch import nn\n\n# nn.Linear(inputs, neurons)\nlayer = nn.Linear(3, 2)\n# no_grad = you change the weights by hand, PyTorch should not count this for training\nwith torch.no_grad():\n    layer.weight.copy_(torch.tensor([[1.0, 0.0, -1.0], [0.5, 0.5, 0.5]]))\n    layer.___.copy_(torch.tensor([0.0, 1.0]))\nx = torch.tensor([[1.0, 2.0, 3.0]])\n# layer(x) = a pass through the layer\nprint(\"Layer output:\", layer(___).tolist())\n# @ = matrix multiplication, .T = transpose (weights in PyTorch: neurons × inputs)\nprint(\"Manually x @ W.T + b:\", (x @ layer.weight.T + layer.bias).tolist())\n# numel = how many numbers a tensor has\nprint(\"Weight shape:\", tuple(layer.weight.shape), \"| parameters:\", sum(p.numel() for p in layer.___()))\n"
  },
  "wynik": "Layer output: [[-2.0, 4.0]]\nManually x @ W.T + b: [[-2.0, 4.0]]\nWeight shape: (2, 3) | parameters: 8"
 },
 "pz-ml-keras-torch-06": {
  "title": "PyTorch: a training loop looks for a line",
  "sytuacja": "<p>50 points lie almost on the line y = 3·x + 2 (with a little noise). In Keras fit is enough, but in PyTorch you write the training loop yourself: you predict, calculate the MSE loss, zero the old gradients, calculate new ones (backpropagation) and take an optimizer step.</p><p>Train one neuron for 200 epochs (SGD, step 0.5). What was the loss at the start and at the end, and what line did the neuron find?</p>",
  "dane": "tensors <code>X</code> (50×1, from 0 to 1) and <code>y</code> in the starter code; seed 0.",
  "odpowiedz": "loss in epoch 1 and 200 (4 decimal places), weight and bias (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "The loss falls from 11.3910 to 0.0113, and the neuron finds the weight 3.057 and the bias 1.976 — almost exactly the line 3·x + 2 from which the data were drawn.",
  "html": "<p>50 points lie almost on the line y = 3·x + 2 (with a little noise). In Keras fit is enough, but in PyTorch you write the training loop yourself: you predict, calculate the MSE loss, zero the old gradients, calculate new ones (backpropagation) and take an optimizer step.</p><p>Train one neuron for 200 epochs (SGD, step 0.5). What was the loss at the start and at the end, and what line did the neuron find?</p><p><b>Data:</b> tensors <code>X</code> (50×1, from 0 to 1) and <code>y</code> in the starter code; seed 0.</p><p><b>Answer:</b> loss in epoch 1 and 200 (4 decimal places), weight and bias (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\n# TODO: one neuron (1 input → 1 output), MSE loss, SGD optimizer with step 0.5\nmodel = ___\n\n# TODO: 200 epochs: prediction → loss → zero_grad → backward → step; print the loss in epoch 1 and 200; at the end the weight and the bias\n",
  "solution": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\nmodel = nn.Linear(1, 1)\nloss_fn = nn.MSELoss()\noptimizer = torch.optim.SGD(model.parameters(), lr=0.5)\nfor epoch in range(200):\n    pred = model(X)\n    loss = loss_fn(pred, y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\n    if epoch in (0, 199):\n        print(f\"epoch {epoch + 1}: loss {loss.item():.4f}\")\nprint(f\"weight {model.weight.item():.3f}, bias {model.bias.item():.3f}\")\n",
  "stopnie": {
   "1": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\n",
   "2": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\n# TODO: one neuron (1 input → 1 output), MSE loss, SGD optimizer with step 0.5\nmodel = ___\n\n# TODO: 200 epochs: prediction → loss → zero_grad → backward → step; print the loss in epoch 1 and 200; at the end the weight and the bias\n",
   "3": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\nmodel = nn.Linear(1, 1)\nloss_fn = nn.MSELoss()\noptimizer = torch.optim.SGD(model.___(), lr=0.5)\nfor epoch in range(200):\n    pred = model(X)\n    loss = loss_fn(pred, ___)\n    optimizer.zero_grad()\n    loss.___()\n    optimizer.step()\n    if epoch in (0, 199):\n        print(f\"epoch {epoch + 1}: loss {loss.item():.4f}\")\nprint(f\"weight {model.weight.item():.3f}, bias {model.bias.___():.3f}\")\n",
   "4": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + 0.1 * torch.randn(50, 1)\n\nmodel = nn.Linear(1, 1)\n# MSE = mean squared error\nloss_fn = nn.MSELoss()\n# the optimizer gets the model parameters it has to improve\noptimizer = torch.optim.SGD(model.parameters(), lr=0.5)\nfor epoch in range(200):\n    pred = model(X)\n    loss = loss_fn(pred, y)\n    # 1) zero the old gradients, 2) calculate new ones, 3) take a step\n    optimizer.___()\n    loss.backward()\n    optimizer.___()\n    if epoch in (0, 199):\n        # .item() turns a tensor with one number into an ordinary number\n        print(f\"epoch {epoch + 1}: loss {loss.___():.4f}\")\nprint(f\"weight {model.weight.item():.3f}, bias {model.bias.item():.3f}\")\n"
  },
  "wynik": "epoch 1: loss 11.3910\nepoch 200: loss 0.0113\nweight 3.057, bias 1.976"
 },
 "pz-ml-keras-torch-07": {
  "title": "PyTorch: three classes, batches and softmax",
  "sytuacja": "<p>Three clouds of points (100 each) around three centers. The network has to return three numbers — one per class. In PyTorch the loss for many classes turns these numbers into chances by itself (softmax inside), so the last layer has no activation. You feed the data in batches of 32, in a different order every epoch.</p><p>How many batches does one epoch have? What shape does the output for 100 test points have, what chances does the first point get, and what is the accuracy?</p>",
  "dane": "tensors <code>X_train</code>, <code>y_train</code> (200) and <code>X_test</code>, <code>y_test</code> (100; classes 0, 1, 2) in the starter code; seed 0; Adam, step 0.01, 30 epochs; hidden layer of 16 neurons with ReLU.",
  "odpowiedz": "number of batches, output shape, chances of the first point (3 decimal places) with its true class, accuracy + a one-sentence conclusion.",
  "wniosek": "With batches of 32, one epoch is 7 batches (the last one not full); the output has shape (100, 3), the first point gets the biggest chance 0.893 for class 1 and that is its true class, and the whole network gets 0.900 of the test points right.",
  "html": "<p>Three clouds of points (100 each) around three centers. The network has to return three numbers — one per class. In PyTorch the loss for many classes turns these numbers into chances by itself (softmax inside), so the last layer has no activation. You feed the data in batches of 32, in a different order every epoch.</p><p>How many batches does one epoch have? What shape does the output for 100 test points have, what chances does the first point get, and what is the accuracy?</p><p><b>Data:</b> tensors <code>X_train</code>, <code>y_train</code> (200) and <code>X_test</code>, <code>y_test</code> (100; classes 0, 1, 2) in the starter code; seed 0; Adam, step 0.01, 30 epochs; hidden layer of 16 neurons with ReLU.</p><p><b>Answer:</b> number of batches, output shape, chances of the first point (3 decimal places) with its true class, accuracy + a one-sentence conclusion.</p>",
  "starter": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\ncenters = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = centers[y] + torch.randn(300, 2)\norder = torch.randperm(300)\nX, y = X[order], y[order]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\n# TODO: DataLoader from TensorDataset(X_train, y_train), batches of 32, shuffling\nbatches = ___\n\n# TODO: network 2 → 16 (ReLU) → 3; loss CrossEntropyLoss; Adam lr=0.01; 30 epochs of a loop over batches\n# TODO: print the number of batches; pass X_test through without gradients; output shape, softmax of the 1st point, accuracy (argmax == y_test)\n",
  "solution": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\ncenters = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = centers[y] + torch.randn(300, 2)\norder = torch.randperm(300)\nX, y = X[order], y[order]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\nbatches = DataLoader(TensorDataset(X_train, y_train), batch_size=32, shuffle=True)\nmodel = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, 3))\nloss_fn = nn.CrossEntropyLoss()\noptimizer = torch.optim.Adam(model.parameters(), lr=0.01)\nfor epoch in range(30):\n    for xb, yb in batches:\n        loss = loss_fn(model(xb), yb)\n        optimizer.zero_grad()\n        loss.backward()\n        optimizer.step()\nprint(\"Batches per epoch:\", len(batches))\nwith torch.no_grad():\n    output = model(X_test)\nprint(\"Output shape:\", tuple(output.shape))\nprobs = torch.softmax(output[0], dim=0)\nprint(\"Chances of the first point:\", [round(s, 3) for s in probs.tolist()], \"| true class:\", y_test[0].item())\naccuracy = (output.argmax(dim=1) == y_test).float().mean().item()\nprint(f\"Test accuracy: {accuracy:.3f}\")\n",
  "stopnie": {
   "1": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\ncenters = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = centers[y] + torch.randn(300, 2)\norder = torch.randperm(300)\nX, y = X[order], y[order]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\n",
   "2": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\ncenters = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = centers[y] + torch.randn(300, 2)\norder = torch.randperm(300)\nX, y = X[order], y[order]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\n# TODO: DataLoader from TensorDataset(X_train, y_train), batches of 32, shuffling\nbatches = ___\n\n# TODO: network 2 → 16 (ReLU) → 3; loss CrossEntropyLoss; Adam lr=0.01; 30 epochs of a loop over batches\n# TODO: print the number of batches; pass X_test through without gradients; output shape, softmax of the 1st point, accuracy (argmax == y_test)\n",
   "3": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\ncenters = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = centers[y] + torch.randn(300, 2)\norder = torch.randperm(300)\nX, y = X[order], y[order]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\nbatches = DataLoader(TensorDataset(X_train, y_train), batch_size=___, shuffle=True)\nmodel = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, ___))\nloss_fn = nn.CrossEntropyLoss()\noptimizer = torch.optim.Adam(model.parameters(), lr=0.01)\nfor epoch in range(30):\n    for xb, yb in ___:\n        loss = loss_fn(model(xb), yb)\n        optimizer.zero_grad()\n        loss.backward()\n        optimizer.step()\nprint(\"Batches per epoch:\", len(batches))\nwith torch.no_grad():\n    output = model(X_test)\nprint(\"Output shape:\", tuple(output.shape))\nprobs = torch.softmax(output[0], dim=0)\nprint(\"Chances of the first point:\", [round(s, 3) for s in probs.tolist()], \"| true class:\", y_test[0].item())\naccuracy = (output.___(dim=1) == y_test).float().mean().item()\nprint(f\"Test accuracy: {accuracy:.3f}\")\n",
   "4": "import torch\nfrom torch import nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\ncenters = torch.tensor([[0.0, 0.0], [3.0, 0.0], [0.0, 3.0]])\ny = torch.arange(3).repeat_interleave(100)\nX = centers[y] + torch.randn(300, 2)\norder = torch.randperm(300)\nX, y = X[order], y[order]\nX_train, y_train, X_test, y_test = X[:200], y[:200], X[200:], y[200:]\n\n# shuffle=True — a different order of batches in each epoch\nbatches = DataLoader(TensorDataset(X_train, y_train), batch_size=32, shuffle=___)\n# last layer WITHOUT softmax — CrossEntropyLoss does it inside\nmodel = nn.Sequential(nn.Linear(2, 16), nn.___(), nn.Linear(16, 3))\nloss_fn = nn.___()\noptimizer = torch.optim.Adam(model.parameters(), lr=0.01)\nfor epoch in range(30):\n    # xb, yb = one batch of examples and their classes\n    for xb, yb in batches:\n        loss = loss_fn(model(xb), yb)\n        optimizer.zero_grad()\n        loss.backward()\n        optimizer.step()\nprint(\"Batches per epoch:\", len(batches))\n# no_grad — you only predict, without computing gradients\nwith torch.___():\n    output = model(X_test)\nprint(\"Output shape:\", tuple(output.shape))\n# softmax turns 3 numbers into chances that add up to 1\nprobs = torch.softmax(output[0], dim=0)\nprint(\"Chances of the first point:\", [round(s, 3) for s in probs.tolist()], \"| true class:\", y_test[0].item())\n# argmax(dim=1) = number of the class with the biggest number in each row\naccuracy = (output.argmax(dim=1) == y_test).float().mean().item()\nprint(f\"Test accuracy: {accuracy:.3f}\")\n"
  },
  "wynik": "Batches per epoch: 7\nOutput shape: (100, 3)\nChances of the first point: [0.082, 0.893, 0.025] | true class: 1\nTest accuracy: 0.900"
 },
 "pz-ml-keras-torch-08": {
  "title": "PyTorch: shapes through a whole CNN",
  "sytuacja": "<p>A batch of 4 images 28×28 (like MNIST digits) in PyTorch order: batch × channels × height × width. The network: convolution with 8 filters and padding 1 → ReLU → pooling 2 → convolution with 16 filters without padding → ReLU → pooling 2 → flattening → 10 classes.</p><p>Pass the batch through layer by layer and print the shape after each one and its number of parameters. How many parameters does the whole network have — and which layer has the most?</p>",
  "dane": "tensor <code>x</code> (4×1×28×28, random numbers, seed 0) in the starter code; both convolutions with a 3×3 filter (<code>kernel_size=3</code>).",
  "odpowiedz": "input shape, shape and parameters after each of the 8 layers and in total + a one-sentence conclusion.",
  "wniosek": "Padding 1 keeps 28×28, pooling makes 14×14, the second convolution without padding 12×12, pooling 6×6, and after flattening there are 576 numbers; of the 7018 parameters, as many as 5770 belong to the last dense layer, while both convolutions together have only 80 + 1168.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> The map side after each layer and the parameters of both convolutions.</p><p><b>Why?</b> The number in <code>nn.Linear(16 * 6 * 6, 10)</code> must match — otherwise PyTorch reports a shape error.</p>",
   "tabela": {
    "naglowki": [
     "Layer",
     "Setting"
    ],
    "wiersze": [
     [
      "input",
      "1 channel, 28×28"
     ],
     [
      "Conv2d",
      "8 filters 3×3, padding 1"
     ],
     [
      "MaxPool2d",
      "2"
     ],
     [
      "Conv2d",
      "16 filters 3×3, no padding"
     ],
     [
      "MaxPool2d",
      "2"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. Map side",
     "opis": "<ol><li>Convolution: n − k + 2·p + 1 (stride 1).</li><li>Pooling 2: you divide the side by 2.</li></ol>",
     "linie": [
      {
       "dz": "28 − 3 + 2 × 1 + 1",
       "odp": 28,
       "skad": "after the 1st convolution"
      },
      {
       "dz": "28 : 2",
       "odp": 14,
       "skad": "after pooling"
      },
      {
       "dz": "14 − 3 + 1",
       "odp": 12,
       "skad": "after the 2nd convolution"
      },
      {
       "dz": "12 : 2",
       "odp": 6,
       "skad": "after pooling"
      }
     ],
     "znaczy": "At the end 16 maps of 6×6 → 16 · 6 · 6 = 576 numbers for the dense layer."
    },
    {
     "tytul": "Step 2. Parameters",
     "opis": "<ol><li>Convolution: (k · k · input channels + 1) · filters.</li><li>Dense: (inputs + 1) · outputs.</li></ol>",
     "linie": [
      {
       "dz": "(3 × 3 × 1 + 1) × 8",
       "odp": 80,
       "skad": "1st convolution"
      },
      {
       "dz": "(3 × 3 × 8 + 1) × 16",
       "odp": 1168,
       "skad": "2nd convolution"
      },
      {
       "dz": "(576 + 1) × 10",
       "odp": 5770,
       "skad": "dense layer"
      }
     ],
     "znaczy": "The dense layer has the most weights — that is why it is often replaced with global pooling."
    }
   ],
   "wniosek": "<p>In PyTorch the channels are in the SECOND place (N, C, H, W), in Keras at the end (N, H, W, C). The formulas for the size and the parameters are the same.</p>",
   "dalej": "<p><b>What you do right after:</b> a training loop as in the three-class task (CrossEntropyLoss, batches from DataLoader) — on real images, e.g. MNIST from torchvision.</p>"
  },
  "html": "<p>A batch of 4 images 28×28 (like MNIST digits) in PyTorch order: batch × channels × height × width. The network: convolution with 8 filters and padding 1 → ReLU → pooling 2 → convolution with 16 filters without padding → ReLU → pooling 2 → flattening → 10 classes.</p><p>Pass the batch through layer by layer and print the shape after each one and its number of parameters. How many parameters does the whole network have — and which layer has the most?</p><p><b>Data:</b> tensor <code>x</code> (4×1×28×28, random numbers, seed 0) in the starter code; both convolutions with a 3×3 filter (<code>kernel_size=3</code>).</p><p><b>Answer:</b> input shape, shape and parameters after each of the 8 layers and in total + a one-sentence conclusion.</p>",
  "starter": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\n# TODO: nn.Sequential: Conv2d(1→8, 3, padding=1), ReLU, MaxPool2d(2), Conv2d(8→16, 3), ReLU, MaxPool2d(2), Flatten, Linear(16·6·6 → 10)\nmodel = ___\n\n# TODO: print the input shape; in a loop over the layers: x = layer(x), shape and number of parameters of the layer; at the end the sum of all parameters\n",
  "solution": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\nmodel = nn.Sequential(\n    nn.Conv2d(1, 8, kernel_size=3, padding=1),\n    nn.ReLU(),\n    nn.MaxPool2d(2),\n    nn.Conv2d(8, 16, kernel_size=3),\n    nn.ReLU(),\n    nn.MaxPool2d(2),\n    nn.Flatten(),\n    nn.Linear(16 * 6 * 6, 10),\n)\nprint(\"input:\", tuple(x.shape))\nfor layer in model:\n    x = layer(x)\n    n_params = sum(p.numel() for p in layer.parameters())\n    print(f\"{layer.__class__.__name__}: {tuple(x.shape)}, parameters {n_params}\")\nprint(\"Total parameters:\", sum(p.numel() for p in model.parameters()))\n",
  "stopnie": {
   "1": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\n",
   "2": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\n# TODO: nn.Sequential: Conv2d(1→8, 3, padding=1), ReLU, MaxPool2d(2), Conv2d(8→16, 3), ReLU, MaxPool2d(2), Flatten, Linear(16·6·6 → 10)\nmodel = ___\n\n# TODO: print the input shape; in a loop over the layers: x = layer(x), shape and number of parameters of the layer; at the end the sum of all parameters\n",
   "3": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\nmodel = nn.Sequential(\n    nn.Conv2d(1, 8, kernel_size=3, padding=___),\n    nn.ReLU(),\n    nn.MaxPool2d(2),\n    nn.Conv2d(___, 16, kernel_size=3),\n    nn.ReLU(),\n    nn.MaxPool2d(2),\n    nn.Flatten(),\n    nn.Linear(16 * 6 * 6, 10),\n)\nprint(\"input:\", tuple(x.shape))\nfor layer in model:\n    x = ___(x)\n    n_params = sum(p.numel() for p in layer.parameters())\n    print(f\"{layer.__class__.__name__}: {tuple(x.shape)}, parameters {n_params}\")\nprint(\"Total parameters:\", sum(p.numel() for p in model.___()))\n",
   "4": "import torch\nfrom torch import nn\ntorch.manual_seed(0)\nx = torch.randn(4, 1, 28, 28)\n\nmodel = nn.Sequential(\n    # Conv2d(input channels, filters, filter size) — padding=1 keeps 28×28\n    nn.Conv2d(1, 8, kernel_size=3, padding=1),\n    nn.ReLU(),\n    nn.MaxPool2d(___),\n    nn.Conv2d(8, 16, kernel_size=3),\n    nn.ReLU(),\n    nn.MaxPool2d(2),\n    nn.___(),\n    # 16 maps 6×6 after flattening\n    nn.Linear(16 * ___ * 6, 10),\n)\nprint(\"input:\", tuple(x.shape))\n# you can loop over nn.Sequential — layer by layer\nfor layer in model:\n    x = layer(x)\n    n_params = sum(p.___() for p in layer.parameters())\n    # __class__.__name__ = name of the layer class (Conv2d, ReLU…)\n    print(f\"{layer.__class__.__name__}: {tuple(x.shape)}, parameters {n_params}\")\nprint(\"Total parameters:\", sum(p.numel() for p in model.parameters()))\n"
  },
  "wynik": "input: (4, 1, 28, 28)\nConv2d: (4, 8, 28, 28), parameters 80\nReLU: (4, 8, 28, 28), parameters 0\nMaxPool2d: (4, 8, 14, 14), parameters 0\nConv2d: (4, 16, 12, 12), parameters 1168\nReLU: (4, 16, 12, 12), parameters 0\nMaxPool2d: (4, 16, 6, 6), parameters 0\nFlatten: (4, 576), parameters 0\nLinear: (4, 10), parameters 5770\nTotal parameters: 7018"
 }
});
