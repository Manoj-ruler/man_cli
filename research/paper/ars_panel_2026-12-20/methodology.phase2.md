contract_role: methodology
## Dimension Scores

### D1: methodology_rigor
score: warn
trigger: "Metrics are recomputable and tuning is separated from test data, but intervals are missing on secondary results"

### D2: domain_accuracy
score: not_assessed

### D3: argumentative_coherence
score: warn
trigger: "some are worded more strongly than the evidence licenses"

### D4: cross_disciplinary_relevance
score: not_assessed

### D5: writing_and_structure
score: not_assessed

### D6: venue_fit_and_contribution
score: not_assessed

## Review Body

I reviewed this as a statistician working on calibration and selective prediction with small samples. The design is unusually careful for a paper of this size. Calibrators, fusion weights and thresholds are fit on development folds and applied once to the held-out fold. The paper reports a simulated noise floor, a Brier skill score against an out-of-fold no-skill forecaster, three ECE estimators, risk-coverage areas that account for ties, exact McNemar tests with a mid-p sensitivity check, a repeat over 20 fold partitions, and one external check frozen before scoring. Most post-hoc choices are disclosed as exploratory.

To check reproducibility I loaded the repository's stored result files and the shared analysis library (read-only) and recomputed the headline shipped-confidence numbers. Scripts and outputs are in the scratchpad `meth_work` folder. The following matched the paper exactly:
- 101/150 correct, and 49 wrong answers, none of them controls;
- mean confidence 86.06% for wrong answers, 22/49 of them shown at 100%, and 73.3% of all v0.1 outputs at 100%;
- non-control ECE 0.3230 and 0.2926 raw, 0.0692 and 0.0630 after isotonic recalibration (reductions 78.6% and 78.5%);
- top-bin shares 0.768 and 0.630, with mean confidence 0.994 and accuracy 0.698 and 0.733.

I also checked the reported test statistics by hand from the discordant counts. Some counts are stated in the paper; others I inferred as the only splits consistent with the reported p values:
- 7–0 gives exact p = 0.0156;
- 1–7 gives exact p = 0.0703, mid-p 0.039, and an uncorrected chi-square of 4.5 with p ≈ 0.034;
- 9–3 gives exact p = 0.146 and mid-p 0.092;
- 14–3 gives exact p = 0.0127;
- 3–0 gives p = 0.25; 17–0 gives p ≈ 1.5e-5; 14–2 gives p ≈ 0.0042 (mid-p 0.0024); 16–7 gives p ≈ 0.093.

Every Holm-adjusted value in Table 6 follows from these. The Wilson intervals [0.9, 23.6]%, [16.8, 21.7]%, [81.0, 85.6]%, [75.4, 80.6]% and [17.5, 22.4]%, and the Clopper–Pearson lower bound of 63% for 8/8, all recompute correctly. So the fatal reproducibility trigger does not fire. The remaining issues are about whether the uncertainty statements are valid and whether some conclusions are worded too strongly.

### W1: Recalibration intervals ignore calibrator-fitting variance
**Severity**: Major
**Evidence Anchor**: table: Table 1 (tab:claims), row "Shipped confidence: ECE before $\to$ after isotonic"
**Confidence**: 4 — I read the bootstrap code and re-ran the bootstrap with the calibrators refit

The relative ECE reductions (−79% [44, 84] and −78% [52, 87]) are computed by `research/experiments/review_r1_b_calibration.js` lines 45–46. The script resamples the pooled out-of-fold predictions while keeping each fold's fitted isotonic map fixed. The interval therefore leaves out the main small-sample source of variance in a recalibration effect: fitting the map itself.

I re-ran the bootstrap with the same fold labels, refitting the nested isotonic maps inside each of 2,000 resamples. The intervals widen to [28.8, 86.1]% on v0.1 and [42.3, 87.5]% on v0.2. The lower bounds fall by 15 and 10 points. The effect still excludes zero, so the direction survives, but the precision claimed in Table 1 and the abstract is overstated.

The fixed-map bootstrap also gives the one-sided bound p ≤ 0.0001 for the hybrid ECE reduction in the Holm family (Table 6). That bound is probably also optimistic.

Fix: refit every calibrator (and, ideally, the thresholds) inside each bootstrap resample, or combine resampling with the 20 fold partitions. Report those intervals, and recompute the hybrid ECE test the same way.

### W2: "Robust on both versions" is not a replication
**Severity**: Major
**Evidence Anchor**: text: Table 1 caption "``robust'' means the interval excludes zero on both versions"
**Confidence**: 4 — the dependence is stated in the manuscript

Table 1 calls a result "robust" when its interval excludes zero on both v0.1 and v0.2. But §3 says that v0.2 contains all of v0.1 and that the two share their 121 answerable queries. Agreement across the two versions therefore largely re-tests the same items with 59 added queries. It is not independent evidence.

The label is also least secure where it carries the most weight. The shipped-confidence recalibration is marked "robust" while it sits outside the Holm family. On the corrected v0.2.1 its reduction drops to 58%, and the recalibrated ECE is within the noise floor's 95th percentile on only 4 of 20 partitions (Table 7).

Fix: drop the two-version criterion as a robustness label. Report the 59 added queries as a separate stratum, and state robustness from the refit intervals of W1 together with the partition distribution.

### W3: The external primary comparison cannot rank the two detectors, yet the conclusion leans on it
**Severity**: Major
**Evidence Anchor**: text: §6 Conclusion "a better retriever was not needed for out-of-scope requests"
**Confidence**: 4 — this follows directly from how the check is designed

CLINC150 contributes only out-of-scope items. The pre-specified primary comparison is each rule at its own v0.2 operating point. With no in-scope items, it mostly shows that the tuned threshold refuses more readily: it accepted 20 false rejections on v0.2, against 11 for the detector. It says little about which score separates in-scope from out-of-scope requests.

The only cost-matched comparisons are:
- on the benchmark, in-sample, with 35 of the 50 out-of-scope queries screened for low BM25 scores — a tie at 7 false rejections and 43 vs 37 at 15;
- on CLINC150 at equal v0.2 cost, where the order reverses (−12.5 points [−16.2, −8.9]).

The opening sentence of the Conclusion ("a better retriever was not needed for out-of-scope requests") and the abstract's "the threshold still beats the detector" are worded more strongly than this evidence allows. The Discussion is more accurate ("Which score to threshold is not settled").

Fix: make the equal-cost comparison the headline external result, and present the operating-point comparison as descriptive. State in the Conclusion that the cost-matched evidence on unscreened requests favours the hybrid feature. Add in-scope items, for example a held-out in-scope set, so that the external check can measure both kinds of error.

### W4: Noise floor for the raw ECE uses the recalibrated confidences
**Severity**: Minor
**Evidence Anchor**: text: §5 The shipped confidence "is five to six times the noise floor of a perfectly calibrated forecaster at this size"
**Confidence**: 5 — I read the code and recomputed the floor

The paper describes the floor as a perfectly calibrated forecaster "with the same confidences and n". In code (`review_r1_b_calibration.js`, the `floors` loop), the floor simulates outcomes from the isotonic confidences. So the 0.064 and 0.050 used to describe the raw ECE come from a different confidence distribution.

Simulating from the raw shipped confidences (2,000 draws, seed 7) gives a mean floor of 0.034 on v0.1 and 0.032 on v0.2 (95th percentiles 0.053 and 0.051). Against those, the raw ECE is about 9 to 9.5 times the floor. The claim is conservative but mislabelled.

Fix: report a floor for each confidence distribution, or say that the floor quoted is the one for the recalibrated confidences.

### W5: The binary target being calibrated is not defined
**Severity**: Minor
**Evidence Anchor**: absence: §4 Methods (Metrics and statistics) — expected a definition of the correctness outcome used as the calibration and Brier target, including how correctly rejected out-of-scope and ambiguous queries are scored; checked §3 Benchmark, §4 Methods, Table 1 caption, Figure 2 caption, Appendix A
**Confidence**: 4 — confirmed against `phase1_common.js`

The code sets the hit to 1 only for CORRECT and AMBIGUOUS_CORRECT. An out-of-scope request that is correctly rejected therefore counts as a miss at confidence 0 for calibration. It counts as correct in the 101/150 accuracy (93 + 4 + 4).

That choice is defensible, since the target is the probability that the shown answer is correct. But it is never stated, and it means the calibration population includes 15 and 50 out-of-scope items whose outcome is fixed at 0.

Fix: define the outcome in §4. Report calibration on in-scope queries alone as a sensitivity check.

### W6: Status labels are attached to uncorrected intervals outside the test family
**Severity**: Minor
**Evidence Anchor**: text: §4 Methods "confidence's recalibration and the tuned shipped threshold are outside this family"
**Confidence**: 3 — this is a judgement about how the results are presented

Only four comparisons per version are Holm-corrected, and that family was fixed after the results were seen. Table 1 still gives verdicts such as "robust" to about a dozen uncorrected interval-based contrasts. These are spread over three ECE estimators, three calibrators, two splits, 20 partitions and three benchmark versions.

The paper discloses all of this, but the table's verdict column reads as confirmatory.

Fix: rename the column as descriptive (for example "interval excludes 0"), or extend the correction to every row that carries a verdict.

### W7: Detector features were chosen on the full data
**Severity**: Minor
**Evidence Anchor**: text: §4 Protocol "a leak that may flatter the detector's figures"
**Confidence**: 4 — disclosed by the authors

The hybrid detector's features were chosen by looking at class means on all the data. The paper discloses this. It matters most for W3, because the external equal-cost result that favours the hybrid feature inherits the same choice.

Fix: choose the features inside the development folds (nested), or freeze them on v0.1 and evaluate on the 59 added queries only.

### S1: Calibration is judged against proper references
**Evidence Anchor**: text: §4 Methods "against an out-of-fold no-skill forecaster that predicts the development base rate"

Brier skill against an out-of-fold base rate, a simulated noise floor, equal-mass and sweep estimators, and the observation that recalibration lowers correctness AUROC (0.742 to 0.686) together guard against the usual mistake of reading a low ECE as informativeness.

### S2: A pre-registered external check with intervals clustered by intent
**Evidence Anchor**: text: §4 External check "One analysis was specified and frozen in a tagged commit before any of its"

The external check was frozen before scoring, and its intervals resample at the intent level. This handles dependence within intents correctly.

### S3: Stored results are reproducible from released code
**Evidence Anchor**: dataset: research/results/review_r1/review_r1_b_calibration.json (baseline_confidence.controls_excluded)

The stored values (ECE 0.323→0.0692 and 0.2926→0.0630; floors 0.0641 and 0.0495; Brier skill −0.227 / 0.2048 and −0.0578 / 0.3274) matched my independent recomputation from the committed benchmark, fold and reproduction files.

### S4: The screened out-of-scope queries do not drive the recalibration result
**Evidence Anchor**: dataset: research/datasets/termassist_bench_v0.2_validated.json (35 out-of-scope queries added in v0.2)

I re-ran the v0.2 nested isotonic analysis without the 35 out-of-scope queries that were screened for low BM25 scores (n = 149). The reduction is still 72.8% (0.2669 → 0.0727), against 78.5% with them. Without all 59 added queries, the same 125 v0.1 items give 0.0485 after recalibration under v0.2's folds, against 0.0692 under v0.1's folds. This confirms that the fold partition is a material source of variance in the recalibrated ECE (see W1), not the screening.

## Arithmetic Receipts

### AR1
procedure_id: grim
evidence_anchor: text: §5 The shipped confidence "The published baseline answers 67.3\% of all 150 v0.1 queries correctly"
reported_inputs: proportion 67.3% (one decimal), n = 150, binary outcome per query
assumptions: binary 0/1 outcome per query as the paper defines accuracy; rounding rule unstated but the value is not on a rounding boundary
derivation: k/150 for k = 100, 101, 102 gives 66.667%, 67.333%, 68.000%; 101/150 = 67.333% rounds to 67.3
derived_value_or_range: 101/150 = 67.333%
comparison_rule: reported value reachable if some k/150 falls in the one-decimal rounding interval
rounding_interval: [67.25%, 67.35%)
nearest_achievable: 100/150 = 66.667%, 101/150 = 67.333%, 102/150 = 68.000%
status: consistent

### AR2
procedure_id: grim
evidence_anchor: text: §3 Corpus "Rerun with the released corpus, 17 of the 150 v0.1 answers change"
reported_inputs: accuracy 58.7% (one decimal), n = 150, binary outcome per query
assumptions: same binary accuracy definition as AR1; rounding rule unstated but the value is not on a boundary
derivation: k/150 for k = 87, 88, 89 gives 58.000%, 58.667%, 59.333%; 88/150 rounds to 58.7
derived_value_or_range: 88/150 = 58.667%
comparison_rule: reported value reachable if some k/150 falls in the one-decimal rounding interval
rounding_interval: [58.65%, 58.75%)
nearest_achievable: 87/150 = 58.000%, 88/150 = 58.667%, 89/150 = 59.333%
status: consistent

### AR3
procedure_id: grim
evidence_anchor: text: §5 The shipped confidence "44.9\% of them are shown at 100\%"
reported_inputs: share 44.9% (one decimal) of the 49 wrong answers, binary at-100% indicator
assumptions: n = 49 wrong answers as stated in the same sentence; rounding rule unstated, not a boundary case
derivation: k/49 for k = 21, 22, 23 gives 42.857%, 44.898%, 46.939%; 22/49 rounds to 44.9
derived_value_or_range: 22/49 = 44.898%
comparison_rule: reported value reachable if some k/49 falls in the one-decimal rounding interval
rounding_interval: [44.85%, 44.95%)
nearest_achievable: 21/49 = 42.857%, 22/49 = 44.898%, 23/49 = 46.939%
status: consistent

### AR4
procedure_id: grim
evidence_anchor: text: Appendix D Results "98.7\% agreement"
reported_inputs: raw agreement 98.7% (one decimal), n = 78 items, binary agree indicator
assumptions: n = 78 items as stated for the primary kappa; rounding rule unstated, not a boundary case
derivation: k/78 for k = 76, 77, 78 gives 97.436%, 98.718%, 100.000%; 77/78 rounds to 98.7
derived_value_or_range: 77/78 = 98.718%
comparison_rule: reported value reachable if some k/78 falls in the one-decimal rounding interval
rounding_interval: [98.65%, 98.75%)
nearest_achievable: 76/78 = 97.436%, 77/78 = 98.718%, 78/78 = 100.000%
status: consistent

### AR5
procedure_id: grim
evidence_anchor: text: §5 The shipped confidence "carry a mean confidence of 86\%"
reported_inputs: mean 86% (integer precision), n = 49 wrong answers, confidence printed as an integer percentage 0 to 100
assumptions: integer-valued displayed confidence as specified in §3 (round of s/8 times 100); rounding rule unstated, not a boundary case
derivation: achievable means are S/49 for integer S; S = 4214 gives 86.000, and the granularity 1/49 = 0.0204 is finer than the interval width 1, so the value is reachable; the repository gives 86.06
derived_value_or_range: means S/49 with S in [4190, 4238] round to 86
comparison_rule: reported value reachable if some S/49 falls in the integer rounding interval
rounding_interval: [85.5, 86.5)
nearest_achievable: 4213/49 = 85.980, 4214/49 = 86.000, 4217/49 = 86.061
status: consistent

### AR6
procedure_id: grim
evidence_anchor: table: Table 2 (tab:acc), Hybrid row, v0.2 cell "101/134 (75.4)"
reported_inputs: 101/134 printed as 75.4% (one decimal), n = 134 in-scope queries
assumptions: binary hit per query; rounding rule unstated, not a boundary case
derivation: 101/134 = 75.373%, neighbours 100/134 = 74.627% and 102/134 = 76.119%
derived_value_or_range: 101/134 = 75.373%
comparison_rule: reported percentage must equal the printed fraction rounded to one decimal
rounding_interval: [75.35%, 75.45%)
nearest_achievable: 100/134 = 74.627%, 101/134 = 75.373%, 102/134 = 76.119%
status: consistent

### AR7
procedure_id: p_from_test_statistic
evidence_anchor: text: Appendix B Test choice "exact $p=0.070$, mid-p 0.039, asymptotic"
reported_inputs: asymptotic McNemar p 0.034 for 1 vs 7 discordant queries; no test statistic value printed
assumptions: chi-square family with 1 df is implied by the asymptotic McNemar test; the statistic and continuity-correction choice are not stated
derivation: the paper does not print the statistic, so the bounded procedure cannot start from a reported statistic; an uncorrected value derived from the counts would be 4.5 with p about 0.034, but that is a derived input, not a reported one
derived_value_or_range: not derived from reported inputs
comparison_rule: recompute p from the reported statistic and df, then compare at the printed precision
tail_convention: upper-tail
status: not_computable
not_computable_reason: missing_reported_value
