## Contract Paraphrase

D1 (methodology_rigor, mandatory, owned by my seat): I will judge whether the study design, data construction, and statistical reporting would hold up for a reliability-evaluation study in this field. From a methodology standpoint this means the evaluation sets are built before and independently of the system being tuned, the confidence-quality metrics are defined precisely enough to recompute, the estimators of calibration error are reported with their binning choices and their small-sample bias and variance acknowledged, uncertainty is reported as intervals rather than bare point estimates, paired comparisons use paired tests, any tuning of thresholds or recalibration maps is separated from the data used to report results, and a reader could rerun the pipeline from released code and data.

D2 (domain_accuracy, mandatory, domain seat): Claims must agree with the current evidence in the field, prior work must be described faithfully, and technical terms and previously reported results must be stated correctly. My seat does not score this, but methodological claims that rest on a misdescribed prior method or a misnamed metric will be flagged to the domain seat.

D3 (argumentative_coherence, mandatory, shared with the devil's-advocate seat): The central thesis must be internally consistent and each claim must be supported by the evidence actually presented. From a methodology standpoint I will check that the strength of every stated conclusion matches the statistical support behind it, that differences within noise are not described as improvements, and that no conclusion depends on a comparison the design cannot license.

D4 (cross_disciplinary_relevance, high, perspective seat): Framing, definitions, and implications should be understandable to readers in neighbouring fields, and any claim that crosses disciplines should be backed. I do not score this dimension.

D5 (writing_and_structure, normal, editor seat): Organisation, clarity, figure and table quality, and adherence to venue conventions. I do not score this dimension, though I may note tables whose reported quantities cannot be reconciled with one another.

D6 (venue_fit_and_contribution, mandatory, editor seat): The work must fit its venue and offer an original and significant contribution for that readership. I do not score this dimension, and with no venue binding supplied I make no venue-alignment claim.

## Scoring Plan

### D1: methodology_rigor
dimension_id: D1
what_to_look_for: Pre-specified and frozen evaluation sets with documented construction and labelling; precise definitions of accuracy, coverage, selective-risk and calibration metrics including bin count, binning scheme, and handling of empty bins; recognition that binned expected calibration error is biased and high-variance at small n, with debiased or bin-free alternatives (Brier score, classwise or adaptive binning, reliability diagrams with counts) and bootstrap confidence intervals; strict separation of any recalibration fitting or threshold tuning from reported test data via held-out splits or nested cross-validation; paired tests such as McNemar or paired bootstrap for system comparisons on the same items; correction or explicit acknowledgment of multiple comparisons; a stated sample-size or power rationale; and released code, data, seeds and configuration sufficient to recompute every reported number.
what_triggers_block: Recalibration parameters or decision thresholds fitted on the same items used to report post-calibration metrics without held-out or cross-validated estimation, or a headline calibration-error comparison reported as an improvement with no interval, no paired test, and no sensitivity analysis to binning choice despite a sample too small for the estimator to be stable.
what_triggers_warn: Metrics are recomputable and tuning is separated from test data, but intervals are missing on secondary results, only one binning configuration is shown, multiplicity across several post-hoc comparisons is not addressed, or the sample-size rationale and power for the reported differences are not discussed.
what_triggers_fatal: Reported headline numbers cannot be reproduced from the released artefacts or are contradicted by them, or the evaluation items were selected or relabelled after observing system outputs in a way that determines the headline result.

### D3: argumentative_coherence
dimension_id: D3
what_to_look_for: Each headline conclusion traced to a specific analysis whose uncertainty supports the stated strength; differences inside overlapping intervals described as inconclusive rather than as gains; generalisation claims limited to what the evaluation sets can license; alternative explanations such as base-rate shifts, label noise, dataset artefacts and baseline under-tuning considered before attributing effects to the proposed method; and consistency between abstract, results, and limitations.
what_triggers_block: A central claim is stated as an established improvement or finding while the paper's own reported uncertainty, sample size, or comparison design cannot distinguish it from noise or from an obvious confound, and the text does not acknowledge this.
what_triggers_warn: Conclusions are directionally supported but some are worded more strongly than the evidence licenses, a plausible alternative explanation is not discussed, or scope of generalisation beyond the tested data is overstated in a secondary claim.
what_triggers_fatal: The central thesis is contradicted by the paper's own reported results, or the main conclusion depends on a comparison that is internally inconsistent across sections.

criteria_binding_unavailable

[CONTRACT-ACKNOWLEDGED]
