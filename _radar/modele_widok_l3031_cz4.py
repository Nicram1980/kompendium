# -*- coding: utf-8 -*-
# Krok „Gotowe modele” (15.11.2026): gotowe modele (keras.applications, torchvision.models). PRÓBKA: MobileNetV2.
# Wołane na końcu _radar/modele_widok_dane.py: dodaj(MODELE, POZIOM2).
# Gotowy model to funkcja budująca sieć (podpis z keras.applications), obiekt do atrybutów budowany z weights=None (bez pobierania).

_ATR = {
    'trainable_weights': 'lista wag, które zmienia uczenie (po baza.trainable = False — pusta)',
    'non_trainable_weights': 'wagi, których uczenie nie zmienia (m.in. zapamiętane średnie BatchNorm)',
    'input': 'wejście sieci — do budowy nowego modelu: keras.Model(baza.input, …)',
    'output': 'wyjście sieci — dalej dokładasz własne warstwy: x = baza.output',
    'input_shape': 'kształt wejścia, np. (None, 224, 224, 3) — None = dowolna liczba zdjęć',
    'output_shape': 'kształt wyjścia: (None, 1000) z głową, mapa cech albo (None, 1280) bez głowy',
    'name': 'nazwa w model.summary(), np. mobilenetv2_1.00_224 (alpha i rozmiar wejścia)',
}


def _gotowy(klasa, haslo, opis, rozmiar):
    return dict(
        biblioteka='keras', modul='keras.applications', klasa=klasa, wywolanie=f'keras.applications.{klasa}(…)', haslo=haslo, opis_tabeli=opis,
        po='zbudowaniu (od razu — gotowy model ma już wszystkie warstwy)',
        obiekt=f'import keras\no = keras.applications.{klasa}(weights=None)',
        wazne=['weights', 'include_top', 'input_shape'],
        krotko={'weights': '"imagenet" (domyślnie) — wagi nauczone na 1,2 mln zdjęć, pobierane raz; None — losowe wagi, nic nie pobiera (sieć do nauki od zera)',
                'include_top': f'True (domyślnie) — z głową 1000 klas ImageNet (wejście {rozmiar} × {rozmiar}); False — sama baza pod Twoją głowę',
                'layers': 'lista wszystkich warstw (156 w MobileNetV2) — baza.layers[-20:] to ostatnie 20, np. do odmrożenia',
                'trainable': 'True (domyślnie) — wagi się uczą (fine-tuning całej sieci: dopiero po nauce głowy i z małym learning_rate, np. 1e-5); baza.trainable = False — zamrażasz całą bazę przed nauką nowej głowy',
                'input_shape': f'rozmiar obrazów, np. (96, 96, 3) — zmieniasz tylko przy include_top=False; domyślnie {rozmiar} × {rozmiar} × 3'},
        czasem={'pooling': 'tylko przy include_top=False: "avg" / "max" — od razu wektor liczb zamiast mapy cech; None (domyślnie) — mapa (np. 3 × 3 × 1280)',
                'classes': 'ile klas ma głowa — inna niż 1000 tylko przy weights=None (sieć od zera na Twoje klasy)'},
        rzadkie={'input_tensor': 'gotowy tensor wejścia (keras.Input) zamiast input_shape — gdy sieć ma być częścią większego modelu',
                 'classifier_activation': '"softmax" (domyślnie) — szanse sumują się do 1; None — surowe wyniki (logity)',
                 'name': 'nazwa modelu w summary()'},
        bez_suwaka=['weights', 'include_top', 'input_shape', 'pooling', 'classes', 'layers', 'trainable'],
        atr_wazne=['layers', 'trainable'],
        atr_czasem={},
        atr_rzadkie=dict(_ATR),
    )


POOL_LICZB = {'EfficientNetB0': 1280, 'DenseNet121': 1024, 'ResNet50': 2048, 'VGG16': 512, 'InceptionV3': 2048, 'Xception': 2048}  # P1 12.12
def _pool(n):
    return f'tylko przy include_top=False: "avg" / "max" — od razu wektor {n} liczb zamiast mapy cech; None (domyślnie) — mapa (np. 3 × 3 × {n})'


def dodaj(MODELE, POZIOM2):
    m = _gotowy('MobileNetV2', 'metoda-ml-mobilenetv2',
                'Gotowa lekka sieć do obrazów (3,5 mln wag, 14 MB), nauczona na ImageNet. Z głową mówi, co jest na zdjęciu (1000 klas); bez głowy — baza pod Twoje klasy.', 224)
    m['czasem']['alpha'] = '„szerokość” sieci: 1.0 (domyślnie); 0.35 / 0.5 / 0.75 — mniej filtrów, mniej wag, szybciej, ale gorzej; 1.3 / 1.4 — odwrotnie'
    m['bez_suwaka'].append('alpha')
    m['czasem']['pooling'] = _pool(1280)
    m['krotko']['input_shape'] += ' (z wagami ImageNet: 96, 128, 160, 192 albo 224; najmniej 32)'
    MODELE['applications.MobileNetV2'] = m

    # cz. 4 ciąg dalszy (16.11.2026): rodzeństwo MobileNetV2 (ten sam podpis keras.applications), torchvision resnet18, Ultralytics YOLO
    for klasa, haslo, rozmiar, opis in (
            ('EfficientNetB0', 'metoda-ml-efficientnetb0', 224, 'Gotowa sieć do obrazów (5,3 mln wag, 29 MB) — najlepsza trafność przy małym rozmiarze; piksele 0–255 skaluje sama w środku.'),
            ('DenseNet121', 'metoda-ml-densenet121', 224, 'Gotowa sieć do obrazów (8,1 mln wag, 33 MB) — każda warstwa dostaje mapy wszystkich poprzednich (gęste połączenia).'),
            ('ResNet50', 'metoda-ml-resnet50', 224, 'Klasyczna gotowa sieć z połączeniami „na skróty” (25,6 mln wag, 98 MB), nauczona na ImageNet.'),
            ('VGG16', 'metoda-ml-vgg16', 224, 'Prosta, ogromna gotowa sieć (138 mln wag, 528 MB) — 13 × Conv2D 3 × 3 + 3 × Dense; trafia jak MobileNetV2.'),
            ('InceptionV3', 'metoda-ml-inceptionv3', 299, 'Gotowa sieć z modułami Inception (23,9 mln wag, 92 MB) — kilka rozmiarów filtrów naraz; zdjęcia 299 × 299.'),
            ('Xception', 'metoda-ml-xception', 299, 'Gotowa sieć z samych SeparableConv2D (22,9 mln wag, 88 MB) — najlepsza trafność z siódemki; zdjęcia 299 × 299.')):
        g = _gotowy(klasa, haslo, opis, rozmiar)
        g['czasem']['pooling'] = _pool(POOL_LICZB[klasa])
        g['krotko']['layers'] = g['krotko']['layers'].replace('156 w MobileNetV2', 'setki w gotowych sieciach')
        g['atr_rzadkie']['name'] = g['atr_rzadkie']['name'].replace('mobilenetv2_1.00_224 (alpha i rozmiar wejścia)', {'EfficientNetB0': 'efficientnetb0', 'DenseNet121': 'densenet121', 'ResNet50': 'resnet50', 'VGG16': 'vgg16', 'InceptionV3': 'inception_v3', 'Xception': 'xception'}[klasa])
        MODELE['applications.' + klasa] = g
    MODELE['models.resnet18'] = dict(
        biblioteka='torchvision', modul='torchvision.models', klasa='resnet18', wywolanie='torchvision.models.resnet18(…)', haslo='metoda-ml-resnet18',
        opis_tabeli='Gotowy ResNet (18 warstw z wagami, 11,7 mln wag) z biblioteki torchvision. Domyślnie BEZ wag — wagi ImageNet przez weights="DEFAULT"; głowa to atrybut fc.',
        po='zbudowaniu (od razu)', obiekt='from torchvision import models\no = models.resnet18(weights=None)',
        wazne=['weights'], krotko={'weights': 'None (domyślnie) — losowe wagi, nic nie pobiera; "DEFAULT" albo ResNet18_Weights.IMAGENET1K_V1 — wagi ImageNet (ok. 45 MB, pobierane raz)'},
        czasem={}, rzadkie={'progress': 'True (domyślnie) — pasek postępu przy pobieraniu wag; False — bez paska'},
        bez_suwaka=['weights', 'fc'], atr_wazne=[], atr_czasem={'fc': 'głowa sieci: Linear(512 → 1000); pod swoje klasy podmieniasz: model.fc = nn.Linear(512, 10)'},
        atr_rzadkie={'conv1': 'pierwsza konwolucja (7 × 7, 64 filtry) — przy obrazach 1-kanałowych podmieniasz ją na nn.Conv2d(1, 64, …)',
                     'layer4': 'ostatni z 4 bloków ResNet — zwykle odmrażany jako pierwszy przy dostrajaniu',
                     'avgpool': 'AdaptiveAvgPool2d((1, 1)) — mapa cech → wektor 512 liczb przed fc',
                     'training': 'True po zbudowaniu; model.eval() → False (Dropout i BatchNorm w trybie przewidywania)'})
    MODELE['models.resnet50'] = dict(
        biblioteka='torchvision', modul='torchvision.models', klasa='resnet50', wywolanie='torchvision.models.resnet50(…)', haslo='metoda-ml-resnet50-torch',
        opis_tabeli='ResNet50 w PyTorch (50 warstw z wagami, 25,6 mln wag) z biblioteki torchvision. Domyślnie BEZ wag — wagi ImageNet przez weights="DEFAULT"; głowa to atrybut fc.',
        po='zbudowaniu (od razu)', obiekt='from torchvision import models\no = models.resnet50(weights=None)',
        wazne=['weights'], krotko={'weights': 'None (domyślnie) — losowe wagi, nic nie pobiera; "DEFAULT" albo ResNet50_Weights.IMAGENET1K_V2 — wagi ImageNet (ok. 98 MB, pobierane raz); jest też starsze IMAGENET1K_V1'},
        czasem={}, rzadkie={'progress': 'True (domyślnie) — pasek postępu przy pobieraniu wag; False — bez paska'},
        bez_suwaka=['weights', 'fc'], atr_wazne=[], atr_czasem={'fc': 'głowa sieci: Linear(2048 → 1000); pod swoje klasy podmieniasz: model.fc = nn.Linear(2048, 10)'},
        atr_rzadkie={'conv1': 'pierwsza konwolucja (7 × 7, 64 filtry) — przy obrazach 1-kanałowych podmieniasz ją na nn.Conv2d(1, 64, …)',
                     'layer4': 'ostatni z 4 bloków ResNet — zwykle odmrażany jako pierwszy przy dostrajaniu',
                     'avgpool': 'AdaptiveAvgPool2d((1, 1)) — mapa cech → wektor 2048 liczb przed fc',
                     'training': 'True po zbudowaniu; model.eval() → False (Dropout i BatchNorm w trybie przewidywania)'})
    MODELE['models.mobilenet_v2'] = dict(
        biblioteka='torchvision', modul='torchvision.models', klasa='mobilenet_v2', wywolanie='torchvision.models.mobilenet_v2(…)', haslo='metoda-ml-mobilenet-v2-torch',
        opis_tabeli='MobileNetV2 w PyTorch (3,5 mln wag). Domyślnie BEZ wag — wagi ImageNet przez weights="DEFAULT"; baza = features, głowa = classifier.',
        po='zbudowaniu (od razu)', obiekt='from torchvision import models\no = models.mobilenet_v2(weights=None)',
        wazne=['weights'], krotko={'weights': 'None (domyślnie) — losowe wagi, nic nie pobiera; "DEFAULT" albo MobileNet_V2_Weights.IMAGENET1K_V2 — wagi ImageNet (ok. 14 MB, pobierane raz)'},
        czasem={}, rzadkie={'progress': 'True (domyślnie) — pasek postępu przy pobieraniu wag; False — bez paska'},
        bez_suwaka=['weights', 'classifier'], atr_wazne=[], atr_czasem={'classifier': 'głowa: Sequential(Dropout(0.2), Linear(1280 → 1000)); pod swoje klasy: model.classifier[1] = nn.Linear(1280, 10)'},
        atr_rzadkie={'features': 'baza — wszystkie warstwy konwolucyjne; ją zamrażasz (model.features.parameters())',
                     'training': 'True po zbudowaniu; model.eval() → False (Dropout i BatchNorm w trybie przewidywania)'})
    MODELE['ultralytics.YOLO'] = dict(
        biblioteka='ultralytics', modul='ultralytics', klasa='YOLO', wywolanie='YOLO(…)', haslo='metoda-ml-yolo',
        opis_tabeli='Gotowy model do wykrywania obiektów (biblioteka ultralytics). Najważniejsze ustawienia podajesz przy wywołaniu: model(zdjęcie, conf=0.25, iou=0.7).',
        po='zbudowaniu (od razu)', obiekt='from ultralytics import YOLO\no = YOLO("yolo11n.yaml", verbose=False)',
        dane={'model': 'plik wag "yolo11n.pt" (pobierany raz) albo budowa "yolo11n.yaml" (losowe wagi); n / s / m / l / x — rozmiar, -seg / -pose / -cls — zadanie'},
        wazne=[], krotko={}, czasem={},
        rzadkie={'task': 'zadanie: "detect" / "segment" / "pose" / "classify" — zwykle odczytywane z pliku wag', 'verbose': 'False (domyślnie) — bez komunikatów przy budowie'},
        bez_suwaka=['names'], atr_wazne=[], atr_czasem={'names': 'słownik numer klasy → nazwa (80 klas COCO: 0 = "person", 2 = "car"…) — do zamiany wyniki[0].boxes.cls na nazwy'},
        atr_rzadkie={'task': 'zadanie modelu, np. "detect"', 'model': 'sieć PyTorch w środku (nn.Module)', 'device': 'gdzie liczy: cpu albo cuda',
                     'ckpt_path': 'ścieżka pliku wag (None przy budowie z .yaml)', 'overrides': 'słownik ustawień zapamiętanych w modelu', 'predictor': 'obiekt przewidywania (po pierwszym wywołaniu)',
                     'trainer': 'obiekt uczenia (po model.train)'})

    def tez(n, model, tekst):
        if n in POZIOM2: POZIOM2[n].setdefault('tez_w', []).append((model, tekst))
    tez('alpha', 'applications.MobileNetV2', 'INNE znaczenie: szerokość sieci (ułamek filtrów w każdej warstwie), domyślnie 1.0')
    tez('classes', 'applications.MobileNetV2', 'INNE znaczenie: liczba klas głowy (domyślnie 1000) — inna tylko przy weights=None')
    tez('weights', 'models.resnet18', 'INNE niż Keras: domyślnie None (bez wag!) — wagi ImageNet przez weights="DEFAULT"')
    tez('weights', 'models.resnet50', 'INNE niż Keras: domyślnie None (bez wag!) — "DEFAULT" = IMAGENET1K_V2')
    tez('weights', 'models.mobilenet_v2', 'INNE niż Keras: domyślnie None (bez wag!) — wagi ImageNet przez weights="DEFAULT"')
