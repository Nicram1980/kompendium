// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-ml-cnn-01": {
  "title": "A kernel that sees an edge",
  "sytuacja": "<p>A 5×5 image has dark pixels (0) on the left and bright ones (9) on the right — there is a vertical edge in the middle. The 3×3 kernel has a left column of −1, a middle one of 0 and a right one of +1: it subtracts the left side of the window from the right side.</p><p>Slide the kernel over the whole image (a 3×3 window, step by step) and at each position compute the sum \"pixel × kernel weight\". Where does the kernel give big numbers, and where zero?</p>",
  "dane": "arrays <code>image</code> (5×5) and <code>kernel</code> (3×3) in the starter code; no frame of zeros (padding \"valid\").",
  "odpowiedz": "the shape of the output map and the whole 3×3 map + a one-sentence conclusion.",
  "wniosek": "The map has shape (3, 3): the two left columns hold 27 (the window catches the jump from 0 to 9), and the right one holds 0 (the window lies on nines only) — the kernel \"lights up\" only where there is an edge.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> Two numbers of the map: the window in the top left corner and the window at the right border.</p><p><b>Why?</b> To see that a convolution is just \"multiply cell by cell and add up\".</p>",
   "tabela": {
    "naglowki": [
     "Image column",
     "0",
     "1",
     "2",
     "3",
     "4"
    ],
    "wiersze": [
     [
      "every row",
      "0",
      "0",
      "9",
      "9",
      "9"
     ]
    ],
    "podpis": "The kernel in every row: left column −1, middle 0, right +1."
   },
   "kroki": [
    {
     "tytul": "Step 1. The window in columns 0, 1, 2",
     "opis": "<ol><li>One row of the window is the numbers 0, 0, 9.</li><li>You multiply them by −1, 0, +1 and add them up.</li><li>The window has 3 identical rows — you multiply the row result by 3.</li></ol>",
     "linie": [
      {
       "dz": "(−1) × 0 + 0 × 0 + 1 × 9",
       "odp": 9,
       "skad": "one row"
      },
      {
       "dz": "9 × 3",
       "odp": 27,
       "skad": "whole window = map[0, 0]"
      }
     ],
     "znaczy": "Dark on the left, bright on the right → a big number: there is an edge here."
    },
    {
     "tytul": "Step 2. The window in columns 2, 3, 4",
     "opis": "<ol><li>One row of the window is 9, 9, 9.</li><li>You multiply by −1, 0, +1, add up, then × 3.</li></ol>",
     "linie": [
      {
       "dz": "(−1) × 9 + 0 × 9 + 1 × 9",
       "odp": 0,
       "skad": "one row"
      },
      {
       "dz": "0 × 3",
       "odp": 0,
       "skad": "map[0, 2]"
      }
     ],
     "znaczy": "Equally bright everywhere → the kernel gives 0: no edge."
    }
   ],
   "wniosek": "<p>A kernel is a \"question\" asked of every piece of the image: \"is there a vertical edge here?\". A big number = yes, zero = no.</p>",
   "dalej": "<p><b>What comes right after:</b> ReLU (negative → 0) and pooling are applied to the map, and in a real network you do not type in the kernel weights — the network trains them by itself (<code>Conv2D</code> in Keras, <code>nn.Conv2d</code> in PyTorch).</p>"
  },
  "html": "<p>A 5×5 image has dark pixels (0) on the left and bright ones (9) on the right — there is a vertical edge in the middle. The 3×3 kernel has a left column of −1, a middle one of 0 and a right one of +1: it subtracts the left side of the window from the right side.</p><p>Slide the kernel over the whole image (a 3×3 window, step by step) and at each position compute the sum \"pixel × kernel weight\". Where does the kernel give big numbers, and where zero?</p><p><b>Data:</b> arrays <code>image</code> (5×5) and <code>kernel</code> (3×3) in the starter code; no frame of zeros (padding \"valid\").</p><p><b>Answer:</b> the shape of the output map and the whole 3×3 map + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nimage = np.array([[0, 0, 9, 9, 9]] * 5)\nkernel = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\n# TODO: an empty 3×3 map for the results (integers)\noutput = ___\n\n# TODO: two loops over i, j (0, 1, 2): a 3×3 window from the image, sum \"window × kernel\" → output[i, j]; print the shape and the map\n",
  "solution": "import numpy as np\nimage = np.array([[0, 0, 9, 9, 9]] * 5)\nkernel = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\noutput = np.zeros((3, 3), dtype=int)\nfor i in range(3):\n    for j in range(3):\n        window = image[i:i+3, j:j+3]\n        output[i, j] = np.sum(window * kernel)\nprint(\"Output shape:\", output.shape)\nprint(output)\n",
  "stopnie": {
   "1": "import numpy as np\nimage = np.array([[0, 0, 9, 9, 9]] * 5)\nkernel = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\n",
   "2": "import numpy as np\nimage = np.array([[0, 0, 9, 9, 9]] * 5)\nkernel = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\n# TODO: an empty 3×3 map for the results (integers)\noutput = ___\n\n# TODO: two loops over i, j (0, 1, 2): a 3×3 window from the image, sum \"window × kernel\" → output[i, j]; print the shape and the map\n",
   "3": "import numpy as np\nimage = np.array([[0, 0, 9, 9, 9]] * 5)\nkernel = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\noutput = np.zeros((3, 3), dtype=int)\nfor i in range(3):\n    for j in range(___):\n        window = image[i:i+3, ___]\n        output[i, j] = np.sum(window * ___)\nprint(\"Output shape:\", output.shape)\nprint(output)\n",
   "4": "import numpy as np\nimage = np.array([[0, 0, 9, 9, 9]] * 5)\nkernel = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n\noutput = np.zeros((3, 3), dtype=int)\nfor i in range(3):\n    for j in range(3):\n        # a 3×3 window starting in row i, column j\n        window = image[i:i+3, j:___]\n        # you multiply cell by cell and sum everything — that is one number of the map\n        output[i, j] = np.___(window * kernel)\nprint(\"Output shape:\", output.___)\nprint(output)\n"
  },
  "wynik": "Output shape: (3, 3)\n[[27 27  0]\n [27 27  0]\n [27 27  0]]\n"
 },
 "pz-ml-cnn-02": {
  "title": "How many cells will the map have?",
  "sytuacja": "<p>You are designing a network for images and want to know how big a map comes out of each layer before you run anything. The size depends on four numbers: the image side <b>n</b>, the kernel side <b>k</b>, the thickness of the frame of zeros <b>p</b> (padding) and the sliding step <b>s</b> (stride). Formula: (n − k + 2·p) // s + 1.</p><p>Write a function that calculates the map side and check five settings.</p>",
  "dane": "no data — only the numbers from the task; a function with 4 arguments: n, k, p, s; settings (n, k, p, s): (28, 3, 0, 1), (28, 3, 1, 1), (28, 3, 0, 2), (32, 5, 2, 1), (8, 3, 0, 1).",
  "odpowiedz": "the map side for the five settings + a one-sentence conclusion.",
  "wniosek": "Without a frame a 28 image shrinks to 26, a frame of 1 with a 3 kernel keeps 28 (that is padding \"same\"), stride 2 almost halves the side (13), and an 8×8 digit image is only 6×6 after a 3×3 kernel.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> The map side for two settings from the formula (n − k + 2·p) : s + 1 (division rounded down to a whole number).</p><p><b>Why?</b> Map sizes are the most common mistake when building a CNN — a \"shape mismatch\" at the dense layer.</p>",
   "tabela": {
    "naglowki": [
     "Setting",
     "n",
     "k",
     "p",
     "s"
    ],
    "wiersze": [
     [
      "A",
      "28",
      "3",
      "1",
      "1"
     ],
     [
      "B",
      "28",
      "3",
      "0",
      "2"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. Setting A (frame 1, stride 1)",
     "opis": "<ol><li>From the image side you subtract the kernel side.</li><li>You add 2 × frame (the frame is on both sides).</li><li>You divide by the stride (here 1 — changes nothing) and add 1.</li></ol>",
     "linie": [
      {
       "dz": "28 − 3 + 2 × 1",
       "odp": 27,
       "skad": "numerator"
      },
      {
       "dz": "27 : 1 + 1",
       "odp": 28,
       "skad": "map side"
      }
     ],
     "znaczy": "It came out the same as the image — a frame of 1 with a 3 kernel \"gives back\" what the kernel eats."
    },
    {
     "tytul": "Step 2. Setting B (no frame, stride 2)",
     "opis": "<ol><li>28 − 3 + 0 = 25.</li><li>25 : 2 = 12.5 → you take the whole part, rounded down: 12.</li><li>You add 1.</li></ol>",
     "linie": [
      {
       "dz": "28 − 3 + 2 × 0",
       "odp": 25,
       "skad": "numerator"
      },
      {
       "dz": "12 + 1",
       "odp": 13,
       "skad": "25 : 2 rounded down = 12, then + 1"
      }
     ],
     "znaczy": "Stride 2 = the kernel jumps over every other cell, so the map has almost half the side."
    }
   ],
   "wniosek": "<p>The frame (padding) adds cells, the kernel and the stride take them away. \"same\" = the same size, \"valid\" = no frame, a smaller map.</p>",
   "dalej": "<p><b>What comes right after:</b> you count how many numbers will enter the dense layer after <code>Flatten</code> (side × side × number of kernels) — or instead of counting, you look at <code>model.summary()</code>.</p>"
  },
  "html": "<p>You are designing a network for images and want to know how big a map comes out of each layer before you run anything. The size depends on four numbers: the image side <b>n</b>, the kernel side <b>k</b>, the thickness of the frame of zeros <b>p</b> (padding) and the sliding step <b>s</b> (stride). Formula: (n − k + 2·p) // s + 1.</p><p>Write a function that calculates the map side and check five settings.</p><p><b>Data:</b> no data — only the numbers from the task; a function with 4 arguments: n, k, p, s; settings (n, k, p, s): (28, 3, 0, 1), (28, 3, 1, 1), (28, 3, 0, 2), (32, 5, 2, 1), (8, 3, 0, 1).</p><p><b>Answer:</b> the map side for the five settings + a one-sentence conclusion.</p>",
  "starter": "# TODO: function map_size(n, k, p, s) — returns (n - k + 2·p) // s + 1\ndef map_size(n, k, p, s):\n    ___\n\n# TODO: print the map side for the five settings from the task\n",
  "solution": "def map_size(n, k, p, s):\n    return (n - k + 2 * p) // s + 1\nprint(\"28, kernel 3, no frame, stride 1:\", map_size(28, 3, 0, 1))\nprint(\"28, kernel 3, frame 1, stride 1:\", map_size(28, 3, 1, 1))\nprint(\"28, kernel 3, no frame, stride 2:\", map_size(28, 3, 0, 2))\nprint(\"32, kernel 5, frame 2, stride 1:\", map_size(32, 5, 2, 1))\nprint(\"8, kernel 3, no frame, stride 1:\", map_size(8, 3, 0, 1))\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: function map_size(n, k, p, s) — returns (n - k + 2·p) // s + 1\ndef map_size(n, k, p, s):\n    ___\n\n# TODO: print the map side for the five settings from the task\n",
   "3": "def map_size(n, k, p, s):\n    return (n - k + 2 * ___) // s + 1\nprint(\"28, kernel 3, no frame, stride 1:\", map_size(28, 3, 0, 1))\nprint(\"28, kernel 3, frame 1, stride 1:\", map_size(28, 3, ___, 1))\nprint(\"28, kernel 3, no frame, stride 2:\", map_size(28, 3, 0, ___))\nprint(\"32, kernel 5, frame 2, stride 1:\", map_size(32, 5, 2, 1))\nprint(\"8, kernel 3, no frame, stride 1:\", map_size(___, 3, 0, 1))\n",
   "4": "def map_size(n, k, p, s):\n    # // is division rounded \"down\" to a whole number (no fraction left)\n    return (n - k + 2 * p) ___ s + 1\nprint(\"28, kernel 3, no frame, stride 1:\", map_size(28, 3, 0, 1))\nprint(\"28, kernel 3, frame 1, stride 1:\", map_size(28, 3, 1, 1))\nprint(\"28, kernel 3, no frame, stride 2:\", map_size(28, 3, 0, 2))\n# n=32, k=5, p=2, s=1\nprint(\"32, kernel 5, frame 2, stride 1:\", map_size(___, ___, ___, ___))\nprint(\"8, kernel 3, no frame, stride 1:\", map_size(8, 3, 0, 1))\n"
  },
  "wynik": "28, kernel 3, no frame, stride 1: 26\n28, kernel 3, frame 1, stride 1: 28\n28, kernel 3, no frame, stride 2: 13\n32, kernel 5, frame 2, stride 1: 32\n8, kernel 3, no frame, stride 1: 6\n"
 },
 "pz-ml-cnn-03": {
  "title": "Pooling: keep the strongest",
  "sytuacja": "<p>A kernel produced a 4×4 feature map. To make the network compute faster and depend less on whether a pattern is a pixel to the left or to the right, the map is made smaller: you split it into 2×2 squares and keep one number from each — the largest (max pooling) or the mean (average pooling).</p><p>Which 2×2 map remains in both versions?</p>",
  "dane": "array <code>feature_map</code> (4×4) in the starter code; 2×2 windows without overlap (stride 2).",
  "odpowiedz": "the map after max pooling and after average pooling + a one-sentence conclusion.",
  "wniosek": "Max pooling keeps [[6, 2], [2, 7]] — the strongest signal from each square, and average pooling [[3.5, 1], [1, 4.25]] — a blurred one; a 4×4 map becomes 2×2.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> Two 2×2 windows: the maximum and the mean.</p><p><b>Why?</b> To see that pooling has no weights at all — it only picks or averages.</p>",
   "tabela": {
    "naglowki": [
     "",
     "col. 0",
     "col. 1",
     "col. 2",
     "col. 3"
    ],
    "wiersze": [
     [
      "row 0",
      "1",
      "3",
      "2",
      "0"
     ],
     [
      "row 1",
      "4",
      "6",
      "1",
      "1"
     ],
     [
      "row 2",
      "0",
      "2",
      "5",
      "7"
     ],
     [
      "row 3",
      "1",
      "1",
      "3",
      "2"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. Top left window (1, 3, 4, 6)",
     "opis": "<ol><li>Max: you pick the largest of the four numbers.</li><li>Mean: you add up the four numbers and divide by 4.</li></ol>",
     "linie": [
      {
       "dz": "6",
       "odp": 6,
       "skad": "the largest of 1, 3, 4, 6"
      },
      {
       "dz": "(1 + 3 + 4 + 6) : 4",
       "odp": 3.5,
       "skad": "mean"
      }
     ],
     "znaczy": "Max keeps the strongest kernel response (6), the mean blurs it (3.5)."
    },
    {
     "tytul": "Step 2. Bottom right window (5, 7, 3, 2)",
     "opis": "<ol><li>The same: the largest, then the mean.</li></ol>",
     "linie": [
      {
       "dz": "7",
       "odp": 7,
       "skad": "the largest"
      },
      {
       "dz": "(5 + 7 + 3 + 2) : 4",
       "odp": 4.25,
       "skad": "mean"
      }
     ],
     "znaczy": "One number remains from each 2×2 square → a 4×4 map becomes 2×2."
    }
   ],
   "wniosek": "<p>Pooling makes the map four times smaller and trains nothing. Max pooling asks \"was the pattern ANYWHERE in this square?\".</p>",
   "dalej": "<p><b>What comes right after:</b> another convolution layer on the smaller map (it already sees a bigger piece of the image), and at the end <code>Flatten</code> or <code>GlobalAveragePooling2D</code>.</p>"
  },
  "html": "<p>A kernel produced a 4×4 feature map. To make the network compute faster and depend less on whether a pattern is a pixel to the left or to the right, the map is made smaller: you split it into 2×2 squares and keep one number from each — the largest (max pooling) or the mean (average pooling).</p><p>Which 2×2 map remains in both versions?</p><p><b>Data:</b> array <code>feature_map</code> (4×4) in the starter code; 2×2 windows without overlap (stride 2).</p><p><b>Answer:</b> the map after max pooling and after average pooling + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nfeature_map = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\n# TODO: split the map into 4 windows of 2×2 (reshape to 2, 2, 2, 2)\nwindows = ___\n\n# TODO: print the maximum and the mean of each window (axes 1 and 3)\n",
  "solution": "import numpy as np\nfeature_map = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\nwindows = feature_map.reshape(2, 2, 2, 2)\nprint(\"Max pooling:\")\nprint(windows.max(axis=(1, 3)))\nprint(\"Average pooling:\")\nprint(windows.mean(axis=(1, 3)))\n",
  "stopnie": {
   "1": "import numpy as np\nfeature_map = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\n",
   "2": "import numpy as np\nfeature_map = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\n# TODO: split the map into 4 windows of 2×2 (reshape to 2, 2, 2, 2)\nwindows = ___\n\n# TODO: print the maximum and the mean of each window (axes 1 and 3)\n",
   "3": "import numpy as np\nfeature_map = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\nwindows = feature_map.reshape(2, 2, 2, ___)\nprint(\"Max pooling:\")\nprint(windows.___(axis=(1, 3)))\nprint(\"Average pooling:\")\nprint(windows.mean(axis=(1, ___)))\n",
   "4": "import numpy as np\nfeature_map = np.array([[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]])\n\n# shape (2, 2, 2, 2) = (window row, row inside the window, window column, column inside the window)\nwindows = feature_map.___(2, 2, 2, 2)\nprint(\"Max pooling:\")\n# axes 1 and 3 = \"inside the window\" — you take the maximum over them\nprint(windows.max(axis=(___, ___)))\nprint(\"Average pooling:\")\nprint(windows.___(axis=(1, 3)))\n"
  },
  "wynik": "Max pooling:\n[[6 2]\n [2 7]]\nAverage pooling:\n[[3.5  1.  ]\n [1.   4.25]]\n"
 },
 "pz-ml-cnn-04": {
  "title": "Why does a CNN have so few weights?",
  "sytuacja": "<p>A dense layer connects every pixel with every neuron, while a convolution kernel has only 3×3 weights per channel (plus 1 bias), and the same kernel slides over the whole image — the weights are \"shared\".</p><p>Count the weights: 32 kernels of 3×3 on a black-and-white 28×28 image, and for comparison 32 dense neurons connected to all 784 pixels. How many times more weights does the dense version have? And how many weights does the second layer have: 64 kernels of 3×3 on 32 maps?</p>",
  "dane": "no data — formulas: convolution (k·k·input_channels + 1)·kernels, dense (inputs + 1)·neurons.",
  "odpowiedz": "the number of weights of both layers, how many times more the dense one has (1 decimal place) and the weights of the second convolution + a one-sentence conclusion.",
  "wniosek": "The convolution has 320 weights, and the dense layer 25120 — 78.5 times more; the second convolution has 18496 weights, because each kernel looks at 32 maps at once (3·3·32 weights), but it still does not depend on the image size.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> The weights of one convolution layer and one dense layer.</p><p><b>Why?</b> This is how you read the \"Param #\" column in <code>model.summary()</code>.</p>",
   "tabela": {
    "naglowki": [
     "Layer",
     "What goes in",
     "How many outputs"
    ],
    "wiersze": [
     [
      "=",
      "3×3 kernel, 1 channel",
      "32 kernels"
     ],
     [
      "=",
      "784 pixels",
      "32 neurons"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. Convolution",
     "opis": "<ol><li>One kernel: 3 × 3 weights × 1 channel.</li><li>You add 1 (the bias).</li><li>You multiply by the number of kernels.</li></ol>",
     "linie": [
      {
       "dz": "3 × 3 × 1 + 1",
       "odp": 10,
       "skad": "weights of one kernel"
      },
      {
       "dz": "10 × 32",
       "odp": 320,
       "skad": "whole layer"
      }
     ],
     "znaczy": "One kernel is only 10 numbers — and the same kernel works on the whole image."
    },
    {
     "tytul": "Step 2. Dense layer",
     "opis": "<ol><li>One neuron: a weight to each of the 784 pixels + 1 bias.</li><li>You multiply by 32 neurons.</li></ol>",
     "linie": [
      {
       "dz": "784 + 1",
       "odp": 785,
       "skad": "weights of one neuron"
      },
      {
       "dz": "785 × 32",
       "odp": 25120,
       "skad": "whole layer"
      }
     ],
     "znaczy": "Each neuron has its own weights to every pixel — with a bigger image the number grows with it."
    }
   ],
   "wniosek": "<p>A convolution has few weights, because the kernel is small and used everywhere. That is why for images you take a CNN, not a dense network alone.</p>",
   "dalej": "<p><b>What comes right after:</b> you compare with the numbers in <code>model.summary()</code> (Keras) or <code>sum(p.numel() for p in model.parameters())</code> (PyTorch).</p>"
  },
  "html": "<p>A dense layer connects every pixel with every neuron, while a convolution kernel has only 3×3 weights per channel (plus 1 bias), and the same kernel slides over the whole image — the weights are \"shared\".</p><p>Count the weights: 32 kernels of 3×3 on a black-and-white 28×28 image, and for comparison 32 dense neurons connected to all 784 pixels. How many times more weights does the dense version have? And how many weights does the second layer have: 64 kernels of 3×3 on 32 maps?</p><p><b>Data:</b> no data — formulas: convolution (k·k·input_channels + 1)·kernels, dense (inputs + 1)·neurons.</p><p><b>Answer:</b> the number of weights of both layers, how many times more the dense one has (1 decimal place) and the weights of the second convolution + a one-sentence conclusion.</p>",
  "starter": "# TODO: functions counting the weights: of a convolution (k·k·channels + 1)·kernels and of a dense layer (inputs + 1)·neurons\ndef conv_weights(k, in_channels, kernels):\n    ___\ndef dense_weights(inputs, neurons):\n    ___\n\n# TODO: count both layers from the task, print them, their ratio (1 decimal place) and the weights of the second convolution\n",
  "solution": "def conv_weights(k, in_channels, kernels):\n    return (k * k * in_channels + 1) * kernels\ndef dense_weights(inputs, neurons):\n    return (inputs + 1) * neurons\nconv = conv_weights(3, 1, 32)\ndense = dense_weights(28 * 28, 32)\nprint(\"Conv2D 32 kernels 3×3 on a 28×28×1 image:\", conv)\nprint(\"Dense 32 neurons on 784 pixels:\", dense)\nprint(\"Dense has this many times more weights:\", round(dense / conv, 1))\nprint(\"Second Conv2D 64 kernels 3×3 on 32 maps:\", conv_weights(3, 32, 64))\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: functions counting the weights: of a convolution (k·k·channels + 1)·kernels and of a dense layer (inputs + 1)·neurons\ndef conv_weights(k, in_channels, kernels):\n    ___\ndef dense_weights(inputs, neurons):\n    ___\n\n# TODO: count both layers from the task, print them, their ratio (1 decimal place) and the weights of the second convolution\n",
   "3": "def conv_weights(k, in_channels, kernels):\n    return (k * k * in_channels + ___) * kernels\ndef dense_weights(inputs, neurons):\n    return (inputs + 1) * ___\nconv = conv_weights(3, 1, 32)\ndense = dense_weights(28 * 28, ___)\nprint(\"Conv2D 32 kernels 3×3 on a 28×28×1 image:\", conv)\nprint(\"Dense 32 neurons on 784 pixels:\", dense)\nprint(\"Dense has this many times more weights:\", round(dense / ___, 1))\nprint(\"Second Conv2D 64 kernels 3×3 on 32 maps:\", conv_weights(3, ___, 64))\n",
   "4": "def conv_weights(k, in_channels, kernels):\n    # +1 = the bias of each kernel\n    return (k * k * in_channels + 1) * kernels\ndef dense_weights(inputs, neurons):\n    return (inputs + ___) * neurons\n# 3×3 kernel, 1 channel (black-and-white), 32 kernels\nconv = conv_weights(___, ___, ___)\ndense = dense_weights(28 * 28, 32)\nprint(\"Conv2D 32 kernels 3×3 on a 28×28×1 image:\", conv)\nprint(\"Dense 32 neurons on 784 pixels:\", dense)\nprint(\"Dense has this many times more weights:\", round(dense / conv, 1))\n# the input is now 32 maps from the previous layer = 32 channels\nprint(\"Second Conv2D 64 kernels 3×3 on 32 maps:\", conv_weights(3, 32, ___))\n"
  },
  "wynik": "Conv2D 32 kernels 3×3 on a 28×28×1 image: 320\nDense 32 neurons on 784 pixels: 25120\nDense has this many times more weights: 78.5\nSecond Conv2D 64 kernels 3×3 on 32 maps: 18496\n"
 },
 "pz-ml-cnn-05": {
  "title": "Edges on a real digit",
  "sytuacja": "<p>The digits dataset has 8×8 images (brightness 0–16). The first image is a zero — an oval with two vertical \"walls\" and two horizontal ones.</p><p>Pass it through two kernels: for vertical and for horizontal edges (the second one is the first one turned — a transpose). After each kernel set the negative numbers to zero (ReLU). How many cells of the map \"light up\" and how strongly does each kernel respond?</p>",
  "dane": "the public <b>digits</b> dataset (sklearn), the first image <code>image</code> (8×8) in the starter code; a 3×3 kernel without a frame.",
  "odpowiedz": "for both kernels: the map shape, the number of cells greater than zero and the largest value + a one-sentence conclusion.",
  "wniosek": "Both maps have shape (6, 6); the vertical kernel lights up in 18 of 36 cells and responds more strongly (at most 40) than the horizontal one (16 cells, at most 21) — the side walls of this zero are clearer than the top and bottom.",
  "html": "<p>The digits dataset has 8×8 images (brightness 0–16). The first image is a zero — an oval with two vertical \"walls\" and two horizontal ones.</p><p>Pass it through two kernels: for vertical and for horizontal edges (the second one is the first one turned — a transpose). After each kernel set the negative numbers to zero (ReLU). How many cells of the map \"light up\" and how strongly does each kernel respond?</p><p><b>Data:</b> the public <b>digits</b> dataset (sklearn), the first image <code>image</code> (8×8) in the starter code; a 3×3 kernel without a frame.</p><p><b>Answer:</b> for both kernels: the map shape, the number of cells greater than zero and the largest value + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nfrom sklearn.datasets import load_digits\nimage = load_digits().images[0]\n\n# TODO: function convolve(image, kernel) — a map of (8 − 3 + 1)×(8 − 3 + 1), in each cell the sum \"window × kernel\"\ndef convolve(image, kernel):\n    ___\n\nvertical = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# TODO: horizontal kernel = the vertical one turned (transpose); for both: ReLU on the map, print the shape, the number of cells > 0 and the maximum\n",
  "solution": "import numpy as np\nfrom sklearn.datasets import load_digits\nimage = load_digits().images[0]\n\ndef convolve(image, kernel):\n    k = kernel.shape[0]\n    h = image.shape[0] - k + 1\n    w = image.shape[1] - k + 1\n    result = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            result[i, j] = np.sum(image[i:i+k, j:j+k] * kernel)\n    return result\nvertical = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\nhorizontal = vertical.T\nfor name, f in [(\"vertical edges\", vertical), (\"horizontal edges\", horizontal)]:\n    feature_map = np.maximum(convolve(image, f), 0)\n    print(f\"{name}: shape {feature_map.shape}, active cells {np.count_nonzero(feature_map)} of {feature_map.size}, strongest {feature_map.max():.0f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nfrom sklearn.datasets import load_digits\nimage = load_digits().images[0]\n\n",
   "2": "import numpy as np\nfrom sklearn.datasets import load_digits\nimage = load_digits().images[0]\n\n# TODO: function convolve(image, kernel) — a map of (8 − 3 + 1)×(8 − 3 + 1), in each cell the sum \"window × kernel\"\ndef convolve(image, kernel):\n    ___\n\nvertical = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# TODO: horizontal kernel = the vertical one turned (transpose); for both: ReLU on the map, print the shape, the number of cells > 0 and the maximum\n",
   "3": "import numpy as np\nfrom sklearn.datasets import load_digits\nimage = load_digits().images[0]\n\ndef convolve(image, kernel):\n    k = kernel.shape[0]\n    h = image.shape[0] - k + 1\n    w = image.shape[1] - ___ + 1\n    result = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            result[i, j] = np.sum(image[i:i+k, ___] * kernel)\n    return result\nvertical = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\nhorizontal = vertical.___\nfor name, f in [(\"vertical edges\", vertical), (\"horizontal edges\", horizontal)]:\n    feature_map = np.maximum(convolve(image, f), ___)\n    print(f\"{name}: shape {feature_map.shape}, active cells {np.count_nonzero(feature_map)} of {feature_map.size}, strongest {feature_map.max():.0f}\")\n",
   "4": "import numpy as np\nfrom sklearn.datasets import load_digits\nimage = load_digits().images[0]\n\ndef convolve(image, kernel):\n    k = kernel.shape[0]\n    # map side = image side − kernel side + 1\n    h = image.shape[0] - k + 1\n    w = image.shape[1] - k + 1\n    result = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            result[i, j] = np.sum(image[i:i+k, j:j+k] * kernel)\n    return ___\nvertical = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# .T = transpose: rows become columns (the kernel \"lies down\")\nhorizontal = vertical.T\nfor name, f in [(\"vertical edges\", vertical), (\"horizontal edges\", horizontal)]:\n    # ReLU = np.maximum(numbers, 0) — turns negatives into 0\n    feature_map = np.___(convolve(image, f), 0)\n    # count_nonzero counts the cells different from zero\n    print(f\"{name}: shape {feature_map.shape}, active cells {np.___(feature_map)} of {feature_map.size}, strongest {feature_map.max():.0f}\")\n"
  },
  "wynik": "vertical edges: shape (6, 6), active cells 18 of 36, strongest 40\nhorizontal edges: shape (6, 6), active cells 16 of 36, strongest 21\n"
 },
 "pz-ml-cnn-06": {
  "title": "A colour image: the kernel has three layers",
  "sytuacja": "<p>A colour image has three channels: red (R), green (G) and blue (B). A kernel for such an image is not a 3×3 square, but a 3×3×3 \"cube\" — a separate layer of weights for each channel. This kernel asks: \"is there more red than blue here?\" (R times +1, G times 0, B times −1) and has a bias of 1.</p><p>Calculate the contribution of each channel and the one number the kernel gives for the whole 3×3 window. How many weights does a layer with 16 such kernels have on a colour image, and how many on a black-and-white one?</p>",
  "dane": "arrays <code>image</code> (3×3×3, channels last), <code>kernel</code> (3×3×3) and <code>bias</code> in the starter code.",
  "odpowiedz": "the contribution of channels R, G, B, the kernel result and the number of weights of both layers + a one-sentence conclusion.",
  "wniosek": "Red adds 16, green 0, blue -4, so with the bias the kernel gives 13 — one number from three channels; 16 kernels on an RGB image have 448 weights, and on a black-and-white one 160.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> One number from a 3×3×3 kernel: the channel sums and the bias.</p><p><b>Why?</b> To see that a kernel on a colour image still gives ONE map — the channels add up.</p>",
   "tabela": {
    "naglowki": [
     "Channel",
     "Window pixels (row by row)",
     "Kernel weight"
    ],
    "wiersze": [
     [
      "R",
      "2 3 1 | 0 4 2 | 1 1 2",
      "+1 everywhere"
     ],
     [
      "G",
      "all 5",
      "0 everywhere"
     ],
     [
      "B",
      "1 0 0 | 1 1 0 | 0 1 0",
      "−1 everywhere"
     ]
    ],
    "podpis": "Bias = 1."
   },
   "kroki": [
    {
     "tytul": "Step 1. Each channel separately",
     "opis": "<ol><li>Weight +1 → you simply add the pixels of channel R.</li><li>Weight 0 → channel G adds nothing.</li><li>Weight −1 → you add the pixels of channel B with a minus.</li></ol>",
     "linie": [
      {
       "dz": "2 + 3 + 1 + 0 + 4 + 2 + 1 + 1 + 2",
       "odp": 16,
       "skad": "R × (+1)"
      },
      {
       "dz": "9 × 5 × 0",
       "odp": 0,
       "skad": "G × 0"
      },
      {
       "dz": "−(1 + 1 + 1 + 1)",
       "odp": -4,
       "skad": "B × (−1)"
      }
     ],
     "znaczy": "Each channel has its own weights — a kernel can \"like\" red and \"dislike\" blue."
    },
    {
     "tytul": "Step 2. One number",
     "opis": "<ol><li>You add the contributions of the three channels.</li><li>You add the bias.</li></ol>",
     "linie": [
      {
       "dz": "16 + 0 − 4 + 1",
       "odp": 13,
       "skad": "kernel result"
      }
     ],
     "znaczy": "A positive result → at this place there is more red than blue."
    }
   ],
   "wniosek": "<p>A kernel always goes through ALL input channels at once, that is why the number of weights grows with the number of channels (3·3·3 instead of 3·3).</p>",
   "dalej": "<p><b>What comes right after:</b> in Keras an image has the shape (height, width, channels), in PyTorch (channels, height, width) — before the network you check the order of the axes.</p>"
  },
  "html": "<p>A colour image has three channels: red (R), green (G) and blue (B). A kernel for such an image is not a 3×3 square, but a 3×3×3 \"cube\" — a separate layer of weights for each channel. This kernel asks: \"is there more red than blue here?\" (R times +1, G times 0, B times −1) and has a bias of 1.</p><p>Calculate the contribution of each channel and the one number the kernel gives for the whole 3×3 window. How many weights does a layer with 16 such kernels have on a colour image, and how many on a black-and-white one?</p><p><b>Data:</b> arrays <code>image</code> (3×3×3, channels last), <code>kernel</code> (3×3×3) and <code>bias</code> in the starter code.</p><p><b>Answer:</b> the contribution of channels R, G, B, the kernel result and the number of weights of both layers + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nimage = np.zeros((3, 3, 3), dtype=int)\nimage[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nimage[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nimage[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nkernel = np.zeros((3, 3, 3), dtype=int)\nkernel[:, :, 0] = 1\nkernel[:, :, 2] = -1\nbias = 1\n\n# TODO: for each channel (k = 0, 1, 2) the sum \"image channel × kernel channel\"\nfor k, channel in enumerate([\"R\", \"G\", \"B\"]):\n    ___\n\n# TODO: kernel result = sum of all products + bias; then the weights of 16 kernels of 3×3 for 3 and for 1 channel\n",
  "solution": "import numpy as np\nimage = np.zeros((3, 3, 3), dtype=int)\nimage[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nimage[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nimage[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nkernel = np.zeros((3, 3, 3), dtype=int)\nkernel[:, :, 0] = 1\nkernel[:, :, 2] = -1\nbias = 1\n\nfor k, channel in enumerate([\"R\", \"G\", \"B\"]):\n    print(f\"contribution of channel {channel}:\", np.sum(image[:, :, k] * kernel[:, :, k]))\nresult = np.sum(image * kernel) + bias\nprint(\"Kernel result (with the bias):\", result)\nprint(\"Conv2D weights, 16 kernels 3×3 — RGB image:\", (3 * 3 * 3 + 1) * 16, \"| black-and-white:\", (3 * 3 * 1 + 1) * 16)\n",
  "stopnie": {
   "1": "import numpy as np\nimage = np.zeros((3, 3, 3), dtype=int)\nimage[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nimage[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nimage[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nkernel = np.zeros((3, 3, 3), dtype=int)\nkernel[:, :, 0] = 1\nkernel[:, :, 2] = -1\nbias = 1\n\n",
   "2": "import numpy as np\nimage = np.zeros((3, 3, 3), dtype=int)\nimage[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nimage[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nimage[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nkernel = np.zeros((3, 3, 3), dtype=int)\nkernel[:, :, 0] = 1\nkernel[:, :, 2] = -1\nbias = 1\n\n# TODO: for each channel (k = 0, 1, 2) the sum \"image channel × kernel channel\"\nfor k, channel in enumerate([\"R\", \"G\", \"B\"]):\n    ___\n\n# TODO: kernel result = sum of all products + bias; then the weights of 16 kernels of 3×3 for 3 and for 1 channel\n",
   "3": "import numpy as np\nimage = np.zeros((3, 3, 3), dtype=int)\nimage[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nimage[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nimage[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nkernel = np.zeros((3, 3, 3), dtype=int)\nkernel[:, :, 0] = 1\nkernel[:, :, 2] = -1\nbias = 1\n\nfor k, channel in enumerate([\"R\", \"G\", \"B\"]):\n    print(f\"contribution of channel {channel}:\", np.sum(image[:, :, k] * kernel[:, :, ___]))\nresult = np.sum(image * kernel) + ___\nprint(\"Kernel result (with the bias):\", result)\nprint(\"Conv2D weights, 16 kernels 3×3 — RGB image:\", (3 * 3 * ___ + 1) * 16, \"| black-and-white:\", (3 * 3 * 1 + 1) * 16)\n",
   "4": "import numpy as np\nimage = np.zeros((3, 3, 3), dtype=int)\nimage[:, :, 0] = [[2, 3, 1], [0, 4, 2], [1, 1, 2]]\nimage[:, :, 1] = [[5, 5, 5], [5, 5, 5], [5, 5, 5]]\nimage[:, :, 2] = [[1, 0, 0], [1, 1, 0], [0, 1, 0]]\nkernel = np.zeros((3, 3, 3), dtype=int)\nkernel[:, :, 0] = 1\nkernel[:, :, 2] = -1\nbias = 1\n\nfor k, channel in enumerate([\"R\", \"G\", \"B\"]):\n    # [:, :, k] = all rows, all columns, channel number k\n    print(f\"contribution of channel {channel}:\", np.sum(image[:, :, k] * kernel[:, :, k]))\n# you multiply the whole cubes cell by cell and sum everything at once\nresult = np.___(image * kernel) + bias\nprint(\"Kernel result (with the bias):\", result)\n# (k·k·channels + 1)·kernels\nprint(\"Conv2D weights, 16 kernels 3×3 — RGB image:\", (3 * 3 * 3 + 1) * ___, \"| black-and-white:\", (3 * 3 * ___ + 1) * 16)\n"
  },
  "wynik": "contribution of channel R: 16\ncontribution of channel G: 0\ncontribution of channel B: -4\nKernel result (with the bias): 13\nConv2D weights, 16 kernels 3×3 — RGB image: 448 | black-and-white: 160\n"
 },
 "pz-ml-cnn-07": {
  "title": "Flatten or GlobalAveragePooling?",
  "sytuacja": "<p>At the end of a convolutional network you have 64 feature maps, each 7×7. For a dense layer with 10 classes you have to turn them into a vector. Flatten lays out all the numbers in one long row. GlobalAveragePooling takes only the mean of each map — one number per map.</p><p>How many numbers go into the dense layer in both versions and how many weights will this layer have? Also check what GAP does with a map holding the numbers 1–49.</p>",
  "dane": "no data — 7×7 maps, 64 maps, 10 classes; example map: the numbers 1–49 in a 7×7 shape.",
  "odpowiedz": "the number of inputs and weights of the dense layer for both versions and the GAP result for the example map + a one-sentence conclusion.",
  "wniosek": "After Flatten 3136 numbers enter the layer and it has 31370 weights, and after GlobalAveragePooling only 64 numbers and 650 weights; from the map 1–49 GAP keeps one number 25.0 — the mean.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> The weights of the last dense layer in both versions.</p><p><b>Why?</b> To see where most of the weights of an ordinary CNN sit.</p>",
   "tabela": {
    "naglowki": [
     "What",
     "Number"
    ],
    "wiersze": [
     [
      "map side",
      "7 × 7"
     ],
     [
      "maps",
      "64"
     ],
     [
      "classes",
      "10"
     ]
    ]
   },
   "kroki": [
    {
     "tytul": "Step 1. Flatten",
     "opis": "<ol><li>Numbers after flattening: 7 × 7 × 64.</li><li>Weights: (numbers + 1) × 10 classes.</li></ol>",
     "linie": [
      {
       "dz": "7 × 7 × 64",
       "odp": 3136,
       "skad": "numbers after Flatten"
      },
      {
       "dz": "(3136 + 1) × 10",
       "odp": 31370,
       "skad": "Dense weights"
      }
     ],
     "znaczy": "Every number of every map gets its own weight to every class."
    },
    {
     "tytul": "Step 2. GlobalAveragePooling",
     "opis": "<ol><li>One mean from each map → 64 numbers.</li><li>Weights: (64 + 1) × 10.</li></ol>",
     "linie": [
      {
       "dz": "(64 + 1) × 10",
       "odp": 650,
       "skad": "Dense weights"
      }
     ],
     "znaczy": "Almost 50 times fewer weights — less to overfit."
    }
   ],
   "wniosek": "<p>GAP asks only \"how strongly did this feature appear in the whole image\", not \"where exactly\" — that is why modern networks (ResNet, MobileNet) end with GAP.</p>",
   "dalej": "<p><b>What comes right after:</b> in Keras <code>layers.GlobalAveragePooling2D()</code>, in PyTorch <code>nn.AdaptiveAvgPool2d(1)</code> + <code>nn.Flatten()</code>.</p>"
  },
  "html": "<p>At the end of a convolutional network you have 64 feature maps, each 7×7. For a dense layer with 10 classes you have to turn them into a vector. Flatten lays out all the numbers in one long row. GlobalAveragePooling takes only the mean of each map — one number per map.</p><p>How many numbers go into the dense layer in both versions and how many weights will this layer have? Also check what GAP does with a map holding the numbers 1–49.</p><p><b>Data:</b> no data — 7×7 maps, 64 maps, 10 classes; example map: the numbers 1–49 in a 7×7 shape.</p><p><b>Answer:</b> the number of inputs and weights of the dense layer for both versions and the GAP result for the example map + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\n\nh, w, maps = 7, 7, 64\nclasses = 10\n# TODO: how many numbers after Flatten (h · w · maps), and how many after GAP (one per map); Dense weights = (inputs + 1) · classes\nafter_flatten = ___\nafter_gap = ___\n\n# TODO: print both versions; then a map of the numbers 1–49 (7×7) and its mean\n",
  "solution": "import numpy as np\n\nh, w, maps = 7, 7, 64\nclasses = 10\nafter_flatten = h * w * maps\nafter_gap = maps\nprint(\"Numbers after Flatten:\", after_flatten, \"→ Dense weights:\", (after_flatten + 1) * classes)\nprint(\"Numbers after GlobalAveragePooling:\", after_gap, \"→ Dense weights:\", (after_gap + 1) * classes)\nfeature_map = np.arange(1, 50).reshape(7, 7)\nprint(\"One 7×7 map after GAP:\", feature_map.mean())\n",
  "stopnie": {
   "1": "import numpy as np\n\n",
   "2": "import numpy as np\n\nh, w, maps = 7, 7, 64\nclasses = 10\n# TODO: how many numbers after Flatten (h · w · maps), and how many after GAP (one per map); Dense weights = (inputs + 1) · classes\nafter_flatten = ___\nafter_gap = ___\n\n# TODO: print both versions; then a map of the numbers 1–49 (7×7) and its mean\n",
   "3": "import numpy as np\n\nh, w, maps = 7, 7, 64\nclasses = 10\nafter_flatten = h * w * ___\nafter_gap = maps\nprint(\"Numbers after Flatten:\", after_flatten, \"→ Dense weights:\", (after_flatten + 1) * ___)\nprint(\"Numbers after GlobalAveragePooling:\", after_gap, \"→ Dense weights:\", (after_gap + 1) * classes)\nfeature_map = np.arange(1, ___).reshape(7, 7)\nprint(\"One 7×7 map after GAP:\", feature_map.___())\n",
   "4": "import numpy as np\n\nh, w, maps = 7, 7, 64\nclasses = 10\n# Flatten lays out all the numbers of all the maps\nafter_flatten = h * w * maps\n# GAP: one mean from each map\nafter_gap = ___\nprint(\"Numbers after Flatten:\", after_flatten, \"→ Dense weights:\", (after_flatten + 1) * classes)\nprint(\"Numbers after GlobalAveragePooling:\", after_gap, \"→ Dense weights:\", (after_gap + ___) * classes)\n# arange(1, 50) = the numbers from 1 to 49\nfeature_map = np.arange(1, 50).___(7, 7)\nprint(\"One 7×7 map after GAP:\", feature_map.mean())\n"
  },
  "wynik": "Numbers after Flatten: 3136 → Dense weights: 31370\nNumbers after GlobalAveragePooling: 64 → Dense weights: 650\nOne 7×7 map after GAP: 25.0\n"
 },
 "pz-ml-cnn-08": {
  "title": "A frame of zeros and stride 2",
  "sytuacja": "<p>An averaging kernel (every weight 1/9) blurs a 6×6 image. Without a frame the map shrinks. To keep the size, a frame of zeros is added around the image (padding \"same\"). And when the kernel jumps every two cells (stride 2), the map gets smaller — like with pooling.</p><p>Write a convolution with a stride parameter and compare the sizes: no frame, with a frame, with a frame and stride 2. What comes out in the top left corner with the frame, and what does the map with stride 2 look like?</p>",
  "dane": "arrays <code>image</code> (the numbers 0–35 in a 6×6 shape) and <code>kernel</code> (3×3, all 1/9) in the starter code; a frame of thickness 1.",
  "odpowiedz": "three map shapes, the value in the top left corner (2 decimal places) and the map with stride 2 + a one-sentence conclusion.",
  "wniosek": "Without a frame the map has (4, 4), with a frame (6, 6) like the image, and with stride 2 only (3, 3); the corner gives 1.56, less than its neighbours (e.g. 3.33), because five of the nine cells of the window are added zeros — the frame lowers the borders.",
  "kartkaDodatek": {
   "cel": "<p><b>What are we calculating?</b> The top left corner of the map with a frame of zeros.</p><p><b>Why?</b> To see why padding \"same\" lowers the numbers at the borders.</p>",
   "tabela": {
    "naglowki": [
     "Corner window (with the frame)",
     "col. −1",
     "col. 0",
     "col. 1"
    ],
    "wiersze": [
     [
      "row −1 (frame)",
      "0",
      "0",
      "0"
     ],
     [
      "row 0",
      "0 (frame)",
      "0",
      "1"
     ],
     [
      "row 1",
      "0 (frame)",
      "6",
      "7"
     ]
    ],
    "podpis": "Kernel: every weight 1/9 → result = sum of the window divided by 9."
   },
   "kroki": [
    {
     "tytul": "Step 1. Sum of the window",
     "opis": "<ol><li>Five cells are the frame (zeros).</li><li>Four real pixels remain: 0, 1, 6, 7.</li></ol>",
     "linie": [
      {
       "dz": "0 + 1 + 6 + 7",
       "odp": 14,
       "skad": "sum of the window"
      }
     ],
     "znaczy": "Only 4 of the 9 cells are the image."
    },
    {
     "tytul": "Step 2. Mean",
     "opis": "<ol><li>You divide the sum by 9 (all cells of the window, zeros too).</li></ol>",
     "linie": [
      {
       "dz": "14 : 9",
       "odp": 1.56,
       "skad": "corner of the \"same\" map"
      }
     ],
     "znaczy": "If you divided by 4 (pixels only), you would get 3.5 — the zeros pull the result down."
    }
   ],
   "wniosek": "<p>A frame of zeros keeps the size, but the borders of the map are \"darkened\". Stride 2 makes the map smaller without a separate pooling.</p>",
   "dalej": "<p><b>What comes right after:</b> in Keras <code>Conv2D(…, padding=\"same\", strides=2)</code>, in PyTorch <code>nn.Conv2d(…, padding=1, stride=2)</code> — the number of cells is the same as here.</p>"
  },
  "html": "<p>An averaging kernel (every weight 1/9) blurs a 6×6 image. Without a frame the map shrinks. To keep the size, a frame of zeros is added around the image (padding \"same\"). And when the kernel jumps every two cells (stride 2), the map gets smaller — like with pooling.</p><p>Write a convolution with a stride parameter and compare the sizes: no frame, with a frame, with a frame and stride 2. What comes out in the top left corner with the frame, and what does the map with stride 2 look like?</p><p><b>Data:</b> arrays <code>image</code> (the numbers 0–35 in a 6×6 shape) and <code>kernel</code> (3×3, all 1/9) in the starter code; a frame of thickness 1.</p><p><b>Answer:</b> three map shapes, the value in the top left corner (2 decimal places) and the map with stride 2 + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nimage = np.arange(36).reshape(6, 6)\nkernel = np.ones((3, 3)) / 9\n\n# TODO: convolution with a stride: map side (n − k) // stride + 1, the window starts in row i·stride, column j·stride\ndef conv(image, kernel, stride=1):\n    ___\n\n# TODO: image with a frame of zeros of thickness 1; print three shapes, the corner of the \"same\" map (2 decimal places) and the map with stride 2\n",
  "solution": "import numpy as np\nimage = np.arange(36).reshape(6, 6)\nkernel = np.ones((3, 3)) / 9\n\ndef conv(image, kernel, stride=1):\n    k = kernel.shape[0]\n    h = (image.shape[0] - k) // stride + 1\n    w = (image.shape[1] - k) // stride + 1\n    result = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            result[i, j] = np.sum(image[i*stride:i*stride+k, j*stride:j*stride+k] * kernel)\n    return result\npadded = np.pad(image, 1)\nprint(\"valid:\", conv(image, kernel).shape)\nprint(\"same:\", conv(padded, kernel).shape)\nprint(\"same + stride 2:\", conv(padded, kernel, stride=2).shape)\nprint(\"Top left corner (same):\", round(conv(padded, kernel)[0, 0], 2))\nprint(conv(padded, kernel, stride=2).round(2))\n",
  "stopnie": {
   "1": "import numpy as np\nimage = np.arange(36).reshape(6, 6)\nkernel = np.ones((3, 3)) / 9\n\n",
   "2": "import numpy as np\nimage = np.arange(36).reshape(6, 6)\nkernel = np.ones((3, 3)) / 9\n\n# TODO: convolution with a stride: map side (n − k) // stride + 1, the window starts in row i·stride, column j·stride\ndef conv(image, kernel, stride=1):\n    ___\n\n# TODO: image with a frame of zeros of thickness 1; print three shapes, the corner of the \"same\" map (2 decimal places) and the map with stride 2\n",
   "3": "import numpy as np\nimage = np.arange(36).reshape(6, 6)\nkernel = np.ones((3, 3)) / 9\n\ndef conv(image, kernel, stride=1):\n    k = kernel.shape[0]\n    h = (image.shape[0] - k) // ___ + 1\n    w = (image.shape[1] - k) // stride + 1\n    result = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            result[i, j] = np.sum(image[i*stride:i*stride+k, ___] * kernel)\n    return result\npadded = np.pad(image, ___)\nprint(\"valid:\", conv(image, kernel).shape)\nprint(\"same:\", conv(padded, kernel).shape)\nprint(\"same + stride 2:\", conv(padded, kernel, stride=___).shape)\nprint(\"Top left corner (same):\", round(conv(padded, kernel)[0, 0], 2))\nprint(conv(padded, kernel, stride=2).round(2))\n",
   "4": "import numpy as np\nimage = np.arange(36).reshape(6, 6)\nkernel = np.ones((3, 3)) / 9\n\ndef conv(image, kernel, stride=1):\n    k = kernel.shape[0]\n    # how many times the kernel fits, jumping every \"stride\" cells\n    h = (image.shape[0] - k) // stride + 1\n    w = (image.shape[1] - k) // stride + 1\n    result = np.zeros((h, w))\n    for i in range(h):\n        for j in range(w):\n            # the window starts in row i·stride and column j·stride\n            result[i, j] = np.sum(image[i*stride:i*stride+k, j*stride:j*stride+___] * kernel)\n    return result\n# np.pad(array, 1) adds a frame of zeros of thickness 1 on every side\npadded = np.___(image, 1)\nprint(\"valid:\", conv(image, kernel).shape)\nprint(\"same:\", conv(___, kernel).shape)\nprint(\"same + stride 2:\", conv(padded, kernel, stride=2).shape)\n# [0, 0] = top left corner of the map\nprint(\"Top left corner (same):\", round(conv(padded, kernel)[___, ___], 2))\nprint(conv(padded, kernel, stride=2).round(2))\n"
  },
  "wynik": "valid: (4, 4)\nsame: (6, 6)\nsame + stride 2: (3, 3)\nTop left corner (same): 1.56\n[[ 1.56  3.33  4.67]\n [ 8.33 14.   16.  ]\n [16.33 26.   28.  ]]\n"
 },
 "pz-ml-cnn-09": {
  "title": "Features from kernels instead of pixels",
  "sytuacja": "<p>A convolutional network does two things: kernels extract features (edges), and pooling condenses them — only then does an ordinary classifier decide. Do it \"by hand\" on 1797 digits: two edge kernels (vertical and horizontal), ReLU, 2×2 max pooling, and at the end logistic regression.</p><p>How many features does the classifier get from the kernels, and how many from raw pixels — and what accuracy does each version give?</p>",
  "dane": "the public <b>digits</b> dataset (sklearn) in the starter code: <code>digit_images</code> (1797×8×8) and <code>y</code>; a 30% test set with <code>stratify</code>, <code>random_state=0</code>; scaling before the regression; regression with <code>max_iter=2000</code>.",
  "odpowiedz": "the shape of the window array, the number of features in both versions and the accuracy of both (3 decimal places) + a one-sentence conclusion.",
  "wniosek": "From two kernels and pooling the classifier gets 18 features instead of 64 pixels and scores 0.944 instead of 0.972 — almost the same with far fewer features — kernels with fixed weights already \"understand\" something, and in a real CNN the network picks the kernel weights by itself.",
  "html": "<p>A convolutional network does two things: kernels extract features (edges), and pooling condenses them — only then does an ordinary classifier decide. Do it \"by hand\" on 1797 digits: two edge kernels (vertical and horizontal), ReLU, 2×2 max pooling, and at the end logistic regression.</p><p>How many features does the classifier get from the kernels, and how many from raw pixels — and what accuracy does each version give?</p><p><b>Data:</b> the public <b>digits</b> dataset (sklearn) in the starter code: <code>digit_images</code> (1797×8×8) and <code>y</code>; a 30% test set with <code>stratify</code>, <code>random_state=0</code>; scaling before the regression; regression with <code>max_iter=2000</code>.</p><p><b>Answer:</b> the shape of the window array, the number of features in both versions and the accuracy of both (3 decimal places) + a one-sentence conclusion.</p>",
  "starter": "import numpy as np\nfrom sklearn.datasets import load_digits\ndigits = load_digits()\ndigit_images, y = digits.images, digits.target\n\nfrom numpy.lib.stride_tricks import sliding_window_view\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nvertical = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# TODO: all 3×3 windows from all images at once (axes 1 and 2)\nwindows = ___\n\n# TODO: for the kernels vertical and vertical.T: map = ReLU(sum \"window × kernel\"), 2×2 max pooling (6×6 map → 3×3), flatten to 9 features per image\n# TODO: join the features of both kernels; compare with pixels: number of features and accuracy of logistic regression with scaling\n",
  "solution": "import numpy as np\nfrom sklearn.datasets import load_digits\ndigits = load_digits()\ndigit_images, y = digits.images, digits.target\n\nfrom numpy.lib.stride_tricks import sliding_window_view\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nvertical = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\nwindows = sliding_window_view(digit_images, (3, 3), axis=(1, 2))\nfeatures = []\nfor f in [vertical, vertical.T]:\n    feature_map = np.maximum((windows * f).sum(axis=(3, 4)), 0)\n    pool = feature_map.reshape(-1, 3, 2, 3, 2).max(axis=(2, 4))\n    features.append(pool.reshape(len(digit_images), -1))\nX_kernels = np.hstack(features)\nX_pixels = digit_images.reshape(len(digit_images), -1)\nprint(\"Window shape:\", windows.shape)\nprint(\"Features: pixels\", X_pixels.shape[1], \"| kernels\", X_kernels.shape[1])\nfor name, X in [(\"pixels\", X_pixels), (\"kernels + pooling\", X_kernels)]:\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)).fit(X_train, y_train)\n    print(f\"{name}: accuracy {model.score(X_test, y_test):.3f}\")\n",
  "stopnie": {
   "1": "import numpy as np\nfrom sklearn.datasets import load_digits\ndigits = load_digits()\ndigit_images, y = digits.images, digits.target\n\n",
   "2": "import numpy as np\nfrom sklearn.datasets import load_digits\ndigits = load_digits()\ndigit_images, y = digits.images, digits.target\n\nfrom numpy.lib.stride_tricks import sliding_window_view\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nvertical = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# TODO: all 3×3 windows from all images at once (axes 1 and 2)\nwindows = ___\n\n# TODO: for the kernels vertical and vertical.T: map = ReLU(sum \"window × kernel\"), 2×2 max pooling (6×6 map → 3×3), flatten to 9 features per image\n# TODO: join the features of both kernels; compare with pixels: number of features and accuracy of logistic regression with scaling\n",
   "3": "import numpy as np\nfrom sklearn.datasets import load_digits\ndigits = load_digits()\ndigit_images, y = digits.images, digits.target\n\nfrom numpy.lib.stride_tricks import sliding_window_view\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nvertical = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\nwindows = sliding_window_view(digit_images, (3, 3), axis=(1, 2))\nfeatures = []\nfor f in [vertical, vertical.T]:\n    feature_map = np.maximum((windows * f).sum(axis=(3, 4)), ___)\n    pool = feature_map.reshape(-1, 3, 2, 3, 2).___(axis=(2, 4))\n    features.append(pool.reshape(len(digit_images), -1))\nX_kernels = np.___(features)\nX_pixels = digit_images.reshape(len(digit_images), -1)\nprint(\"Window shape:\", windows.shape)\nprint(\"Features: pixels\", X_pixels.shape[1], \"| kernels\", X_kernels.shape[1])\nfor name, X in [(\"pixels\", X_pixels), (\"kernels + pooling\", X_kernels)]:\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=___, random_state=0)\n    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)).fit(X_train, y_train)\n    print(f\"{name}: accuracy {model.score(X_test, y_test):.3f}\")\n",
   "4": "import numpy as np\nfrom sklearn.datasets import load_digits\ndigits = load_digits()\ndigit_images, y = digits.images, digits.target\n\nfrom numpy.lib.stride_tricks import sliding_window_view\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nvertical = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])\n# windows[n, i, j] = the 3×3 window of image n starting at (i, j) → shape (1797, 6, 6, 3, 3)\nwindows = sliding_window_view(digit_images, (3, 3), axis=(1, 2))\nfeatures = []\nfor f in [vertical, vertical.T]:\n    # axes 3 and 4 = inside of the window: sum \"window × kernel\", then ReLU\n    feature_map = np.maximum((windows * f).sum(axis=(___, ___)), 0)\n    # 6×6 → 2×2 squares → the largest number from each (3×3 map)\n    pool = feature_map.reshape(-1, 3, 2, 3, 2).max(axis=(2, 4))\n    # 3×3 = 9 features per image\n    features.append(pool.___(len(digit_images), -1))\n# hstack joins arrays side by side (9 + 9 columns)\nX_kernels = np.hstack(features)\nX_pixels = digit_images.reshape(len(digit_images), -1)\nprint(\"Window shape:\", windows.shape)\nprint(\"Features: pixels\", X_pixels.shape[1], \"| kernels\", X_kernels.shape[1])\nfor name, X in [(\"pixels\", X_pixels), (\"kernels + pooling\", X_kernels)]:\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)\n    model = make_pipeline(___(), LogisticRegression(max_iter=2000)).fit(X_train, y_train)\n    print(f\"{name}: accuracy {model.score(X_test, y_test):.3f}\")\n"
  },
  "wynik": "Window shape: (1797, 6, 6, 3, 3)\nFeatures: pixels 64 | kernels 18\npixels: accuracy 0.972\nkernels + pooling: accuracy 0.944\n"
 }
});
