# -*- coding: utf-8 -*-
# Lista do wydania pkt 5 (20.12.2026): parametry stable-baselines3 (PPO, DQN, model.learn) do Słownika parametrów — tabele hasła metoda-ml-rl-sb3
# (_radar/modele_widok_rl.py). Wołane na końcu _radar/parametry_opisy.py.
# Liczby: data/gotowe/metoda-ml-rl-sb3.js (CartPole-v1, SB3 2.9.2, seed=0, test = evaluate_policy 10 epizodów) i sprawdzenia SB3 2.9.2 (20.12):
#   PPO(n_steps=100, batch_size=64) → ostrzeżenie o porcji 36; PPO.learn(1000) → num_timesteps 2048; DQN(learning_starts=20_000).learn(10_000) → test 9.8;
#   DQN(buffer_size=1_000_000) na CartPole → tablica stanów 16 MB.

RL = ['total_timesteps', 'progress_bar', 'n_steps', 'ent_coef', 'clip_range', 'buffer_size', 'learning_starts', 'target_update_interval',
      'exploration_fraction', 'exploration_final_eps', 'train_freq']


def dodaj(P, A, U, G):
    P['total_timesteps'] = dict(co='stable-baselines3 model.learn(total_timesteps=…): ile kroków w środowisku trwa uczenie — jeden krok = jeden ruch agenta, nie jeden epizod.',
        tabela=[['total_timesteps=10_000', 'krótko: PPO na CartPole 448.7 z 500, DQN 9.2 (nic nie umie)', 'szybki test kodu'],
                ['total_timesteps=50_000', 'PPO 500.0 (pełny wynik), DQN 207.4', 'start dla CartPole'],
                ['total_timesteps=100_000', 'DQN 220.0 — DQN potrzebuje dużo więcej kroków niż PPO', 'DQN, trudniejsze środowiska'],
                ['total_timesteps=1_000_000+', 'gry Atari, roboty (MuJoCo)', 'duże zadania, karta graficzna']],
        pulapka='PPO zbiera kroki paczkami po n_steps — learn(1000) robi w haśle 2048 kroków (num_timesteps), bo pierwsza paczka zawsze jest pełna.',
        podobne=['n_steps', 'learning_starts', 'epochs'])
    P['progress_bar'] = dict(co='stable-baselines3 model.learn(…, progress_bar=True): pasek postępu uczenia (kroki, czas do końca).',
        tabela=[['progress_bar=False (domyślnie)', 'bez paska', 'skrypty, logi'], ['progress_bar=True', 'pasek z liczbą kroków i czasem', 'notatnik, długie uczenie']],
        pulapka='Pasek wymaga bibliotek tqdm i rich (pip install "stable-baselines3[extra]") — bez nich ImportError.', podobne=['verbose', 'total_timesteps'])
    P['n_steps'] = dict(co='stable-baselines3 PPO / A2C: ile kroków agent zbiera w każdym środowisku przed jedną poprawką wag (paczka doświadczeń). W DQN ta sama nazwa znaczy co innego: nagroda liczona z n kolejnych kroków.',
        tabela=[['PPO: n_steps=2048 (domyślnie)', 'paczka 2048 kroków, potem n_epochs przejść porcjami batch_size', 'start'],
                ['PPO: n_steps=128–512', 'częstsze, ale bardziej „hałaśliwe” poprawki', 'kilka środowisk naraz (n_envs)'],
                ['A2C: n_steps=5 (domyślnie)', 'poprawka co 5 kroków', ''],
                ['DQN: n_steps=1 (domyślnie)', 'zwykły DQN: nagroda + wartość następnego stanu', '']],
        pulapka='n_steps × n_envs powinno się dzielić przez batch_size — przy n_steps=100 i batch_size=64 SB3 ostrzega, że co paczkę zostaje ucięta porcja 36 kroków.',
        podobne=['batch_size', 'n_epochs', 'total_timesteps'])
    P['ent_coef'] = dict(co='stable-baselines3 PPO / A2C / SAC: premia za niepewność polityki (entropię) — zachęca agenta do próbowania różnych ruchów.',
        tabela=[['ent_coef=0.0 (domyślnie w PPO)', 'bez premii — polityka może szybko „zastygnąć” na jednym ruchu', 'proste środowiska (CartPole)'],
                ['ent_coef=0.01', 'lekka zachęta do próbowania', 'gdy agent utknął na słabej strategii'],
                ['SAC: ent_coef="auto" (domyślnie)', 'premia dobierana sama w trakcie', 'ruchy ciągłe']],
        pulapka='Za duża premia — agent woli losować, niż wygrywać. To odpowiednik epsilon w DQN, ale działa przez stratę, nie przez losowe ruchy.',
        podobne=['clip_range', 'exploration_fraction', 'epsilon'])
    P['clip_range'] = dict(co='stable-baselines3 PPO: o ile najwyżej może się zmienić polityka w jednej poprawce — „hamulec”, od którego PPO ma nazwę (Proximal = bliska).',
        tabela=[['clip_range=0.2 (domyślnie)', 'szansa ruchu może urosnąć / zmaleć najwyżej o ok. 20% na poprawkę', 'start'],
                ['clip_range=0.1', 'ostrożniej, wolniej', 'niestabilne uczenie'],
                ['clip_range=funkcja postępu', 'np. lambda p: 0.2 * p — hamulec mocniejszy pod koniec', 'długie uczenie']],
        pulapka='clip_range przyjmuje też funkcję: argument p maleje od 1 (start) do 0 (koniec uczenia) — tak samo działa learning_rate w SB3.',
        podobne=['ent_coef', 'n_epochs', 'learning_rate'])
    P['buffer_size'] = dict(co='stable-baselines3 DQN / SAC / TD3: ile ostatnich kroków (stan, ruch, nagroda, następny stan) pamięta bufor powtórek.',
        tabela=[['buffer_size=1_000_000 (domyślnie)', 'pamięć na milion kroków — na CartPole tablica stanów to 16 MB', 'gry Atari, długie uczenie'],
                ['buffer_size=50_000–100_000', 'wystarcza na CartPole i proste gry', 'mało pamięci'],
                ['buffer_size bardzo mały (64)', 'sieć uczy się tylko na ostatnich krokach — zapomina', 'pułapka']],
        pulapka='W haśle DQN w PyTorch (deque maxlen=64 zamiast 10 000) wynik doszedł do 227 i spadł do 16.1 — zbyt mała pamięć powtórek psuje uczenie.',
        podobne=['learning_starts', 'batch_size', 'maxlen'])
    P['learning_starts'] = dict(co='stable-baselines3 DQN / SAC / TD3: ile kroków agent tylko zbiera (losowo) do bufora, zanim zrobi pierwszą poprawkę wag.',
        tabela=[['learning_starts=100 (domyślnie)', 'uczenie rusza prawie od razu', 'start'],
                ['learning_starts=1000–10_000', 'najpierw bardziej różnorodna pamięć', 'gry, w których start jest długi'],
                ['learning_starts ≥ total_timesteps', 'ani jednej poprawki — model zostaje losowy', 'pułapka']],
        pulapka='DQN(learning_starts=20_000).learn(10_000) na CartPole — w teście 9.8, czyli tyle co losowe ruchy: uczenie w ogóle się nie zaczęło.',
        podobne=['buffer_size', 'total_timesteps', 'train_freq'])
    P['target_update_interval'] = dict(co='stable-baselines3 DQN: co ile kroków sieć docelowa (target network) dostaje kopię wag sieci Q. Sieć docelowa liczy „cel” w stracie.',
        tabela=[['target_update_interval=10_000 (domyślnie)', 'kopia co 10 000 kroków — dobrane pod Atari', 'długie uczenie'],
                ['target_update_interval=10', 'kopia co 10 kroków (rl-zoo dla CartPole)', 'krótkie uczenie, proste gry'],
                ['target_update_interval=1', 'cel goni sam siebie — uczenie niestabilne', 'pułapka']],
        pulapka='Przy learn(10_000) z domyślnym 10 000 kopia nie zdąży się zrobić — przez całe uczenie cel liczy początkowa, losowa sieć; w haśle test 9.2 na 500.',
        podobne=['tau', 'learning_starts', 'train_freq'])
    P['exploration_fraction'] = dict(co='stable-baselines3 DQN: przez jaką część uczenia szansa losowego ruchu (epsilon) maleje od exploration_initial_eps do exploration_final_eps.',
        tabela=[['exploration_fraction=0.1 (domyślnie)', 'losowe ruchy maleją przez pierwsze 10% kroków', 'start'],
                ['exploration_fraction=0.3–0.5', 'dłużej próbuje, później korzysta z wiedzy', 'gdy agent za wcześnie utyka'],
                ['exploration_fraction=1.0', 'epsilon maleje przez całe uczenie', 'krótkie uczenie, dużo do odkrycia']],
        pulapka='Liczy się od total_timesteps: ta sama 0.1 przy learn(10_000) to tylko 1000 kroków próbowania.',
        podobne=['exploration_final_eps', 'epsilon', 'total_timesteps'])
    P['exploration_final_eps'] = dict(co='stable-baselines3 DQN: szansa losowego ruchu (epsilon) po zakończeniu spadku — zostaje do końca uczenia.',
        tabela=[['exploration_final_eps=0.05 (domyślnie)', 'co 20. ruch losowy', 'start'],
                ['exploration_final_eps=0.01', 'prawie zawsze najlepszy znany ruch', 'długie uczenie'],
                ['exploration_final_eps=0', 'bez losowania — agent może utknąć na pierwszej znalezionej drodze', 'pułapka']],
        pulapka='Epsilon działa tylko w czasie uczenia — evaluate_policy i predict(deterministic=True) wybierają zawsze najlepszy ruch.',
        podobne=['exploration_fraction', 'epsilon'])
    P['train_freq'] = dict(co='stable-baselines3 DQN / SAC / TD3: co ile kroków w środowisku jedna poprawka wag (liczba albo krotka (n, "episode")).',
        tabela=[['train_freq=4 (domyślnie w DQN)', 'poprawka co 4 kroki', 'start'], ['train_freq=1 (domyślnie w SAC / TD3)', 'poprawka po każdym kroku', 'wolniej, dokładniej'],
                ['train_freq=(1, "episode")', 'poprawka po każdym epizodzie', '']],
        pulapka='Ile poprawek naraz — ustala gradient_steps (domyślnie 1). train_freq=4 z gradient_steps=4 to tyle poprawek co train_freq=1, ale rzadziej zbierane.',
        podobne=['gradient_steps', 'learning_starts', 'target_update_interval'])
    U.update({'total_timesteps': 'model.learn(total_timesteps=50_000)', 'progress_bar': 'model.learn(total_timesteps=50_000, progress_bar=True)',
              'n_steps': 'PPO("MlpPolicy", srodowisko, n_steps=2048, batch_size=64)', 'ent_coef': 'PPO("MlpPolicy", srodowisko, ent_coef=0.01)',
              'clip_range': 'PPO("MlpPolicy", srodowisko, clip_range=0.2)', 'buffer_size': 'DQN("MlpPolicy", srodowisko, buffer_size=100_000)',
              'learning_starts': 'DQN("MlpPolicy", srodowisko, learning_starts=1000)', 'target_update_interval': 'DQN("MlpPolicy", srodowisko, target_update_interval=10)',
              'exploration_fraction': 'DQN("MlpPolicy", srodowisko, exploration_fraction=0.3)', 'exploration_final_eps': 'DQN("MlpPolicy", srodowisko, exploration_final_eps=0.01)',
              'train_freq': 'DQN("MlpPolicy", srodowisko, train_freq=4)'})
    # learning_rate / gamma — wiersze RL w istniejących tabelach (liczby z hasła: PPO 50_000 kroków, DQN 50_000)
    P['learning_rate']['tabela'].append(['stable-baselines3: PPO 0.0003, DQN 0.0001 (domyślnie)',
                                         'krok sieci agenta; w haśle 0.003 → PPO 500.0, DQN 75.3 (przy 0.0003: 207.4)', 'RL: DQN czuły na krok, PPO mniej'])
    P['gamma']['tabela'].append(['stable-baselines3 PPO / DQN: gamma=0.99 (domyślnie) / 0.9', 'PPO po 50 000 krokach: 500.0 → 191.4', 'krótki horyzont = kij przewraca się po kilkudziesięciu krokach'])
    for n in RL:
        G.setdefault(n, 'sp-g-ml')
