# -*- coding: utf-8 -*-
# Krok „Warstwy CNN” cz. 1 (15.11.2026): tabele warstw z decyzji Marcina 14.11 („model ma stać wśród modeli”, „jeden model = jedno hasło”)
# + warstwy z nowych materiałów (SpatialDropout2D, SeparableConv2D, UpSampling2D / Conv2DTranspose, warstwy augmentacji).
# Wołane na końcu _radar/modele_widok_dane.py: dodaj(MODELE, POZIOM2). Opisy ★ w `krotko` (bez osobnego panelu parametru —
# panel jest w haśle warstwy, często wspólny), dlatego ★ są w `bez_suwaka`, gdy w POZIOM2 nie ma panelu tego parametru.

_DF = 'gdzie jest oś kanałów: "channels_last" = (wys, szer, kanały) — domyślnie w Keras; "channels_first" = jak w PyTorch'
_R_KER = {'data_format': _DF}
_ATR_R = {
    'trainable_weights': 'lista wag, które zmienia uczenie (pusta, gdy trainable = False)',
    'non_trainable_weights': 'lista wag, których uczenie nie zmienia',
    'built': 'True = warstwa ma już wagi (zna kształt wejścia)',
    'name': 'nazwa warstwy w model.summary()',
}
_FILL = {'fill_mode': 'czym wypełnić puste rogi po zmianie: "reflect" (domyślnie, odbicie lustrzane brzegu), "constant" (stała fill_value), "nearest" (powtórz brzeg), "wrap" (zawiń z drugiej strony).',
         'seed': 'ziarno losowania — ten sam seed = te same losowe zmiany (powtarzalność).'}
_FILL_R = {'fill_value': 'liczba do pustych miejsc, gdy fill_mode="constant" (domyślnie 0.0)', 'data_format': _DF}


def _bez_wag(klasa, haslo, opis, wazne=(), czasem=None, rzadkie=None, krotko=None, bez=None, wywolanie=None, obiekt_ksztalt='(None, 8, 8, 3)'):
    return dict(biblioteka='keras', modul='keras.layers', klasa=klasa, wywolanie=wywolanie or f'layers.{klasa}(…)', haslo=haslo, opis_tabeli=opis,
                po='zbudowaniu warstwy (pierwsze dane albo keras.Input)',
                wazne=list(wazne), czasem=czasem or {}, rzadkie=rzadkie or {}, krotko=krotko or {}, bez_suwaka=list(bez if bez is not None else wazne),
                atr_wazne=[], atr_czasem={}, atr_rzadkie={})


MODELE_L = {
    # ------------------------------------------------ warstwy bez wag (przygotowanie liczb)
    'layers.Rescaling': _bez_wag('Rescaling', 'metoda-ml-warstwy-pomocnicze',
        'Warstwa bez wag: wynik = x · scale + offset. Nic się nie uczy — tylko przelicza skalę liczb wewnątrz modelu.',
        wazne=['scale'], czasem={'offset': 'liczba dodawana PO mnożeniu: Rescaling(1/127.5, offset=-1) daje zakres −1…1 (tak chce MobileNetV2).'},
        krotko={'scale': 'przez ile pomnożyć każdą liczbę: 1/255 — piksele 0–255 → 0–1; 1/16 — cyfry z load_digits'}),
    'layers.Reshape': _bez_wag('Reshape', 'metoda-ml-reshape',
        'Warstwa bez wag: przestawia te same liczby w inny kształt (bez osi porcji). Liczba elementów musi się zgadzać.',
        wazne=['target_shape'], krotko={'target_shape': 'nowy kształt JEDNEGO przykładu, np. (28, 28, 1); -1 = „policz sam”'}),
    'layers.Resizing': _bez_wag('Resizing', 'metoda-ml-resizing',
        'Warstwa bez wag: zmienia rozmiar obrazu (wysokość × szerokość), liczy nowe piksele z sąsiednich (interpolacja).',
        wazne=['height', 'width'],
        czasem={'interpolation': 'jak policzyć nowe piksele: "bilinear" (domyślnie, gładko), "nearest" (najbliższy piksel — kanciasto, ale bez nowych wartości), "bicubic".',
                'crop_to_aspect_ratio': 'True = przytnij obraz do nowych proporcji zamiast go rozciągać (koło zostaje kołem).'},
        rzadkie={'pad_to_aspect_ratio': 'True = dołóż pasy (fill_value) zamiast przycinać', 'fill_mode': 'czym wypełnić pasy przy pad_to_aspect_ratio',
                 'fill_value': 'liczba w pasach (domyślnie 0.0)', 'antialias': 'True = wygładź przy zmniejszaniu (mniej „schodków”)', 'data_format': _DF},
        krotko={'height': 'nowa wysokość obrazu w pikselach (np. 96 — tyle chce gotowy model)', 'width': 'nowa szerokość obrazu w pikselach'}),
    'layers.Activation': _bez_wag('Activation', 'metoda-ml-activation-warstwa',
        'Warstwa bez wag: sama funkcja aktywacji jako osobny klocek (zwykle za BatchNormalization: Conv2D → BN → Activation).',
        wazne=['activation'], bez=[]),
    'layers.Flatten': _bez_wag('Flatten', 'metoda-ml-flatten',
        'Warstwa bez wag: rozkłada mapy cech (wys × szer × kanały) w jeden długi wektor dla warstwy Dense.',
        rzadkie={'data_format': 'kolejność, w jakiej liczby trafiają do wektora: "channels_last" (domyślnie) albo "channels_first"'}),
    'layers.GlobalAveragePooling2D': _bez_wag('GlobalAveragePooling2D', 'metoda-ml-gap-flatten',
        'Warstwa bez wag: z każdej mapy cech robi jedną liczbę — średnią. 64 mapy → 64 liczby, przy każdym rozmiarze obrazu.',
        czasem={'keepdims': 'True = zostaw kształt (1, 1, kanały) zamiast (kanały,) — gdy dalej idzie jeszcze Conv2D.'},
        rzadkie={'data_format': _DF}),
    # ------------------------------------------------ augmentacja (działa tylko w fit, przy predict przepuszcza obraz bez zmian)
    'layers.RandomFlip': _bez_wag('RandomFlip', 'metoda-ml-random-flip',
        'Warstwa augmentacji bez wag: losowe odbicie lustrzane. Działa tylko w czasie uczenia (fit); przy predict obraz przechodzi bez zmian.',
        wazne=['mode'], czasem={'seed': _FILL['seed']}, rzadkie={'data_format': _DF},
        krotko={'mode': 'które odbicia: "horizontal" (lewo ↔ prawo), "vertical" (góra ↔ dół), "horizontal_and_vertical" (domyślnie — oba)'}),
    'layers.RandomRotation': _bez_wag('RandomRotation', 'metoda-ml-random-rotation',
        'Warstwa augmentacji bez wag: losowy obrót. Tylko w fit; przy predict bez zmian.',
        wazne=['factor'], czasem={'fill_mode': _FILL['fill_mode'], 'interpolation': 'jak policzyć piksele po obrocie: "bilinear" (domyślnie) albo "nearest".', 'seed': _FILL['seed']},
        rzadkie=dict(_FILL_R), krotko={'factor': 'ułamek PEŁNEGO koła: 0.1 = do ±36°, (−0.05, 0.05) = do ±18°'}),
    'layers.RandomTranslation': _bez_wag('RandomTranslation', 'metoda-ml-random-translation',
        'Warstwa augmentacji bez wag: losowe przesunięcie. Tylko w fit; przy predict bez zmian.',
        wazne=['height_factor', 'width_factor'], czasem={'fill_mode': _FILL['fill_mode'], 'interpolation': 'jak policzyć piksele po przesunięciu: "bilinear" (domyślnie) albo "nearest".', 'seed': _FILL['seed']},
        rzadkie=dict(_FILL_R), krotko={'height_factor': 'przesunięcie w pionie — ułamek wysokości: 0.1 = do ±10%', 'width_factor': 'przesunięcie w poziomie — ułamek szerokości (trzeba podać)'}),
    'layers.RandomZoom': _bez_wag('RandomZoom', 'metoda-ml-random-zoom',
        'Warstwa augmentacji bez wag: losowe przybliżenie / oddalenie. Tylko w fit; przy predict bez zmian.',
        wazne=['height_factor'], czasem={'width_factor': 'zoom w poziomie; None (domyślnie) = tak samo jak w pionie (proporcje zostają).',
                                         'fill_mode': _FILL['fill_mode'], 'interpolation': 'jak policzyć piksele po zoomie: "bilinear" (domyślnie) albo "nearest".', 'seed': _FILL['seed']},
        rzadkie=dict(_FILL_R), krotko={'height_factor': 'o ile zmienić rozmiar: 0.1 = do ±10%; ujemne = tylko przybliżenie, dodatnie = tylko oddalenie, np. (−0.2, 0.0)'}),
    'layers.RandomContrast': _bez_wag('RandomContrast', 'metoda-ml-random-contrast',
        'Warstwa augmentacji bez wag: losowa zmiana kontrastu (jasne jaśniej, ciemne ciemniej — albo odwrotnie). Tylko w fit.',
        wazne=['factor'], czasem={'value_range': 'zakres liczb w obrazie: (0, 255) domyślnie; po Rescaling(1/255) podaj (0, 1) — inaczej wynik jest obcinany źle.', 'seed': _FILL['seed']},
        krotko={'factor': 'jak mocno: 0.2 = kontrast losowo od 0.8× do 1.2×'}),
    'layers.RandomBrightness': _bez_wag('RandomBrightness', 'metoda-ml-random-brightness',
        'Warstwa augmentacji bez wag: losowe rozjaśnienie albo przyciemnienie całego obrazu. Tylko w fit.',
        wazne=['factor'], czasem={'value_range': 'zakres liczb w obrazie: (0, 255) domyślnie; po Rescaling(1/255) podaj (0, 1).', 'seed': _FILL['seed']},
        krotko={'factor': 'jak mocno: 0.2 = dodaj losowo do ±20% zakresu value_range; (−0.2, 0.0) = tylko przyciemnianie'}),
    # ------------------------------------------------ regularyzacja i lekkie konwolucje
    'layers.SpatialDropout2D': dict(
        biblioteka='keras', modul='keras.layers', klasa='SpatialDropout2D', wywolanie='layers.SpatialDropout2D(…)', haslo='metoda-ml-spatial-dropout',
        po='zbudowaniu warstwy (pierwsze dane albo keras.Input)',
        opis_tabeli='Warstwa bez wag. Jak Dropout, ale wyłącza CAŁE mapy cech (kanały), nie pojedyncze piksele. Tylko w fit; przy predict bez zmian.',
        wazne=['rate'], czasem={'seed': 'ziarno losowania — ten sam seed = te same wyłączone kanały.'},
        rzadkie={'data_format': _DF, 'name': 'własna nazwa warstwy w model.summary()', 'dtype': 'typ liczb (domyślnie float32)'},
        atr_wazne=[], atr_czasem={}, atr_rzadkie={}),
    'layers.SeparableConv2D': dict(
        biblioteka='keras', modul='keras.layers', klasa='SeparableConv2D', wywolanie='layers.SeparableConv2D(…)', haslo='metoda-ml-separable-conv2d',
        po='zbudowaniu warstwy (pierwsze dane albo keras.Input)',
        opis_tabeli='Lekka konwolucja (MobileNet, Xception): najpierw osobny filtr k × k dla KAŻDEGO kanału (depthwise), potem 1 × 1 mieszające kanały (pointwise).',
        obiekt='from keras import layers\no = layers.SeparableConv2D(8, 3)\no.build((None, 14, 14, 4))',
        wazne=['filters', 'kernel_size', 'strides', 'padding', 'activation'],
        czasem={'depth_multiplier': 'ile filtrów k × k na JEDEN kanał wejścia w kroku depthwise (domyślnie 1); 2 = dwa razy więcej map przed mieszaniem.',
                'dilation_rate': 'filtr „z dziurami”: 2 = patrzy co drugi piksel — widzi szerzej tą samą liczbą wag.',
                'use_bias': 'False = bez wyrazu wolnego (zwykle, gdy dalej jest BatchNormalization).'},
        rzadkie={'data_format': _DF, 'depthwise_initializer': 'jak wylosować filtry depthwise na start', 'pointwise_initializer': 'jak wylosować filtry 1 × 1 na start',
                 'bias_initializer': 'jak ustawić bias na start (domyślnie zera)', 'depthwise_regularizer': 'kara za duże liczby w filtrach depthwise',
                 'pointwise_regularizer': 'kara za duże liczby w filtrach 1 × 1', 'bias_regularizer': 'kara za duży bias', 'activity_regularizer': 'kara za duże wyjścia warstwy',
                 'depthwise_constraint': 'twarde ograniczenie filtrów depthwise', 'pointwise_constraint': 'twarde ograniczenie filtrów 1 × 1', 'bias_constraint': 'to samo dla biasu'},
        bez_suwaka=['depthwise_kernel', 'pointwise_kernel', 'bias'],
        krotko={'depthwise_kernel': 'filtry krok 1: (k, k, kanały wejścia, depth_multiplier) — po jednym na kanał',
                'pointwise_kernel': 'filtry krok 2 (1 × 1): (1, 1, kanały · depth_multiplier, filters) — mieszają kanały',
                'bias': 'wyraz wolny — jedna liczba na filtr'},
        wpis={'depthwise_kernel': 'depthwise_kernel / pointwise_kernel', 'pointwise_kernel': 'depthwise_kernel / pointwise_kernel'},
        atr_wazne=['depthwise_kernel', 'pointwise_kernel', 'bias'],
        atr_czasem={'weights': 'lista wszystkich wag warstwy: [depthwise_kernel, pointwise_kernel, bias].',
                    'trainable': 'True (domyślnie) = uczenie zmienia filtry; False = warstwa zamrożona.'},
        atr_rzadkie=dict(_ATR_R)),
    # ------------------------------------------------ powiększanie map cech (dekoder U-Net, segmentacja)
    'layers.UpSampling2D': _bez_wag('UpSampling2D', 'metoda-ml-upsampling2d',
        'Warstwa bez wag: powiększa mapę cech (odwrotność poolingu) — każdy piksel powtarza się size razy w pionie i w poziomie.',
        wazne=['size'], czasem={'interpolation': '"nearest" (domyślnie) — powtórz piksel (kanciasto); "bilinear" — gładkie przejścia między pikselami.'},
        rzadkie={'data_format': _DF}, krotko={'size': 'ile razy powiększyć: 2 (domyślnie (2, 2)) = mapa 8 × 8 → 16 × 16'}),
    'layers.Conv2DTranspose': dict(
        biblioteka='keras', modul='keras.layers', klasa='Conv2DTranspose', wywolanie='layers.Conv2DTranspose(…)', haslo='metoda-ml-conv2d-transpose',
        po='zbudowaniu warstwy (pierwsze dane albo keras.Input)',
        opis_tabeli='Konwolucja „w drugą stronę” (transponowana): przy strides=2 POWIĘKSZA mapę 2 razy i — w odróżnieniu od UpSampling2D — UCZY SIĘ, jak to zrobić (ma filtry).',
        obiekt='from keras import layers\no = layers.Conv2DTranspose(8, 3, strides=2)\no.build((None, 8, 8, 4))',
        wazne=['filters', 'kernel_size', 'strides', 'padding', 'activation'],
        czasem={'output_padding': 'ile pikseli dołożyć do wyniku, gdy rozmiar nie wychodzi równo (zwykle None — Keras liczy sam).',
                'use_bias': 'False = bez wyrazu wolnego (zwykle, gdy dalej jest BatchNormalization).'},
        rzadkie={'data_format': _DF, 'dilation_rate': 'filtr „z dziurami”', 'kernel_initializer': 'jak wylosować filtry na start', 'bias_initializer': 'jak ustawić bias na start',
                 'kernel_regularizer': 'kara za duże liczby w filtrach', 'bias_regularizer': 'kara za duży bias', 'activity_regularizer': 'kara za duże wyjścia warstwy',
                 'kernel_constraint': 'twarde ograniczenie filtrów', 'bias_constraint': 'to samo dla biasu'},
        bez_suwaka=['strides', 'kernel', 'bias'],
        krotko={'strides': 'o ile POWIĘKSZYĆ: 2 = mapa rośnie 2 razy (odwrotnie niż w Conv2D, gdzie strides=2 zmniejsza)',
                'kernel': 'filtry: (wysokość, szerokość, filters, kanały wejścia) — osie kanałów odwrotnie niż w Conv2D', 'bias': 'wyraz wolny — jedna liczba na filtr'},
        atr_wazne=['kernel', 'bias'],
        atr_czasem={'weights': 'lista wszystkich wag warstwy: [kernel, bias].', 'trainable': 'True (domyślnie) = uczenie zmienia filtry; False = warstwa zamrożona.'},
        atr_rzadkie=dict(_ATR_R)),
    # ------------------------------------------------ PyTorch
    'nn.Flatten': dict(
        biblioteka='torch', modul='torch.nn', klasa='Flatten', wywolanie='nn.Flatten(…)', haslo='metoda-ml-nn-flatten', po='utworzeniu warstwy',
        opis_tabeli='PyTorch — to samo co Flatten w Keras. Domyślnie zostawia oś porcji (start_dim=1): (N, 64, 4, 4) → (N, 1024).',
        obiekt='import torch.nn as nn\no = nn.Flatten()',
        wazne=[], czasem={'start_dim': 'od której osi spłaszczać: 1 (domyślnie) = wszystko poza osią porcji; 0 = także porcje (jeden wektor na całą porcję — zwykle błąd).'},
        rzadkie={'end_dim': 'do której osi spłaszczać (-1 = do ostatniej)'},
        atr_wazne=[], atr_czasem={}, atr_rzadkie={'start_dim': 'to samo, co podałeś', 'end_dim': 'to samo, co podałeś', 'training': 'True = tryb uczenia (model.train())'}),
    'nn.Sequential': dict(
        biblioteka='torch', modul='torch.nn', klasa='Sequential', wywolanie='nn.Sequential(warstwa, warstwa, …)', haslo='metoda-ml-nn-sequential', po='utworzeniu',
        opis_tabeli='PyTorch — sieć jako lista warstw liczonych po kolei (jak keras.Sequential). Parametrów nie ma: podajesz same warstwy.',
        obiekt='import torch.nn as nn\no = nn.Sequential(nn.Linear(4, 3), nn.ReLU())',
        dane={},
        wazne=[], czasem={}, rzadkie={},
        bez_suwaka=['training'],
        krotko={'training': 'True = tryb uczenia (po model.train()), False = przewidywanie (po model.eval()) — przełącza też Dropout i BatchNorm w środku'},
        atr_wazne=['training'], atr_czasem={}, atr_rzadkie={}),
    'nn.Upsample': dict(
        biblioteka='torch', modul='torch.nn', klasa='Upsample', wywolanie='nn.Upsample(…)', haslo='metoda-ml-nn-upsample', po='utworzeniu warstwy',
        opis_tabeli='PyTorch — to samo co UpSampling2D w Keras. Podajesz scale_factor (ile razy) ALBO size (docelowy rozmiar).',
        obiekt='import torch.nn as nn\no = nn.Upsample(scale_factor=2)',
        wazne=['scale_factor'],
        czasem={'size': 'docelowy rozmiar zamiast mnożnika, np. (16, 16) — nie podawaj razem ze scale_factor.',
                'mode': 'jak liczyć nowe piksele: "nearest" (domyślnie) albo "bilinear" (dla obrazów 2D).'},
        rzadkie={'align_corners': 'przy "bilinear": czy rogi wejścia i wyjścia mają się pokrywać (zmienia wynik o ułamki)',
                 'recompute_scale_factor': 'techniczne: czy przeliczyć mnożnik z rozmiaru'},
        bez_suwaka=['scale_factor'], krotko={'scale_factor': 'ile razy powiększyć (w Keras: size); 2 = mapa 8 × 8 → 16 × 16'},
        atr_wazne=[], atr_czasem={}, atr_rzadkie={'training': 'True = tryb uczenia (model.train())'}),
    'nn.ConvTranspose2d': dict(
        biblioteka='torch', modul='torch.nn', klasa='ConvTranspose2d', wywolanie='nn.ConvTranspose2d(…)', haslo='metoda-ml-nn-conv-transpose2d', po='utworzeniu warstwy',
        opis_tabeli='PyTorch — to samo co Conv2DTranspose. Podajesz kanały WEJŚCIA; kształt danych (N, C, H, W).',
        obiekt='import torch.nn as nn\no = nn.ConvTranspose2d(4, 8, 3)',
        wazne=['in_channels', 'out_channels', 'kernel_size', 'stride'],
        czasem={'padding': 'ile pikseli ZDJĄĆ z brzegu wyniku (odwrotnie niż w Conv2d!); przy kernel_size=4, stride=2, padding=1 mapa rośnie dokładnie 2 razy.',
                'output_padding': 'ile pikseli dołożyć do wyniku po jednej stronie, gdy rozmiar nie wychodzi równo (musi być mniejsze niż stride).',
                'bias': 'False = bez wyrazu wolnego.'},
        rzadkie={'groups': 'dzieli kanały na grupy liczone osobno', 'dilation': 'filtr „z dziurami”', 'padding_mode': 'tylko "zeros"',
                 'device': 'gdzie trzymać wagi: "cpu" albo "cuda"', 'dtype': 'typ liczb wag (domyślnie float32)'},
        bez_suwaka=['in_channels', 'out_channels', 'stride', 'padding', 'weight', 'bias'],
        krotko={'in_channels': 'ile kanałów wchodzi', 'out_channels': 'ile map cech wychodzi (w Keras: filters)',
                'stride': 'o ile powiększyć: 2 = mapa rośnie ok. 2 razy (w Keras: strides)',
                'weight': 'filtry: (in_channels, out_channels, wysokość, szerokość) — kanały odwrotnie niż w nn.Conv2d', 'bias': 'wyraz wolny — jedna liczba na filtr'},
        atr_wazne=['weight', 'bias'], atr_czasem={},
        atr_rzadkie={'in_channels': 'to samo, co podałeś', 'out_channels': 'to samo, co podałeś', 'training': 'True = tryb uczenia (model.train())'}),
}

# „Używany też w” dla istniejących wpisów z panelem (rate, filters, kernel_size, strides, padding, activation)
TEZ_W = {
    'rate': [('layers.SpatialDropout2D', 'tak samo, ale wypadają całe kanały (mapy cech), nie pojedyncze piksele')],
    'filters': [('layers.Conv2DTranspose', 'tak samo — ile map cech wychodzi po powiększeniu')],
    'kernel_size': [('layers.SeparableConv2D', 'tak samo (rozmiar filtra w kroku depthwise)'), ('layers.Conv2DTranspose', 'tak samo'), ('nn.ConvTranspose2d', 'tak samo')],
    'strides': [('layers.SeparableConv2D', 'tak samo'), ('layers.Conv2DTranspose', 'INNE znaczenie: strides=2 POWIĘKSZA mapę 2 razy (w Conv2D zmniejsza)')],
    'padding': [('layers.SeparableConv2D', 'tak samo'), ('layers.Conv2DTranspose', 'tak samo: "same" = wynik dokładnie strides razy większy, "valid" = trochę większy')],
    'activation': [('layers.Activation', 'tu to jedyny parametr — sama aktywacja jako osobna warstwa'), ('layers.SeparableConv2D', 'tak samo (domyślnie None)'), ('layers.Conv2DTranspose', 'tak samo (domyślnie None) — w dekoderze zwykle "relu"')],
}


def dodaj(MODELE, POZIOM2):
    for k, v in MODELE_L.items():
        assert k not in MODELE, k
        MODELE[k] = v
    for n, lista in TEZ_W.items():
        POZIOM2[n].setdefault('tez_w', []).extend(lista)
    POZIOM2['strides'].setdefault('panel_model', 'layers.Conv2D')
