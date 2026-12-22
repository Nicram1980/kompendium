#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# Krok „Grupowanie długich tabel parametrów” (16.11.2026): temat przy parametrze modelu (pole `t` w data/modele-widok.js).
# Grupa tabeli (★ / czasem / rzadkie) z > 10 wierszami dzieli się w js/panel-srodkowy.js na zwijane podgrupy tematyczne;
# „Nazwy zastępcze” zawsze osobno i zwinięte.
#
# Dwa sposoby użycia:
#   1) z generatora: _radar/modele_widok.py woła nadaj(wynik, bledy) przed zapisem data/modele-widok.js
#   2) samodzielnie (BEZ bibliotek ML — catboost / xgboost / keras niepotrzebne):  python3 _radar/modele_tematy.py
#      → dopisuje `t` do istniejącego data/modele-widok.js i sprawdza; wynik jednej linijki, kod 1 przy błędzie.
# Kontrola (błąd = kod 1): model z listy TEMATY_MODELI — każdy parametr ma temat, temat z listy TEMATY, brak nazw spoza tabeli.
# Informacyjnie: ile modeli z > 15 parametrami ma już tematy (po próbce: wszystkie → kontrola twarda dla każdego > 15).
import json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PLIK = os.path.join(ROOT, 'data', 'modele-widok.js')

# kolejność = kolejność podgrup w tabeli
TEMATY = [
    'Drzewa i ich wielkość',
    'Uczenie i krok',
    'Budowa sieci i warstwy',
    'Wagi warstwy: start, kary, granice',
    'Dane i porcje (batch)',
    'Losowanie wierszy i cech',
    'Kategorie i tekst',
    'Tekst: podział na słowa',
    'Tekst: które słowa zostają',
    'Tekst: liczenie i wagi',
    'Zatrzymanie i miary',
    'Wagi klas',
    'Wykrywanie: gotowe wagi i baza',
    'Wykrywanie: propozycje miejsc (RPN, tylko dwuetapowe)',
    'Wykrywanie: klasa, ramka, maska, progi',
    'Komunikaty i pliki',
    'Sprzęt (CPU / GPU)',
    'Nazwy zastępcze (aliasy: „to samo co …”)',
    'Techniczne (reszta)',
]
ALIAS = 'Nazwy zastępcze (aliasy: „to samo co …”)'
PROG_MODELU = 15   # model z tyloma parametrami (więcej) MA mieć tematy (po próbce — twardo)

D, U, B, WW, DP, L, K, TP, TS, TL, Z, W, RW, RP, RR, P, S, A, T = TEMATY


def _t(**grupy):
    # _t(D='a b c', U='…') → {'a': D, 'b': D, …}
    nazwy = {'D': D, 'U': U, 'B': B, 'WW': WW, 'DP': DP, 'L': L, 'K': K, 'TP': TP, 'TS': TS, 'TL': TL,
             'Z': Z, 'W': W, 'RW': RW, 'RP': RP, 'RR': RR, 'P': P, 'S': S, 'A': A, 'T': T}
    return {n: nazwy[k] for k, v in grupy.items() for n in v.split()}


# ---------------------------------------------------------------------------------------------------- CatBoost (PRÓBKA)
_CATBOOST = _t(
    D='iterations depth grow_policy min_data_in_leaf max_leaves border_count model_size_reg score_function fixed_binary_splits',
    U='learning_rate loss_function l2_leaf_reg boosting_type leaf_estimation_iterations leaf_estimation_method leaf_estimation_backtracking '
      'approx_on_full_history model_shrink_rate model_shrink_mode langevin diffusion_temperature posterior_sampling boost_from_average',
    L='random_state rsm bootstrap_type bagging_temperature subsample random_strength random_score_type mvs_reg sampling_unit sampling_frequency feature_weights',
    K='cat_features one_hot_max_size max_ctr_complexity has_time text_features embedding_features counter_calc_method ctr_leaf_count_limit '
      'store_all_simple_ctr final_ctr_computation_mode simple_ctr combinations_ctr per_feature_ctr ctr_description ctr_target_border_count '
      'ctr_history_unit fold_permutation_block tokenizers dictionaries feature_calcers text_processing',
    Z='early_stopping_rounds eval_metric use_best_model od_type od_pval custom_metric eval_fraction best_model_min_trees callback',
    W='auto_class_weights class_weights scale_pos_weight class_names classes_count',
    P='verbose metric_period allow_writing_files train_dir save_snapshot snapshot_file snapshot_interval name metadata',
    S='task_type thread_count used_ram_limit gpu_ram_part pinned_memory_size device_config devices dev_score_calc_obj_block_size gpu_cat_features_storage data_partition',
    A='random_seed od_wait logging_level silent max_depth n_estimators num_boost_round num_trees eta reg_lambda objective max_bin colsample_bylevel '
      'min_child_samples num_leaves custom_loss',
    T='nan_mode ignored_features monotone_constraints feature_border_type per_float_feature_quantization input_borders output_borders allow_const_label '
      'target_border fold_len_multiplier dev_efb_max_buckets sparse_features_conflict_fraction penalties_coefficient first_feature_use_penalties '
      'per_object_feature_penalties',
)

# ---------------------------------------------------------------------------------------------------- sklearn: drzewa i boosting
_DRZEWA_SK = _t(
    D='n_estimators max_depth min_samples_leaf min_samples_split max_leaf_nodes criterion ccp_alpha min_weight_fraction_leaf '
      'min_impurity_decrease max_iter max_bins',
    U='learning_rate loss init alpha l2_regularization quantile warm_start',
    L='max_features random_state bootstrap max_samples subsample',
    K='categorical_features',
    Z='oob_score n_iter_no_change validation_fraction tol early_stopping scoring',
    W='class_weight',
    P='verbose',
    S='n_jobs',
    T='monotonic_cst interaction_cst',
)

# ---------------------------------------------------------------------------------------------------- sklearn: SGD / Perceptron / MLP
_LINIOWE_SK = _t(
    U='loss alpha penalty l1_ratio max_iter learning_rate eta0 learning_rate_init fit_intercept average warm_start epsilon power_t '
      'solver momentum nesterovs_momentum beta_1 beta_2 max_fun',
    B='hidden_layer_sizes activation',
    DP='batch_size',
    L='shuffle random_state',
    Z='tol early_stopping validation_fraction n_iter_no_change',
    W='class_weight',
    P='verbose',
    S='n_jobs',
)

# ---------------------------------------------------------------------------------------------------- sklearn: tekst
_TEKST_SK = _t(
    TP='ngram_range lowercase analyzer token_pattern strip_accents preprocessor tokenizer',
    TS='min_df max_df max_features stop_words vocabulary',
    TL='binary use_idf norm sublinear_tf smooth_idf',
    P='input encoding decode_error',
    T='dtype',
)

# ---------------------------------------------------------------------------------------------------- XGBoost / LightGBM
_XGB_LGBM = _t(
    D='n_estimators max_depth min_child_weight gamma max_leaves max_bin grow_policy num_parallel_tree num_leaves min_child_samples '
      'subsample_for_bin min_split_gain',
    U='learning_rate reg_lambda reg_alpha objective booster max_delta_step base_score multi_strategy boosting_type',
    L='subsample colsample_bytree colsample_bylevel colsample_bynode random_state sampling_method feature_weights subsample_freq',
    K='enable_categorical feature_types max_cat_to_onehot max_cat_threshold',
    Z='early_stopping_rounds eval_metric callbacks',
    W='scale_pos_weight class_weight',
    P='verbosity',
    S='n_jobs tree_method device',
    T='missing monotone_constraints interaction_constraints importance_type validate_parameters',
)

# ---------------------------------------------------------------------------------------------------- Keras: warstwy
_WARSTWY_KERAS = _t(
    B='filters kernel_size strides padding activation use_bias data_format dilation_rate groups depth_multiplier output_padding '
      'axis center scale',
    WW='kernel_initializer bias_initializer depthwise_initializer pointwise_initializer beta_initializer gamma_initializer '
       'moving_mean_initializer moving_variance_initializer kernel_regularizer bias_regularizer activity_regularizer '
       'depthwise_regularizer pointwise_regularizer beta_regularizer gamma_regularizer kernel_constraint bias_constraint '
       'depthwise_constraint pointwise_constraint beta_constraint gamma_constraint',
    U='momentum epsilon renorm renorm_clipping renorm_momentum',
    S='synchronized',
)

# ---------------------------------------------------------------------------------------------------- Keras: warstwy rekurencyjne (nowe treści, 15.12)
_RNN_KERAS = _t(
    B='units return_sequences return_state activation recurrent_activation use_bias go_backwards unit_forget_bias reset_after',
    WW='kernel_initializer recurrent_initializer bias_initializer kernel_regularizer recurrent_regularizer bias_regularizer '
       'activity_regularizer kernel_constraint recurrent_constraint bias_constraint',
    U='dropout recurrent_dropout seed',
    S='use_cudnn unroll',
    T='stateful',
)

# ---------------------------------------------------------------------------------------------------- uczenie sieci: fit / DataLoader
_UCZENIE_SIECI = _t(
    DP='x y dataset batch_size steps_per_epoch drop_last batch_sampler collate_fn',
    U='epochs initial_epoch',
    L='shuffle sampler generator',
    Z='validation_split validation_data callbacks validation_steps validation_batch_size validation_freq',
    W='class_weight sample_weight',
    P='verbose',
    S='num_workers pin_memory timeout worker_init_fn multiprocessing_context prefetch_factor persistent_workers pin_memory_device in_order',
)

# ---------------------------------------------------------------------------------------------------- detektory torchvision (19.11: Faster R-CNN, Mask R-CNN, RetinaNet, SSD)
_DETEKTORY = _t(
    RW='weights weights_backbone trainable_backbone_layers num_classes',
    DP='min_size max_size image_mean image_std',
    RP='rpn_anchor_generator rpn_head rpn_pre_nms_top_n_train rpn_pre_nms_top_n_test rpn_post_nms_top_n_train rpn_post_nms_top_n_test '
       'rpn_nms_thresh rpn_fg_iou_thresh rpn_bg_iou_thresh rpn_batch_size_per_image rpn_positive_fraction rpn_score_thresh',
    RR='box_roi_pool box_head box_predictor box_score_thresh box_nms_thresh box_detections_per_img box_fg_iou_thresh box_bg_iou_thresh '
       'box_batch_size_per_image box_positive_fraction bbox_reg_weights mask_roi_pool mask_head mask_predictor '
       'anchor_generator head proposal_matcher score_thresh nms_thresh detections_per_img fg_iou_thresh bg_iou_thresh iou_thresh topk_candidates positive_fraction',
    P='progress',
)

TEMATY_MODELI = {
    'catboost.CatBoostClassifier': _CATBOOST,
    'catboost.CatBoostRegressor': _CATBOOST,
    'RandomForestClassifier': _DRZEWA_SK, 'RandomForestRegressor': _DRZEWA_SK,
    'GradientBoostingClassifier': _DRZEWA_SK, 'GradientBoostingRegressor': _DRZEWA_SK,
    'HistGradientBoostingClassifier': _DRZEWA_SK, 'HistGradientBoostingRegressor': _DRZEWA_SK,
    'SGDClassifier': _LINIOWE_SK, 'SGDRegressor': _LINIOWE_SK, 'Perceptron': _LINIOWE_SK,
    'MLPClassifier': _LINIOWE_SK, 'MLPRegressor': _LINIOWE_SK,
    'CountVectorizer': _TEKST_SK, 'TfidfVectorizer': _TEKST_SK,
    'xgboost.XGBClassifier': _XGB_LGBM, 'xgboost.XGBRegressor': _XGB_LGBM,
    'lightgbm.LGBMClassifier': _XGB_LGBM, 'lightgbm.LGBMRegressor': _XGB_LGBM,
    'layers.Conv2D': _WARSTWY_KERAS, 'layers.Conv1D': _WARSTWY_KERAS, 'layers.SeparableConv2D': _WARSTWY_KERAS, 'layers.Conv2DTranspose': _WARSTWY_KERAS,
    'layers.BatchNormalization': _WARSTWY_KERAS,
    'layers.LSTM': _RNN_KERAS, 'layers.GRU': _RNN_KERAS, 'layers.SimpleRNN': _RNN_KERAS,
    'nn.LSTM': _t(B='input_size hidden_size batch_first num_layers bidirectional bias proj_size', U='dropout', S='device dtype'),
    'layers.Bidirectional': _t(B='layer merge_mode backward_layer weights'),
    'layers.MultiHeadAttention': _t(B='num_heads key_dim value_dim output_shape attention_axes use_bias use_gate sliding_window flash_attention',
                                    WW='kernel_initializer bias_initializer kernel_regularizer bias_regularizer activity_regularizer kernel_constraint bias_constraint',
                                    U='dropout seed'),
    'Word2Vec': _t(TP='sentences corpus_file window shrink_windows', TS='min_count max_vocab_size max_final_vocab sample trim_rule null_word sorted_vocab',
                   B='vector_size sg hs negative ns_exponent cbow_mean', U='alpha min_alpha epochs compute_loss callbacks', L='seed hashfxn',
                   S='workers batch_words', P='comment'),
    'FastText': _t(TP='sentences corpus_file window shrink_windows min_n max_n word_ngrams', TS='min_count max_vocab_size max_final_vocab sample trim_rule null_word sorted_vocab',
                   B='vector_size sg hs negative ns_exponent cbow_mean bucket', U='alpha min_alpha epochs callbacks', L='seed hashfxn', S='workers batch_words'),
    'KernelPCA': _t(B='n_components kernel gamma degree coef0 kernel_params alpha fit_inverse_transform', L='random_state', S='n_jobs',
                    T='eigen_solver tol max_iter iterated_power remove_zero_eig copy_X'),
    'UMAP': _t(B='n_neighbors n_components min_dist spread metric metric_kwds output_metric output_metric_kwds local_connectivity set_op_mix_ratio '
                 'densmap dens_lambda dens_frac dens_var_shift output_dens disconnection_distance unique',
               U='n_epochs learning_rate init repulsion_strength negative_sample_rate a b', L='random_state transform_seed angular_rp_forest',
               S='n_jobs low_memory force_approximation_algorithm', P='verbose tqdm_kwds',
               T='target_n_neighbors target_metric target_metric_kwds target_weight transform_queue_size transform_mode precomputed_knn'),
    'layers.LayerNormalization': _t(B='axis epsilon center scale', WW='beta_initializer gamma_initializer beta_regularizer gamma_regularizer beta_constraint gamma_constraint'),
    'Prophet': _t(B='growth changepoints n_changepoints changepoint_range yearly_seasonality weekly_seasonality daily_seasonality '
                 'holidays seasonality_mode holidays_mode',
              U='changepoint_prior_scale seasonality_prior_scale holidays_prior_scale mcmc_samples',
              Z='interval_width uncertainty_samples', T='stan_backend scaling'),
    'mlflow.sklearn.log_model': _t(P='name artifact_path serialization_format skops_trusted_types conda_env code_paths pip_requirements '
                                     'extra_pip_requirements extra_files metadata tags params',
                                   DP='signature input_example',
                                   T='registered_model_name await_registration_for pyfunc_predict_fn model_type step model_id inference sk_model'),
    'model.fit': _UCZENIE_SIECI, 'DataLoader': _UCZENIE_SIECI,
    # 16.12 blok B: Hugging Face
    'pipeline': _t(B='task model config tokenizer feature_extractor image_processor video_processor processor pipeline_class model_kwargs', TP='use_fast',
                   P='revision token trust_remote_code', S='device device_map dtype'),
    'tokenizer(…)': _t(TP='text text_pair text_target text_pair_target is_split_into_words add_special_tokens stride',
                       DP='padding truncation max_length pad_to_multiple_of padding_side return_tensors return_token_type_ids return_attention_mask '
                          'return_overflowing_tokens return_special_tokens_mask return_offsets_mapping return_length', P='verbose tokenizer_kwargs'),
    'TrainingArguments': _t(P='output_dir logging_strategy logging_steps logging_first_step log_on_each_node logging_nan_inf_filter include_num_input_tokens_seen log_level log_level_replica disable_tqdm report_to run_name project trackio_space_id trackio_bucket_id trackio_static_space_id save_only_model save_strategy save_steps save_on_each_node save_total_limit enable_jit_checkpoint push_to_hub hub_token hub_private_repo hub_model_id hub_strategy hub_always_push hub_revision ignore_data_skip restore_callback_states_from_checkpoint skip_memory_metrics resume_from_checkpoint', DP='per_device_train_batch_size auto_find_batch_size per_device_eval_batch_size dataloader_drop_last dataloader_num_workers dataloader_pin_memory dataloader_persistent_workers dataloader_prefetch_factor dataloader_multiprocessing_context dataloader_in_order remove_unused_columns label_names train_sampling_strategy length_column_name', U='num_train_epochs max_steps learning_rate lr_scheduler_type lr_scheduler_kwargs warmup_steps optim optim_args weight_decay adam_beta1 adam_beta2 adam_epsilon gradient_accumulation_steps max_grad_norm label_smoothing_factor neftune_noise_alpha', S='optim_target_modules average_tokens_across_devices bf16 fp16 bf16_full_eval fp16_full_eval tf32 activation_checkpointing activation_checkpointing_kwargs gradient_checkpointing gradient_checkpointing_kwargs torch_compile torch_compile_backend torch_compile_mode use_liger_kernel liger_kernel_config use_cache torch_empty_cache_steps use_cpu accelerator_config parallelism_config ddp_find_unused_parameters ddp_bucket_cap_mb ddp_broadcast_buffers ddp_static_graph ddp_backend ddp_timeout fsdp fsdp_config deepspeed local_rank', Z='eval_strategy eval_steps eval_delay prediction_loss_only eval_on_start eval_do_concat_batches eval_use_gather_object eval_accumulation_steps include_for_metrics batch_eval_metrics load_best_model_at_end metric_for_best_model greater_is_better', L='full_determinism seed data_seed', T='debug do_train do_eval do_predict'),
    'models.fasterrcnn_resnet50_fpn': _DETEKTORY, 'models.maskrcnn_resnet50_fpn': _DETEKTORY,
    'models.retinanet_resnet50_fpn': _DETEKTORY, 'models.ssd300_vgg16': _DETEKTORY,
    # 20.12 lista do wydania pkt 5: stable-baselines3 (hasło metoda-ml-rl-sb3)
    'PPO': _t(U='learning_rate gamma gae_lambda clip_range clip_range_vf normalize_advantage ent_coef vf_coef max_grad_norm target_kl',
              DP='policy env n_steps batch_size n_epochs rollout_buffer_class rollout_buffer_kwargs', B='policy_kwargs',
              L='seed use_sde sde_sample_freq', P='verbose stats_window_size tensorboard_log', S='device'),
    'DQN': _t(U='learning_rate gamma tau max_grad_norm n_steps target_update_interval exploration_fraction exploration_initial_eps exploration_final_eps',
              DP='policy env buffer_size learning_starts batch_size train_freq gradient_steps replay_buffer_class replay_buffer_kwargs optimize_memory_usage',
              B='policy_kwargs', L='seed', P='verbose stats_window_size tensorboard_log', S='device'),
}



def nadaj(wynik, bledy):
    """Dopisuje `t` do wierszy parametrów; zwraca liczbę modeli z tematami. Błędy dopisuje do listy `bledy`."""
    # słownik rodziny (wspólny dla kilku modeli): nazwa z tematem musi być w tabeli CHOĆ JEDNEGO modelu rodziny (literówka = błąd)
    rodziny = {}
    for nazwa, mapa in TEMATY_MODELI.items():
        m = wynik.get(nazwa)
        if not m:
            bledy.append(f'tematy: modelu {nazwa} nie ma w tabelach'); continue
        rodziny.setdefault(id(mapa), (mapa, set()))[1].update(r['n'] for r in m['parametry'])
    for mapa, nazwy in rodziny.values():
        for n, t in mapa.items():
            if t not in TEMATY: bledy.append(f'{n} — temat „{t}” spoza listy TEMATY')
            if n not in nazwy: bledy.append(f'{n} ma temat, ale nie ma go w żadnej tabeli modeli z tym słownikiem')
    for nazwa, mapa in TEMATY_MODELI.items():
        m = wynik.get(nazwa)
        if not m: continue
        for r in m['parametry']:
            r.pop('t', None)
            if r['n'] in mapa: r['t'] = mapa[r['n']]
            else: bledy.append(f'{nazwa}: parametr {r["n"]} bez tematu')
    return len(TEMATY_MODELI)


def bez_tematow(wynik):
    return [n for n, m in wynik.items() if len(m['parametry']) > PROG_MODELU and n not in TEMATY_MODELI]


def kontrola_twarda(wynik, bledy):
    # po próbce (Marcin 16.11): KAŻDY model z > 15 parametrami ma mieć tematy — nowy długi model bez tematów = błąd
    for n in bez_tematow(wynik):
        bledy.append(f'{n}: {len(wynik[n]["parametry"])} parametrów, brak tematów (dopisz słownik w TEMATY_MODELI)')


def wiersz_js():
    return 'window.MODELE_WIDOK_TEMATY = ' + json.dumps({'kolejnosc': TEMATY, 'alias': ALIAS}, ensure_ascii=False) + ';\n'


if __name__ == '__main__':
    tekst = open(PLIK, encoding='utf-8').read()
    pocz = 'window.MODELE_WIDOK = '
    i = tekst.index(pocz) + len(pocz)
    wynik, koniec = json.JSONDecoder().raw_decode(tekst[i:])
    bledy = []
    nadaj(wynik, bledy)
    kontrola_twarda(wynik, bledy)
    reszta = tekst[i + koniec:]
    reszta = re.sub(r'window\.MODELE_WIDOK_TEMATY = .*;\n', '', reszta)
    nowy = tekst[:i] + json.dumps(wynik, ensure_ascii=False) + reszta.rstrip('\n') + '\n' + wiersz_js()
    if nowy != tekst:
        open(PLIK, 'w', encoding='utf-8').write(nowy)
    brak = bez_tematow(wynik)
    print(('OK' if not bledy else f'BŁĘDY: {len(bledy)}') + f' — tematy: {len(TEMATY_MODELI)} modeli; modele > {PROG_MODELU} parametrów bez tematów: {len(brak)} (twardo)')
    for b in bledy: print('  ✗', b)
    sys.exit(1 if bledy else 0)
