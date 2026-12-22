# -*- coding: utf-8 -*-
# 3W2 czat 6 (14.11.2026): NOWY WIDOK — Keras i PyTorch (warstwy Dense / Conv2D / MaxPooling2D / Dropout / BatchNormalization,
# model.compile, model.fit, DataLoader). Dołączane na końcu modele_widok_dane.py (MODELE_S → MODELE, POZIOM2_S → POZIOM2).
#
# Różnice względem sklearn (generator _radar/modele_widok.py):
#   biblioteka='keras' / 'torch', klasa (prawdziwa nazwa klasy), metoda (tabela parametrów metody: compile / fit),
#   wywolanie (nagłówek tabeli), po (kiedy są atrybuty), obiekt (kod budujący obiekt `o` — generator sprawdza, że WYMIENIONE atrybuty istnieją),
#   dane {nazwa: opis} = 📥 dane podawane zawsze (x, y, dataset) — bez wpisu w Słowniku.
# Panele (sterowanie) liczą w NumPy — w przeglądarce (Pyodide) nie ma Keras / PyTorch. Wyniki porównane z prawdziwym Keras 3.15 / torch 2.15
# (_dev/narzedzia/testy/3W/sieci_zgodnosc.py).

_ZRODLO = 'Panel liczy to samo w NumPy (w przeglądarce nie ma Keras); kształty i liczby sprawdzone z prawdziwym Keras.'

_KERAS_WARSTWA_ATR_R = {
    'trainable_weights': 'lista wag, które zmienia uczenie (pusta, gdy trainable = False)',
    'non_trainable_weights': 'lista wag, których uczenie nie zmienia (np. moving_mean w BatchNormalization)',
    'built': 'True = warstwa ma już wagi (zna kształt wejścia)',
    'name': 'nazwa warstwy w model.summary() (np. "dense", "dense_1")',
}

MODELE_S = {
    # ---------------------------------------------------------------- Dense / Linear
    'layers.Dense': dict(
        biblioteka='keras', modul='keras.layers', klasa='Dense', wywolanie='layers.Dense(…)',
        po='zbudowaniu warstwy (pierwsze dane albo keras.Input)',
        haslo='metoda-ml-architektury-transfer-3',
        obiekt='from keras import layers\no = layers.Dense(3)\no.build((None, 4))',
        wazne=['units', 'activation'],
        czasem={
            'use_bias': 'False = warstwa bez wyrazu wolnego (bias) — zwykle, gdy zaraz za nią jest BatchNormalization.',
            'kernel_initializer': 'jak wylosować wagi na start: "glorot_uniform" (domyślnie), "he_normal" (lepszy przy relu), "zeros" (zły pomysł).',
            'kernel_regularizer': 'kara za duże wagi w tej warstwie: keras.regularizers.l2(0.01) — walka z przeuczeniem.',
        },
        rzadkie={
            'bias_initializer': 'jak ustawić bias na start (domyślnie zera)',
            'bias_regularizer': 'kara za duży bias (prawie nigdy potrzebna)',
            'activity_regularizer': 'kara za duże WYJŚCIA warstwy (nie wagi)',
            'kernel_constraint': 'twarde ograniczenie wag po każdym kroku, np. keras.constraints.MaxNorm(3)',
            'bias_constraint': 'to samo dla biasu',
            'lora_rank': 'LoRA: douczanie dużej sieci małymi dodatkowymi macierzami zamiast wszystkich wag',
            'lora_alpha': 'LoRA: siła tych dodatkowych macierzy',
            'quantization_config': 'zapis wag w mniejszej liczbie bitów (szybsze, mniej pamięci)',
        },
        bez_suwaka=['kernel', 'bias'],
        krotko={'kernel': 'macierz wag: wiersze = wejścia, kolumny = neurony (units)',
                'bias': 'wyraz wolny — jedna liczba na neuron'},
        atr_wazne=['kernel', 'bias'],
        atr_czasem={
            'weights': 'lista wszystkich wag warstwy naraz: [kernel, bias] (get_weights() daje je jako tablice NumPy).',
            'trainable': 'True (domyślnie) = uczenie zmienia wagi; False = warstwa zamrożona.',
        },
        atr_rzadkie=dict(_KERAS_WARSTWA_ATR_R),
    ),
    'nn.Linear': dict(
        biblioteka='torch', modul='torch.nn', klasa='Linear', wywolanie='nn.Linear(…)',
        po='utworzeniu warstwy (PyTorch tworzy wagi od razu)',
        haslo='metoda-ml-nn-linear',
        opis_tabeli='PyTorch — ta sama warstwa gęsta. Różnica: podajesz też liczbę WEJŚĆ (Keras odgaduje ją sam z danych).',
        obiekt='import torch.nn as nn\no = nn.Linear(4, 3)',
        wazne=['in_features', 'out_features'],
        czasem={'bias': 'False = warstwa bez wyrazu wolnego (to samo co use_bias=False w Keras).'},
        rzadkie={'device': 'gdzie trzymać wagi: "cpu" albo "cuda" (karta graficzna)',
                 'dtype': 'typ liczb wag (domyślnie float32)'},
        bez_suwaka=['in_features', 'out_features', 'weight', 'bias'],
        krotko={'in_features': 'ile liczb wchodzi (cechy albo neurony poprzedniej warstwy)',
                'out_features': 'ile neuronów = ile liczb wychodzi (w Keras: units)',
                'weight': 'macierz wag: wiersze = neurony, kolumny = wejścia (odwrotnie niż kernel w Keras)',
                'bias': 'wyraz wolny — jedna liczba na neuron'},
        atr_wazne=['weight', 'bias'],
        atr_czasem={},
        atr_rzadkie={'in_features': 'to samo, co podałeś przy tworzeniu', 'out_features': 'to samo, co podałeś przy tworzeniu',
                     'training': 'True = tryb uczenia (model.train()), False = tryb przewidywania (model.eval())'},
    ),
    # ---------------------------------------------------------------- Conv2D / Conv2d
    'layers.Conv2D': dict(
        biblioteka='keras', modul='keras.layers', klasa='Conv2D', wywolanie='layers.Conv2D(…)',
        po='zbudowaniu warstwy (pierwsze dane albo keras.Input)',
        haslo='metoda-ml-cnn-wprowadzenie-1',
        obiekt='from keras import layers\no = layers.Conv2D(8, 3)\no.build((None, 28, 28, 1))',
        wazne=['filters', 'kernel_size', 'strides', 'padding', 'activation'],
        czasem={
            'use_bias': 'False = filtry bez wyrazu wolnego (zwykle, gdy dalej jest BatchNormalization).',
            'kernel_initializer': 'jak wylosować liczby w filtrach na start ("glorot_uniform" domyślnie, "he_normal" przy relu).',
            'kernel_regularizer': 'kara za duże liczby w filtrach — walka z przeuczeniem.',
        },
        rzadkie={
            'data_format': 'gdzie jest oś kanałów: "channels_last" = (wys, szer, kanały) — domyślnie w Keras; "channels_first" = jak w PyTorch',
            'dilation_rate': 'filtr „z dziurami” — patrzy szerzej tą samą liczbą wag (np. 2 = co drugi piksel)',
            'groups': 'dzieli kanały na grupy liczone osobno (podstawa warstw „depthwise”)',
            'bias_initializer': 'jak ustawić bias na start (domyślnie zera)',
            'bias_regularizer': 'kara za duży bias',
            'activity_regularizer': 'kara za duże wyjścia warstwy',
            'kernel_constraint': 'twarde ograniczenie liczb w filtrach',
            'bias_constraint': 'to samo dla biasu',
        },
        bez_suwaka=['kernel', 'bias'],
        krotko={'kernel': 'filtry: (wysokość, szerokość, kanały wejścia, filters)', 'bias': 'wyraz wolny — jedna liczba na filtr'},
        atr_wazne=['kernel', 'bias'],
        atr_czasem={
            'weights': 'lista wszystkich wag warstwy: [kernel, bias].',
            'trainable': 'True (domyślnie) = uczenie zmienia filtry; False = warstwa zamrożona (transfer learning).',
        },
        atr_rzadkie=dict(_KERAS_WARSTWA_ATR_R),
    ),
    'nn.Conv2d': dict(
        biblioteka='torch', modul='torch.nn', klasa='Conv2d', wywolanie='nn.Conv2d(…)',
        po='utworzeniu warstwy',
        haslo='metoda-ml-nn-conv2d',
        opis_tabeli='PyTorch — ta sama konwolucja. Różnice: podajesz kanały WEJŚCIA, kanały w danych są na początku (N, C, H, W), padding to liczba pikseli ramki.',
        obiekt='import torch.nn as nn\no = nn.Conv2d(1, 8, 3)',
        wazne=['in_channels', 'out_channels', 'kernel_size', 'stride', 'padding'],
        czasem={'bias': 'False = filtry bez wyrazu wolnego (to samo co use_bias=False w Keras). Zwykle, gdy zaraz po warstwie jest nn.BatchNorm2d.'},
        rzadkie={
            'dilation': 'filtr „z dziurami” (w Keras: dilation_rate)',
            'groups': 'dzieli kanały na grupy liczone osobno',
            'padding_mode': 'czym wypełnić ramkę: "zeros" (domyślnie), "reflect", "replicate", "circular"',
            'device': 'gdzie trzymać wagi: "cpu" albo "cuda"',
            'dtype': 'typ liczb wag (domyślnie float32)',
        },
        bez_suwaka=['in_channels', 'out_channels', 'stride', 'padding', 'weight', 'bias'],
        krotko={'in_channels': 'ile kanałów ma wejście (1 = szary obraz, 3 = kolorowy, albo filters poprzedniej warstwy)',
                'out_channels': 'ile filtrów = ile map cech wychodzi (w Keras: filters)',
                'stride': 'o ile pikseli przesuwa się filtr (w Keras: strides)',
                'padding': 'ile pikseli ramki z zer dołożyć z każdej strony: 0 (domyślnie) = jak "valid" w Keras; 1 przy filtrze 3 = jak "same"; można też napisać "same"',
                'weight': 'filtry: (out_channels, in_channels, wysokość, szerokość)', 'bias': 'wyraz wolny — jedna liczba na filtr'},
        atr_wazne=['weight', 'bias'],
        atr_czasem={},
        atr_rzadkie={'in_channels': 'to samo, co podałeś', 'out_channels': 'to samo, co podałeś', 'kernel_size': 'zawsze para, np. (3, 3)',
                     'training': 'True = tryb uczenia (model.train()), False = tryb przewidywania (model.eval())'},
    ),
    # ---------------------------------------------------------------- pooling
    'layers.MaxPooling2D': dict(
        biblioteka='keras', modul='keras.layers', klasa='MaxPooling2D', wywolanie='layers.MaxPooling2D(…)',
        haslo='metoda-ml-cnn-wprowadzenie-3',
        opis_tabeli='Warstwa bez wag — niczego się nie uczy, więc nie ma atrybutów kernel / bias. AveragePooling2D ma te same parametry.',
        wazne=['pool_size', 'strides', 'padding'],
        czasem={},
        rzadkie={'data_format': 'gdzie jest oś kanałów (domyślnie na końcu: "channels_last")',
                 'name': 'własna nazwa warstwy w model.summary()'},
        atr_wazne=[], atr_czasem={}, atr_rzadkie={},
    ),
    'nn.MaxPool2d': dict(
        biblioteka='torch', modul='torch.nn', klasa='MaxPool2d', wywolanie='nn.MaxPool2d(…)',
        haslo='metoda-ml-nn-maxpool2d',
        opis_tabeli='PyTorch — to samo. Okienko nazywa się tu kernel_size (w Keras: pool_size) i trzeba je podać.',
        wazne=['kernel_size', 'stride', 'padding'],
        czasem={},
        rzadkie={'dilation': 'okienko „z dziurami”', 'return_indices': 'True = zwraca też, skąd wzięto każde maksimum (do MaxUnpool2d)',
                 'ceil_mode': 'True = niepełne okienko na brzegu też daje wynik (rozmiar zaokrąglany w górę)'},
        bez_suwaka=['kernel_size', 'stride', 'padding'],
        krotko={'kernel_size': 'rozmiar okienka (w Keras: pool_size); 2 = 2×2', 'stride': 'krok okienka; domyślnie None = tyle co kernel_size',
                'padding': 'ile pikseli ramki dołożyć (liczba, domyślnie 0); nie może być większa niż pół okienka'},
        atr_wazne=[], atr_czasem={}, atr_rzadkie={},
    ),
    # ---------------------------------------------------------------- Dropout
    'layers.Dropout': dict(
        biblioteka='keras', modul='keras.layers', klasa='Dropout', wywolanie='layers.Dropout(…)',
        haslo='metoda-ml-stabilne-trenowanie-3',
        opis_tabeli='Warstwa bez wag. Działa tylko w czasie uczenia (fit); przy predict i evaluate przepuszcza wszystko bez zmian.',
        wazne=['rate'],
        czasem={'seed': 'liczba ustalająca, które neurony wypadną — ten sam seed = to samo losowanie.'},
        rzadkie={'noise_shape': 'wyłączanie całych grup naraz (np. całego kanału obrazu — jak SpatialDropout2D)'},
        atr_wazne=[], atr_czasem={}, atr_rzadkie={},
    ),
    'nn.Dropout': dict(
        biblioteka='torch', modul='torch.nn', klasa='Dropout', wywolanie='nn.Dropout(…)',
        haslo='metoda-ml-nn-dropout',
        opis_tabeli='PyTorch — to samo, część nazywa się p. Działa tylko po model.train(); po model.eval() przepuszcza wszystko.',
        wazne=['p'],
        czasem={},
        rzadkie={'inplace': 'True = zmienia tensor w miejscu (oszczędza pamięć; rzadko potrzebne)'},
        bez_suwaka=['p'],
        krotko={'p': 'jaka część neuronów wypada w każdym kroku (w Keras: rate); domyślnie 0.5'},
        atr_wazne=[], atr_czasem={}, atr_rzadkie={},
    ),
    # ---------------------------------------------------------------- BatchNormalization
    'layers.BatchNormalization': dict(
        biblioteka='keras', modul='keras.layers', klasa='BatchNormalization', wywolanie='layers.BatchNormalization(…)',
        po='zbudowaniu warstwy',
        haslo='metoda-ml-stabilne-trenowanie-4',
        obiekt='from keras import layers\no = layers.BatchNormalization()\no.build((None, 4))',
        wazne=['momentum'],
        czasem={'epsilon': 'mała liczba dodawana do wariancji, żeby nie dzielić przez zero (domyślnie 0.001).'},
        rzadkie={
            'axis': 'która oś to cechy / kanały (domyślnie ostatnia: -1)',
            'center': 'False = bez przesunięcia beta', 'scale': 'False = bez rozciągnięcia gamma (np. gdy dalej jest relu)',
            'beta_initializer': 'start beta (zera)', 'gamma_initializer': 'start gamma (jedynki)',
            'moving_mean_initializer': 'start średniej ruchomej (zera)', 'moving_variance_initializer': 'start wariancji ruchomej (jedynki)',
            'beta_regularizer': 'kara za duże beta', 'gamma_regularizer': 'kara za duże gamma',
            'beta_constraint': 'ograniczenie beta', 'gamma_constraint': 'ograniczenie gamma',
            'renorm': 'wariant „batch renormalization” na bardzo małe porcje', 'renorm_clipping': 'ustawienia renorm', 'renorm_momentum': 'ustawienia renorm',
            'synchronized': 'liczy średnią wspólnie na kilku kartach graficznych',
        },
        bez_suwaka=['moving_mean', 'moving_variance'],
        krotko={'moving_mean': 'średnia każdej cechy zapamiętana w czasie uczenia — z niej korzysta predict',
                'moving_variance': 'wariancja każdej cechy zapamiętana w czasie uczenia — z niej korzysta predict'},
        atr_wazne=['moving_mean', 'moving_variance'],
        atr_czasem={},
        atr_rzadkie={'gamma': 'uczone rozciągnięcie po normalizacji (start: jedynki)', 'beta': 'uczone przesunięcie po normalizacji (start: zera)',
                     **_KERAS_WARSTWA_ATR_R},
    ),
    'nn.BatchNorm1d': dict(
        biblioteka='torch', modul='torch.nn', klasa='BatchNorm1d', wywolanie='nn.BatchNorm1d(…)',
        po='utworzeniu warstwy (średnie zmieniają się w trybie model.train())',
        haslo='metoda-ml-nn-batchnorm',
        opis_tabeli='PyTorch — to samo dla danych tabelarycznych (BatchNorm2d — dla obrazów). Uwaga: momentum liczy się tu ODWROTNIE niż w Keras.',
        obiekt='import torch.nn as nn\no = nn.BatchNorm1d(4)',
        wazne=['num_features', 'momentum'],
        czasem={'eps': 'mała liczba dodawana do wariancji, żeby nie dzielić przez zero (domyślnie 1e-5).'},
        rzadkie={'affine': 'False = bez uczonych weight / bias (gamma / beta w Keras)',
                 'track_running_stats': 'False = nie zapamiętuje średnich; predict liczy je z bieżącej porcji',
                 'bias': 'False = bez uczonego przesunięcia (tylko rozciągnięcie)',
                 'device': 'gdzie trzymać liczby: "cpu" albo "cuda"', 'dtype': 'typ liczb (domyślnie float32)'},
        bez_suwaka=['num_features', 'momentum', 'running_mean', 'running_var', 'weight', 'bias'],
        krotko={'num_features': 'ile cech (kolumn) albo kanałów normalizować',
                'momentum': 'INNE liczenie niż w Keras: tu 0.1 (domyślnie) = nowa porcja waży 10% — to samo co Keras momentum=0.9',
                'running_mean': 'średnia każdej cechy zapamiętana w czasie uczenia (w Keras: moving_mean)',
                'running_var': 'wariancja każdej cechy zapamiętana w czasie uczenia (w Keras: moving_variance)'},
        atr_wazne=['running_mean', 'running_var'],
        atr_czasem={},
        atr_rzadkie={'weight': 'uczone rozciągnięcie (w Keras: gamma)', 'bias': 'uczone przesunięcie (w Keras: beta)',
                     'num_batches_tracked': 'ile porcji już przeszło w trybie uczenia'},
    ),
    # ---------------------------------------------------------------- compile / fit / DataLoader
    'model.compile': dict(
        biblioteka='keras', modul='keras', klasa='Model', metoda='compile', wywolanie='model.compile(…)',
        haslo='metoda-ml-keras-compile',
        opis_tabeli='Tabela parametrów metody compile (nie tworzy niczego nowego, tylko ustawia, jak sieć ma się uczyć).',
        wazne=['optimizer', 'loss', 'metrics'],
        czasem={},
        rzadkie={
            'loss_weights': 'wagi strat przy sieci z kilkoma wyjściami (np. {"cena": 1.0, "kategoria": 0.5})',
            'weighted_metrics': 'metryki liczone z wagami wierszy (sample_weight / class_weight)',
            'run_eagerly': 'True = liczy krok po kroku bez kompilacji (wolniej, łatwiej znaleźć błąd)',
            'steps_per_execution': 'ile porcji liczyć w jednym wywołaniu (przyspieszenie na GPU / TPU)',
            'jit_compile': 'kompilacja XLA — szybsze liczenie (domyślnie "auto")',
            'auto_scale_loss': 'automatyczne skalowanie straty przy liczbach o małej precyzji (float16)',
        },
        bez_suwaka=['loss', 'metrics'],
        krotko={'optimizer': 'czym poprawiać wagi: "adam", "sgd", "rmsprop" (domyślnie) albo obiekt z własnym krokiem',
                'loss': 'co sieć ma zmniejszać: "mse" (regresja), "binary_crossentropy" (2 klasy), "sparse_categorical_crossentropy" (wiele klas)',
                'metrics': 'co dodatkowo pokazywać w trakcie (np. ["accuracy"]) — nie wpływa na uczenie'},
        atr_wazne=[], atr_czasem={}, atr_rzadkie={},
    ),
    'model.fit': dict(
        biblioteka='keras', modul='keras', klasa='Model', metoda='fit', wywolanie='model.fit(…)',
        haslo='metoda-ml-keras-fit',
        opis_tabeli='Tabela parametrów metody fit. fit zwraca obiekt History — krzywe uczenia są w history.history.',
        dane={'x': 'cechy (tabela / obrazy) — to, co sieć dostaje na wejściu', 'y': 'poprawne odpowiedzi do nauki'},
        wazne=['epochs', 'batch_size', 'validation_split'],
        czasem={
            'validation_data': '(X_val, y_val) — osobny zbiór walidacyjny zamiast validation_split.',
            'callbacks': 'lista „pomocników” wywoływanych po każdej epoce, np. [EarlyStopping(patience=5)]; inne: ReduceLROnPlateau, ModelCheckpoint.',
            'verbose': '0 = cisza, 1 = pasek postępu, 2 = jedna linijka na epokę ("auto" = zwykle 1).',
            'shuffle': 'True (domyślnie) = przed każdą epoką miesza kolejność wierszy treningu.',
            'class_weight': '{klasa: waga} — rzadka klasa liczy się mocniej (np. {0: 1, 1: 10}).',
            'sample_weight': 'waga każdego WIERSZA osobno (tablica długości jak y).',
            'steps_per_epoch': 'ile porcji to jedna epoka — gdy dane płyną z generatora bez końca.',
        },
        rzadkie={
            'initial_epoch': 'od której epoki zacząć (wznawianie przerwanego uczenia)',
            'validation_steps': 'ile porcji walidacji sprawdzać (przy generatorach)',
            'validation_batch_size': 'wielkość porcji przy walidacji (domyślnie jak batch_size)',
            'validation_freq': 'co ile epok liczyć walidację (domyślnie 1 = po każdej)',
        },
        atr_wazne=[], atr_czasem={}, atr_rzadkie={},
    ),
    'DataLoader': dict(
        biblioteka='torch', modul='torch.utils.data', klasa='DataLoader', wywolanie='DataLoader(…)',
        haslo='metoda-ml-dataloader',
        opis_tabeli='PyTorch nie ma fit — porcje danych do pętli uczenia daje DataLoader (to, co w Keras robią batch_size i shuffle w fit).',
        dane={'dataset': 'dane do podziału na porcje, np. TensorDataset(X, y)'},
        wazne=['batch_size', 'shuffle'],
        czasem={'drop_last': 'True = wyrzuca ostatnią niepełną porcję w każdej epoce.'},
        rzadkie={
            'sampler': 'własny sposób wybierania wierszy (np. WeightedRandomSampler na niezbalansowane klasy)',
            'batch_sampler': 'własny sposób składania całych porcji', 'num_workers': 'ile procesów wczytuje dane równolegle (0 = w głównym)',
            'collate_fn': 'jak złożyć porcję z pojedynczych wierszy (np. teksty różnej długości)',
            'pin_memory': 'szybsze kopiowanie na kartę graficzną', 'timeout': 'ile czekać na porcję od procesu wczytującego',
            'worker_init_fn': 'funkcja startowa każdego procesu wczytującego', 'multiprocessing_context': 'sposób startu procesów wczytujących',
            'generator': 'generator losowy do mieszania (powtarzalne shuffle), np. torch.Generator().manual_seed(42)', 'prefetch_factor': 'ile porcji każdy proces szykuje z wyprzedzeniem',
            'persistent_workers': 'procesy wczytujące żyją między epokami', 'pin_memory_device': 'karta dla pin_memory',
            'in_order': 'False = porcje mogą przyjść w innej kolejności (szybciej przy wielu procesach)',
        },
        bez_suwaka=['shuffle'],
        krotko={'batch_size': 'ile wierszy w jednej porcji — UWAGA: domyślnie 1 (w Keras fit: 32)',
                'shuffle': 'True = mieszaj wiersze przed każdą epoką; domyślnie NIE miesza (w Keras fit: miesza)'},
        atr_wazne=[], atr_czasem={}, atr_rzadkie={},
    ),
}


# =====================================================================================================================
# PANELE jednego parametru (NumPy — działa w przeglądarce). Każdy wynik porównany z prawdziwym Keras (sieci_zgodnosc.py).
# =====================================================================================================================
def _conv(filters='8', kernel_size='3', strides='1', padding='"valid"'):
    return f'''import numpy as np

# 1. Obraz 8×8, jeden kanał (szary) — kształt jak w Keras: (wiersze, kolumny, kanały)
obraz = np.arange(64, dtype=float).reshape(8, 8, 1)

# 2. Ustawienia warstwy — jak w layers.Conv2D(filters, kernel_size, strides, padding)
filters = {filters}
kernel_size = {kernel_size}
strides = {strides}
padding = {padding}

# 3. Filtry na start: losowe liczby (sieć dobiera je sama w czasie uczenia)
rng = np.random.default_rng(0)
W = rng.normal(size=(kernel_size, kernel_size, 1, filters))
b = np.zeros(filters)

# 4. padding="same": ramka z zer, żeby przy strides=1 wyjście miało rozmiar wejścia
if padding == "same":
    bok_wyj = -(-8 // strides)
    ramka = max((bok_wyj - 1) * strides + kernel_size - 8, 0)
    g = ramka // 2
    obraz = np.pad(obraz, ((g, ramka - g), (g, ramka - g), (0, 0)))

# 5. Filtr przesuwa się po obrazie co `strides` pikseli
bok = (obraz.shape[0] - kernel_size) // strides + 1
mapa = np.zeros((bok, bok, filters))
for i in range(bok):
    for j in range(bok):
        okno = obraz[
            i * strides : i * strides + kernel_size,
            j * strides : j * strides + kernel_size,
        ]
        mapa[i, j] = np.tensordot(okno, W, axes=3) + b

# 6. Wynik
print("wejście: (8, 8, 1)")
print("wyjście:", mapa.shape)
print("parametrów (wagi + bias):", W.size + b.size)
'''


def _conv_dane(param, zd):
    return ('_zd = ' + repr(zd) + '\n'
            "_h, _w, _f = mapa.shape\n"
            "_rys = {'slupki': [['wejście: liczb', 64], ['wyjście: liczb', _h * _w * _f, '#a8442f'], ['parametrów', W.size + b.size, '#4f7a5c']],\n"
            "        'opis': '<p>Słupki: ile liczb wchodzi (obraz 8×8 = 64), ile wychodzi (wysokość × szerokość × filters) i ile wag musi się nauczyć warstwa.</p>"
            "<p><b>Wybrane — ' + _zd[str({X})] + '</b> Wyjście ' + str(mapa.shape) + ', parametrów ' + str(W.size + b.size) + '.</p>',\n"
            "        'porownaj': {'wyjście (wys.)': _h, 'mapy cech': _f, 'parametrów': int(W.size + b.size)}}").replace('{X}', '{' + param + '}')


def _tytul(param, model):
    return f'🎛 Przełącznik: zmieniasz tylko {param} ({model}; reszta bez zmian). ' + _ZRODLO


POZIOM2_S = {
    'units': dict(
        krotko='ile neuronów ma warstwa = ile liczb z niej wychodzi',
        gdy_nie={'layers.Dense': 'nie da się — units trzeba podać (TypeError).'},
        tez_w=[('nn.Linear', 'ta sama idea pod nazwą out_features; do tego in_features = liczba wejść'),
               ('MLPClassifier', 'liczby w hidden_layer_sizes, np. (16,) = jedna warstwa z 16 neuronami')],
        sterowanie_tytul=_tytul('units', 'layers.Dense'),
        sterowanie=dict(
            szablon='''import numpy as np

# 1. Dane: 5 wierszy, 4 cechy
rng = np.random.default_rng(0)
X = rng.normal(size=(5, 4))

# 2. Warstwa Dense „pod spodem”: macierz wag (wejścia × neurony) i bias
units = {U}
W = rng.normal(size=(4, units))
b = np.zeros(units)

# 3. Każdy neuron liczy sumę ważoną wszystkich wejść + bias
wyjscie = X @ W + b

# 4. Wynik
print("wejście:", X.shape)
print("wyjście:", wyjscie.shape)
print("parametrów (wagi + bias):", W.size + b.size)
''',
            kontrolki=[dict(param='U', typ='przelacznik', etykieta='units', opcje=[['1', '1'], ['4', '4'], ['16', '16'], ['64', '64']], wartosc='16')],
            rysunek='slupki',
            dane=("_zd = {'1': '1 neuron: jedna liczba na wiersz — jak na wyjściu regresji albo przy 2 klasach (sigmoid).', '4': '4 neurony = tyle co cech wejścia.',\n"
                  "       '16': '16 neuronów: typowa mała warstwa ukryta.', '64': '64 neurony: dużo wag jak na 4 cechy.'}\n"
                  "_rys = {'slupki': [['wyjście: liczb na wiersz', wyjscie.shape[1]], ['parametrów', W.size + b.size, '#a8442f']],\n"
                  "        'opis': '<p>Wejście ma 4 cechy. Parametrów = 4 · units (wagi) + units (bias).</p><p><b>Wybrane — ' + _zd[str({U})] + '</b> Wyjście ' + str(wyjscie.shape) + ', parametrów ' + str(W.size + b.size) + '.</p>',\n"
                  "        'porownaj': {'wyjście': wyjscie.shape[1], 'parametrów': int(W.size + b.size)}}"),
            pulapki=[
                dict(etykieta='units=1 w środku sieci', ustaw={'U': '1'},
                     uwaga='Wyjście (5, 1): cały wiersz ściśnięty do jednej liczby. Na końcu sieci regresji to dobrze, ale w środku sieci taka „wąska szyjka” gubi informację — kolejne warstwy dostają już tylko 1 liczbę.'),
                dict(etykieta='units=64 przy 4 cechach', ustaw={'U': '64'},
                     uwaga='Parametrów 320 (było 80) — 4 razy więcej wag do nauczenia z tych samych danych. Przy małej tabeli łatwo o przeuczenie; zacznij od mniejszej warstwy.'),
            ],
        ),
    ),
    'filters': dict(
        krotko='ile filtrów = ile map cech wychodzi (każdy filtr szuka innego wzoru)',
        gdy_nie={'layers.Conv2D': 'nie da się — filters trzeba podać (TypeError).'},
        tez_w=[('nn.Conv2d', 'ta sama idea pod nazwą out_channels'), ('layers.SeparableConv2D', 'tak samo')],
        sterowanie_tytul=_tytul('filters', 'layers.Conv2D'),
        sterowanie=dict(
            szablon=_conv(filters='{F}'),
            kontrolki=[dict(param='F', typ='przelacznik', etykieta='filters', opcje=[['1', '1'], ['8', '8'], ['32', '32']], wartosc='8')],
            rysunek='slupki',
            dane=_conv_dane('F', {'1': '1 filtr: jedna mapa cech — warstwa szuka tylko jednego wzoru.', '8': '8 filtrów: 8 map cech.',
                                  '32': '32 filtry: typowo w pierwszej warstwie CNN.'}),
            pulapki=[
                dict(etykieta='filters=1', ustaw={'F': '1'}, uwaga='Wyjście (6, 6, 1): jedna mapa — sieć może nauczyć się tylko jednego wzoru (np. jednej krawędzi). Prawdziwe CNN zaczynają od 16–32 filtrów.'),
                dict(etykieta='filters=32 — 4× więcej liczb niż wejście', ustaw={'F': '32'},
                     uwaga='Z 64 liczb obrazu robi się 1152 (6 · 6 · 32) — warstwa POWIĘKSZA dane. Dlatego po konwolucji zwykle jest pooling, który je zmniejsza.'),
            ],
        ),
    ),
    'kernel_size': dict(
        krotko='rozmiar okienka filtra: 3 = 3×3',
        gdy_nie={'layers.Conv2D': 'nie da się — kernel_size trzeba podać (TypeError).', 'nn.Conv2d': 'nie da się — trzeba podać.'},
        tez_w=[('nn.Conv2d', 'tak samo (liczba albo para, np. (3, 3))')],
        sterowanie_tytul=_tytul('kernel_size', 'layers.Conv2D'),
        panel_model='layers.Conv2D',
        sterowanie=dict(
            szablon=_conv(kernel_size='{K}'),
            kontrolki=[dict(param='K', typ='przelacznik', etykieta='kernel_size', opcje=[['1', '1'], ['3', '3'], ['5', '5'], ['7', '7']], wartosc='3')],
            rysunek='slupki',
            dane=_conv_dane('K', {'1': '1×1: filtr nie patrzy na sąsiadów — miesza tylko kanały.', '3': '3×3: standard w CNN.',
                                  '5': '5×5: szersze okienko, więcej wag.', '7': '7×7: bardzo szerokie okienko.'}),
            pulapki=[
                dict(etykieta='kernel_size=7 bez paddingu', ustaw={'K': '7'},
                     uwaga='Wyjście (2, 2, 8): z obrazu 8×8 zostały 2×2 — bez paddingu każda warstwa obcina brzegi o (kernel_size − 1). Przy dużym filtrze obraz znika po kilku warstwach; dodaj padding="same".'),
                dict(etykieta='kernel_size=1', ustaw={'K': '1'},
                     uwaga='Wyjście (8, 8, 8), tylko 16 parametrów: filtr 1×1 nie widzi sąsiednich pikseli, więc NIE znajdzie krawędzi. Używa się go do zmiany liczby kanałów, nie do szukania wzorów.'),
            ],
        ),
    ),
    'strides': dict(
        krotko='o ile pikseli przesuwa się okienko (1 = co piksel, 2 = co drugi)',
        gdy_nie={'layers.Conv2D': '1 — okienko przesuwa się co piksel.', 'layers.MaxPooling2D': 'None = tyle co pool_size (okienka obok siebie, bez nakładania).'},
        tez_w=[('layers.MaxPooling2D', 'tak samo; domyślnie None = pool_size'), ('nn.Conv2d', 'ta sama idea pod nazwą stride (domyślnie 1)'),
               ('nn.MaxPool2d', 'ta sama idea pod nazwą stride (domyślnie None = kernel_size)')],
        sterowanie_tytul=_tytul('strides', 'layers.Conv2D'),
        sterowanie=dict(
            szablon=_conv(strides='{S}'),
            kontrolki=[dict(param='S', typ='przelacznik', etykieta='strides', opcje=[['1', '1'], ['2', '2'], ['3', '3']], wartosc='1')],
            rysunek='slupki',
            dane=_conv_dane('S', {'1': '1: okienko co piksel.', '2': '2: okienko co drugi piksel — wyjście mniej więcej o połowę mniejsze w każdym kierunku.',
                                  '3': '3: okienko co trzeci piksel.'}),
            pulapki=[
                dict(etykieta='strides=2', ustaw={'S': '2'}, uwaga='Wyjście (3, 3, 8) zamiast (6, 6, 8): 4 razy mniej liczb, a parametrów tyle samo (80). strides zmniejsza obraz — jak pooling, ale w tej samej warstwie.'),
                dict(etykieta='strides=3 — część pikseli pominięta', ustaw={'S': '3'},
                     uwaga='Wyjście (2, 2, 8). Okienka 3×3 co 3 piksele kończą się na pikselu 6 — ostatnie 2 kolumny i wiersze obrazu filtr pomija w ogóle.'),
            ],
        ),
    ),
    'padding': dict(
        krotko='"valid" = bez ramki (obraz się kurczy), "same" = ramka z zer (rozmiar zostaje)',
        gdy_nie={'layers.Conv2D': '"valid" — bez ramki; obraz kurczy się o (kernel_size − 1).', 'layers.MaxPooling2D': '"valid" — niepełne okienko na brzegu wypada.'},
        tez_w=[('layers.MaxPooling2D', 'tak samo ("valid" / "same")'),
               ('nn.Conv2d', 'INNE zapisy: liczba pikseli ramki (domyślnie 0 = "valid"; 1 przy filtrze 3 = "same") albo napis "same" / "valid"'),
               ('nn.MaxPool2d', 'INNE: tylko liczba pikseli ramki (domyślnie 0)')],
        sterowanie_tytul=_tytul('padding', 'layers.Conv2D'),
        panel_model='layers.Conv2D',
        sterowanie=dict(
            szablon=_conv(padding='{P}'),
            kontrolki=[dict(param='P', typ='przelacznik', etykieta='padding', opcje=[['"valid" (domyślnie)', '"valid"'], ['"same"', '"same"']], wartosc='"valid"')],
            rysunek='slupki',
            dane=_conv_dane('P', {'valid': '"valid": bez ramki — obraz 8×8 kurczy się do 6×6.', 'same': '"same": ramka z zer — wyjście 8×8, jak wejście.'}),
            pulapki=[
                dict(etykieta='"same" — rozmiar zostaje', ustaw={'P': '"same"'},
                     uwaga='Wyjście (8, 8, 8) zamiast (6, 6, 8), a parametrów tyle samo (80): ramka zer nie dokłada wag. Przy wielu warstwach "same" chroni obraz przed znikaniem — ale brzegi mapy liczone są częściowo z zer.'),
            ],
        ),
    ),
    'pool_size': dict(
        krotko='z jakiego okienka brać maksimum: 2 = 2×2',
        gdy_nie={'layers.MaxPooling2D': '(2, 2) — okienko 2×2; obraz zmniejsza się o połowę w każdym kierunku.'},
        tez_w=[('layers.AveragePooling2D', 'tak samo (średnia zamiast maksimum)'), ('nn.MaxPool2d', 'ta sama idea pod nazwą kernel_size (trzeba podać)')],
        sterowanie_tytul=_tytul('pool_size', 'layers.MaxPooling2D'),
        sterowanie=dict(
            szablon='''import numpy as np

# 1. Mapa cech 4×4 (np. wynik konwolucji)
mapa = np.array([
    [1, 3, 2, 0],
    [4, 6, 1, 1],
    [0, 2, 9, 5],
    [1, 1, 3, 7],
])

# 2. MaxPooling2D(pool_size) — strides domyślnie = pool_size, padding="valid"
pool_size = {K}
bok = (4 - pool_size) // pool_size + 1

# 3. Z każdego okienka zostaje największa liczba
wynik = np.zeros((bok, bok), dtype=int)
for i in range(bok):
    for j in range(bok):
        okno = mapa[
            i * pool_size : (i + 1) * pool_size,
            j * pool_size : (j + 1) * pool_size,
        ]
        wynik[i, j] = okno.max()

# 4. Wynik
print("wyjście:", wynik.shape)
print(wynik)
''',
            kontrolki=[dict(param='K', typ='przelacznik', etykieta='pool_size', opcje=[['2 (domyślnie)', '2'], ['3', '3'], ['4', '4']], wartosc='2')],
            rysunek='slupki',
            dane=("_zd = {'2': '2×2: z każdych 4 liczb zostaje 1 — mapa 4×4 → 2×2.', '3': '3×3: mieści się tylko jedno okienko — ostatni wiersz i kolumna wypadają.', '4': '4×4: całą mapę zastępuje jedna liczba.'}\n"
                  "_rys = {'slupki': [['liczb na wejściu', 16], ['liczb na wyjściu', wynik.size, '#a8442f'], ['największa w wyniku', int(wynik.max()), '#4f7a5c']],\n"
                  "        'opis': '<p>Pooling nie ma wag — tylko wybiera maksimum z okienka. Słupki: ile liczb wchodzi, ile zostaje i największa wartość, która przetrwała.</p><p><b>Wybrane — ' + _zd[str({K})] + '</b> Wynik: ' + str(wynik.tolist()) + '.</p>',\n"
                  "        'porownaj': {'liczb na wyjściu': int(wynik.size), 'wynik': str(wynik.tolist())}}"),
            pulapki=[
                dict(etykieta='pool_size=3 na mapie 4×4', ustaw={'K': '3'},
                     uwaga='Wynik [[9]] (1×1): mieści się tylko jedno okienko 3×3 — ostatni wiersz i ostatnia kolumna (w tym 7) w ogóle nie są brane pod uwagę. Przy padding="valid" okienko, które się nie mieści, wypada.'),
                dict(etykieta='pool_size=4 — jedna liczba', ustaw={'K': '4'},
                     uwaga='Wynik [[9]]: z 16 liczb została jedna — zostaje informacja „gdzieś jest 9”, ale nie wiadomo gdzie. Tak działa GlobalMaxPooling2D; zwykły pooling robi to kawałkami (2×2).'),
            ],
        ),
    ),
    'rate': dict(
        krotko='jaka część neuronów wypada w każdym kroku uczenia (0.5 = połowa)',
        gdy_nie={'layers.Dropout': 'nie da się — rate trzeba podać (TypeError).'},
        tez_w=[('nn.Dropout', 'ta sama idea pod nazwą p (domyślnie 0.5)'), ('layers.SpatialDropout2D', 'tak samo, ale wypadają całe kanały'),
               ('layers.LSTM / GRU', 'podobne: dropout= i recurrent_dropout=')],
        sterowanie_tytul=_tytul('rate', 'layers.Dropout'),
        sterowanie=dict(
            szablon='''import numpy as np

# 1. Wyjście poprzedniej warstwy: 10 neuronów, każdy daje 1.0
x = np.ones(10)

# 2. Dropout w czasie uczenia: losowo „wyłącza” część neuronów
rate = {R}
rng = np.random.default_rng(1)
zostaje = rng.random(10) >= rate

# 3. Pozostałe dzieli przez (1 − rate), żeby suma średnio się nie zmieniła
wynik = np.where(zostaje, x / (1 - rate), 0.0)

# 4. Wynik
print("wynik:", wynik.round(2))
print("wyłączonych:", int((wynik == 0).sum()), "z 10")
print("średnia:", wynik.mean().round(2))
''',
            kontrolki=[dict(param='R', typ='przelacznik', etykieta='rate', opcje=[['0.0', '0.0'], ['0.2', '0.2'], ['0.5', '0.5'], ['0.9', '0.9']], wartosc='0.2')],
            rysunek='slupki',
            dane=("_zd = {'0.0': '0.0: nic nie wypada — jakby warstwy nie było.', '0.2': '0.2: wypada około co piątego neuronu.', '0.5': '0.5: wypada około połowy.', '0.9': '0.9: zostaje mniej więcej co dziesiąty.'}\n"
                  "_rys = {'slupki': [['neuron ' + str(i + 1), float(v), '#a8442f' if v == 0 else None] for i, v in enumerate(wynik)],\n"
                  "        'opis': '<p>Słupki = 10 neuronów po Dropout (przed nim każdy dawał 1.0). Wyłączone mają 0, pozostałe są powiększone ×1/(1 − rate).</p><p><b>Wybrane — ' + _zd[str({R})] + '</b> Wyłączonych ' + str(int((wynik == 0).sum())) + ' z 10, średnia ' + format(wynik.mean(), '.2f') + '.</p>',\n"
                  "        'porownaj': {'wyłączonych': int((wynik == 0).sum()), 'średnia': round(float(wynik.mean()), 2)}}"),
            pulapki=[
                dict(etykieta='rate=0.9', ustaw={'R': '0.9'},
                     uwaga='Wyłączonych 8 z 10, a dwa pozostałe mają po 10.0 (×1/0.1). Średnia (2.0) skacze daleko od 1.0 — sieć dostaje bardzo zaszumiony sygnał i uczy się wolno albo wcale. Typowo rate 0.2–0.5.'),
                dict(etykieta='rate=0.5 — średnia nie musi wyjść 1', ustaw={'R': '0.5'},
                     uwaga='Wyłączonych 5, reszta ×2 → średnia 1.0 akurat tu. Ale to losowanie: przy innym seedzie wyłączonych może być 3 albo 7 — rate to część OCZEKIWANA, nie dokładna. Przy predict Dropout niczego nie wyłącza.'),
            ],
        ),
    ),
    'momentum': dict(
        krotko='jak wolno średnia ruchoma podąża za nowymi porcjami (0.99 = bardzo wolno)',
        gdy_nie={'layers.BatchNormalization': '0.99 — każda porcja zmienia zapamiętaną średnią tylko o 1%.'},
        tez_w=[('nn.BatchNorm1d', 'INNE liczenie: tam momentum = waga NOWEJ porcji (domyślnie 0.1 = Keras 0.9)'),
               ('MLPClassifier', 'INNE znaczenie: „rozpęd” kroków spadku gradientu (solver="sgd", domyślnie 0.9)'),
               ('keras.optimizers.SGD', 'INNE znaczenie: rozpęd kroków (domyślnie 0.0)')],
        sterowanie_tytul=_tytul('momentum', 'layers.BatchNormalization'),
        panel_model='layers.BatchNormalization',
        sterowanie=dict(
            szablon='''import numpy as np

# 1. Porcje danych w czasie uczenia: prawdziwa średnia cechy = 5
rng = np.random.default_rng(0)
porcje = [rng.normal(5, 1, size=32) for _ in range(20)]

# 2. BatchNormalization zapamiętuje średnią ruchomą (start: 0)
momentum = {M}
moving_mean = 0.0
historia = []
for porcja in porcje:
    moving_mean = momentum * moving_mean + (1 - momentum) * porcja.mean()
    historia.append(moving_mean)

# 3. Wynik po 20 porcjach (z tej średniej korzysta predict)
print(f"moving_mean po 20 porcjach: {moving_mean:.2f}")
print("prawdziwa średnia: 5")
''',
            kontrolki=[dict(param='M', typ='przelacznik', etykieta='momentum', opcje=[['0.99 (domyślnie)', '0.99'], ['0.9', '0.9'], ['0.5', '0.5']], wartosc='0.99')],
            rysunek='krzywa',
            dane=("_zd = {'0.99': '0.99: każda porcja zmienia pamięć o 1% — średnia dochodzi do 5 bardzo powoli.', '0.9': '0.9: każda porcja o 10% (to samo co PyTorch momentum=0.1).', '0.5': '0.5: każda porcja o połowę — szybko, ale skacze razem z porcjami.'}\n"
                  "_rys = {'linie': [{'xy': [[i + 1, v] for i, v in enumerate(historia)], 'kolor': '#a8442f', 'etykieta': 'moving_mean'}, {'xy': [[1, 5], [20, 5]], 'kolor': '#4f7a5c', 'etykieta': 'prawdziwa średnia'}],\n"
                  "        'zakres_y': [0, 6],\n"
                  "        'opis': '<p>Oś pozioma: numer porcji (kroku uczenia). Czerwona linia: średnia zapamiętana przez warstwę, zielona: prawdziwa średnia 5.</p><p><b>Wybrane — ' + _zd[str({M})] + '</b> Po 20 porcjach: ' + format(moving_mean, '.2f') + '.</p>',\n"
                  "        'porownaj': {'moving_mean': round(moving_mean, 2)}}"),
            pulapki=[
                dict(etykieta='0.5 — szybko, ale skacze', ustaw={'M': '0.5'},
                     uwaga='Średnia dochodzi do 5 już po kilku porcjach, ale potem skacze razem z każdą porcją. Na małych porcjach (np. 8 wierszy) predict korzystałby z przypadkowej średniej.'),
                dict(etykieta='0.9 = PyTorch 0.1', ustaw={'M': '0.9'},
                     uwaga='Po 20 porcjach ok. 4.4 — blisko 5. W PyTorch to samo zachowanie daje momentum=0.1 (liczone odwrotnie!). Wpisanie w PyTorch 0.99 „jak w Keras” sprawi, że średnia skacze za każdą porcją.'),
            ],
        ),
    ),
    'optimizer': dict(
        krotko='czym poprawiać wagi: "adam", "sgd", "rmsprop" (domyślnie)',
        gdy_nie={'model.compile': '"rmsprop" z krokiem 0.001.'},
        tez_w=[('PyTorch', 'osobny obiekt: torch.optim.Adam(model.parameters(), lr=1e-3) w pętli uczenia'),
               ('MLPClassifier', 'ta sama idea pod nazwą solver ("adam" domyślnie, "sgd", "lbfgs")')],
        sterowanie_tytul=_tytul('optimizer', 'model.compile'),
        sterowanie=dict(
            szablon='''import numpy as np

# 1. Zadanie: znaleźć wagę w, przy której strata (w − 3)² jest najmniejsza (start: w = 0)
def gradient(w):
    return 2 * (w - 3)

# 2. Optymalizator — z domyślnym krokiem jak w Keras
optimizer = {O}
krok = {"sgd": 0.01, "rmsprop": 0.001, "adam": 0.001}[optimizer]
w, m, v = 0.0, 0.0, 0.0
historia = []
for t in range(1, 101):
    g = gradient(w)
    if optimizer == "sgd":
        w -= krok * g
    elif optimizer == "rmsprop":
        v = 0.9 * v + 0.1 * g**2
        w -= krok * g / (np.sqrt(v) + 1e-7)
    else:
        m = 0.9 * m + 0.1 * g
        v = 0.999 * v + 0.001 * g**2
        w -= krok * (m / (1 - 0.9**t)) / (np.sqrt(v / (1 - 0.999**t)) + 1e-7)
    historia.append(w)

# 3. Wynik po 100 krokach (cel: w = 3)
print(f"w po 100 krokach: {w:.3f}")
print(f"strata: {(w - 3) ** 2:.3f}")
''',
            kontrolki=[dict(param='O', typ='przelacznik', etykieta='optimizer', opcje=[['"rmsprop" (domyślnie)', '"rmsprop"'], ['"sgd"', '"sgd"'], ['"adam"', '"adam"']], wartosc='"rmsprop"')],
            rysunek='krzywa',
            dane=("_zd = {'rmsprop': '\"rmsprop\": krok 0.001, ale dzielony przez „typową wielkość” gradientu.', 'sgd': '\"sgd\": krok 0.01 razy gradient — duże kroki, gdy daleko od celu.', 'adam': '\"adam\": krok 0.001, z rozpędem i dzieleniem przez typową wielkość gradientu.'}\n"
                  "_rys = {'linie': [{'xy': [[i + 1, x] for i, x in enumerate(historia)], 'kolor': '#a8442f', 'etykieta': 'w'}, {'xy': [[1, 3], [100, 3]], 'kolor': '#4f7a5c', 'etykieta': 'cel'}],\n"
                  "        'zakres_y': [0, 3.2],\n"
                  "        'opis': '<p>Oś pozioma: numer kroku (1–100). Czerwona linia: waga w, zielona: cel w = 3.</p><p><b>Wybrane — ' + _zd[{O}] + '</b> Po 100 krokach w = ' + format(w, '.3f') + '.</p>',\n"
                  "        'porownaj': {'w': round(w, 3), 'strata': round((w - 3) ** 2, 3)}}"),
            pulapki=[
                dict(etykieta='"adam" — domyślny krok jest mały', ustaw={'O': '"adam"'},
                     uwaga='Po 100 krokach w ≈ 0.1 — Adam przesuwa wagę o mniej więcej 0.001 na krok, niezależnie od tego, jak daleko jest cel. W sieciach to bezpieczne, ale gdy uczenie stoi, daj większy krok: keras.optimizers.Adam(learning_rate=0.01).'),
                dict(etykieta='"sgd" — szybko daleko od celu', ustaw={'O': '"sgd"'},
                     uwaga='w ≈ 2.6 — SGD robi duże kroki, bo krok = 0.01 × gradient, a gradient daleko od celu jest duży. Tu wygrywa, ale przy zbyt dużym kroku przeskakuje cel i strata rośnie — wtedy zmniejsz learning_rate.'),
            ],
        ),
    ),
    'epochs': dict(
        krotko='ile razy sieć przejdzie przez CAŁE dane treningowe',
        gdy_nie={'model.fit': '1 — jedno przejście przez dane; prawie zawsze za mało.'},
        tez_w=[('PyTorch', 'brak parametru — liczba obrotów zewnętrznej pętli: for epoka in range(20)'),
               ('MLPClassifier', 'ta sama idea pod nazwą max_iter (domyślnie 200)')],
        sterowanie_tytul=_tytul('epochs', 'model.fit'), panel_model='model.fit',   # 15.12: epochs też w gensim Word2Vec (bez_suwaka)
        sterowanie=dict(
            szablon='''import numpy as np

# 1. Dane: 100 wierszy, y = 2·x + 1 + szum
rng = np.random.default_rng(0)
x = rng.uniform(0, 1, 100)
y = 2 * x + 1 + rng.normal(0, 0.1, 100)

# 2. Sieć z jednym neuronem (w, b) uczona SGD porcjami po 32 — jak model.fit
epochs = {E}
w, b, krok = 0.0, 0.0, 0.1
straty = []
for epoka in range(epochs):
    kolej = rng.permutation(100)
    for start in range(0, 100, 32):
        i = kolej[start : start + 32]
        blad = (w * x[i] + b) - y[i]
        w -= krok * 2 * (blad * x[i]).mean()
        b -= krok * 2 * blad.mean()
    straty.append(((w * x + b - y) ** 2).mean())

# 3. Wynik (cel: w = 2, b = 1)
print(f"po {epochs} epokach: w = {w:.2f}, b = {b:.2f}")
print(f"loss (MSE): {straty[-1]:.4f}")
''',
            kontrolki=[dict(param='E', typ='przelacznik', etykieta='epochs', opcje=[['1 (domyślnie)', '1'], ['5', '5'], ['20', '20'], ['100', '100']], wartosc='20')],
            rysunek='krzywa',
            dane=("_zd = {'1': '1 epoka: każdy wiersz widziany raz.', '5': '5 epok.', '20': '20 epok.', '100': '100 epok.'}\n"
                  "_rys = {'linie': [{'xy': [[i + 1, s] for i, s in enumerate(straty)], 'kolor': '#a8442f', 'etykieta': 'loss'}],\n"
                  "        'opis': '<p>Oś pozioma: numer epoki. Pionowa: strata (MSE) po tej epoce — jak krzywa z history.history[\"loss\"].</p><p><b>Wybrane — ' + _zd[str({E})] + '</b> Na końcu loss ' + format(straty[-1], '.4f') + ', w = ' + format(w, '.2f') + ' (cel 2), b = ' + format(b, '.2f') + ' (cel 1).</p>',\n"
                  "        'porownaj': {'loss': round(straty[-1], 4), 'w': round(w, 2)}}"),
            pulapki=[
                dict(etykieta='epochs=1 (domyślnie w Keras!)', ustaw={'E': '1'},
                     uwaga='Po jednej epoce w = 0.77 zamiast 2 i loss 0.415 (przy 20 epokach 0.020) — sieć dopiero zaczęła się uczyć. Domyślne epochs=1 prawie zawsze jest za mało; zawsze wpisuj epochs.'),
                dict(etykieta='epochs=100 — krzywa płaska', ustaw={'E': '100'},
                     uwaga='Loss spada do 0.0096 (w = 1.99, b = 1.01) i od kilkudziesiątej epoki prawie stoi — dalsze epoki kosztują tylko czas. W prawdziwej sieci w tym miejscu val_loss często zaczyna rosnąć (przeuczenie) → EarlyStopping zatrzyma uczenie sam.'),
            ],
        ),
    ),
    'batch_size': dict(
        krotko='ile wierszy w jednej porcji = po ilu wierszach jedna poprawka wag',
        gdy_nie={'model.fit': 'None = 32 wiersze w porcji.', 'DataLoader': '1 — porcja po JEDNYM wierszu (bardzo wolno).'},
        tez_w=[('DataLoader', 'tak samo, ale domyślnie 1 (nie 32)'), ('MLPClassifier', 'tak samo; domyślnie "auto" = min(200, liczba wierszy)'),
               ('model.predict / evaluate', 'tak samo — tylko szybkość, wynik ten sam')],
        sterowanie_tytul=_tytul('batch_size', 'model.fit'), panel_model='model.fit',   # 16.12: batch_size też w MiniBatchKMeans (bez_suwaka)
        sterowanie=dict(
            szablon='''import numpy as np

# 1. Dane: 100 wierszy, y = 2·x + 1 + szum
rng = np.random.default_rng(0)
x = rng.uniform(0, 1, 100)
y = 2 * x + 1 + rng.normal(0, 0.1, 100)

# 2. Uczenie przez 5 epok — jedna poprawka wag po każdej porcji
batch_size = {B}
w, b, krok = 0.0, 0.0, 0.1
krokow = 0
for epoka in range(5):
    kolej = rng.permutation(100)
    for start in range(0, 100, batch_size):
        i = kolej[start : start + batch_size]
        blad = (w * x[i] + b) - y[i]
        w -= krok * 2 * (blad * x[i]).mean()
        b -= krok * 2 * blad.mean()
        krokow += 1

# 3. Wynik po 5 epokach (cel: w = 2, b = 1)
print("poprawek wag:", krokow)
print(f"w = {w:.2f}, b = {b:.2f}")
print(f"loss (MSE): {((w * x + b - y) ** 2).mean():.4f}")
''',
            kontrolki=[dict(param='B', typ='przelacznik', etykieta='batch_size', opcje=[['1', '1'], ['8', '8'], ['32 (domyślnie)', '32'], ['100', '100']], wartosc='32')],
            rysunek='slupki',
            dane=("_l = float(((w * x + b - y) ** 2).mean())\n"
                  "_zd = {'1': '1: poprawka po każdym wierszu (500 poprawek w 5 epok).', '8': '8: 13 porcji na epokę.', '32': '32: 4 porcje na epokę (ostatnia ma 4 wiersze).', '100': '100: cała tabela jako jedna porcja — 1 poprawka na epokę.'}\n"
                  "_rys = {'slupki': [['poprawek wag', krokow], ['loss × 100', round(_l * 100, 2), '#a8442f']],\n"
                  "        'opis': '<p>Słupki: ile razy w 5 epokach poprawiono wagi i strata na końcu (×100, żeby było widać).</p><p><b>Wybrane — ' + _zd[str({B})] + '</b> Loss ' + format(_l, '.4f') + '.</p>',\n"
                  "        'porownaj': {'poprawek wag': krokow, 'loss': round(_l, 4)}}"),
            pulapki=[
                dict(etykieta='batch_size=100 (cała tabela)', ustaw={'B': '100'},
                     uwaga='Tylko 5 poprawek wag w 5 epok → w = 0.82 i loss 0.311 (przy 32: 20 poprawek, loss 0.066): sieć ledwo ruszyła. Duża porcja = mniej kroków; trzeba wtedy więcej epok albo większego learning_rate.'),
                dict(etykieta='batch_size=1', ustaw={'B': '1'},
                     uwaga='500 poprawek — loss najniższy, ale każda poprawka liczona z jednego wiersza (dużo szumu) i w prawdziwej sieci to bardzo wolne (brak liczenia wielu wierszy naraz). Tak domyślnie działa DataLoader (batch_size=1)!'),
            ],
        ),
    ),
    'validation_split': dict(
        krotko='jaką część danych odłożyć na walidację (val_loss po każdej epoce)',
        gdy_nie={'model.fit': '0.0 — brak walidacji; w history nie ma val_loss.'},
        tez_w=[('validation_data', 'zamiast tego: osobny zbiór (X_val, y_val) — wtedy validation_split jest pomijane'),
               ('MLPClassifier', 'ta sama idea pod nazwą validation_fraction (tylko przy early_stopping=True)')],
        sterowanie_tytul=_tytul('validation_split', 'model.fit'),
        sterowanie=dict(
            szablon='''import numpy as np

# 1. Dane POSORTOWANE po klasie: 70 wierszy klasy 0, potem 30 klasy 1
y = np.array([0] * 70 + [1] * 30)

# 2. Keras odcina walidację z KOŃCA danych — przed mieszaniem
validation_split = {V}
granica = int(len(y) * (1 - validation_split))
y_trening = y[:granica]
y_walidacja = y[granica:]

# 3. Wynik
print("trening:", len(y_trening), "wierszy, klasa 1:", y_trening.mean().round(2))
if len(y_walidacja):
    print("walidacja:", len(y_walidacja), "wierszy, klasa 1:", y_walidacja.mean().round(2))
else:
    print("walidacja: brak (val_loss nie będzie)")
''',
            kontrolki=[dict(param='V', typ='przelacznik', etykieta='validation_split', opcje=[['0.0 (domyślnie)', '0.0'], ['0.1', '0.1'], ['0.2', '0.2'], ['0.5', '0.5']], wartosc='0.2')],
            rysunek='slupki',
            dane=("_zd = {'0.0': '0.0: bez walidacji.', '0.1': '0.1: ostatnie 10 wierszy na walidację.', '0.2': '0.2: ostatnie 20 wierszy.', '0.5': '0.5: druga połowa danych.'}\n"
                  "_s = [['trening: udział klasy 1', float(y_trening.mean())]] + ([['walidacja: udział klasy 1', float(y_walidacja.mean()), '#a8442f']] if len(y_walidacja) else [])\n"
                  "_rys = {'slupki': _s,\n"
                  "        'opis': '<p>Słupki: jaka część wierszy to klasa 1 w treningu i w walidacji (w całych danych 0.30).</p><p><b>Wybrane — ' + _zd[str({V})] + '</b> Trening ' + str(len(y_trening)) + ' wierszy, walidacja ' + str(len(y_walidacja)) + '.</p>',\n"
                  "        'porownaj': {'trening': len(y_trening), 'walidacja': len(y_walidacja), 'klasa 1 w walidacji': round(float(y_walidacja.mean()), 2) if len(y_walidacja) else 0}}"),
            pulapki=[
                dict(etykieta='0.1 — walidacja z samej klasy 1', ustaw={'V': '0.1'},
                     uwaga='Walidacja = ostatnie 10 wierszy, same „1” (udział 1.0). shuffle=True w fit miesza tylko TRENING, nie wybór walidacji — przy posortowanych danych val_accuracy nic nie mówi. Przed fit wymieszaj dane albo podaj validation_data.'),
                dict(etykieta='0.5 — mało danych do nauki', ustaw={'V': '0.5'},
                     uwaga='Trening ma tylko 50 wierszy i ani jednej „1” (udział 0.0) — sieć nie ma z czego nauczyć się klasy 1. Typowo 0.1–0.2; przy małych danych lepsza walidacja krzyżowa.'),
            ],
        ),
    ),
}
