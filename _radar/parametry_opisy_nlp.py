# -*- coding: utf-8 -*-
# Nowe treści, blok B (16.12.2026): parametry i atrybuty Hugging Face (transformers, datasets), GloVe (gensim.downloader) i fetch_20newsgroups.
# Hasła: metoda-ml-hf-pipeline, -hf-autotokenizer, -bert, -bert-mlm, -hf-dataset, -hf-trainer, -glove, -20newsgroups
# (spec: _dev/narzedzia/testy/nowe-tresci/blok_b_*.py). Wołane na końcu _radar/parametry_opisy.py — osobny plik, żeby nie mieszać się z równoległą pracą.

HF = ['model', 'args', 'train_dataset', 'eval_dataset', 'compute_metrics', 'metric_key_prefix', 'num_labels', 'local_files_only', 'use_fast',
      'grouped_entities', 'aggregation_strategy', 'top_k', 'truncation', 'max_length', 'return_tensors', 'output_attentions', 'output_hidden_states',
      'output_dir', 'num_train_epochs', 'per_device_train_batch_size', 'per_device_eval_batch_size', 'eval_strategy', 'save_strategy', 'logging_strategy',
      'logging_steps', 'warmup_steps', 'weight_decay', 'load_best_model_at_end', 'metric_for_best_model', 'report_to', 'batched', 'disable_tqdm']
HF_ATR = ['log_history', 'last_hidden_state', 'hidden_states / attentions', 'logits']


def dodaj(P, A, U, G):
    P['disable_tqdm'] = dict(co='transformers TrainingArguments(disable_tqdm=True): bez paska postępu — Trainer wypisuje log jako słowniki z liczbami (z paskiem liczby zamienia na tekst, np. \'0.5429\').',
        tabela=[['disable_tqdm=False (domyślnie)', 'pasek postępu; log: {\'loss\': \'0.5429\', …} — liczby jako tekst', 'praca w notatniku'],
                ['disable_tqdm=True', 'bez paska; log: {\'loss\': 0.5429…, …} — prawdziwe liczby', 'log w pliku, czytelny wydruk']],
        pulapka='Nie zmienia trainer.state.log_history — tam liczby są zawsze liczbami; zmienia się tylko to, co Trainer wypisuje na ekran.', podobne=['logging_strategy', 'report_to'])
    P['model'] = dict(co='Który model użyć. transformers: pipeline(…, model="nazwa") — model z Hugging Face, Trainer(model=…) — model do uczenia. Też: ultralytics YOLO("yolo11n.pt") / SAM — plik wag, RetinaFace.detect_faces(model=…) i RealESRGANer(model=…) — sieć zbudowana wcześniej.',
        tabela=[['pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")', 'ten konkretny model, zawsze ten sam wynik', 'zawsze podawać'],
                ['pipeline("ner", model="dslim/bert-base-NER")', 'model do nazw własnych', ''],
                ['Trainer(model=model, …)', 'Trainer uczy ten obiekt (wagi zmieniają się w miejscu)', 'fine-tuning'],
                ['YOLO("yolo11n.pt")', 'ultralytics: gotowe wagi (pobierane raz)', 'detekcja obiektów']],
        pulapka='Bez model= pipeline bierze domyślny model zadania i ostrzega — domyślny może się zmienić z nową wersją biblioteki i wyniki przestaną się zgadzać.',
        podobne=['args', 'local_files_only'])
    P['args'] = dict(co='transformers Trainer(…, args=TrainingArguments(…)): wszystkie ustawienia uczenia w jednym obiekcie — epoki, krok uczenia, porcje, kiedy oceniać i zapisywać. INNE znaczenie w scipy kstest(dane, "norm", args=(średnia, σ)): parametry rozkładu, z którym porównujesz dane.', tabela_tytul='Wartości parametru args — wpisujesz np. w Trainer(args=…)',
        tabela=[['args=TrainingArguments(output_dir="wyniki", num_train_epochs=3)', 'uczenie 3 epoki, pliki w folderze „wyniki”', 'start'],
                ['TrainingArguments(…, eval_strategy="epoch")', 'ocena na eval_dataset po każdej epoce', 'śledzenie wyniku']],
        pulapka='Bez args Trainer bierze ustawienia domyślne (3 epoki, folder „trainer_output”). Zmiana pola w args po utworzeniu Trainer nie zawsze działa — twórz nowy Trainer.',
        podobne=['num_train_epochs', 'eval_strategy', 'output_dir'])
    P['train_dataset'] = dict(co='transformers Trainer(…, train_dataset): dane do nauki — zwykle datasets.Dataset po tokenizacji (kolumny input_ids, attention_mask, label).',
        tabela=[['train_dataset=dane["train"]', 'Trainer uczy na tej części', 'zawsze'], ['train_dataset=Dataset.from_dict(…).map(tokenizuj)', 'własne teksty', '']],
        pulapka='Kolumna z klasą musi się nazywać label albo labels — inaczej model nie liczy straty i trainer.train() kończy się błędem.', podobne=['eval_dataset', 'compute_metrics'])
    P['eval_dataset'] = dict(co='transformers Trainer(…, eval_dataset): dane do oceny w trakcie uczenia (przy eval_strategy) i w trainer.evaluate().',
        tabela=[['eval_dataset=dane["test"]', 'po każdej epoce eval_loss i metryki z compute_metrics', 'śledzenie przeuczenia'], ['bez eval_dataset', 'tylko strata uczenia', 'szybki test']],
        pulapka='eval_strategy="epoch" bez eval_dataset kończy się błędem. Ostateczny test rób na danych, których Trainer nie widział ani w nauce, ani w ocenie.',
        podobne=['train_dataset', 'compute_metrics', 'eval_strategy'])
    P['compute_metrics'] = dict(co='transformers Trainer(…, compute_metrics=funkcja): Twoja funkcja liczenia wyniku — dostaje predictions i label_ids, oddaje słownik metryk.',
        tabela=[['def compute_metrics(w): return {"accuracy": (w.predictions.argmax(1) == w.label_ids).mean()}', 'eval_accuracy w log_history', 'klasyfikacja'],
                ['bez compute_metrics', 'tylko eval_loss', '']],
        pulapka='predictions to surowe logity, nie klasy — najpierw argmax po osi 1. Klucze dostają prefiks: "accuracy" → "eval_accuracy".', podobne=['metric_key_prefix', 'eval_dataset'])
    P['metric_key_prefix'] = dict(co='transformers trainer.predict / evaluate(…, metric_key_prefix): początek nazw metryk w wyniku (domyślnie "test" w predict, "eval" w evaluate).',
        tabela=[['trainer.predict(dane, metric_key_prefix="test")', 'metrics["test_accuracy"]', 'ostateczny test'], ['metric_key_prefix="eval"', 'metrics["eval_accuracy"]', 'jak w trakcie uczenia']],
        pulapka='Szukanie metrics["accuracy"] daje KeyError — nazwa ma zawsze prefiks.', podobne=['compute_metrics'])
    P['num_labels'] = dict(co='transformers AutoModelForSequenceClassification.from_pretrained(…, num_labels): ile wyjść (klas) ma nowa warstwa na końcu modelu.',
        tabela=[['num_labels=2', '2 klasy, strata entropii krzyżowej', 'tak / nie, sport / kuchnia'], ['num_labels=20', '20 klas', '20 Newsgroups'],
                ['num_labels=1', 'jedno wyjście = regresja (strata MSE)', 'przewidywanie liczby']],
        pulapka='num_labels=1 przy klasach 0/1 nie daje błędu: model robi regresję, strata spada, a argmax z jednej kolumny to zawsze 0 (w haśle Trainer accuracy 0.42).',
        podobne=['compute_metrics'])
    P['local_files_only'] = dict(co='transformers from_pretrained(…, local_files_only=True): czytaj model i tokenizer tylko z dysku (folder ~/.cache/huggingface albo własny folder), bez internetu.',
        tabela=[['local_files_only=False (domyślnie)', 'pobiera z Hugging Face, gdy nie ma na dysku', 'pierwsze uruchomienie'],
                ['local_files_only=True', 'tylko z dysku — bez sieci, bez sprawdzania nowszej wersji', 'praca offline, serwer bez internetu, własny zapisany model']],
        pulapka='Gdy modelu nie ma na dysku, local_files_only=True daje OSError zamiast pobrania. Ten sam parametr mają AutoTokenizer i wszystkie AutoModel….', podobne=['use_fast', 'model'])
    P['use_fast'] = dict(co='transformers AutoTokenizer.from_pretrained(…, use_fast): szybki tokenizer napisany w Rust (True, domyślnie) albo wolniejszy w Pythonie (False).',
        tabela=[['use_fast=True (domyślnie)', 'szybka wersja; ma offset_mapping i word_ids()', 'zawsze, gdy model ją ma'], ['use_fast=False', 'wersja w Pythonie', 'rzadkie stare modele']],
        pulapka='Wolny tokenizer nie ma word_ids() ani return_offsets_mapping — kod do nazw własnych (NER) przestaje działać.', podobne=['local_files_only', 'truncation'])
    P['grouped_entities'] = dict(co='transformers pipeline("ner", grouped_entities=True): STARA nazwa — sklej kawałki słów w całe nazwy własne. Dziś: aggregation_strategy="simple".',
        tabela=[['grouped_entities=True', 'to samo co aggregation_strategy="simple"', 'starsze wersje transformers']],
        pulapka='W nowych wersjach transformers ta nazwa jest przestarzała albo usunięta — używaj aggregation_strategy.', podobne=['aggregation_strategy'])
    P['aggregation_strategy'] = dict(co='transformers pipeline("ner", aggregation_strategy): czy i jak sklejać kawałki słów w całe nazwy własne (osoba, firma, miejsce).',
        tabela=[['aggregation_strategy="none" (domyślnie)', 'każdy kawałek osobno, klucz "entity" (B-PER, I-PER)', 'analiza tokenów'],
                ['aggregation_strategy="simple"', 'całe nazwy: „Robert Lewandowski” PER, klucz "entity_group"', 'zwykle'],
                ['aggregation_strategy="first" / "max" / "average"', 'jak wybrać etykietę słowa z jego kawałków', 'dokładniejsze sklejanie']],
        pulapka='Klucz wyniku zależy od ustawienia: przy "none" jest "entity", przy reszcie "entity_group" — zły klucz daje KeyError.', podobne=['grouped_entities', 'model'])
    P['top_k'] = dict(co='transformers pipeline("fill-mask", top_k=…) — ile propozycji zakrytego słowa oddać (domyślnie 5); w PyTorch to samo robi torch.topk(szanse, k=…).',
        tabela=[['top_k=5 (domyślnie)', '5 słów z szansami', 'widać, czy model się waha'], ['top_k=1', 'tylko najlepsze słowo', 'gdy liczy się jedna odpowiedź']],
        pulapka='Jedna propozycja ukrywa niepewność: „sandwich” z szansą 0.20 wygląda tak samo pewnie jak „capital” z 0.997.', podobne=['k'])
    P['truncation'] = dict(co='transformers tokenizer(…, truncation=True): utnij tekst dłuższy niż max_length (albo limit modelu, BERT: 512 tokenów).',
        tabela=[['truncation=True', 'za długi tekst ucięty do max_length', 'zawsze przy uczeniu'], ['truncation=False (domyślnie)', 'za długi tekst zostaje — model zgłosi błąd', '']],
        pulapka='Ucina bez ostrzeżenia: przy max_length=5 z „Tokenizers split unbelievable words.” zostaje [CLS] token ##izer ##s [SEP].', podobne=['max_length', 'padding'])
    P['max_length'] = dict(co='transformers tokenizer(…, max_length): najwięcej tokenów na tekst — razem z [CLS] i [SEP]; działa z truncation=True i padding="max_length".',
        tabela=[['max_length=128', 'krótkie teksty, szybkie uczenie', 'opinie, tweety'], ['max_length=512', 'limit BERT', 'długie teksty'],
                ['padding="max_length", max_length=12', 'każdy tekst dokładnie 12 tokenów', 'stała długość porcji']],
        pulapka='To tokeny, nie słowa — rzadkie słowa rozpadają się na kilka kawałków, więc tekst „mieści się” w mniejszej liczbie słów, niż się wydaje.', podobne=['truncation', 'padding', 'maxlen'])
    P['return_tensors'] = dict(co='transformers tokenizer(…, return_tensors): w jakiej postaci oddać numery — "pt" (PyTorch), "tf" (TensorFlow), "np" (NumPy); bez — listy Pythona.',
        tabela=[['return_tensors="pt"', 'tensory PyTorch — od razu do model(**kod)', 'model PyTorch'], ['bez return_tensors', 'listy', 'datasets.map, podgląd']],
        pulapka='Tensor wymaga równych długości — kilka tekstów różnej długości bez padding=True daje ValueError.', podobne=['padding', 'truncation'])
    P['output_attentions'] = dict(co='transformers AutoModel.from_pretrained(…, output_attentions=True): model oddaje też wagi uwagi każdej warstwy (wynik.attentions).',
        tabela=[['output_attentions=True', 'krotka 12 tensorów (zdania, głowy, tokeny, tokeny)', 'na co patrzy słowo, interpretacja'], ['False (domyślnie)', 'bez wag uwagi', 'zwykle']],
        pulapka='Wagi uwagi zajmują dużo pamięci przy długich tekstach. Duża waga nie zawsze znaczy „ważne słowo” — dużo uwagi idzie do [CLS], [SEP] i kropki.', podobne=['output_hidden_states'])
    P['output_hidden_states'] = dict(co='transformers AutoModel.from_pretrained(…, output_hidden_states=True): model oddaje wektory tokenów po każdej warstwie (wynik.hidden_states).',
        tabela=[['output_hidden_states=True', 'hidden_states: wejście + 12 warstw (13 tensorów)', 'porównanie warstw, cechy z kilku warstw'], ['False (domyślnie)', 'tylko last_hidden_state', 'zwykle']],
        pulapka='hidden_states[0] to wektory sprzed warstw uwagi — bez kontekstu (w haśle BERT dwa różne „bank” mają tam podobieństwo 0.97).', podobne=['output_attentions'])
    P['output_dir'] = dict(co='transformers TrainingArguments(output_dir=…): folder na punkty kontrolne (checkpoint) i pliki uczenia.',
        tabela=[['output_dir="wyniki"', 'checkpointy w ./wyniki/checkpoint-…', 'zawsze podać']],
        pulapka='Każdy zapis checkpointu to pełna kopia modelu (DistilBERT ok. 250 MB) — przy save_strategy="epoch" folder szybko rośnie; save_total_limit=2 trzyma tylko 2 ostatnie.', podobne=['save_strategy'])
    P['num_train_epochs'] = dict(co='transformers TrainingArguments(num_train_epochs=…): ile razy przejść przez wszystkie dane uczące (domyślnie 3).',
        tabela=[['num_train_epochs=1', 'nowa warstwa ledwie się uczy (w haśle Trainer 0.83)', 'szybki test kodu'], ['num_train_epochs=2–4', 'typowo przy douczaniu BERT', 'zwykle']],
        pulapka='Więcej epok na małym zbiorze szybko przeucza — patrz eval_loss w log_history albo load_best_model_at_end=True.', podobne=['epochs', 'learning_rate'])
    P['per_device_train_batch_size'] = dict(co='transformers TrainingArguments(per_device_train_batch_size=…): ile tekstów w porcji uczenia na jedno urządzenie (GPU / CPU; domyślnie 8).',
        tabela=[['8 (domyślnie)', 'mała porcja — mało pamięci', 'CPU, małe GPU'], ['16–32', 'szybciej, więcej pamięci', 'GPU']],
        pulapka='Za duża porcja na GPU kończy się „CUDA out of memory” — zmniejsz porcję albo max_length.', podobne=['per_device_eval_batch_size', 'batch_size'])
    P['per_device_eval_batch_size'] = dict(co='transformers TrainingArguments(per_device_eval_batch_size=…): porcja przy ocenie i predict (domyślnie 8).',
        tabela=[['per_device_eval_batch_size=32', 'ocena szybsza — bez gradientów mieści się więcej', 'zwykle większa niż porcja uczenia']],
        pulapka='Nie wpływa na wynik, tylko na czas i pamięć.', podobne=['per_device_train_batch_size'])
    P['eval_strategy'] = dict(co='transformers TrainingArguments(eval_strategy=…): kiedy liczyć wynik na eval_dataset — "no" (domyślnie), "epoch", "steps". Dawniej evaluation_strategy.',
        tabela=[['eval_strategy="epoch"', 'ocena po każdej epoce', 'zwykle'], ['eval_strategy="steps", eval_steps=50', 'co 50 kroków', 'długie uczenie']],
        pulapka='Starsze wersje znają tylko evaluation_strategy, nowsze tylko eval_strategy — kod z internetu potrafi się wysypać na nieznanym parametrze.', podobne=['save_strategy', 'logging_strategy'])
    P['save_strategy'] = dict(co='transformers TrainingArguments(save_strategy=…): kiedy zapisywać checkpoint — "steps" (domyślnie co 500 kroków), "epoch", "no".',
        tabela=[['save_strategy="no"', 'bez zapisów w trakcie', 'próby, mało miejsca'], ['save_strategy="epoch"', 'zapis po każdej epoce', 'z load_best_model_at_end']],
        pulapka='load_best_model_at_end=True wymaga, żeby save_strategy było takie samo jak eval_strategy.', podobne=['eval_strategy', 'output_dir', 'load_best_model_at_end'])
    P['logging_strategy'] = dict(co='transformers TrainingArguments(logging_strategy=…): kiedy zapisywać stratę do log_history — "steps" (domyślnie), "epoch", "no".',
        tabela=[['logging_strategy="epoch"', 'jeden wpis straty na epokę', 'mały zbiór'], ['logging_strategy="steps", logging_steps=50', 'wpis co 50 kroków', 'długie uczenie']],
        pulapka='Przy małym zbiorze domyślne logging_steps=500 nigdy nie nadchodzi — log_history nie ma straty uczenia.', podobne=['logging_steps', 'eval_strategy'])
    P['logging_steps'] = dict(co='transformers TrainingArguments(logging_steps=…): co ile kroków zapisać stratę (przy logging_strategy="steps"; domyślnie 500).',
        tabela=[['logging_steps=10', 'gęsty wykres straty', 'małe zbiory'], ['logging_steps=500 (domyślnie)', 'rzadkie wpisy', 'duże zbiory']],
        pulapka='Krok = jedna porcja, nie jeden tekst: 36 tekstów po 8 to tylko 5 kroków na epokę.', podobne=['logging_strategy'])
    P['warmup_steps'] = dict(co='transformers TrainingArguments(warmup_steps=…): przez tyle pierwszych kroków krok uczenia rośnie od 0 do learning_rate (rozgrzewka).',
        tabela=[['warmup_steps=0 (domyślnie)', 'pełny krok od początku', ''], ['warmup_steps=100 albo warmup_ratio=0.1', 'łagodny start — nowa warstwa nie psuje wag BERT', 'douczanie dużych modeli']],
        pulapka='warmup_steps większe niż wszystkich kroków uczenia = model nigdy nie dochodzi do pełnego kroku.', podobne=['learning_rate', 'weight_decay'])
    P['weight_decay'] = dict(co='transformers TrainingArguments(weight_decay=…): kara za duże wagi (jak L2) w optymalizatorze AdamW (domyślnie 0).',
        tabela=[['weight_decay=0.01', 'typowa wartość przy douczaniu BERT', 'zwykle'], ['weight_decay=0 (domyślnie)', 'bez kary', '']],
        pulapka='Za duża wartość (np. 0.5) ściąga wagi do zera i model zapomina, co umiał.', podobne=['warmup_steps', 'learning_rate'])
    P['load_best_model_at_end'] = dict(co='transformers TrainingArguments(load_best_model_at_end=True): po uczeniu wróć do checkpointu z najlepszym wynikiem na eval_dataset.',
        tabela=[['load_best_model_at_end=True, metric_for_best_model="accuracy"', 'na koniec model z najlepszej epoki', 'dłuższe uczenie, ryzyko przeuczenia']],
        pulapka='Wymaga zapisów: save_strategy musi być takie samo jak eval_strategy (np. oba "epoch"), inaczej ValueError.', podobne=['metric_for_best_model', 'save_strategy'])
    P['metric_for_best_model'] = dict(co='transformers TrainingArguments(metric_for_best_model=…): która metryka decyduje o „najlepszym” checkpoincie (domyślnie eval_loss).',
        tabela=[['metric_for_best_model="accuracy"', 'najlepsza = najwyższe accuracy', 'klasyfikacja'], ['domyślnie "loss"', 'najlepsza = najniższa strata', '']],
        pulapka='Metryka musi być w słowniku z compute_metrics; przy stracie trzeba greater_is_better=False (ustawia się samo dla "loss").', podobne=['load_best_model_at_end', 'compute_metrics'])
    P['report_to'] = dict(co='transformers TrainingArguments(report_to=…): gdzie wysyłać logi uczenia — "none", "tensorboard", "wandb", "mlflow"…',
        tabela=[['report_to="none"', 'nigdzie — tylko log_history', 'nauka, małe próby'], ['report_to="tensorboard"', 'wykresy w TensorBoard', 'śledzenie eksperymentów']],
        pulapka='W starszych wersjach domyślnie „wszystko zainstalowane” — z wandb w środowisku Trainer prosił o logowanie do konta.', podobne=['logging_strategy'])
    P['batched'] = dict(co='datasets Dataset.map(funkcja, batched=True): funkcja dostaje porcję wierszy naraz (słownik list, domyślnie 1000), a nie jeden wiersz.', tabela_tytul='Wartości parametru batched — wpisujesz np. w Dataset.map(f, batched=…)',
        tabela=[['map(tokenizuj, batched=True)', 'tokenizer na porcji — wielokrotnie szybciej', 'zawsze przy tokenizacji'], ['batched=False (domyślnie)', 'wiersz po wierszu', 'proste zmiany jednego wiersza']],
        pulapka='Przy batched=True funkcja dostaje LISTY — kod pisany pod jeden tekst (np. len(wiersz["text"])) liczy wtedy długość listy.', podobne=['batch_size'])
    P['remove'] = dict(co='sklearn fetch_20newsgroups(…, remove): które części wiadomości wyciąć — ("headers", "footers", "quotes"); domyślnie nic.',
        tabela=[['remove=("headers", "footers", "quotes")', 'sam tekst wiadomości (w haśle accuracy 0.908)', 'uczciwa ocena modelu'],
                ['remove=() (domyślnie)', 'z nagłówkiem: nadawca, Subject, serwer (accuracy 0.985)', 'nie do oceny modelu']],
        pulapka='Bez remove model uczy się nagłówków i adresów nadawców zamiast tematu — wynik jest zawyżony.', podobne=['subset', 'categories'])
    for n, co, w in (('subset', ' sklearn fetch_20newsgroups(subset=…): "train", "test" albo "all" — gotowy podział wiadomości według daty.',
                      ['fetch_20newsgroups(subset="test")', 'fetch_20newsgroups: wiadomości do testu (późniejsze)', 'ocena modelu']),
                     ('categories', ' sklearn fetch_20newsgroups(categories=[…]): tylko wybrane grupy tematyczne (None = wszystkie 20).',
                      ['fetch_20newsgroups(categories=["rec.autos", "sci.space"])', 'fetch_20newsgroups: 2 tematy', 'mniejsze, szybsze zadanie']),
                     ('name', ' gensim.downloader.load(name): nazwa gotowego zbioru wektorów, np. "glove-wiki-gigaword-50".',
                      ['api.load("glove-wiki-gigaword-100")', 'gensim: GloVe, 400 000 słów po 100 liczb', 'gotowe wektory słów']),
                     ('padding', ' W transformers tokenizer(…, padding=True) — dopełnij teksty tokenem [PAD] do najdłuższego w porcji ("max_length" — do max_length).',
                      ['tokenizer(zdania, padding=True)', 'transformers: równe długości, attention_mask 0 przy [PAD]', 'kilka tekstów naraz']),
                     ('learning_rate', ' W transformers TrainingArguments(learning_rate=…) domyślnie 5e-5; przy douczaniu BERT zwykle 2e-5–5e-5.',
                      ['TrainingArguments(learning_rate=0.01)', 'transformers: za duży krok — BERT zapomina (accuracy 0.42)', 'nie']),
                     ('seed', ' transformers TrainingArguments(seed=…) — ziarno losowania wag nowej warstwy i kolejności porcji.',
                      ['TrainingArguments(seed=42)', 'transformers: powtarzalne uczenie', '']),
                     ('columns', ' datasets Dataset.set_format(…, columns=[…]) — które kolumny oddawać (reszta ukryta, nie usunięta).',
                      ['dane.set_format("torch", columns=["input_ids", "attention_mask", "label"])', 'datasets: tylko kolumny dla modelu, jako tensory', 'przed własną pętlą PyTorch']),
                     ('test_size', ' datasets Dataset.train_test_split(test_size=…) — to samo dla tabeli datasets (oddaje DatasetDict z "train" i "test").',
                      ['dane.train_test_split(test_size=0.25, seed=0)', 'datasets: 25% wierszy do testu', ''])):
        P[n]['co'] = P[n]['co'].rstrip() + co
        P[n]['tabela'] = list(P[n]['tabela']) + [w]
    U.update({'disable_tqdm': 'TrainingArguments(output_dir="wyniki", disable_tqdm=True)'})
    U.update({'model': 'pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")', 'args': 'Trainer(model=model, args=TrainingArguments(output_dir="wyniki"))',
              'train_dataset': 'Trainer(model=model, args=args, train_dataset=dane["train"])', 'eval_dataset': 'Trainer(…, eval_dataset=dane["test"])',
              'compute_metrics': 'Trainer(…, compute_metrics=compute_metrics)', 'metric_key_prefix': 'trainer.predict(dane["test"], metric_key_prefix="test")',
              'num_labels': 'AutoModelForSequenceClassification.from_pretrained("distilbert-base-uncased", num_labels=2)',
              'local_files_only': 'AutoTokenizer.from_pretrained("bert-base-uncased", local_files_only=True)', 'use_fast': 'AutoTokenizer.from_pretrained("bert-base-uncased", use_fast=True)',
              'grouped_entities': 'pipeline("ner", grouped_entities=True)', 'aggregation_strategy': 'pipeline("ner", model="dslim/bert-base-NER", aggregation_strategy="simple")',
              'top_k': 'pipeline("fill-mask", model="bert-base-uncased", top_k=5)', 'truncation': 'tokenizer(zdania, truncation=True, max_length=128)',
              'max_length': 'tokenizer(zdania, padding="max_length", truncation=True, max_length=12)', 'return_tensors': 'tokenizer(zdanie, return_tensors="pt")',
              'output_attentions': 'AutoModel.from_pretrained("bert-base-uncased", output_attentions=True)', 'output_hidden_states': 'AutoModel.from_pretrained("bert-base-uncased", output_hidden_states=True)',
              'output_dir': 'TrainingArguments(output_dir="wyniki")', 'num_train_epochs': 'TrainingArguments(output_dir="wyniki", num_train_epochs=3)',
              'per_device_train_batch_size': 'TrainingArguments(output_dir="wyniki", per_device_train_batch_size=8)', 'per_device_eval_batch_size': 'TrainingArguments(output_dir="wyniki", per_device_eval_batch_size=32)',
              'eval_strategy': 'TrainingArguments(output_dir="wyniki", eval_strategy="epoch")', 'save_strategy': 'TrainingArguments(output_dir="wyniki", save_strategy="epoch")',
              'logging_strategy': 'TrainingArguments(output_dir="wyniki", logging_strategy="epoch")', 'logging_steps': 'TrainingArguments(output_dir="wyniki", logging_steps=10)',
              'warmup_steps': 'TrainingArguments(output_dir="wyniki", warmup_steps=100)', 'weight_decay': 'TrainingArguments(output_dir="wyniki", weight_decay=0.01)',
              'load_best_model_at_end': 'TrainingArguments(output_dir="wyniki", eval_strategy="epoch", save_strategy="epoch", load_best_model_at_end=True)',
              'metric_for_best_model': 'TrainingArguments(…, load_best_model_at_end=True, metric_for_best_model="accuracy")', 'report_to': 'TrainingArguments(output_dir="wyniki", report_to="none")',
              'batched': 'dane.map(tokenizuj, batched=True)', 'remove': 'fetch_20newsgroups(subset="train", remove=("headers", "footers", "quotes"))'})
    A['log_history'] = dict(co='transformers trainer.state.log_history: lista słowników z historią uczenia — strata, krok uczenia, eval_loss i metryki z compute_metrics, numer epoki.',
        kiedy='po trainer.train()', ma='transformers Trainer (trainer.state)',
        pulapka='Wpisy uczenia i oceny są osobno: wpis z "loss" nie ma "eval_accuracy" — filtruj: [w for w in log_history if "eval_accuracy" in w].')
    A['last_hidden_state'] = dict(co='transformers: wynik modelu (AutoModel) — wektory każdego tokenu po ostatniej warstwie, kształt (zdania, tokeny, 768 w BERT).',
        kiedy='po model(**kod)', ma='AutoModel, BertModel, DistilBertModel…',
        pulapka='To wektory tokenów, nie zdania: wektor zdania = średnia z maską attention_mask albo token [CLS] (last_hidden_state[:, 0]).')
    A['hidden_states / attentions'] = dict(co='transformers: wektory po każdej warstwie (hidden_states) i wagi uwagi każdej warstwy (attentions) — tylko przy output_hidden_states / output_attentions=True.',
        kiedy='po model(**kod)', ma='AutoModel i modele z rodziny AutoModelFor…', pulapka='Bez włączenia w from_pretrained (albo w wywołaniu modelu) są None.')
    A['logits'] = dict(co='transformers: surowe oceny modelu przed softmax — w klasyfikacji (teksty, klasy), w MaskedLM (teksty, tokeny, słownik).',
        kiedy='po model(**kod)', ma='AutoModelForSequenceClassification, AutoModelForMaskedLM, AutoModelForTokenClassification…',
        pulapka='To nie szanse: softmax(dim=-1) zamienia je na prawdopodobieństwa, argmax daje klasę.')
    G.update({n: 'sp-g-sieci' for n in HF})
    G['remove'] = 'sp-g-ml'
