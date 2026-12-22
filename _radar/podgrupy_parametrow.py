# -*- coding: utf-8 -*-
# Podgrupy w długich listach Słownika parametrów (porządki lewego panelu cz. 6, 19.11).
# Grupa (id podsekcji z GRUPY_P w slownik_parametrow.py) → lista (nazwa podgrupy, [tytuły parametrów]) w kolejności pracy.
# Tytuł = nazwa parametru jak w Słowniku. Parametr spoza listy → podgrupa „Inne” na końcu (generator to wypisze).
# Propozycja startowa: _dev/narzedzia/testy/lewy-panel/PODGRUPY-SLOWNIKI.md (podział wg miejsca użycia w Leksykonie) + poprawki ręczne.
PODGRUPY = {
    'sp-g-pandas': [   # próbka 19.11 (cz. 6)
        ('Wczytywanie i zapis plików', ['sep', 'decimal', 'thousands', 'header', 'index_col', 'usecols', 'skiprows', 'nrows (read_csv)', 'na_values', 'chunksize', 'float_format']),
        ('Opis i wyświetlanie', ['include', 'exclude', 'deep', 'memory_usage', 'formatters']),
        ('Typy i zamiana formatu', ['downcast', 'format', 'orient']),
        ('Wybór i kolejność wierszy', ['by', 'method', 'like', 'frac']),
        ('Braki i duplikaty', ['subset', 'thresh', 'keep']),
        ('Nowe kolumny i przedziały', ['q', 'include_lowest', 'retbins', 'duplicates', 'prefix', 'drop_first']),
        ('Tekst w kolumnie', ['case', 'regex', 'na', 'expand']),
        ('Daty i kolejne wiersze', ['periods', 'freq', 'end', 'window', 'span', 'fill_method']),
        ('Grupowanie', ['as_index', 'sort', 'observed', 'group_keys']),
        ('Podsumowania kolumn', ['numeric_only', 'min_count', 'dropna', 'normalize', 'margins', 'rownames', 'colnames']),
        ('Łączenie i przestawianie tabel', ['join', 'suffixes', 'indicator', 'keys', 'ignore_index', 'level', 'aggfunc', 'id_vars', 'var_name', 'value_name']),
    ],
    # cz. 7 (20.11): reszta długich list — ręcznie, w kolejności pracy (propozycja automatu: PODGRUPY-SLOWNIKI.md)
    'sp-g-przekrojowe': [
        ('Ta sama nazwa, różne znaczenia', ['alpha']),
        ('Losowanie i rozkłady', ['seed', 'low', 'high', 'size', 'shape', 'loc', 'scale']),
        ('Tabele: kolumny, łączenie, sortowanie', ['columns', 'index', 'dtype', 'errors', 'fill_value', 'how', 'on', 'values', 'ascending', 'key']),
        ('Podsumowania wzdłuż osi', ['axis', 'ddof', 'keepdims']),
        ('Wygląd wykresu', ['color', 'label', 'ls', 'lw', 'marker', 's', 'edgecolor', 'bins', 'zorder', 'fontsize', 'fontweight']),
    ],
    'sp-g-sieci': [
        ('Dane dla sieci', ['label_mode', 'target_size', 'generator', 'drop_last']),
        ('Warstwa gęsta i wagi', ['units', 'in_features', 'out_features', 'bias', 'use_bias', 'kernel_initializer', 'kernel_regularizer', 'max_norm', 'bottleneck', 'hidden']),
        ('Konwolucja', ['filters', 'kernel_size', 'strides', 'stride', 'in_channels', 'out_channels', 'depth_multiplier', 'dilation_rate']),
        ('Pooling', ['pool_size', 'output_size']),
        ('Warstwy rekurencyjne (sekwencje)', ['return_sequences', 'return_state', 'layer', 'merge_mode', 'backward_layer', 'input_size', 'hidden_size', 'batch_first', 'num_layers', 'bidirectional', 'dropout', 'recurrent_dropout']),
        ('Uwaga (attention)', ['num_heads', 'key_dim', 'transpose_b']),
        ('Tekst: słowa jako liczby', ['input_dim', 'output_dim', 'input_length', 'mask_zero', 'maxlen', 'truncating', 'value', 'num_words']),   # nowe treści, 15.12
        ('Kształt, spłaszczanie i powiększanie', ['start_dim', 'target_shape', 'unflattened_size', 'crop_to_aspect_ratio', 'offset', 'output_padding', 'scale_factor', 'upscale_factor', 'function']),
        ('Aktywacje, Dropout i normalizacja', ['max_value', 'num_parameters', 'dim', 'rate', 'num_features']),
        ('Budowa, kompilacja i trening (Model, compile, fit)', ['inputs', 'outputs', 'optimizer', 'loss', 'metrics', 'loss_weights', 'epochs', 'steps_per_epoch', 'validation_data', 'validation_split', 'callbacks', 'return_dict', 'compile']),
        ('Funkcje straty', ['from_logits', 'reduction', 'label_smoothing', 'pos_weight', 'weight']),
        ('Optymalizator i hamulce uczenia', ['lr', 'betas', 'monitor', 'patience', 'min_delta', 'min_lr', 'restore_best_weights', 'save_best_only']),
        ('Augmentacja obrazów', ['rotation_range', 'width_shift_range', 'height_shift_range', 'horizontal_flip', 'fill_mode', 'height_factor', 'width_factor', 'value_range', 'stddev']),
        ('Gotowe sieci i transfer learning', ['include_top', 'input_shape', 'pooling', 'top', 'trainable', 'num_classes']),
        ('Detekcja i segmentacja', ['weights_backbone', 'trainable_backbone_layers', 'score_thresh', 'nms_thresh', 'detections_per_img', 'box_score_thresh', 'box_nms_thresh', 'box_detections_per_img', 'conf', 'iou_threshold', 'score_threshold', 'max_output_size', 'target_class_ids', 'points', 'bboxes']),
        ('Twarze', ['min_face_size', 'thresholds', 'keep_all', 'margin', 'min_detection_confidence', 'model_name', 'distance_metric', 'pretrained', 'classify']),
        ('Generowanie obrazów', ['latent_dim', 'truncation_psi', 'tile']),
        ('Eksport do ONNX', ['input_names', 'output_names', 'dynamic_axes']),
    ],
    'sp-g-ml': [
        ('Zbiory do ćwiczeń', ['as_frame', 'return_X_y', 'n_samples', 'n_features', 'n_informative', 'n_redundant', 'n_classes', 'n_clusters_per_class', 'n_labels', 'centers', 'cluster_std', 'class_sep', 'coef', 'flip_y', 'noise']),
        ('Skalowanie', ['with_mean', 'with_std', 'feature_range', 'clip', 'with_centering', 'with_scaling', 'quantile_range', 'unit_variance']),
        ('Braki i model bazowy', ['missing_values', 'add_indicator', 'strategy', 'constant']),
        ('Kodowanie kategorii', ['categories', 'drop', 'handle_unknown', 'min_frequency', 'max_categories', 'sparse_output', 'smooth']),
        ('Nowe cechy', ['degree', 'include_bias', 'interaction_only']),
        ('Wektory słów (Word2Vec, FastText)', ['sentences', 'vector_size', 'sg', 'workers', 'topn', 'negative', 'min_n', 'max_n']),   # nowe treści, 15.12
        ('Tekst → liczby', ['lowercase', 'stop_words', 'token_pattern', 'analyzer', 'ngram_range', 'min_df', 'max_df', 'vocabulary', 'binary', 'use_idf', 'sublinear_tf', 'norm']),
        ('Dobór cech', ['k', 'score_func', 'threshold', 'n_features_to_select']),
        ('Modele liniowe i hamulec (Ridge, Lasso, logistyczna)', ['fit_intercept', 'positive', 'penalty', 'alphas', 'n_alphas', 'l1_ratio', 'selection', 'multi_class', 'eta0', 'power_t', 'delta', 'epsilon']),
        ('statsmodels', ['endog / exog', 'missing', 'cov_type', 'disp']),
        ('Najbliżsi sąsiedzi', ['n_neighbors', 'metric', 'p', 'radius', 'algorithm']),
        ('SVM', ['C', 'kernel', 'gamma', 'probability', 'coef0']),
        ('Naiwny Bayes', ['priors', 'var_smoothing']),
        ('Drzewo: jak dzieli i jak głęboko', ['criterion', 'splitter', 'max_depth', 'min_samples_split', 'min_samples_leaf', 'max_leaf_nodes', 'max_features', 'ccp_alpha']),
        ('Rysowanie drzewa', ['feature_names', 'class_names', 'filled', 'show_weights']),
        ('Las losowy i boosting (sklearn)', ['n_estimators', 'bootstrap', 'max_samples', 'oob_score', 'learning_rate', 'subsample', 'init', 'l2_regularization', 'categorical_features']),
        ('XGBoost, LightGBM, CatBoost', ['eval_metric', 'early_stopping_rounds', 'colsample_bytree', 'min_child_weight', 'reg_alpha', 'reg_lambda', 'scale_pos_weight', 'num_leaves', 'min_child_samples', 'iterations', 'depth', 'cat_features']),
        ('Sieć MLP', ['hidden_layer_sizes', 'activation', 'solver', 'batch_size', 'learning_rate_init', 'momentum']),
        ('Kiedy przerwać uczenie', ['early_stopping', 'validation_fraction', 'n_iter_no_change']),
        ('Prognoza z niepewnością', ['quantile', 'normalize_y', 'n_restarts_optimizer', 'return_std']),
        ('Klasteryzacja', ['n_clusters', 'init', 'n_init', 'linkage', 'distance_threshold', 'compute_distances', 'eps', 'min_samples', 'min_cluster_size', 'cluster_selection_epsilon', 'sample_size', 'reassignment_ratio', 'max_no_improvement']),
        ('Redukcja wymiarów', ['n_components', 'svd_solver', 'whiten', 'perplexity', 'fit_inverse_transform', 'beta_loss', 'alpha_W', 'alpha_H', 'min_dist', 'n_epochs', 'spread', 'densmap', 'target_weight']),
        ('Wykrywanie anomalii', ['contamination', 'novelty', 'nu']),
        ('Łączenie modeli', ['estimators', 'voting', 'final_estimator', 'passthrough', 'bootstrap_features']),
        ('Metryki i raport', ['y_pred', 'average', 'pos_label', 'zero_division', 'target_names', 'digits', 'output_dict', 'n_bins', 'confusion_matrix', 'display_labels', 'values_format', 'colorbar']),
        ('Pipeline, łączenie kroków i zapis', ['steps', 'transformers', 'remainder', 'dtype_include', 'verbose_feature_names_out', 'func', 'inverse_func', 'kw_args', 'regressor', 'transformer', 'compress']),
        ('Też w sieciach i obrazach', ['weights', 'classes', 'training', 'inplace', 'padding', 'interpolation', 'order', 'mode', 'negative_slope']),
    ],
    'sp-g-wizualizacja': [
        ('Płótno, okienka i zapis', ['figsize', 'dpi', 'nrows', 'sharex', 'sharey', 'squeeze', 'subplot_kw', 'projection', 'polar', 'rect', 'constrained_layout', 'ax', 'bbox_inches']),
        ('Linia i punkty', ['linestyle', 'linewidth', 'drawstyle', 'step', 'markersize', 'ms', 'markerfacecolor', 'markeredgewidth', 'edgecolors']),
        ('Słupki i błędy', ['width', 'capsize', 'xerr', 'yerr']),
        ('Histogram i rozkład', ['density', 'orientation', 'stat', 'kde', 'fill', 'binrange', 'cut']),
        ('Pudełko i skrzypce', ['vert', 'patch_artist', 'tick_labels', 'whis', 'showfliers', 'showmeans', 'widths', 'inner', 'split', 'jitter', 'dodge']),
        ('Wykres kołowy', ['autopct', 'explode', 'startangle', 'wedgeprops']),
        ('Mapa ciepła, kolory i gęstość', ['cmap', 'vmin', 'vmax', 'center', 'annot', 'fmt', 'linewidths', 'square', 'mask', 'cbar_kws', 'xticklabels', 'yticklabels', 'origin', 'levels', 'gridsize', 'mincnt']),
        ('seaborn: kolory grup i siatki wykresów', ['hue', 'palette', 'style', 'kind', 'col', 'row', 'col_template', 'row_template', 'margin_titles', 'height', 'aspect', 'vars', 'estimator', 'errorbar', 'line_kws', 'scatter_kws']),
        ('Osie i podziałki', ['xlabel', 'ylabel', 'xlim', 'ylim', 'xticks', 'yticks', 'rot', 'xticks_rotation', 'labelrotation', 'labelpad', 'labelcolor', 'which', 'linthresh', 'adjustable', 'ticks']),
        ('Dendrogram (scipy)', ['color_threshold', 'leaf_rotation', 'leaf_font_size', 'above_threshold_color', 'link_color_func']),
        ('Tytuł i legenda', ['title', 'pad', 'legend', 'ncol', 'bbox_to_anchor', 'frameon', 'fancybox', 'shadow', 'handles']),
        ('Napisy i strzałki', ['ha', 'va', 'verticalalignment', 'rotation', 'fontfamily', 'xy', 'xytext', 'xycoords', 'textcoords', 'arrowprops', 'bbox', 'boxstyle', 'facecolor', 'ec']),
        ('Tabela na wykresie', ['cellText', 'colLabels', 'cellLoc', 'colWidths']),
    ],
    'sp-g-numpy': [
        ('Ciągi i losowanie', ['num', 'endpoint', 'lam']),
        ('Brzegi i obrót', ['pad_width', 'constant_values', 'reshape']),
        ('Wybór wg warunku', ['where', 'default']),
        ('Zaokrąglanie, przycinanie i wyświetlanie', ['decimals', 'a_min', 'a_max', 'upper', 'precision', 'suppress']),
        ('Braki, nieskończoność, dzielenie przez 0', ['nan', 'posinf', 'divide', 'out']),
        ('Zliczanie, unikalne i sortowanie', ['return_counts', 'return_inverse', 'minlength', 'range', 'side']),
        ('Algebra i dopasowanie', ['atol', 'rtol', 'ord', 'rowvar', 'deg', 'rcond', 'full_matrices', 'optimize']),
        ('Zapis i odczyt plików', ['allow_pickle']),
    ],
    'sp-g-atr-model': [
        ('Co model wie o danych', ['n_features_in_', 'feature_names_in_', 'classes_', 'n_classes_', 'n_outputs_', 'n_samples_fit_', 'effective_metric_', 'target']),
        ('Przygotowanie danych', ['mean_', 'scale_', 'var_', 'data_min_ / data_max_', 'center_', 'statistics_', 'indicator_', 'categories_', 'drop_idx_', 'encodings_', 'powers_', 'n_output_features_', 'idf_', 'vocabulary_']),
        ('Dobór cech', ['scores_ / pvalues_', 'variances_', 'ranking_ / support_', 'estimator_']),
        ('Modele liniowe', ['coef_', 'intercept_', 'n_iter_', 'outliers_', 'hat_matrix_diag / cooks_distance']),
        ('Naiwny Bayes i model bazowy', ['class_count_', 'class_prior_', 'theta_', 'theta_ / var_', 'constant_']),
        ('SVM', ['support_', 'support_vectors_', 'n_support_', 'support_vectors_ / n_support_', 'dual_coef_', 'class_weight_']),
        ('Drzewo i las — budowa', ['tree_', 'max_features_', 'feature_importances_', 'estimators_', 'estimators_samples_', 'n_estimators_', 'n_trees_per_iteration_', 'is_categorical_']),
        ('Las i boosting — ocena w trakcie', ['oob_score_', 'oob_scores_', 'oob_decision_function_', 'oob_prediction_', 'oob_improvement_', 'train_score_', 'validation_score_', 'do_early_stopping_']),
        ('Sieć MLP', ['coefs_', 'intercepts_', 'coefs_ / intercepts_', 'out_activation_', 'loss_', 'loss_curve_', 'loss_curve_ / loss_', 'best_loss_', 'validation_scores_', 'best_validation_score_']),
        ('Prognoza z niepewnością', ['kernel_ (GP)', 'sigma_ / lambda_', 'log_marginal_likelihood_value_']),
        ('Klasteryzacja', ['labels_', 'cluster_centers_', 'inertia_', 'n_steps_', 'n_clusters_', 'children_', 'distances_', 'core_sample_indices_', 'probabilities_']),
        ('Redukcja wymiarów', ['components_', 'explained_variance_', 'explained_variance_ratio_', 'singular_values_', 'n_components_', 'embedding_', 'kl_divergence_', 'n_samples_seen_', 'eigenvalues_', 'eigenvectors_', 'gamma_', 'reconstruction_err_', 'graph_']),
        ('Wykrywanie anomalii', ['offset_', 'negative_outlier_factor_', 'location_']),
        ('Wektory słów (gensim)', ['wv']),   # nowe treści, 15.12
        ('Łączenie modeli', ['final_estimator_', 'estimator_weights_', 'estimator_errors_', 'estimators_features_', 'order_']),
        ('Pipeline i łączenie kroków', ['steps', 'named_steps', 'transformers_', 'named_transformers_', 'regressor_']),
        ('Sieci Keras i PyTorch', ['layers', 'output_shape / input_shape', 'trainable_weights / non_trainable_weights', 'stopped_epoch', 'param_groups', 'fc', 'classifier', 'head', 'roi_heads', 'names']),
    ],
}


def zastosuj(gid, komorki):
    """Dopisuje pole `podgrupa` i układa hasła grupy wg podgrup (w podgrupie — alfabetycznie, jak dotąd). Zwraca nową listę."""
    plan = PODGRUPY.get(gid)
    if not plan:
        return komorki
    gdzie = {t: (i, n) for i, (n, ts) in enumerate(plan) for t in ts}
    brak = [c['title'] for c in komorki if c['title'] not in gdzie]
    if brak:
        print(f'  ⚠ {gid}: bez podgrupy (→ „Inne”):', ', '.join(brak))
    for c in komorki:
        c['podgrupa'] = gdzie.get(c['title'], (0, 'Inne'))[1]
    return sorted(komorki, key=lambda c: (gdzie.get(c['title'], (len(plan), ''))[0], c['title'].lstrip('.').lower()))


# 16.12 nowe treści, blok B: Hugging Face (transformers, datasets) + fetch_20newsgroups
from parametry_opisy_nlp import HF as _HF, HF_ATR as _HF_ATR
PODGRUPY['sp-g-sieci'].append(('Hugging Face (transformers, datasets)', _HF))
PODGRUPY['sp-g-ml'][0][1].append('remove')

# 16.12 nowe treści, blok D: szeregi czasowe + MLflow
from parametry_opisy_szeregi import SZEREGI as _SZ, MLFLOW as _MLF, ATR_SZEREGI as _SZA
PODGRUPY['sp-g-ml'].append(('Szeregi czasowe (statsmodels, Prophet)', _SZ))
PODGRUPY['sp-g-ml'].append(('Śledzenie eksperymentów (MLflow)', _MLF))
PODGRUPY['sp-g-pandas'][0][1].append('parse_dates')
