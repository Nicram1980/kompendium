# -*- coding: utf-8 -*-
# Lista do wydania, pkt 5 (20.12.2026): tabele „Parametry i atrybuty” hasła stable-baselines3 (metoda-ml-rl-sb3) — PPO, DQN i model.learn.
# Wołane na końcu _radar/modele_widok_dane.py. Wpisy Słownika parametrów: _radar/parametry_opisy.py („20.12 RL: stable-baselines3”).
# Liczby w opisach: data/gotowe/metoda-ml-rl-sb3.js (prawdziwe uruchomienia SB3 2.9.2, CartPole-v1).

_DANE = {'policy': 'rodzaj sieci: "MlpPolicy" = zwykła sieć (MLP) na liczbach stanu; "CnnPolicy" = obrazy (gry Atari)',
         'env': 'środowisko Gymnasium (gym.make("CartPole-v1"), najlepiej w Monitor) albo sama nazwa "CartPole-v1"'}

_WSP_RZADKIE = {'stats_window_size': 'z ilu ostatnich epizodów liczyć średnie w logu (ep_rew_mean)',
                'tensorboard_log': 'folder na logi TensorBoard (wykresy uczenia)', 'policy_kwargs': 'ustawienia sieci, np. dict(net_arch=[64, 64]) — liczba i wielkość warstw',
                'device': '"auto" (domyślnie) = karta graficzna, gdy jest; "cpu" = procesor (przy MlpPolicy zwykle szybciej)',
                'max_grad_norm': 'obcięcie gradientu — największa długość jednego kroku poprawki wag'}

_WSP_KROTKO = {'learning_rate': 'jak mocno jeden krok uczenia zmienia wagi sieci; liczba albo funkcja postępu (krok maleje w trakcie)',
               'gamma': 'dyskonto: ile znaczy nagroda, która przyjdzie później (0.99 = daleki horyzont, 0.9 = ok. 10 kroków)'}

_ATR_WSP = {'policy': 'sieć (albo sieci) agenta — w niej są wagi; model.policy.state_dict() do podglądu',
            'num_timesteps': 'ile kroków w środowisku zrobił model do tej pory (po learn = total_timesteps, zaokrąglone w górę do porcji)',
            'env': 'środowisko owinięte w VecEnv (nawet jedno środowisko to „wektor” 1 środowiska)',
            'observation_space': 'co agent widzi: kształt i zakres liczb stanu (CartPole: 4 liczby)',
            'action_space': 'jakie ruchy są możliwe (CartPole: Discrete(2) — w lewo / w prawo)',
            'ep_info_buffer': 'nagrody i długości ostatnich epizodów z uczenia (do 100)',
            'device': 'na czym liczy: cpu albo cuda', 'n_envs': 'ile środowisk naraz (zwykle 1)',
            'learning_rate': 'to samo, co podałeś przy tworzeniu', 'gamma': 'to samo, co podałeś przy tworzeniu'}


def dodaj(MODELE, POZIOM2):
    MODELE['PPO'] = dict(
        biblioteka='stable_baselines3', modul='stable_baselines3', klasa='PPO', wywolanie='PPO("MlpPolicy", srodowisko, learning_rate=0.0003, gamma=0.99, seed=0)',
        haslo='metoda-ml-rl-sb3', po='utworzeniu modelu (część wypełnia dopiero model.learn)',
        opis_tabeli='PPO uczy od razu polityki (aktor) i ocenia stany (krytyk). Zbiera n_steps kroków, potem n_epochs razy przechodzi po nich porcjami batch_size.',
        obiekt='import warnings\nfrom stable_baselines3 import PPO\no = PPO("MlpPolicy", "CartPole-v1", seed=0)',
        dane=_DANE, pomin=['_init_setup_model'],
        wazne=['learning_rate', 'gamma'],
        czasem={'n_steps': 'ile kroków zbiera przed każdą poprawką wag (2048); razem z n_envs = wielkość jednej „paczki” doświadczeń.',
                'batch_size': 'porcja przy poprawce wag (64); n_steps powinno się przez nią dzielić.',
                'n_epochs': 'ile razy przejść po jednej paczce doświadczeń (10).',
                'ent_coef': 'premia za niepewność ruchów (0.0) — większa = więcej próbowania.',
                'clip_range': 'o ile najwyżej może się zmienić polityka w jednej poprawce (0.2) — „hamulec” PPO.',
                'seed': 'ziarno losowania — te same liczby przy kolejnym uruchomieniu (tu 0).',
                'verbose': '0 = cisza, 1 = tabelka postępu co paczkę (ep_rew_mean, loss…).'},
        rzadkie={'gae_lambda': 'jak bardzo ocena przewagi ruchu patrzy w przyszłość (0.95; 1 = cała reszta epizodu)',
                 'clip_range_vf': 'osobny „hamulec” dla krytyka (None = bez)', 'normalize_advantage': 'True = przewagi ruchów sprowadzone do średniej 0 i odchylenia 1',
                 'vf_coef': 'waga straty krytyka w stracie całkowitej', 'use_sde': 'losowanie stanu zamiast szumu na ruchach (tylko ruchy ciągłe)',
                 'sde_sample_freq': 'co ile kroków nowy szum przy use_sde', 'rollout_buffer_class': 'własna klasa bufora doświadczeń',
                 'rollout_buffer_kwargs': 'ustawienia własnego bufora', 'target_kl': 'zatrzymaj epoki poprawki, gdy polityka zmieni się za mocno (KL)',
                 **_WSP_RZADKIE},
        bez_suwaka=['learning_rate', 'gamma'],
        krotko=_WSP_KROTKO,
        atr_wazne=[], atr_czasem={},
        atr_rzadkie={**_ATR_WSP, 'rollout_buffer': 'bufor z ostatnią paczką n_steps kroków (stany, ruchy, nagrody, przewagi)'},
    )
    MODELE['DQN'] = dict(
        biblioteka='stable_baselines3', modul='stable_baselines3', klasa='DQN', wywolanie='DQN("MlpPolicy", srodowisko, learning_rate=0.0001, gamma=0.99, seed=0)',
        haslo='metoda-ml-rl-sb3', po='utworzeniu modelu (część wypełnia dopiero model.learn)',
        opis_tabeli='DQN uczy sieci Q (wartość każdego ruchu) z pamięci powtórek. Domyślne ustawienia są pod gry Atari — na CartPole trzeba je stroić (gotowe: rl-zoo).',
        obiekt='import warnings\nfrom stable_baselines3 import DQN\no = DQN("MlpPolicy", "CartPole-v1", seed=0)',
        dane=_DANE, pomin=['_init_setup_model'],
        wazne=['learning_rate', 'gamma'],
        czasem={'buffer_size': 'ile ostatnich kroków pamięta bufor powtórek (1 000 000).',
                'learning_starts': 'ile kroków samego zbierania przed pierwszą poprawką wag (100).',
                'batch_size': 'ile kroków z pamięci w jednej poprawce wag (32).',
                'target_update_interval': 'co ile kroków sieć docelowa dostaje kopię wag (10 000) — przy krótkim uczeniu cel liczy losowa sieć.',
                'exploration_fraction': 'przez jaką część uczenia maleje szansa losowego ruchu (0.1 = 10%).',
                'exploration_final_eps': 'szansa losowego ruchu na końcu (0.05).',
                'train_freq': 'co ile kroków w środowisku jedna poprawka wag (4).',
                'seed': 'ziarno losowania — te same liczby przy kolejnym uruchomieniu (tu 0).',
                'verbose': '0 = cisza, 1 = tabelka postępu (ep_rew_mean, exploration_rate…).'},
        rzadkie={'tau': 'jak mocno sieć docelowa podąża za siecią Q przy kopii (1.0 = pełna kopia)',
                 'gradient_steps': 'ile poprawek wag po każdym train_freq (-1 = tyle, ile kroków zebrano)',
                 'replay_buffer_class': 'własna klasa bufora powtórek', 'replay_buffer_kwargs': 'ustawienia własnego bufora',
                 'optimize_memory_usage': 'True = bufor zajmuje mniej pamięci (obrazy)',
                 'n_steps': 'nagroda liczona z tylu kolejnych kroków (n-step); 1 = zwykły DQN',
                 'exploration_initial_eps': 'szansa losowego ruchu na starcie (1.0 = same losowe)', **_WSP_RZADKIE},
        bez_suwaka=['learning_rate', 'gamma'],
        krotko=_WSP_KROTKO,
        atr_wazne=[], atr_czasem={},
        atr_rzadkie={**_ATR_WSP, 'q_net': 'sieć Q — ocena każdego ruchu w stanie', 'q_net_target': 'sieć docelowa — kopia q_net co target_update_interval kroków',
                     'exploration_rate': 'bieżąca szansa losowego ruchu (maleje do exploration_final_eps)',
                     'replay_buffer': 'bufor powtórek: ostatnie kroki (stan, ruch, nagroda, następny stan)'},
    )
    MODELE['model.learn'] = dict(
        biblioteka='stable_baselines3', modul='stable_baselines3', klasa='PPO', metoda='learn', wywolanie='model.learn(total_timesteps=50_000)',
        haslo='metoda-ml-rl-sb3', po='uczeniu (zwraca ten sam model — można pisać model = PPO(…).learn(…))', atr_reczne=True,
        opis_tabeli='Uczenie: agent robi total_timesteps kroków w środowisku i po drodze poprawia sieć. Te same parametry ma learn w DQN, A2C, SAC.',
        wazne=['total_timesteps'], czasem={'progress_bar': 'True = pasek postępu (wymaga tqdm i rich).'},
        rzadkie={'callback': 'funkcja / obiekt wołany w trakcie, np. EvalCallback (ocena co N kroków, zapis najlepszego modelu)',
                 'log_interval': 'co ile epizodów (DQN) albo paczek (PPO) wypisać log przy verbose=1; domyślnie PPO 1, DQN 4 (tabela podaje wartość PPO)',
                 'tb_log_name': 'nazwa przebiegu w TensorBoard; domyślnie nazwa algorytmu: "PPO" albo "DQN" (tabela podaje wartość PPO)', 'reset_num_timesteps': 'False = dalsze uczenie liczy kroki dalej (wznowienie)'},
        bez_suwaka=['total_timesteps'],
        krotko={'total_timesteps': 'ile kroków w środowisku trwa uczenie (CartPole: PPO ok. 50 000, DQN ok. 100 000)'},
        atr_wazne=[], atr_czasem={}, atr_rzadkie={},
    )
    for n, k in (('learning_rate', 'PPO'), ('gamma', 'PPO')):
        if n in POZIOM2:
            POZIOM2[n].setdefault('tez_w', []).append((k, 'RL (PPO, DQN): ' + ('krok uczenia sieci agenta; PPO domyślnie 0.0003, DQN 0.0001' if n == 'learning_rate'
                                                                                  else 'dyskonto nagrody: 0.99 = agent patrzy daleko w przyszłość')))
