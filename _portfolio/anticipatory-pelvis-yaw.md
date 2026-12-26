---
title: ""
banner_title: "Turn Prediction"
excerpt: "Predicting which way a person will turn while carrying a box using full-body wearable IMU sensors."
card_summary: "Predicting future pelvis rotation and turn direction before a turn starts using 100 Hz wearable IMU data."
collection: portfolio
order: 2
status: "Research"
status_class: "research"
timeframe: "Fall 2026"
thumbnail: "pelvis-yaw/fig3_horizon_classification.png"
author_profile: false
layout: single
---

{% include base_path %}

<div class="kb-project-page">
  <nav class="kb-proj-nav kb-proj-nav--centered" aria-label="Project sections">
    <a class="kb-proj-nav__brand" href="{{ base_path }}/portfolio/">&larr; Research</a>
    <div class="kb-proj-nav__links">
      <a href="#overview">Overview</a>
      <a href="#why">Why This Approach</a>
      <a href="#method">Method</a>
      <a href="#specs">Evaluation</a>
      <a href="#results">Results</a>
    </div>
  </nav>

  <section class="kb-omni-stage" id="demo">
    <div class="kb-omni-gridfloor" aria-hidden="true"></div>

    <div class="kb-omni-inner">
      <div class="kb-omni-left">
        <span class="kb-omni-badge kb-omni-badge--green">Fall 2026 · Wearable IMU · H2CT</span>
        <h1 class="kb-omni-title">Turn Prediction</h1>
        <p class="kb-omni-subtitle">
          Anticipating future pelvis rotation and turn direction during box-carrying tasks.
        </p>
        <p class="kb-omni-authors">
          Kellan Billadeau
          <span>Georgia Institute of Technology · LIDAR Lab</span>
        </p>
        <div class="kb-omni-pills">
          <a class="kb-omni-pill kb-omni-pill--solid" href="{{ base_path }}/files/turn-prediction-paper.pdf" target="_blank" rel="noopener">
            <i class="fas fa-file-pdf" aria-hidden="true"></i> Paper (PDF)
          </a>
        </div>
      </div>

      <div class="kb-omni-center">
        <div class="kb-omni-viewport" id="tp-viewport">
          <img
            id="tp-stage-img"
            src="{{ base_path }}/images/pelvis-yaw/box-carry-walk.gif"
            alt="Box-carrying maneuver recorded in the LIDAR Lab wearing the 15-sensor j-mex MOXI IMU suit" />
        </div>
      </div>

      <div class="kb-omni-right">
        <div class="kb-omni-take-pill" id="tp-take-label">22 takes · 100 Hz</div>
        <div class="kb-omni-callout">
          <span class="kb-omni-callout__tag">Input</span>
          <div>0.5 s windows of joint angles from the 15-sensor MOXI suit while carrying a box.</div>
          <div class="kb-omni-callout__foot">Validated with 5-fold group cross-validation by take.</div>
        </div>
        <div class="kb-omni-legend">
          <span class="kb-omni-legend__head">Input</span>
          <div class="kb-omni-legend__row"><span class="kb-omni-swatch kb-omni-swatch--dot" style="background:#38bdf8;"></span> 14 centered joints (168 features)</div>
          <div class="kb-omni-legend__row"><span class="kb-omni-swatch kb-omni-swatch--dot" style="background:#a78bfa;"></span> Pelvis persistence (3 features)</div>
          <span class="kb-omni-legend__head kb-omni-legend__head--out">Output</span>
          <div class="kb-omni-legend__row"><span class="kb-omni-swatch" style="background:#4ade80;"></span> Future pelvis yaw (Δψ)</div>
          <div class="kb-omni-legend__row"><span class="kb-omni-swatch" style="background:#fb923c;"></span> Left, Straight, or Right (0.1 to 1.0 s)</div>
        </div>
      </div>
    </div>

  </section>

  <section class="kb-proj-section" id="overview">
    <h2 class="kb-proj-section__title">Overview</h2>
    <p class="kb-proj-prose">
      When a humanoid robot co-carries a large box with a person, reacting only to force feedback creates lag and awkward resistance. Holding a box locks both hands and wrists in place and blocks line of sight for optical cameras, so I used a 15-sensor j-mex MOXI wearable IMU suit to test how well full-body posture can predict future pelvis rotation and turn direction (Left, Straight, or Right) across look-ahead horizons from 0.1 to 1.0 s. Across 22 takes evaluated by recording, whole-body models beat a pelvis-momentum baseline everywhere, especially during pre-turn moments when the hips are still moving straight.
    </p>
  </section>

  <section class="kb-proj-section" id="why">
    <h2 class="kb-proj-section__title">Why This Approach</h2>
    <p class="kb-proj-prose">
      If you only look at current pelvis momentum, you can extrapolate a turn that is already underway, but you miss the start of it. During pre-turn onset windows (|ω<sub>pelvis</sub>(t)| &lt; 20°/s), the momentum-only baseline almost always guesses Straight at longer horizons and explains virtually none of the future rotation at 1.0 s ahead. Human steering literature suggests people turn their head and gaze before committing their hips, which motivated testing whether full-body IMU data picks up those early cues.
    </p>
    <p class="kb-proj-prose">
      I also kept evaluation strict so the numbers would not be inflated. Because the sliding windows overlap by 80%, splitting randomly would leak near-duplicate frames between train and test. Using 5-fold group cross-validation (GroupKFold) grouped by take forces every model to generalize to recordings it has never seen.
    </p>
  </section>

  <section class="kb-proj-section" id="method">
    <h2 class="kb-proj-section__title">Method</h2>
    <figure class="kb-figure">
      <img src="{{ base_path }}/images/pelvis-yaw/slide3_sliding_window.png" alt="Sliding window formulation showing 0.5 s input windows, 0.1 s stride, and future look-ahead horizons" />
      <figcaption>Input windows of 0.5 s slide forward every 0.1 s to predict future pelvis yaw 0.1 to 1.0 s later.</figcaption>
    </figure>

    <h3 class="kb-proj-subtitle-sm">Data Collection and Cleaning</h3>
    <p class="kb-proj-prose">
      I recorded 22 box-carrying takes covering six maneuvers: figure-8 walking, freeform navigation, forward and backward shuttles, in-place pivots, rectangular loops (clockwise and counterclockwise), and stop-and-go walking. I converted the exported motion files to CSV tables, trimmed out picking up and setting down the box to leave 54,632 upright frames (about 9 minutes of walking), and median-centered each take's non-pelvis joint angles to reduce strap-shift offsets across recordings.
    </p>

    <h3 class="kb-proj-subtitle-sm">Features and Targets</h3>
    <p class="kb-proj-prose">
      Each 0.5 s window combines features from the 14 non-pelvis joints with pelvis persistence features. Models predict both continuous future pelvis yaw change (Δψ, in degrees) and a 3-class turn label across six horizons from 0.1 to 1.0 s.
    </p>
    <figure class="kb-figure">
      <img src="{{ base_path }}/images/pelvis-yaw/slide3_direction_icons.png" alt="Three-class turn direction definitions: Left, Straight, Right" />
      <figcaption>Turn labels: Left (&gt; +15°), Straight (|Δψ| &le; 15°), and Right (&lt; -15°).</figcaption>
    </figure>

    <h3 class="kb-proj-subtitle-sm">Models Compared</h3>
    <p class="kb-proj-prose">
      For regression I compared Persistence (Ridge), Ridge, LASSO, ElasticNet, Kernel Ridge (RBF), and Random Forest. For classification I compared Persistence (LogReg), Logistic Regression, LDA, RBF SVM, Random Forest, and HistGradientBoosting, plus joint-subset comparisons to see which parts of the body mattered most.
    </p>
  </section>

  <section class="kb-proj-section" id="specs">
    <h2 class="kb-proj-section__title">Evaluation Summary</h2>
    <div class="kb-table-wrap">
      <table>
        <thead>
          <tr>
            <th>Metric</th>
            <th>Baseline (Persistence)</th>
            <th>Best Model</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Turn direction at 0.4 s (All)</td><td>0.8502 Macro-F1</td><td>0.9044 Macro-F1 (92.44% acc)</td><td>HistGradientBoosting (4,919 windows)</td></tr>
          <tr><td>Turn direction at 1.0 s (Pre-turn)</td><td>0.2825 Macro-F1</td><td>0.6100 Macro-F1 (77.85% acc)</td><td>RBF SVM (2,253 pre-turn windows)</td></tr>
          <tr><td>Turn angle Δψ at 1.0 s (All / Pre)</td><td>R² = 0.5825 / 0.0231</td><td>R² = 0.7432 / 0.3707</td><td>Kernel Ridge (RBF), RMSE 21.66° / 20.55°</td></tr>
          <tr><td>Head-to-pelvis lead</td><td>Not applicable</td><td>r = +0.4832 (+0.04 s)</td><td>Top joint across all importance metrics</td></tr>
          <tr><td>Lower-body only (Pre-turn, RBF SVM)</td><td>Not applicable</td><td>0.6671 at 0.8 s, 0.6440 at 1.0 s</td><td>Outperforms full body at longer horizons</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="kb-proj-section" id="results">
    <h2 class="kb-proj-section__title">Results and Joint-Subset Comparisons</h2>
    <p class="kb-proj-prose">
      The head ranked first under mutual information, LASSO, and Random Forest permutation importance, followed by the hips, ankles, and knees. Because the arms are locked to the box, dropping the upper-body sensors actually improved RBF SVM on longer pre-turn forecasts, suggesting a lighter setup focused on the head and legs could capture most of the early steering signal for collaborative transport.
    </p>

    <div class="kb-compare-grid">
      <figure class="kb-figure">
        <img src="{{ base_path }}/images/pelvis-yaw/fig2_horizon_regression.png" alt="Regression RMSE and R2 across look-ahead horizons" />
        <figcaption>Continuous turn-angle RMSE and R² across 0.1 to 1.0 s.</figcaption>
      </figure>
      <figure class="kb-figure">
        <img src="{{ base_path }}/images/pelvis-yaw/fig3_horizon_classification.png" alt="Classification Macro-F1 across look-ahead horizons" />
        <figcaption>Turn-direction Macro-F1 on all windows (a) and pre-turn onset (b).</figcaption>
      </figure>
    </div>

    <div class="kb-compare-grid">
      <figure class="kb-figure">
        <img src="{{ base_path }}/images/pelvis-yaw/fig6_confusion_matrix.png" alt="Confusion matrices comparing Persistence baseline and HistGradientBoosting" />
        <figcaption>Baseline vs. HistGradientBoosting at 0.4 s (all) and 1.0 s (pre-turn).</figcaption>
      </figure>
      <figure class="kb-figure">
        <img src="{{ base_path }}/images/pelvis-yaw/fig4_anatomical_ablation.png" alt="Comparison of different body-part sensor subsets across horizons" />
        <figcaption>Joint-subset comparisons across horizons for head, upper body, lower body, and full body.</figcaption>
      </figure>
    </div>

    <div class="kb-compare-grid">
      <figure class="kb-figure">
        <img src="{{ base_path }}/images/pelvis-yaw/fig1_lead_lag_and_pca.png" alt="Head-vs-pelvis lead-lag correlation and PCA variance" />
        <figcaption>Head-vs-pelvis lead-lag correlation and PCA variance (90% at 58 components).</figcaption>
      </figure>
      <figure class="kb-figure">
        <img src="{{ base_path }}/images/pelvis-yaw/fig5_feature_importance.png" alt="Joint-level feature importance ranking at 0.4 s" />
        <figcaption>Feature importance summed by joint at 0.4 s ahead.</figcaption>
      </figure>
    </div>

    <p class="kb-tech-strip">
      Tools: Python, scikit-learn, NumPy, pandas, Matplotlib, j-mex MOXI 15-sensor IMU suit (100 Hz), 5-fold GroupKFold.
    </p>
  </section>
</div>
