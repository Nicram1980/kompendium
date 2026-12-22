# Krok „Warstwy CNN” cz. 2 (15.11.2026): tabele warstw augmentacji Cutout / MixUp / CutMix (Keras 3.15) — hasła metoda-ml-cutout / -mixup / -cutmix
from modele_widok_l3031 import _bez_wag

_SEED = 'ziarno losowania — ten sam seed = te same łaty / mieszanki przy każdym uruchomieniu.'
_DF = 'kolejność osi obrazu: "channels_last" (porcja, wys, szer, kanały — domyślnie) albo "channels_first"'
MODELE_L = {
    'layers.RandomErasing': _bez_wag('RandomErasing', 'metoda-ml-cutout',
        'Warstwa augmentacji bez wag (Cutout): w fit zakrywa losowy prostokąt obrazu. Przy predict nic nie zmienia.',
        wazne=['factor', 'scale'],
        czasem={'fill_value': 'czym zakryć: liczba (np. 0.0 = czarna łata); None (domyślnie) = losowy szum.',
                'value_range': 'zakres liczb w obrazie: (0, 255) domyślnie; po Rescaling(1/255) podaj (0, 1).', 'seed': _SEED},
        rzadkie={'data_format': _DF},
        krotko={'factor': 'szansa zakrycia obrazu: 1.0 = losowo 0…1 (średnio połowa obrazów), (1.0, 1.0) = zawsze',
                'scale': 'jaką część obrazu zajmuje łata: (0.02, 0.33) = od 2% do 33% pola'}),
    'layers.MixUp': _bez_wag('MixUp', 'metoda-ml-mixup',
        'Warstwa augmentacji bez wag: w fit miesza każdy obraz porcji z innym obrazem tej porcji i tak samo ich etykiety (wejście: {"images", "labels"}).',
        wazne=['alpha'], czasem={'seed': _SEED}, rzadkie={'data_format': _DF},
        krotko={'alpha': 'kształt rozkładu Beta, z którego losuje się proporcję: 0.2 = zwykle słaba domieszka drugiego obrazu, 1.0 = każda proporcja równie częsta'}),
    'layers.CutMix': _bez_wag('CutMix', 'metoda-ml-cutmix',
        'Warstwa augmentacji bez wag: w fit wkleja prostokąt z innego obrazu porcji, a etykiety miesza w proporcji do pola łaty (wejście: {"images", "labels"}).',
        wazne=['factor'], czasem={'seed': _SEED}, rzadkie={'data_format': _DF},
        krotko={'factor': 'parametr rozkładu Beta, z którego losuje się pole łaty (domyślnie 1.0 = każde pole równie częste)'}),
}


def dodaj(MODELE, POZIOM2):
    for k, v in MODELE_L.items():
        assert k not in MODELE, k
        MODELE[k] = v
