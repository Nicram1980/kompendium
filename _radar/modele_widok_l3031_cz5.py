# -*- coding: utf-8 -*-
# Krok „Warstwy CNN” cz. 5 (16.11.2026): warstwy Keras i klasy PyTorch z radaru („model tylko w treści”) — każda = własne hasło z tabelą.
# Aktywacje i straty PyTorch = rodzeństwo haseł Keras (wspólny panel, jak nn.Linear ↔ Dense). Spec haseł: cz5/s5.py w narzędziach testów.
# PRÓBKA: nn.LeakyReLU. Wołane na końcu _radar/modele_widok_dane.py.
import json, os

_TORCH_ATR_R = {'training': 'True = tryb uczenia (model.train()), False = tryb przewidywania (model.eval()) — dla aktywacji bez znaczenia'}


def dodaj(MODELE, POZIOM2):
    N = {}
    # ------------------------------------------------------------------------------------------------ aktywacje PyTorch
    N['nn.LeakyReLU'] = dict(
        biblioteka='torch', modul='torch.nn', klasa='LeakyReLU', wywolanie='nn.LeakyReLU(…)', haslo='metoda-ml-nn-leakyrelu',
        po='utworzeniu warstwy (nie ma wag — nic się w niej nie uczy)',
        opis_tabeli='PyTorch — aktywacja Leaky ReLU jako osobna warstwa: stawiasz ją zaraz po nn.Linear / nn.Conv2d. Wag nie ma — tabela jest krótka.',
        obiekt='import torch.nn as nn\no = nn.LeakyReLU(0.01)',
        wazne=['negative_slope'], czasem={},
        rzadkie={'inplace': 'True = zmienia tensor w miejscu (oszczędza pamięć); wynik ten sam — rzadko potrzebne'},
        krotko={'negative_slope': 'przez ile mnożyć liczby ujemne (domyślnie 0.01; w Keras domyślnie 0.3!) — 0 = zwykła ReLU'},
        atr_wazne=[], atr_czasem={},
        atr_rzadkie={'negative_slope': 'to samo, co podałeś przy tworzeniu', 'inplace': 'to samo, co podałeś przy tworzeniu', **_TORCH_ATR_R},
    )
    # ------------------------------------------------------------------------------------------------ cz. 5 reszta (16.11.2026): warstwy Keras
    def ker(klasa, haslo, opis, **kw):
        d = dict(biblioteka='keras', modul='keras.layers', klasa=klasa, wywolanie=kw.pop('wywolanie', f'layers.{klasa}(…)'), haslo=haslo, opis_tabeli=opis,
                 po='zbudowaniu warstwy (pierwsze dane albo keras.Input)', wazne=[], czasem={}, rzadkie={}, krotko={}, bez_suwaka=[], atr_wazne=[], atr_czasem={}, atr_rzadkie={})
        d.update(kw)
        return d
    _DF = 'gdzie jest oś kanałów: "channels_last" = (wys, szer, kanały) — domyślnie w Keras; "channels_first" = jak w PyTorch'
    N['layers.Add'] = ker('Add', 'metoda-ml-layers-add',
        'Warstwa bez wag i bez parametrów: dodaje kilka wejść element po elemencie (wszystkie muszą mieć ten sam kształt). Serce połączenia rezydualnego (ResNet).',
        wywolanie='layers.Add()([a, b])')
    N['layers.Concatenate'] = ker('Concatenate', 'metoda-ml-layers-concatenate',
        'Warstwa bez wag: skleja wejścia wzdłuż jednej osi (domyślnie ostatniej) — 3 liczby + 2 liczby = 5 liczb. Używana przy kilku wejściach i w U-Net.',
        wywolanie='layers.Concatenate(axis=-1)([a, b])', wazne=['axis'], bez_suwaka=['axis'],
        krotko={'axis': 'wzdłuż której osi kleić: -1 (domyślnie) = ostatnia — kolumny w tabeli, kanały w obrazie; pozostałe osie muszą się zgadzać'})
    N['layers.DepthwiseConv2D'] = ker('DepthwiseConv2D', 'metoda-ml-depthwise-conv2d',
        'Konwolucja „po kanale”: osobny filtr k × k dla KAŻDEGO kanału, bez mieszania kanałów. Pierwszy krok SeparableConv2D (MobileNet) — ma bardzo mało wag.',
        obiekt='from keras import layers\no = layers.DepthwiseConv2D(3)\no.build((None, 6, 6, 3))',
        wazne=['kernel_size', 'depth_multiplier', 'strides', 'padding', 'activation'],
        czasem={'dilation_rate': 'filtr „z dziurami”: 2 = patrzy co drugi piksel — widzi szerzej tą samą liczbą wag.',
                'use_bias': 'False = bez wyrazu wolnego (zwykle, gdy dalej jest BatchNormalization).'},
        rzadkie={'data_format': _DF, 'depthwise_initializer': 'jak wylosować filtry na start', 'bias_initializer': 'jak ustawić bias na start (domyślnie zera)',
                 'depthwise_regularizer': 'kara za duże liczby w filtrach', 'bias_regularizer': 'kara za duży bias', 'activity_regularizer': 'kara za duże wyjścia warstwy',
                 'depthwise_constraint': 'twarde ograniczenie filtrów', 'bias_constraint': 'to samo dla biasu'},
        bez_suwaka=['depth_multiplier', 'kernel', 'bias'],
        krotko={'depth_multiplier': 'ile filtrów na JEDEN kanał wejścia (domyślnie 1): 3 kanały × 2 = 6 map na wyjściu',
                'kernel': 'filtry: (k, k, kanały wejścia, depth_multiplier) — po jednym na kanał', 'bias': 'wyraz wolny — jedna liczba na mapę wyjścia'},
        atr_wazne=['kernel', 'bias'],
        atr_czasem={'weights': 'lista wszystkich wag warstwy: [kernel, bias].', 'trainable': 'True (domyślnie) = uczenie zmienia filtry; False = warstwa zamrożona.'},
        atr_rzadkie={'trainable_weights': 'lista wag, które zmienia uczenie', 'non_trainable_weights': 'lista wag, których uczenie nie zmienia',
                     'built': 'True = warstwa ma już wagi (zna kształt wejścia)', 'name': 'nazwa warstwy w model.summary()'})
    N['layers.GaussianNoise'] = ker('GaussianNoise', 'metoda-ml-gaussian-noise',
        'Warstwa bez wag: w czasie uczenia (fit) dodaje do każdej liczby losowy szum z rozkładu normalnego; przy predict przepuszcza bez zmian. Walka z przeuczeniem.',
        wazne=['stddev'], czasem={'seed': 'ziarno losowania — ten sam seed = ten sam szum (powtarzalność).'}, bez_suwaka=['stddev'],
        krotko={'stddev': 'jak duży szum: odchylenie standardowe dodawanych liczb (trzeba podać), np. 0.1 przy danych po standaryzacji'})
    N['layers.GlobalMaxPooling2D'] = ker('GlobalMaxPooling2D', 'metoda-ml-global-max-pooling2d',
        'Warstwa bez wag: z każdej mapy cech zostaje JEDNA liczba — największa. 64 mapy → 64 liczby, przy każdym rozmiarze obrazu.',
        czasem={'keepdims': 'True = zostaw kształt (1, 1, kanały) zamiast (kanały,) — gdy dalej idzie jeszcze Conv2D.'}, rzadkie={'data_format': _DF})
    N['layers.Lambda'] = ker('Lambda', 'metoda-ml-layers-lambda',
        'Warstwa z własnej funkcji, bez wag: zamienia dowolne działanie (np. t * 2, ops.sqrt) w klocek modelu. Do prostych przeliczeń; coś z wagami pisz jako własną warstwę.',
        wywolanie='layers.Lambda(function)', wazne=['function'], bez_suwaka=['function'],
        czasem={},
        rzadkie={'output_shape': 'kształt wyniku, gdy Keras nie umie go zgadnąć (zwykle nie trzeba)', 'mask': 'maska dla danych o różnej długości (tekst, sekwencje)',
                 'arguments': 'słownik dodatkowych argumentów przekazywanych do funkcji, np. {"k": 2}'},
        krotko={'function': 'funkcja, która dostaje tensor i zwraca tensor: lambda t: t * 2 albo zwykła def (trzeba podać)'})
    N['layers.LeakyReLU'] = ker('LeakyReLU', 'metoda-ml-layers-leakyrelu',
        'Aktywacja Leaky ReLU jako osobna warstwa Keras: dodatnie bez zmian, ujemne × negative_slope. Uwaga: domyślnie 0.3 (PyTorch: 0.01).',
        wazne=['negative_slope'], krotko={'negative_slope': 'przez ile mnożyć liczby ujemne (domyślnie 0.3; w PyTorch 0.01!) — 0 = zwykła ReLU'})
    N['layers.ReLU'] = ker('ReLU', 'metoda-ml-layers-relu',
        'Aktywacja ReLU jako osobna warstwa — z dodatkami: obcięcie z góry (max_value, np. ReLU6 w MobileNet), nachylenie dla ujemnych, własny próg.',
        wazne=['max_value'], czasem={'negative_slope': 'przez ile mnożyć liczby ujemne (domyślnie 0.0 = zwykła ReLU); 0.1 = jak Leaky ReLU.'},
        rzadkie={'threshold': 'od jakiej liczby zaczyna przepuszczać (domyślnie 0.0); poniżej — zero albo × negative_slope'}, bez_suwaka=['max_value'],
        krotko={'max_value': 'górny sufit: wynik nie przekroczy tej liczby (domyślnie None = bez sufitu); 6.0 = ReLU6'})
    N['layers.ZeroPadding2D'] = ker('ZeroPadding2D', 'metoda-ml-zero-padding2d',
        'Warstwa bez wag: dokłada wokół obrazu ramkę z zer. Ręczny odpowiednik padding="same" — przydaje się, gdy ramka ma być nierówna (np. w ResNet przed Conv2D strides=2).',
        wazne=['padding'], rzadkie={'data_format': _DF}, bez_suwaka=['padding'],
        krotko={'padding': 'grubość ramki z zer: 1 (domyślnie (1, 1)) = z każdej strony 1 piksel; ((góra, dół), (lewo, prawo)) = różna z każdej strony'})
    # ------------------------------------------------------------------------------------------------ cz. 5 reszta: klasy PyTorch
    _TR = {'training': _TORCH_ATR_R['training']}

    def tor(klasa, haslo, opis, **kw):
        d = dict(biblioteka='torch', modul='torch.nn', klasa=klasa, wywolanie=kw.pop('wywolanie', f'nn.{klasa}(…)'), haslo=haslo, opis_tabeli=opis,
                 po='utworzeniu warstwy', wazne=[], czasem={}, rzadkie={}, krotko={}, bez_suwaka=[], atr_wazne=[], atr_czasem={}, atr_rzadkie={})
        d.update(kw)
        return d
    _INPL = {'inplace': 'True = zmienia tensor w miejscu (oszczędza pamięć); wynik ten sam — rzadko potrzebne'}
    N['nn.ReLU'] = tor('ReLU', 'metoda-ml-nn-relu', 'PyTorch — aktywacja ReLU jako osobna warstwa (ujemne → 0). Stawiasz ją zaraz po nn.Linear / nn.Conv2d. Wag nie ma.',
                       rzadkie=dict(_INPL))
    N['nn.Sigmoid'] = tor('Sigmoid', 'metoda-ml-nn-sigmoid', 'PyTorch — sigmoida jako warstwa: liczba → szansa 0–1. Bez parametrów. Na wyjściu dla 2 klas razem z nn.BCELoss (wygodniej: bez niej + nn.BCEWithLogitsLoss).',
                          wywolanie='nn.Sigmoid()')
    N['nn.Tanh'] = tor('Tanh', 'metoda-ml-nn-tanh', 'PyTorch — tanh jako warstwa: liczba → zakres −1…1. Bez parametrów.', wywolanie='nn.Tanh()')
    N['nn.Softmax'] = tor('Softmax', 'metoda-ml-nn-softmax', 'PyTorch — softmax jako warstwa: wyniki klas → szanse sumujące się do 1. Trzeba wskazać oś klas (dim).',
                          wazne=['dim'], bez_suwaka=['dim'],
                          krotko={'dim': 'wzdłuż której osi liczyć szanse: dim=1 = w każdym wierszu (klasy w kolumnach) — prawie zawsze; domyślnie None (ostrzeżenie)'})
    N['nn.ELU'] = tor('ELU', 'metoda-ml-nn-elu', 'PyTorch — aktywacja ELU: dodatnie bez zmian, ujemne gładko schodzą do −alpha (zamiast zera jak w ReLU).',
                      wazne=['alpha'], rzadkie=dict(_INPL), bez_suwaka=['alpha'],
                      krotko={'alpha': 'do jakiej liczby schodzą ujemne: 1.0 (domyślnie) = najniżej −1; 0.5 = najniżej −0.5'})
    N['nn.GELU'] = tor('GELU', 'metoda-ml-nn-gelu', 'PyTorch — aktywacja GELU (gładka ReLU z transformerów: BERT, GPT, ViT). Zwykle bez parametrów.',
                       rzadkie={'approximate': '"none" (domyślnie) = dokładny wzór; "tanh" = szybsze przybliżenie (różnica na 3–4 miejscu po przecinku)'})
    N['nn.PReLU'] = tor('PReLU', 'metoda-ml-nn-prelu', 'PyTorch — Leaky ReLU z nachyleniem, które SIĘ UCZY (jest wagą warstwy). Start: 0.25.',
                        obiekt='import torch.nn as nn\no = nn.PReLU()',
                        wazne=['num_parameters'], czasem={'init': 'nachylenie na start (domyślnie 0.25); potem zmienia je uczenie.'},
                        rzadkie={'device': 'gdzie trzymać wagę: "cpu" albo "cuda"', 'dtype': 'typ liczb (domyślnie float32)'},
                        bez_suwaka=['num_parameters', 'init', 'weight'],
                        krotko={'num_parameters': 'ile nachyleń: 1 (domyślnie) = jedno wspólne; liczba kanałów (np. 64) = osobne dla każdego kanału',
                                'weight': 'nachylenie dla ujemnych — WAGA warstwy, zmienia się przy uczeniu (start: init)'},
                        atr_wazne=['weight'], atr_rzadkie={'num_parameters': 'to samo, co podałeś', **_TR})
    # straty — wejście (wynik modelu, prawda); reduction: jak złożyć błędy przykładów w jedną liczbę
    _RED = 'jak złożyć błędy przykładów w jedną liczbę: "mean" (domyślnie) = średnia, "sum" = suma, "none" = błąd każdego przykładu osobno'
    _STARE = {'size_average': 'stara nazwa (przestarzała) — używaj reduction', 'reduce': 'stara nazwa (przestarzała) — używaj reduction'}
    _WAGA = 'wagi klas (tensor) — rzadka klasa waży więcej; odpowiednik class_weight'
    N['nn.MSELoss'] = tor('MSELoss', 'metoda-ml-nn-mseloss', 'PyTorch — strata MSE (średni kwadrat błędu) dla regresji. Wywołujesz ją jak funkcję: strata(y_pred, y_true).',
                          wazne=['reduction'], rzadkie=dict(_STARE), bez_suwaka=['reduction'], krotko={'reduction': _RED})
    N['nn.L1Loss'] = tor('L1Loss', 'metoda-ml-nn-l1loss', 'PyTorch — strata L1 = MAE (średnia wartość bezwzględna błędu). Mniej czuła na odstające niż MSE.',
                         wazne=['reduction'], rzadkie=dict(_STARE), bez_suwaka=['reduction'], krotko={'reduction': _RED})
    N['nn.HuberLoss'] = tor('HuberLoss', 'metoda-ml-nn-huberloss', 'PyTorch — strata Hubera: małe błędy liczone jak MSE, duże jak MAE; granica = delta.',
                            wazne=['delta', 'reduction'], bez_suwaka=['delta', 'reduction'],
                            krotko={'delta': 'granica „mały / duży błąd” (domyślnie 1.0): błąd poniżej — kwadrat, powyżej — liniowo', 'reduction': _RED})
    N['nn.BCELoss'] = tor('BCELoss', 'metoda-ml-nn-bceloss', 'PyTorch — binary cross-entropy dla 2 klas. Dostaje SZANSE 0–1 (po nn.Sigmoid) i klasy 0 / 1 jako float.',
                          wazne=['reduction'], czasem={'weight': _WAGA + ' — tu: waga każdego PRZYKŁADU (tensor długości porcji).'}, rzadkie=dict(_STARE),
                          bez_suwaka=['reduction'], krotko={'reduction': _RED})
    N['nn.BCEWithLogitsLoss'] = tor('BCEWithLogitsLoss', 'metoda-ml-nn-bcewithlogitsloss',
                                    'PyTorch — binary cross-entropy z sigmoidą w środku. Dostaje SUROWE wyniki modelu (logity) — stabilniejsze niż nn.Sigmoid + nn.BCELoss. Domyślny wybór dla 2 klas.',
                                    wazne=['pos_weight', 'reduction'], czasem={'weight': _WAGA + ' — tu: waga każdego PRZYKŁADU (tensor długości porcji).'}, rzadkie=dict(_STARE),
                                    bez_suwaka=['pos_weight', 'reduction'],
                                    krotko={'pos_weight': 'ile razy ważniejsze są błędy na klasie 1 (tensor, np. torch.tensor([9.0]) przy 90% zer); domyślnie None = tak samo', 'reduction': _RED})
    N['nn.CrossEntropyLoss'] = tor('CrossEntropyLoss', 'metoda-ml-nn-crossentropyloss',
                                   'PyTorch — strata dla 3+ klas. Dostaje SUROWE wyniki (logity, bez softmax!) i NUMERY klas (long). Softmax liczy w środku.',
                                   wazne=['reduction'], czasem={'weight': _WAGA + ' (tensor długości liczby klas).', 'label_smoothing': 'ile „pewności” zabrać prawdziwej klasie: 0.1 = cel 0.9 zamiast 1 — mniej przeuczenia.',
                                                                'ignore_index': 'numer klasy pomijanej w stracie (domyślnie -100) — np. oznaczenie „brak etykiety” w segmentacji.'},
                                   rzadkie=dict(_STARE), bez_suwaka=['reduction'], krotko={'reduction': _RED})
    N['nn.MultiMarginLoss'] = tor('MultiMarginLoss', 'metoda-ml-nn-multimarginloss',
                                  'PyTorch — strata hinge (SVM) dla wielu klas: kara, gdy inna klasa ma wynik bliżej niż margin od prawdziwej.',
                                  wazne=['margin', 'reduction'], czasem={'weight': _WAGA + ' (tensor długości liczby klas).'},
                                  rzadkie={'p': '1 (domyślnie) = kara liniowa; 2 = kara do kwadratu (squared hinge)', **_STARE}, bez_suwaka=['margin', 'reduction', 'p'],
                                  krotko={'margin': 'o ile prawdziwa klasa ma wygrywać z każdą inną (domyślnie 1.0); mniej = łagodniej', 'reduction': _RED})
    # pooling, normalizacja, dropout, kształt
    N['nn.AvgPool2d'] = tor('AvgPool2d', 'metoda-ml-nn-avgpool2d', 'PyTorch — average pooling: z każdego okienka zostaje ŚREDNIA (w Keras: AveragePooling2D). Okienko = kernel_size.',
                            wazne=['kernel_size', 'stride', 'padding'],
                            rzadkie={'ceil_mode': 'True = niepełne okienko na brzegu też daje wynik (rozmiar zaokrąglany w górę)',
                                     'count_include_pad': 'True (domyślnie) = zera z ramki liczą się do średniej; False = średnia tylko z prawdziwych pikseli',
                                     'divisor_override': 'dziel sumę przez tę liczbę zamiast przez rozmiar okienka'},
                            bez_suwaka=['kernel_size', 'stride', 'padding'],
                            krotko={'kernel_size': 'rozmiar okienka (w Keras: pool_size); 2 = 2×2', 'stride': 'krok okienka; domyślnie None = tyle co kernel_size',
                                    'padding': 'ile pikseli ramki z zer dołożyć (domyślnie 0)'})
    N['nn.AdaptiveAvgPool2d'] = tor('AdaptiveAvgPool2d', 'metoda-ml-nn-adaptive-avgpool2d',
                                    'PyTorch — pooling, w którym podajesz rozmiar WYNIKU, a okienka dobiera sam. output_size=1 = Global Average Pooling (głowa ResNet).',
                                    wazne=['output_size'], bez_suwaka=['output_size'],
                                    krotko={'output_size': 'rozmiar mapy na wyjściu (trzeba podać): 1 = 1 × 1 (średnia z całej mapy), (7, 7) = zawsze 7 × 7 bez względu na wejście'})
    N['nn.BatchNorm2d'] = tor('BatchNorm2d', 'metoda-ml-nn-batchnorm2d',
                              'PyTorch — BatchNormalization dla obrazów (N, C, H, W): normalizuje każdy KANAŁ osobno. Uwaga: momentum liczy się tu ODWROTNIE niż w Keras.',
                              po='utworzeniu warstwy (średnie zmieniają się w trybie model.train())', obiekt='import torch.nn as nn\no = nn.BatchNorm2d(3)',
                              wazne=['num_features', 'momentum'], czasem={'eps': 'mała liczba dodawana do wariancji, żeby nie dzielić przez zero (domyślnie 1e-5).'},
                              rzadkie={'affine': 'False = bez uczonych weight / bias (gamma / beta w Keras)',
                                       'track_running_stats': 'False = nie zapamiętuje średnich; predict liczy je z bieżącej porcji',
                                       'bias': 'False = bez uczonego przesunięcia (tylko rozciągnięcie)',
                                       'device': 'gdzie trzymać liczby: "cpu" albo "cuda"', 'dtype': 'typ liczb (domyślnie float32)'},
                              bez_suwaka=['num_features', 'momentum', 'running_mean', 'running_var'],
                              krotko={'num_features': 'ile KANAŁÓW normalizować — tyle, ile out_channels poprzedniej nn.Conv2d',
                                      'momentum': 'INNE liczenie niż w Keras: tu 0.1 (domyślnie) = nowa porcja waży 10% — to samo co Keras momentum=0.9',
                                      'running_mean': 'średnia każdego kanału zapamiętana w czasie uczenia (w Keras: moving_mean)',
                                      'running_var': 'wariancja każdego kanału zapamiętana w czasie uczenia (w Keras: moving_variance)'},
                              atr_wazne=['running_mean', 'running_var'],
                              atr_rzadkie={'weight': 'uczone rozciągnięcie (w Keras: gamma)', 'bias': 'uczone przesunięcie (w Keras: beta)',
                                           'num_batches_tracked': 'ile porcji już przeszło w trybie uczenia'})
    N['nn.Dropout2d'] = tor('Dropout2d', 'metoda-ml-nn-dropout2d',
                            'PyTorch — to samo co SpatialDropout2D w Keras: wyłącza CAŁE kanały (mapy cech), nie pojedyncze piksele. Tylko po model.train().',
                            wazne=['p'], rzadkie=dict(_INPL), bez_suwaka=['p'],
                            krotko={'p': 'jaka część KANAŁÓW wypada w każdym kroku (w Keras: rate); domyślnie 0.5'})
    N['nn.Unflatten'] = tor('Unflatten', 'metoda-ml-nn-unflatten',
                            'PyTorch — odwrotność nn.Flatten: jedną oś rozkłada na kilka (np. 12 → 3 × 2 × 2). W Keras robi to Reshape.',
                            wazne=['dim', 'unflattened_size'], bez_suwaka=['dim', 'unflattened_size'],
                            krotko={'dim': 'którą oś rozłożyć: 1 = oś cech (0 to porcja — jej nie ruszasz)',
                                    'unflattened_size': 'na jaki kształt ją rozłożyć, np. (3, 2, 2); iloczyn musi dać długość osi'})
    # ------------------------------------------------------------------------------------------------ cz. 5 reszta: rodzeństwo z treści nowych haseł
    N['layers.PReLU'] = ker('PReLU', 'metoda-ml-layers-prelu',
        'Keras — Leaky ReLU z nachyleniem, które się uczy (waga alpha). Start: alpha = 0 (jak zwykła ReLU); domyślnie osobne nachylenie dla KAŻDEJ liczby wejścia.',
        obiekt='from keras import layers\no = layers.PReLU()\no.build((None, 4))',
        rzadkie={'alpha_initializer': 'nachylenie na start: "zeros" (domyślnie) — jak zwykła ReLU; keras.initializers.Constant(0.25) — jak w PyTorch',
                 'alpha_regularizer': 'kara za duże nachylenie', 'alpha_constraint': 'twarde ograniczenie nachylenia',
                 'shared_axes': 'osie ze WSPÓLNYM nachyleniem: [1, 2] przy obrazach = jedno nachylenie na kanał (jak nn.PReLU(64))'},
        bez_suwaka=['alpha'], krotko={'alpha': 'nauczone nachylenie dla ujemnych — waga warstwy'},
        atr_rzadkie={'alpha': 'nauczone nachylenie dla ujemnych — waga warstwy (start: alpha_initializer)', 'weights': 'lista wag warstwy: [alpha]',
                     'trainable': 'True (domyślnie) = uczenie zmienia nachylenie', 'built': 'True = warstwa zna kształt wejścia', 'name': 'nazwa warstwy w model.summary()'})
    N['nn.ReLU6'] = tor('ReLU6', 'metoda-ml-nn-relu6', 'PyTorch — ReLU z sufitem 6: wynik = min(max(0, x), 6). W MobileNet (w Keras: layers.ReLU(max_value=6)).',
                        rzadkie=dict(_INPL))
    N['nn.AdaptiveMaxPool2d'] = tor('AdaptiveMaxPool2d', 'metoda-ml-nn-adaptive-maxpool2d',
                                    'PyTorch — jak nn.AdaptiveAvgPool2d, ale z każdego okienka bierze MAKSIMUM. output_size=1 = GlobalMaxPooling2D z Keras.',
                                    wazne=['output_size'], rzadkie={'return_indices': 'True = zwraca też, skąd wzięto każde maksimum (do nn.MaxUnpool2d)'},
                                    bez_suwaka=['output_size'], krotko={'output_size': 'rozmiar mapy na wyjściu (trzeba podać): 1 = 1 × 1 (maksimum z całej mapy)'})
    N['nn.SmoothL1Loss'] = tor('SmoothL1Loss', 'metoda-ml-nn-smoothl1loss',
                               'PyTorch — prawie to samo co nn.HuberLoss: małe błędy jak MSE, duże jak MAE; granica = beta. Wynik = Huber / beta (inna skala).',
                               wazne=['beta', 'reduction'], rzadkie=dict(_STARE), bez_suwaka=['beta', 'reduction'],
                               krotko={'beta': 'granica „mały / duży błąd” (domyślnie 1.0) — w HuberLoss nazywa się delta', 'reduction': _RED})
    N['nn.ZeroPad2d'] = tor('ZeroPad2d', 'metoda-ml-nn-zeropad2d', 'PyTorch — ramka z zer wokół obrazu (w Keras: ZeroPadding2D). Kolejność przy krotce: (lewo, prawo, góra, dół)!',
                            wazne=['padding'], bez_suwaka=['padding'],
                            krotko={'padding': 'grubość ramki: liczba = z każdej strony tyle samo; (lewo, prawo, góra, dół) = różna (inna kolejność niż w Keras); zwykle prościej: padding=1 albo padding="same" w samym nn.Conv2d'})
    for k, v in N.items():
        assert k not in MODELE, k
        MODELE[k] = v

    def tez(n, model, tekst):
        if n in POZIOM2: POZIOM2[n].setdefault('tez_w', []).append((model, tekst))
    # panele ★ dla Słownika parametrów = panele haseł mechanizmu (zapisuje cz5/buduj5.py)
    plik = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'modele_widok_cz5_panele.json')
    if os.path.exists(plik):
        for n, d in json.load(open(plik, encoding='utf-8')).items():
            assert n not in POZIOM2 or not POZIOM2[n].get('sterowanie'), n
            POZIOM2.setdefault(n, {}).update(d)
