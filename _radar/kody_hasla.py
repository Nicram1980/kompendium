# „Jeden kod” krok 4 (19.11.2026): hasła z panelem straciły osobny górny kod (`przyklad`) — ten sam kod daje panel,
# a „coś innego” stoi w `inne_kody`. Skrypty Słownika parametrów (spis / słownik / kontrola) szukają linijek „Jak użyć”
# w `przyklad` — ta funkcja oddaje im (tylko w pamięci) kod hasła: przyklad → dawny przyklad z jeden_kod_stare_przyklady.json
# (powtórka kodu panelu, z prawdziwymi wartościami zamiast zmiennych panelu) → kody z `inne_kody`.
import os, json
_P = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'jeden_kod_stare_przyklady.json')
_STARE = json.load(open(_P, encoding='utf-8')) if os.path.exists(_P) else {}
# 20.11 „jeden kod — bloki Keras/PyTorch”: ciemne bloki z opisu / sensu przeszły do inne_kody (lokalny: true);
# skrypty Słownika czytają (tylko w pamięci) dawny opis / sens z kopią bloków — wynik Słownika bez zmian
_PB = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'jeden_kod_stare_bloki.json')
_PROBKA = {'metoda-ml-faster-rcnn'}   # próbka z 19.11 — w Słowniku już liczona po nowemu
_BLOKI = json.load(open(_PB, encoding='utf-8')) if os.path.exists(_PB) else {}


def uzupelnij(lista):
    for c in lista:
        if not isinstance(c, dict) or c.get('type') != 'metoda': continue
        kody = [c.get('przyklad') or (_STARE.get(c.get('id')) or {}).get('przyklad') or '']
        # 20.11: bloki przeniesione „całością” (lokalny: true) wracają niżej do dawnego opisu / sensu, nie do przykładu;
        # próbka Faster R-CNN (19.11) zostaje jak była — jej kod liczy się jako przykład
        przywr = any(isinstance((_BLOKI.get(c.get('id')) or {}).get(p), str) and 'kod-statyczny' in _BLOKI[c['id']][p] for p in ('opis', 'sens')) \
                 and c.get('id') not in _PROBKA
        kody += [k.get('kod') or '' for k in c.get('inne_kody') or [] if not (przywr and k.get('lokalny')) and (k.get('kod') or '') not in kody]
        t = '\n\n'.join(k for k in kody if k.strip())
        if t: c['przyklad'] = t
        for pole in ('opis', 'sens'):
            stary = (_BLOKI.get(c.get('id')) or {}).get(pole)
            if przywr and isinstance(stary, str) and 'kod-statyczny' in stary: c[pole] = stary
    return lista
