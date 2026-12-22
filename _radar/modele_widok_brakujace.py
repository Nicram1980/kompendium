# -*- coding: utf-8 -*-
# Krok „Brakujące modele (19)” (19.11.2026): modele opisane dotąd tylko słowami (detekcja, segmentacja, twarze, generowanie, AlexNet / LeNet).
# PRÓBKA: Faster R-CNN (torchvision.models.detection.fasterrcnn_resnet50_fpn); partia 1: Mask R-CNN, RetinaNet, SSD, DeepLabV3, AlexNet. Wołane na końcu _radar/modele_widok_dane.py: dodaj(MODELE, POZIOM2).
# Detektory torchvision: funkcja budująca (weights, num_classes, weights_backbone, trainable_backbone_layers, **kwargs) + parametry klasy
# FasterRCNN (podpis_z) — bez `backbone` (pole `pomin`: podaje go sama funkcja). Obiekt do atrybutów z weights=None, weights_backbone=None (bez pobierania).

_DETEKTOR_RZADKIE = {
    'progress': 'True (domyślnie) — pasek postępu przy pobieraniu wag; False — bez paska',
    'min_size': 'krótszy bok zdjęcia po przeskalowaniu w środku modelu (domyślnie 800 px) — mniejszy = szybciej, ale gubi małe obiekty',
    'max_size': 'najdłuższy dopuszczalny bok po przeskalowaniu (domyślnie 1333 px)',
    'image_mean': 'średnie kanałów do normalizacji (None = ImageNet: 0.485, 0.456, 0.406) — zmieniasz tylko przy innej bazie',
    'image_std': 'odchylenia kanałów do normalizacji (None = ImageNet: 0.229, 0.224, 0.225)',
    'rpn_anchor_generator': 'krok 1: rozmiary i kształty kotwic (gotowych ramek przykładanych w każdym miejscu); None = 5 rozmiarów × 3 kształty',
    'rpn_head': 'krok 1: mała sieć oceniająca kotwice (obiekt / tło + poprawka ramki); None = domyślna',
    'rpn_pre_nms_top_n_train': 'krok 1, uczenie: ile najlepszych kotwic z każdego poziomu mapy idzie do NMS (2000)',
    'rpn_pre_nms_top_n_test': 'krok 1, przewidywanie: ile najlepszych kotwic z każdego poziomu idzie do NMS (1000)',
    'rpn_post_nms_top_n_train': 'krok 1, uczenie: ile propozycji miejsc zostaje po NMS (2000)',
    'rpn_post_nms_top_n_test': 'krok 1, przewidywanie: ile propozycji miejsc dostaje krok 2 (1000) — mniej = szybciej',
    'rpn_nms_thresh': 'krok 1: próg IoU w NMS między propozycjami (0.7)',
    'rpn_fg_iou_thresh': 'krok 1, uczenie: kotwica z IoU ≥ 0.7 z prawdziwą ramką liczy się jako „obiekt”',
    'rpn_bg_iou_thresh': 'krok 1, uczenie: kotwica z IoU < 0.3 liczy się jako „tło”',
    'rpn_batch_size_per_image': 'krok 1, uczenie: ile kotwic na zdjęcie bierze do liczenia straty (256)',
    'rpn_positive_fraction': 'krok 1, uczenie: jaka część z nich ma być „obiektem” (0.5)',
    'rpn_score_thresh': 'krok 1: próg pewności propozycji (0.0 — bez progu, wystarczy top N)',
    'box_roi_pool': 'krok 2: wycinanie kawałka mapy cech pod każdą propozycję (RoIAlign 7 × 7); None = domyślne',
    'box_head': 'krok 2: warstwy przerabiające wycinek na wektor 1024 liczb; None = domyślne',
    'box_predictor': 'krok 2: głowa — klasa i poprawka ramki (FastRCNNPredictor); zwykle podmieniasz ją PO zbudowaniu: model.roi_heads.box_predictor = …',
    'box_fg_iou_thresh': 'krok 2, uczenie: propozycja z IoU ≥ 0.5 z prawdziwą ramką uczy klasy obiektu',
    'box_bg_iou_thresh': 'krok 2, uczenie: propozycja z IoU < 0.5 uczy klasy „tło”',
    'box_batch_size_per_image': 'krok 2, uczenie: ile propozycji na zdjęcie bierze do straty (512)',
    'box_positive_fraction': 'krok 2, uczenie: jaka część z nich ma być obiektem (0.25)',
    'bbox_reg_weights': 'krok 2: wagi poprawek ramki (x, y, szerokość, wysokość); None = (10, 10, 5, 5)',
}


def dodaj(MODELE, POZIOM2):
    MODELE['models.fasterrcnn_resnet50_fpn'] = dict(
        biblioteka='torchvision', modul='torchvision.models.detection', klasa='fasterrcnn_resnet50_fpn',
        wywolanie='torchvision.models.detection.fasterrcnn_resnet50_fpn(…)', haslo='metoda-ml-faster-rcnn',
        opis_tabeli='Gotowy detektor dwuetapowy (41,8 mln wag): krok 1 zaznacza miejsca, gdzie coś może być, krok 2 nazywa klasę i poprawia ramkę. '
                    'Domyślnie BEZ wag COCO (weights="DEFAULT"), ale baza ResNet50 pobiera wagi ImageNet — bez internetu weights_backbone=None.',
        po='zbudowaniu (od razu)',
        obiekt='from torchvision.models import detection\no = detection.fasterrcnn_resnet50_fpn(weights=None, weights_backbone=None)',
        podpis_z=('torchvision.models.detection', 'FasterRCNN', '__init__'), pomin=['backbone'],
        wazne=['weights', 'num_classes'],
        krotko={'weights': 'None (domyślnie) — losowe wagi; "DEFAULT" = FasterRCNN_ResNet50_FPN_Weights.COCO_V1 — wagi COCO, 91 numerów klas (ok. 160 MB, pobierane raz)',
                'num_classes': 'None (domyślnie) — 91 (COCO); własna liczba = Twoje klasy + 1 (tło) — tylko bez wag COCO; z wagami COCO podmieniasz głowę'},
        czasem={'weights_backbone': 'wagi samej bazy ResNet50: domyślnie ImageNet (pobiera ok. 98 MB nawet przy weights=None!); None — bez pobierania',
                'trainable_backbone_layers': 'ile ostatnich bloków bazy się uczy: 0–5; None = 3 (z wagami), 5 (bez wag)',
                'box_score_thresh': 'próg pewności na końcu: ramki słabsze niż 0.05 (domyślnie) odpadają; 0.5 — tylko pewne',
                'box_nms_thresh': 'próg IoU w NMS na końcu (0.5): z dwóch ramek tej samej klasy nachodzących bardziej zostaje pewniejsza',
                'box_detections_per_img': 'najwięcej ramek na jedno zdjęcie (100)'},
        rzadkie=_DETEKTOR_RZADKIE,
        bez_suwaka=['weights', 'num_classes'],
        atr_wazne=[], atr_czasem={'roi_heads': 'krok 2 modelu; w środku box_predictor — głowę pod własne klasy podmieniasz tu: model.roi_heads.box_predictor = FastRCNNPredictor(1024, klasy + 1)'},
        atr_rzadkie={'backbone': 'baza: ResNet50 + FPN (mapy cech w 5 rozmiarach — małe obiekty na dużej mapie, duże na małej)',
                     'rpn': 'krok 1: sieć propozycji miejsc (Region Proposal Network)',
                     'transform': 'przeskalowanie i normalizacja zdjęć w środku modelu (min_size, max_size, image_mean, image_std)',
                     'training': 'True po zbudowaniu; model.eval() → False — dopiero wtedy model(zdjecia) zwraca ramki zamiast strat'})

    # ---------------------------------------------------------------- partia 1 (19.11): reszta torchvision
    import copy
    fr = MODELE['models.fasterrcnn_resnet50_fpn']
    m = copy.deepcopy(fr)
    m.update(klasa='maskrcnn_resnet50_fpn', wywolanie='torchvision.models.detection.maskrcnn_resnet50_fpn(…)', haslo='metoda-ml-mask-rcnn',
             opis_tabeli='Faster R-CNN + trzecia głowa: dla każdego obiektu maska (które piksele są jego). 44,5 mln wag. Domyślnie BEZ wag COCO (weights="DEFAULT"); baza ResNet50 pobiera wagi ImageNet — bez internetu weights_backbone=None.',
             obiekt='from torchvision.models import detection\no = detection.maskrcnn_resnet50_fpn(weights=None, weights_backbone=None)',
             podpis_z=('torchvision.models.detection.mask_rcnn', 'MaskRCNN', '__init__'))
    m['krotko'] = dict(m['krotko'], weights='None (domyślnie) — losowe wagi; "DEFAULT" = MaskRCNN_ResNet50_FPN_Weights.COCO_V1 — wagi COCO, 91 numerów klas (ok. 170 MB, pobierane raz)')
    m['rzadkie'] = dict(m['rzadkie'], mask_roi_pool='maski: wycinanie kawałka mapy cech pod obiekt (RoIAlign 14 × 14); None = domyślne',
                        mask_head='maski: warstwy konwolucji przerabiające wycinek; None = domyślne',
                        mask_predictor='maski: głowa — maska 28 × 28 dla każdej klasy (MaskRCNNPredictor); pod własne klasy podmieniasz PO zbudowaniu: model.roi_heads.mask_predictor = …')
    m['atr_czasem'] = {'roi_heads': 'krok 2 modelu; w środku box_predictor i mask_predictor — pod własne klasy podmieniasz OBIE głowy'}
    MODELE['models.maskrcnn_resnet50_fpn'] = m

    jedno = {'progress': _DETEKTOR_RZADKIE['progress'], 'image_mean': _DETEKTOR_RZADKIE['image_mean'], 'image_std': _DETEKTOR_RZADKIE['image_std'],
             'head': 'głowa (klasa + ramka dla każdej kotwicy); zwykle podmieniasz PO zbudowaniu: model.head.classification_head = …',
             'positive_fraction': 'uczenie: jaka część kotwic w stracie ma być obiektem'}
    MODELE['models.retinanet_resnet50_fpn'] = dict(
        biblioteka='torchvision', modul='torchvision.models.detection', klasa='retinanet_resnet50_fpn',
        wywolanie='torchvision.models.detection.retinanet_resnet50_fpn(…)', haslo='metoda-ml-retinanet',
        opis_tabeli='Gotowy detektor jednoetapowy z focal loss (34,1 mln wag): od razu z kotwic klasa i ramka, bez kroku propozycji. Domyślnie BEZ wag COCO; baza ResNet50 pobiera wagi ImageNet — bez internetu weights_backbone=None.',
        po='zbudowaniu (od razu)', obiekt='from torchvision.models import detection\no = detection.retinanet_resnet50_fpn(weights=None, weights_backbone=None)',
        podpis_z=('torchvision.models.detection.retinanet', 'RetinaNet', '__init__'), pomin=['backbone'],
        wazne=['weights', 'num_classes'],
        krotko={'weights': 'None (domyślnie) — losowe wagi; "DEFAULT" = RetinaNet_ResNet50_FPN_Weights.COCO_V1 — wagi COCO, 91 numerów klas (ok. 130 MB, pobierane raz)',
                'num_classes': 'None (domyślnie) — 91 (COCO); własna liczba tylko bez wag COCO — z wagami podmieniasz head.classification_head'},
        czasem={'weights_backbone': fr['czasem']['weights_backbone'], 'trainable_backbone_layers': fr['czasem']['trainable_backbone_layers'],
                'score_thresh': 'próg pewności na końcu: 0.05 (domyślnie); 0.5 — tylko pewne ramki; nazwy bez przedrostka box_ (inaczej niż w Faster R-CNN)', 'nms_thresh': 'próg IoU w NMS na końcu (0.5)',
                'detections_per_img': 'najwięcej ramek na zdjęcie (300)'},
        rzadkie=dict({k: v for k, v in jedno.items() if k != 'positive_fraction'}, min_size=_DETEKTOR_RZADKIE['min_size'], max_size=_DETEKTOR_RZADKIE['max_size'],
                     anchor_generator='kotwice: 3 rozmiary × 3 kształty = 9 w każdym miejscu każdej z 5 map; None = domyślne',
                     proposal_matcher='uczenie: który obiekt przypisać kotwicy (wg IoU); None = domyślne',
                     fg_iou_thresh='uczenie: kotwica z IoU ≥ 0.5 z prawdziwą ramką = obiekt', bg_iou_thresh='uczenie: kotwica z IoU < 0.4 = tło (pomiędzy — pomijana)',
                     topk_candidates='ile najlepszych kotwic z każdej mapy idzie do NMS (1000)'),
        bez_suwaka=['weights', 'num_classes'],
        atr_wazne=[], atr_czasem={'head': 'głowa: classification_head (klasa dla każdej kotwicy) i regression_head (poprawka ramki); pod własne klasy podmieniasz classification_head'},
        atr_rzadkie={'backbone': 'baza: ResNet50 + FPN (mapy cech w 5 rozmiarach)', 'anchor_generator': 'generator kotwic (9 na miejsce)',
                     'transform': 'przeskalowanie i normalizacja zdjęć w środku modelu', 'training': fr['atr_rzadkie']['training']})

    MODELE['models.ssd300_vgg16'] = dict(
        biblioteka='torchvision', modul='torchvision.models.detection', klasa='ssd300_vgg16',
        wywolanie='torchvision.models.detection.ssd300_vgg16(…)', haslo='metoda-ml-ssd',
        opis_tabeli='Lekki detektor jednoetapowy na bazie VGG16 (35,6 mln wag z 91 klasami): zdjęcie zawsze 300 × 300, kotwice na 6 mapach różnej wielkości. Domyślnie BEZ wag COCO; baza VGG16 pobiera wagi ImageNet — bez internetu weights_backbone=None.',
        po='zbudowaniu (od razu)', obiekt='from torchvision.models import detection\no = detection.ssd300_vgg16(weights=None, weights_backbone=None)',
        podpis_z=('torchvision.models.detection.ssd', 'SSD', '__init__'), pomin=['backbone', 'anchor_generator', 'size'],
        wazne=['weights', 'num_classes'],
        krotko={'weights': 'None (domyślnie) — losowe wagi; "DEFAULT" = SSD300_VGG16_Weights.COCO_V1 — wagi COCO, 91 numerów klas (ok. 140 MB, pobierane raz)',
                'num_classes': 'None (domyślnie) — 91 (COCO); własna liczba = Twoje klasy + 1 (tło) — tylko bez wag COCO'},
        czasem={'weights_backbone': 'wagi samej bazy VGG16: domyślnie ImageNet (pobiera ok. 530 MB nawet przy weights=None!); None — bez pobierania',
                'trainable_backbone_layers': 'ile ostatnich bloków bazy VGG16 się uczy: 0–5; None = 4 (z wagami), 5 (bez wag)',
                'score_thresh': 'próg pewności na końcu: 0.01 (domyślnie, bardzo nisko — pod mAP); do pokazania wyniku 0.5',
                'nms_thresh': 'próg IoU w NMS na końcu (0.45)', 'detections_per_img': 'najwięcej ramek na zdjęcie (200)'},
        rzadkie=dict(jedno, iou_thresh='uczenie: kotwica z IoU ≥ 0.5 z prawdziwą ramką = obiekt', topk_candidates='ile najlepszych kotwic idzie do NMS (400)'),
        bez_suwaka=['weights', 'num_classes'],
        atr_wazne=[], atr_czasem={'head': 'głowa: classification_head (klasa dla każdej kotwicy) i regression_head (poprawka ramki); pod własne klasy najprościej num_classes przy budowie bez wag COCO'},
        atr_rzadkie={'backbone': 'baza: VGG16 + dodatkowe warstwy (6 map: 38 × 38 … 1 × 1)', 'anchor_generator': 'generator kotwic (4 albo 6 na miejsce, razem 8732)',
                     'transform': 'przeskalowanie do 300 × 300 i normalizacja', 'training': fr['atr_rzadkie']['training']})

    MODELE['models.deeplabv3_resnet50'] = dict(
        biblioteka='torchvision', modul='torchvision.models.segmentation', klasa='deeplabv3_resnet50',
        wywolanie='torchvision.models.segmentation.deeplabv3_resnet50(…)', haslo='metoda-ml-deeplab',
        opis_tabeli='Gotowa sieć do segmentacji semantycznej (39,6 mln wag z 21 klasami): klasa dla każdego piksela. Domyślnie BEZ wag; baza ResNet50 pobiera wagi ImageNet — bez internetu weights_backbone=None.',
        po='zbudowaniu (od razu)', obiekt='from torchvision.models import segmentation\no = segmentation.deeplabv3_resnet50(weights=None, weights_backbone=None)',
        wazne=['weights', 'num_classes'],
        krotko={'weights': 'None (domyślnie) — losowe wagi; "DEFAULT" = DeepLabV3_ResNet50_Weights.COCO_WITH_VOC_LABELS_V1 — 21 klas Pascal VOC (tło + 20; ok. 160 MB, pobierane raz)',
                'num_classes': 'None (domyślnie) — 21; własna liczba = Twoje klasy + tło — tylko bez wag; z wagami podmieniasz classifier[4]'},
        czasem={'weights_backbone': 'wagi samej bazy ResNet50: domyślnie ImageNet (pobiera ok. 98 MB nawet przy weights=None!); None — bez pobierania'},
        rzadkie={'progress': _DETEKTOR_RZADKIE['progress'], 'aux_loss': 'None / False — bez dodatkowej głowy; True — druga, pomocnicza głowa (wynik "aux") wspiera uczenie; przy przewidywaniu zbędna'},
        bez_suwaka=['weights', 'num_classes'],
        atr_wazne=[], atr_czasem={'classifier': 'głowa DeepLab (ASPP + konwolucje); ostatni element classifier[4] = Conv2d(256 → liczba klas, 1 × 1) — pod własne klasy podmieniasz go'},
        atr_rzadkie={'backbone': 'baza ResNet50 (z „rozszerzonymi” konwolucjami — mapa nie maleje tak mocno)', 'aux_classifier': 'pomocnicza głowa (None, gdy aux_loss nie jest True)',
                     'training': 'True po zbudowaniu; model.eval() → False (BatchNorm w trybie przewidywania)'})

    MODELE['models.alexnet'] = dict(
        biblioteka='torchvision', modul='torchvision.models', klasa='alexnet', wywolanie='torchvision.models.alexnet(…)', haslo='metoda-ml-alexnet',
        opis_tabeli='Historyczna sieć z 2012 r. (61,1 mln wag, 96% z nich w głowie Linear): 5 konwolucji + 3 warstwy Linear. Domyślnie BEZ wag — wagi ImageNet przez weights="DEFAULT".',
        po='zbudowaniu (od razu)', obiekt='from torchvision import models\no = models.alexnet(weights=None)',
        podpis_z=('torchvision.models', 'AlexNet', '__init__'),
        wazne=['weights'], krotko={'weights': 'None (domyślnie) — losowe wagi; "DEFAULT" = AlexNet_Weights.IMAGENET1K_V1 — wagi ImageNet (ok. 233 MB, pobierane raz)'},
        czasem={'num_classes': '1000 (domyślnie); inna liczba tylko bez wag — z wagami podmieniasz classifier[6]'},
        rzadkie={'progress': _DETEKTOR_RZADKIE['progress'], 'dropout': '0.5 (domyślnie) — Dropout w głowie przed 1. i 2. warstwą Linear'},
        bez_suwaka=['weights', 'num_classes'],
        atr_wazne=[], atr_czasem={'classifier': 'głowa: Dropout, Linear(9216 → 4096), ReLU, Dropout, Linear(4096 → 4096), ReLU, Linear(4096 → 1000); pod własne klasy podmieniasz classifier[6]'},
        atr_rzadkie={'features': 'część konwolucyjna: 5 × Conv2d (pierwsza 11 × 11, krok 4) + ReLU + 3 × MaxPool', 'avgpool': 'AdaptiveAvgPool2d((6, 6)) — mapa zawsze 6 × 6 × 256 przed głową',
                     'training': 'True po zbudowaniu; model.eval() → False (Dropout wyłączony)'})

    # ---------------------------------------------------------------- reszta (19.11): twarze, generowanie, U-Net, SAM, LeNet
    # Podpis ręczny (pole podpis_reczny: nazwa → wartość domyślna, _W = wymagany) tam, gdzie biblioteki nie ma w venv albo podpisu nie da się odczytać
    # (deepface, retina-face, realesrgan — TensorFlow / basicsr; StyleGAN — kod z repo NVIDIA; OpenCV detectMultiScale — funkcja w C++; MediaPipe — enum w wartości domyślnej)
    # oraz dla własnych funkcji z bloków (unet, lenet5, gan). Zgodność z biblioteką / blokiem: _dev/narzedzia/testy/brakujace-modele/podpisy.py.
    import inspect

    class _K:   # wartość domyślna pokazywana tak, jak w kodzie (bez cudzysłowu)
        def __init__(self, t): self.t = t
        def __repr__(self): return self.t
    _W = inspect.Parameter.empty

    MODELE['cv2.CascadeClassifier'] = dict(
        biblioteka='opencv', modul='cv2', klasa='CascadeClassifier', wywolanie='cv2.CascadeClassifier(plik).detectMultiScale(…)', haslo='metoda-ml-haar-cascade',
        wersja='opencv-python 4.14 (podpis detectMultiScale z opisu funkcji; OpenCV 5: opencv-contrib)',
        opis_tabeli='Stary, bardzo szybki detektor twarzy bez sieci neuronowej (Viola–Jones). Plik .xml z „przepisem” wczytujesz raz, ustawienia podajesz przy detectMultiScale; wynik — ramki [x, y, w, h].',
        po='wczytaniu pliku .xml', podpis_reczny={'image': _W, 'scaleFactor': 1.1, 'minNeighbors': 3, 'flags': 0, 'minSize': None, 'maxSize': None},
        dane={'image': 'zdjęcie w odcieniach szarości (cv2.cvtColor(…, cv2.COLOR_BGR2GRAY)) — z cv2.imread kolory są w kolejności BGR'},
        wazne=['scaleFactor', 'minNeighbors'],
        krotko={'scaleFactor': '1.1 (domyślnie) — o ile zmniejszać zdjęcie w piramidzie: 1.05 dokładniej i wolniej, 1.3 szybciej, ale gubi twarze',
                'minNeighbors': '3 (domyślnie) — ile ramek-sąsiadek trzeba, żeby uznać twarz: więcej = mniej fałszywych ramek (typowo 4–6)'},
        czasem={'minSize': 'najmniejsza szukana twarz, np. (30, 30) — mniejsze okna są pomijane (szybciej, mniej fałszywych małych ramek); None = bez limitu'},
        rzadkie={'flags': '0 — nieużywane w nowych plikach .xml (zostało ze starego OpenCV)', 'maxSize': 'największa szukana twarz, np. (300, 300); None = bez limitu'},
        bez_suwaka=['scaleFactor', 'minNeighbors'], atr_wazne=[], atr_czasem={}, atr_rzadkie={})

    MODELE['facenet_pytorch.MTCNN'] = dict(
        biblioteka='facenet_pytorch', modul='facenet_pytorch', klasa='MTCNN', wywolanie='facenet_pytorch.MTCNN(…)', haslo='metoda-ml-mtcnn', wersja='facenet-pytorch 2.6.0',
        opis_tabeli='Detektor twarzy z trzech małych sieci (P-Net → R-Net → O-Net): ramka, pewność i 5 punktów twarzy; mtcnn(zdjęcie) od razu wycina wyrównaną twarz dla FaceNet. Wagi są w paczce — nic nie pobiera.',
        po='zbudowaniu (od razu)', obiekt='from facenet_pytorch import MTCNN\no = MTCNN()',
        wazne=['keep_all'], krotko={'keep_all': 'False (domyślnie) — tylko JEDNA twarz (największa); True — wszystkie twarze ze zdjęcia'},
        czasem={'min_face_size': 'najmniejsza szukana twarz w pikselach (20); większa = szybciej, ale gubi małe twarze w tłumie',
                'thresholds': 'progi pewności trzech kroków [P-Net, R-Net, O-Net] = [0.6, 0.7, 0.7]; wyższe = mniej fałszywych twarzy'},
        rzadkie={'image_size': 'bok wyciętej twarzy w pikselach (160 — tyle chce FaceNet)', 'margin': 'ile pikseli tła dołożyć wokół wyciętej twarzy (0)',
                 'factor': 'o ile zmniejszać zdjęcie w piramidzie (0.709); bliżej 1 = dokładniej i wolniej',
                 'post_process': 'True — wycięte twarze od razu znormalizowane pod FaceNet (piksele około −1…1)',
                 'select_largest': 'True — przy keep_all=False wybiera największą twarz; False — najpewniejszą',
                 'selection_method': 'inny sposób wyboru twarzy: "probability", "largest", "center_weighted_size"…; None = wg select_largest',
                 'device': 'gdzie liczyć: None (procesor) albo "cuda"'},
        bez_suwaka=['keep_all'], atr_wazne=[], atr_czasem={},
        atr_rzadkie={'pnet': 'krok 1: P-Net — szybkie kandydatki na twarz', 'rnet': 'krok 2: R-Net — odrzuca fałszywe ramki', 'onet': 'krok 3: O-Net — poprawia ramkę i daje 5 punktów'})

    MODELE['RetinaFace.detect_faces'] = dict(
        biblioteka='retinaface', modul='retinaface', klasa='RetinaFace.detect_faces', wywolanie='RetinaFace.detect_faces(…)', haslo='metoda-ml-retinaface', wersja='retina-face 0.0.19',
        opis_tabeli='Najdokładniejszy detektor twarzy (budowa jak RetinaNet): słownik face_1, face_2… — pewność, ramka [x1, y1, x2, y2] i 5 punktów. Używa TensorFlow; wagi ok. 120 MB pobierane raz.',
        po='wywołaniu', podpis_reczny={'img_path': _W, 'threshold': 0.9, 'model': None, 'allow_upscaling': True},
        dane={'img_path': 'zdjęcie: ścieżka albo tablica NumPy (BGR)'},
        wazne=['threshold'], krotko={'threshold': '0.9 (domyślnie) — próg pewności twarzy; 0.5 = więcej twarzy, ale i więcej pomyłek'},
        czasem={}, rzadkie={'model': 'sieć wczytana wcześniej (RetinaFace.build_model()) — szybciej przy wielu zdjęciach; None = wczytaj', 'allow_upscaling': 'True — powiększa małe zdjęcia przed szukaniem (lepiej widzi małe twarze)'},
        bez_suwaka=['threshold'], atr_wazne=[], atr_czasem={}, atr_rzadkie={})

    MODELE['vision.FaceDetectorOptions'] = dict(
        biblioteka='mediapipe', modul='mediapipe.tasks.python.vision', klasa='FaceDetectorOptions', wywolanie='vision.FaceDetectorOptions(…) → FaceDetector.create_from_options', haslo='metoda-ml-mediapipe-twarze',
        wersja='mediapipe 1.2.3 (Tasks API)',
        opis_tabeli='Ustawienia bardzo lekkiego detektora twarzy Google (BlazeFace, ok. 230 KB). Z opcji robisz detektor (FaceDetector.create_from_options), potem detect(obraz): ramki [x, y, w, h] i 6 punktów.',
        po='detect(obraz)', podpis_reczny={'base_options': _W, 'running_mode': _K('VisionTaskRunningMode.IMAGE'), 'min_detection_confidence': 0.5, 'min_suppression_threshold': 0.3, 'result_callback': None},
        dane={'base_options': 'BaseOptions(model_asset_path="blaze_face_short_range.tflite") — plik modelu (short range — twarze blisko, full range — dalej)'},
        wazne=['min_detection_confidence'], krotko={'min_detection_confidence': '0.5 (domyślnie) — próg pewności twarzy; wyżej = mniej fałszywych twarzy'},
        czasem={}, rzadkie={'running_mode': 'IMAGE (zdjęcia: detect), VIDEO (klatki filmu: detect_for_video), LIVE_STREAM (kamera: detect_async + result_callback)',
                            'min_suppression_threshold': 'próg IoU w NMS — podwójne ramki tej samej twarzy (0.3)', 'result_callback': 'funkcja wołana z wynikiem w trybie LIVE_STREAM'},
        bez_suwaka=['min_detection_confidence'], atr_wazne=[], atr_czasem={}, atr_rzadkie={})

    MODELE['facenet_pytorch.InceptionResnetV1'] = dict(
        biblioteka='facenet_pytorch', modul='facenet_pytorch', klasa='InceptionResnetV1', wywolanie='facenet_pytorch.InceptionResnetV1(…)', haslo='metoda-ml-facenet', wersja='facenet-pytorch 2.6.0',
        opis_tabeli='FaceNet: twarz 160 × 160 (z MTCNN) → wektor 512 liczb długości 1 (23,5 mln wag). Domyślnie BEZ wag — wagi przez pretrained="vggface2" (ok. 110 MB, pobierane raz).',
        po='zbudowaniu (od razu)', obiekt='from facenet_pytorch import InceptionResnetV1\no = InceptionResnetV1()',
        wazne=['pretrained'], krotko={'pretrained': 'None (domyślnie) — losowe wagi; "vggface2" — uczone na 3,3 mln twarzy (najlepsze); "casia-webface" — mniejszy zbiór'},
        czasem={'classify': 'False (domyślnie) — zwraca wektor 512 liczb; True — szanse osób (z num_classes przy dostrajaniu)',
                'num_classes': 'liczba własnych osób przy dostrajaniu z classify=True; None — tyle, ile w zbiorze wag'},
        rzadkie={'dropout_prob': 'Dropout przed ostatnią warstwą przy uczeniu (0.6)', 'device': 'gdzie liczyć: None (procesor) albo "cuda"'},
        bez_suwaka=['pretrained', 'num_classes'], atr_wazne=[], atr_czasem={},
        atr_rzadkie={'last_linear': 'ostatnia warstwa Linear(1792 → 512) — daje wektor twarzy', 'last_bn': 'BatchNorm1d(512) po niej', 'classify': 'zapamiętane ustawienie classify'})

    _DEEPFACE = {'detector_backend': 'detektor twarzy: "opencv" (domyślnie, Haar), "retinaface", "mtcnn", "mediapipe", "yolov8", "skip" (zdjęcie to już twarz)…',
                 'enforce_detection': 'True — błąd, gdy nie znajdzie twarzy; False — liczy z całego zdjęcia',
                 'align': 'True — wyrównanie twarzy po oczach przed liczeniem wektora', 'expand_percentage': 'o ile procent powiększyć ramkę twarzy (0)',
                 'normalization': 'jak przygotować piksele: "base" (domyślnie) albo pod konkretny model ("ArcFace", "Facenet", "VGGFace"…)',
                 'anti_spoofing': 'True — sprawdza, czy to nie zdjęcie zdjęcia (oszustwo)'}
    MODELE['DeepFace.verify'] = dict(
        biblioteka='deepface', modul='deepface', klasa='DeepFace.verify', wywolanie='DeepFace.verify(…)', haslo='metoda-ml-arcface', wersja='deepface 0.0.105',
        opis_tabeli='Weryfikacja 1 do 1: dwa zdjęcia → czy to ta sama osoba (verified, distance, threshold). Robi wszystko naraz: detekcja, wyrównanie, wektory, odległość, próg. Wagi modelu pobierane raz.',
        po='wywołaniu', podpis_reczny={'img1_path': _W, 'img2_path': _W, 'model_name': 'VGG-Face', 'detector_backend': 'opencv', 'distance_metric': 'cosine', 'enforce_detection': True,
                                       'align': True, 'expand_percentage': 0, 'normalization': 'base', 'silent': False, 'threshold': None, 'anti_spoofing': False},
        dane={'img1_path': 'pierwsze zdjęcie: ścieżka, tablica NumPy albo base64', 'img2_path': 'drugie zdjęcie'},
        wazne=['model_name'], krotko={'model_name': '"VGG-Face" (domyślnie); "ArcFace" — najtrafniejszy, "Facenet512", "Facenet", "SFace", "GhostFaceNet"…'},
        czasem={'distance_metric': '"cosine" (domyślnie: 1 − podobieństwo), "euclidean", "euclidean_l2" — próg zależy od miary',
                'threshold': 'None (domyślnie) — próg z tabeli biblioteki (ArcFace + cosine = 0.68); własny tylko po sprawdzeniu na swoich parach zdjęć'},
        rzadkie=dict(_DEEPFACE, silent='True — bez komunikatów'),
        bez_suwaka=['model_name', 'threshold'], atr_wazne=[], atr_czasem={}, atr_rzadkie={})

    MODELE['DeepFace.represent'] = dict(
        biblioteka='deepface', modul='deepface', klasa='DeepFace.represent', wywolanie='DeepFace.represent(…)', haslo='metoda-ml-vggface', wersja='deepface 0.0.105',
        opis_tabeli='Wektory twarzy ze zdjęcia: lista słowników (embedding, facial_area, face_confidence) — jeden na twarz. Domyślny model VGG-Face (4096 liczb, wagi ok. 580 MB pobierane raz).',
        po='wywołaniu', podpis_reczny={'img_path': _W, 'model_name': 'VGG-Face', 'enforce_detection': True, 'detector_backend': 'opencv', 'align': True, 'expand_percentage': 0,
                                       'normalization': 'base', 'anti_spoofing': False, 'max_faces': None, 'l2_normalize': False, 'minmax_normalize': False, 'return_face': False},
        dane={'img_path': 'zdjęcie: ścieżka, tablica NumPy albo base64'},
        wazne=['model_name'], krotko={'model_name': '"VGG-Face" (domyślnie, 4096 liczb); "ArcFace" / "Facenet512" (512), "Facenet" (128)… — długość wektora zależy od modelu'},
        czasem={}, rzadkie=dict(_DEEPFACE, max_faces='najwięcej twarzy z jednego zdjęcia; None = wszystkie', l2_normalize='True — wektory długości 1 (cosinus = iloczyn)',
                                minmax_normalize='True — liczby wektora przeskalowane do 0–1', return_face='True — w wyniku także wycięta twarz (tablica)'),
        bez_suwaka=['model_name'], atr_wazne=[], atr_czasem={}, atr_rzadkie={})

    MODELE['gan'] = dict(
        biblioteka='torch', modul='torch', klasa='gan', wywolanie='gan(…) — funkcja z bloku w haśle (PyTorch)', haslo='metoda-ml-gan', wersja='własna funkcja z bloku (torch 2.15)',
        opis_tabeli='GAN nie jest gotową klasą w bibliotece — budujesz dwie sieci sam. Tabela opisuje funkcję gan(…) z bloku: zwraca generator G, dyskryminator D i ich optymalizatory Adam.',
        po='wywołaniu', podpis_reczny={'latent_dim': 8, 'n_features': 2, 'units': 32, 'lr': 0.002, 'beta_1': 0.5},
        wazne=['latent_dim'], krotko={'latent_dim': '8 (w bloku) — ile losowych liczb dostaje generator; w obrazach typowo 100–512'},
        czasem={'lr': 'krok uczenia obu sieci (0.002 w bloku; DCGAN na obrazach: 0.0002)', 'units': 'neurony warstwy ukrytej w obu sieciach (32)'},
        rzadkie={'n_features': 'ile liczb ma jeden przykład (2 = punkt x, y; w obrazach: wysokość × szerokość × kolory)',
                 'beta_1': 'pierwsza „bezwładność” Adama: 0.5 zamiast domyślnego 0.9 — stabilniejsza gra dwóch sieci (ustawienie z DCGAN)'},
        bez_suwaka=['latent_dim', 'lr'], atr_wazne=[], atr_czasem={}, atr_rzadkie={})

    MODELE['StyleGAN.G'] = dict(
        biblioteka='stylegan3', modul='stylegan3', klasa='Generator', wywolanie='G(z, c, …) — generator z pliku .pkl (kod NVlabs/stylegan3)', haslo='metoda-ml-stylegan', wersja='NVlabs/stylegan3 (repo GitHub, Generator.forward)',
        opis_tabeli='Wywołanie gotowego generatora StyleGAN: szum z (512 liczb) → obraz (zdjęcia, 3, 1024, 1024), piksele −1…1. Kod i wagi z repozytorium NVIDIA (licencja niekomercyjna).',
        po='wczytaniu pliku .pkl', podpis_reczny={'z': _W, 'c': _W, 'truncation_psi': 1, 'truncation_cutoff': None, 'update_emas': False, 'noise_mode': 'random', 'force_fp32': False},
        dane={'z': 'szum: tensor (zdjęcia, G.z_dim = 512), np. torch.randn(1, G.z_dim)', 'c': 'klasa: None w modelach bez klas (twarze FFHQ)'},
        wazne=['truncation_psi'], krotko={'truncation_psi': '1 (domyślnie) — pełna różnorodność; 0.5–0.7 — typowe, ładne obrazy; 0 — zawsze ta sama „średnia twarz”'},
        czasem={}, rzadkie={'truncation_cutoff': 'psi tylko dla pierwszych N pięter (None = dla wszystkich)', 'update_emas': 'False — tylko przy uczeniu (średnie w trakcie nauki)',
                            'noise_mode': '"random" (domyślnie: drobne detale inne przy każdym wywołaniu), "const" (ten sam obraz), "none" (bez szumu)', 'force_fp32': 'True — liczby pełnej precyzji (wolniej, na procesorze)'},
        bez_suwaka=['truncation_psi'], atr_wazne=[], atr_czasem={},
        atr_rzadkie={'z_dim': 'długość szumu (512)', 'w_dim': 'długość stylu w (512)', 'img_resolution': 'bok obrazu (1024)', 'mapping': 'sieć mapująca z → w (8 warstw)', 'synthesis': 'sieć rysująca obraz ze stylu'})

    MODELE['RealESRGANer'] = dict(
        biblioteka='realesrgan', modul='realesrgan', klasa='RealESRGANer', wywolanie='realesrgan.RealESRGANer(…).enhance(zdjęcie, outscale)', haslo='metoda-ml-esrgan', wersja='realesrgan 0.3.0',
        opis_tabeli='Narzędzie do powiększania zdjęć siecią Real-ESRGAN: zbudowana sieć (RRDBNet z basicsr) + plik wag; enhance(zdjęcie) zwraca obraz 4 razy większy. Wagi x4plus ok. 64 MB.',
        po='zbudowaniu (od razu)', podpis_reczny={'scale': _W, 'model_path': _W, 'dni_weight': None, 'model': None, 'tile': 0, 'tile_pad': 10, 'pre_pad': 10, 'half': False, 'device': None, 'gpu_id': None},
        dane={'model_path': 'plik wag .pth (np. RealESRGAN_x4plus.pth)', 'model': 'sieć zbudowana wcześniej: RRDBNet(num_in_ch=3, num_out_ch=3, num_feat=64, num_block=23, num_grow_ch=32, scale=4)'},
        wazne=['scale'], krotko={'scale': 'ile razy powiększa sieć — MUSI pasować do pliku wag (x4plus → 4, x2plus → 2)'},
        czasem={'tile': '0 (domyślnie) — całe zdjęcie naraz; 200–400 — kawałkami, gdy brakuje pamięci karty graficznej'},
        rzadkie={'dni_weight': 'mieszanie dwóch plików wag (np. mniej / więcej odszumiania); None = jeden plik', 'tile_pad': 'zakładka między kawałkami w pikselach (10) — bez widocznych szwów',
                 'pre_pad': 'ramka dokładana przed powiększeniem (10) — mniej błędów na brzegach', 'half': 'True — połówkowa precyzja (szybciej, tylko GPU)',
                 'device': 'gdzie liczyć: None = karta graficzna, jeśli jest', 'gpu_id': 'numer karty graficznej przy kilku'},
        bez_suwaka=['scale'], atr_wazne=[], atr_czasem={}, atr_rzadkie={})

    MODELE['unet'] = dict(
        biblioteka='keras', modul='keras', klasa='unet', wywolanie='unet(…) — funkcja z bloku w haśle (Keras Functional API)', haslo='metoda-ml-unet', wersja='własna funkcja z bloku (keras 3.15)',
        opis_tabeli='Gotowego U-Net nie ma w Keras ani torchvision — tabela opisuje funkcję unet(…) z bloku: koder (Conv2D + MaxPooling2D), dekoder (UpSampling2D + Concatenate z mostem), na końcu Conv2D 1 × 1.',
        po='wywołaniu', podpis_reczny={'input_shape': (64, 64, 1), 'num_classes': 1, 'filters': 16, 'depth': 2},
        wazne=['num_classes', 'filters'], krotko={'num_classes': '1 (w bloku) — maska obiekt / tło (sigmoid); 3+ — klasy pikseli (softmax)',
                                                  'filters': '16 (w bloku) — map na pierwszym poziomie; na każdym niższym 2 × więcej (16, 32, 64…)'},
        czasem={'input_shape': 'rozmiar obrazu (64, 64, 1); bok musi dzielić się przez 2 tyle razy, ile poziomów (depth)'},
        rzadkie={'depth': 'ile razy zmniejszać obraz w koderze (2); oryginał z 2015 r. — 4'},
        bez_suwaka=['num_classes', 'filters', 'input_shape'], atr_wazne=[], atr_czasem={}, atr_rzadkie={})

    MODELE['ultralytics.SAM'] = dict(
        biblioteka='ultralytics', modul='ultralytics', klasa='SAM', wywolanie='SAM(…)(zdjęcie, bboxes / points)', haslo='metoda-ml-sam',
        opis_tabeli='Segment Anything (Meta) w bibliotece ultralytics: maska dowolnego obiektu wskazanego ramką albo punktem, bez uczenia. Ustawienia: plik wag przy SAM(…), podpowiedź przy wywołaniu.',
        po='zbudowaniu (od razu)', podpis_z=('ultralytics', 'SAM', 'predict'), atr_reczne=True,
        dane={'model': 'plik wag: "sam_b.pt" (domyślnie, ok. 375 MB), "mobile_sam.pt" (40 MB, szybki), "sam2.1_b.pt" (SAM 2, też filmy) — pobierany raz', 'source': 'zdjęcie: ścieżka, tablica NumPy albo obraz PIL'},
        wazne=[], krotko={},
        czasem={'bboxes': 'ramka [x1, y1, x2, y2] wokół obiektu (albo lista ramek) — SAM wycina to, co w środku',
                'points': 'punkty [x, y] na obiekcie (razem z labels); bez bboxes i points — wycina wszystko na zdjęciu'},
        rzadkie={'labels': 'etykiety punktów: 1 = „to obiekt”, 0 = „to tło” (doprecyzowanie maski)', 'stream': 'True — wyniki po kolei (filmy, wiele zdjęć), oszczędza pamięć'},
        bez_suwaka=[], atr_wazne=[], atr_czasem={}, atr_rzadkie={})

    MODELE['lenet5'] = dict(
        biblioteka='keras', modul='keras', klasa='lenet5', wywolanie='lenet5(…) — funkcja z bloku w haśle (keras.Sequential)', haslo='metoda-ml-lenet', wersja='własna funkcja z bloku (keras 3.15)',
        opis_tabeli='LeNet-5 (1998) nie ma gotowych wag w bibliotekach — tabela opisuje funkcję lenet5(…) z bloku: 2 × (Conv2D 5 × 5 + AveragePooling2D), Flatten, Dense 120 → 84 → klasy; 61 706 wag.',
        po='wywołaniu', podpis_reczny={'input_shape': (32, 32, 1), 'num_classes': 10, 'activation': 'tanh'},
        wazne=['activation', 'num_classes'], krotko={'activation': '"tanh" — jak w oryginale; "relu" — szybciej się uczy (wersja „nowoczesna”)',
                                                     'num_classes': '10 — cyfry 0–9'},
        czasem={'input_shape': 'obraz (32, 32, 1) jak w oryginale; MNIST: (28, 28, 1) + padding="same" w pierwszej konwolucji'},
        rzadkie={}, bez_suwaka=['activation', 'num_classes', 'input_shape'], atr_wazne=[], atr_czasem={}, atr_rzadkie={})

    # warstwy z nowych bloków: AveragePooling2D (LeNet) — te same parametry co MaxPooling2D; nn.PixelShuffle (ESRGAN)
    m = copy.deepcopy(MODELE['layers.MaxPooling2D'])
    m.update(klasa='AveragePooling2D', wywolanie='layers.AveragePooling2D(…)', haslo='metoda-ml-average-pooling2d',
             opis_tabeli='Warstwa bez wag — z każdego okienka zostaje ŚREDNIA. Parametry identyczne jak w MaxPooling2D. W PyTorch: nn.AvgPool2d.')
    MODELE['layers.AveragePooling2D'] = m
    MODELE['nn.PixelShuffle'] = dict(biblioteka='torch', modul='torch.nn', klasa='PixelShuffle', wywolanie='nn.PixelShuffle(…)', haslo='metoda-ml-pixel-shuffle',
        opis_tabeli='PyTorch — warstwa bez wag: (porcja, C · r², H, W) → (porcja, C, H · r, W · r). Kanały zamienia w piksele; ostatni krok sieci do super-resolution.',
        po='utworzeniu warstwy', wazne=['upscale_factor'], krotko={'upscale_factor': 'ile razy powiększyć: 2 → 4 kanały na 1 (mapa 2 × wyższa i szersza); 4 → 16 kanałów na 1'},
        czasem={}, rzadkie={}, bez_suwaka=['upscale_factor'], atr_wazne=[], atr_czasem={}, atr_rzadkie={})
