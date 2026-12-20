contract_role: da
## Dimension Scores

### D1: methodology_rigor
score: not_assessed

### D2: domain_accuracy
score: not_assessed

### D3: argumentative_coherence
score: block
trigger: "A headline claim rests on evidence that only partially supports it"
block_class: repairable

### D4: cross_disciplinary_relevance
score: not_assessed

### D5: writing_and_structure
score: not_assessed

### D6: venue_fit_and_contribution
score: not_assessed

## Review Body

### Calibration Status
`NOT_CALIBRATED`

### Criterion-Bound Judgements
- D3, part 1 (the audit claim: the shipped confidence is miscalibrated and wrong answers carry high confidence): MEETS. The evidence supports it, and I reproduced it independently (see the verification note). Decision-bearing: no.
- D3, part 2 (recalibration "substantially reduces" calibration error, rated "robust"): PARTLY_MEETS. It holds on v0.1 and v0.2 at seed 42, but the paper's own corrected v0.2.1 and its partition analysis weaken it. Decision-bearing: yes, but repairable by rewording.
- D3, part 3 (out-of-scope: "the gain comes from the threshold, not the hybrid"): DOES_NOT_MEET at the strength stated. At equal false-rejection cost the benchmark shows a tie, and the external check shows a reversal. Decision-bearing: yes. This is the basis of the D3 block.
- D3, part 4 (the hybrid improves error ranking): MEETS for the scope stated (one encoder, one fusion rule). Decision-bearing: no.
- D3, part 5 (generalisation: "the three problems separate cleanly"): DOES_NOT_MEET. One tool, one self-built corpus, one self-built benchmark. Decision-bearing: yes, repairable.
These judgements are not totalled, weighted or averaged.

### Genuine strengths
The paper is unusually candid. It reports the screening caveat, the external reversal, the v0.2.1 weakening, the post hoc Holm family, the annotator file-copying incident and the AI authorship of queries. It also pre-registers one external check. Under the numbers I could check, the audit leg holds. Independently recomputed from the stored per-query reproduction outputs (`research/results/baseline/reproduction-results.json`): 101/150 correct, 49 wrong answers at a mean confidence of 86.06%, 44.9% of them at 100%, and a 10-bin ECE of 0.323 on the 125 non-control queries. My critique is about what the out-of-scope and calibration evidence licenses, not about whether the numbers were transcribed correctly.

### Strongest Counter-Argument
Strip away the careful hedging and the paper says three things: a heuristic score was never a probability, isotonic regression fixes that in-distribution, and a tuned threshold rejects more out-of-scope requests than a fixed one. The first is conceded by the authors as expected. The second is a textbook result on 125–184 items. Because 73% of shipped confidences tie at the maximum, isotonic largely maps that block to its base rate, and the ranking actually gets worse. The third collapses under the paper's own controls. At equal false rejections the two scores tie on the benchmark (33/33 at 7; 37 vs 36 at the equal-cost thresholds stored for the external check). On external data, at equal cost, the ordering reverses (65% vs 77%). The headline "threshold, not hybrid" is therefore an operating-point artefact: one rule refuses 20 in-scope queries and the other refuses 11. It is amplified by 35 added out-of-scope queries, 70% of the out-of-scope set, that were screened on the exact raw score being thresholded. The pre-registered CLINC150 primary comparison repeats the unequal-cost comparison on general-domain requests with no in-scope cost. It therefore could not have tested the paper's out-of-scope claim. The only cost-controlled external number contradicts that claim. What remains is a carefully documented self-audit of one author-built tool, scored on an author-built, partly AI-written benchmark. It is engineering due diligence. The claim to a generalisable finding ("the three problems separate cleanly") rests on n = 1 system. The problem matters, because tools that run commands on Enter are dangerous, but the paper does not show a contribution beyond applying BM25, isotonic regression and threshold tuning. The audit leg survives. The attribution leg does not survive as stated.

### Answers to the ten questions
1. Is the problem important? Yes. A tool shows a confidence and runs the command on a single Enter, so confidently wrong destructive answers matter. Importance is not in dispute.
2. Is it only an engineering audit of one tool? Substantially, yes. One tool, one corpus, one platform, and the authors built all three. Calling it a study of "a shipped closed-set retriever" is a generalisation from n = 1.
3. Is novelty overstated? Mostly not, because the paper itself limits novelty to the "combination". The Discussion and Conclusion still phrase findings as general lessons.
4. Are the benchmarks too small or self-constructed? Both. There are 15 or 50 out-of-scope queries, only 10 of them terminal tasks; 59 queries are AI-drafted; and corpus, tool and benchmark come from the same people. The annotators are team members and friends.
5. Are the baselines weak or tuned unfairly? The fixed rule is a strawman for out-of-scope rejection, since any tuned threshold beats it. Shipped threshold and detector are tuned the same way, but they end up at different operating points, and the headline compares those points rather than the scores.
6. Could the results be artefacts of dataset construction? Partly, yes. I recomputed this from the stored v0.2 scores: 34 of the 35 added out-of-scope queries score below 6.5 on raw BM25, and 13 score exactly 0. The tuned thresholds rose from 5.42–6.19 (v0.1, before the additions) to 6.50–7.20 (v0.2). Even the "unscreened 15" check in v0.2 uses a threshold chosen on data dominated by the screened queries. The only cleanly unconditioned comparison is v0.1: 10 vs 7 of 15, p = 0.25.
7. Do the statistics support the claims? The audit and ranking claims, yes. The accuracy gain, no, which the paper itself calls fragile. The out-of-scope superiority, no, because once cost is matched there is a tie or a reversal. Everything except the external check and the annotation is exploratory and post hoc.
8. Is the CLINC150 comparison apt? Only as a far-out-of-distribution rejection check. Banking and travel intents share almost no vocabulary with a shell corpus. Without in-scope queries the rejection rate is unbounded by cost. The thresholds it inherits were inflated by the screened set, which favours the aggressive rule by construction.
9. Would a strong reviewer reject it, and why? A strong reviewer at a main venue would likely ask for major revision or reject. The reasons: limited methodological novelty, a self-built and partly screened benchmark, and an out-of-scope conclusion that the paper's own equal-cost and external evidence does not support. A findings, workshop or reliability-track venue is more plausible.
10. What single change would most improve it? Re-frame the out-of-scope comparison around score quality at matched cost. That means threshold-free AUROC, rejection at fixed false-rejection counts and FPR at a fixed in-scope retention, measured on a fresh out-of-scope set that was not screened on retrieval scores. It also needs terminal-task out-of-scope queries and an in-scope external set, so the cost can be measured.

### Ignored Alternative Explanations
1. Operating point, not score quality, explains the out-of-scope gap. The tuned shipped threshold accepts almost twice the false rejections (20 vs 11). The paper says so in passing ("comes mostly from accepting more false rejections"), but the abstract, Table 1 status and Conclusion still state the threshold result as a win.
2. Threshold inflation by screening explains the transfer. The screened queries concentrate below 7.39 and push the v0.2 tuned threshold up. A higher threshold rejects more CLINC150 requests whether or not the score separates out-of-scope requests better.
3. A base-rate mapping explains the calibration gain. Most mass sits in a single tied top bin, so isotonic largely replaces 99% with the bin's accuracy of about 70%. This is calibration-in-the-large, consistent with the drop in correctness AUROC.
4. Author-corpus phrasing overlap may inflate accuracy and in-scope confidence for every system, which compresses differences. The paper acknowledges this, but nothing tests it.

### Missing Stakeholder Perspectives
- Real users of the tool. No query logs, no user study, and no evidence of what users actually type.
- Security or operations practitioners, who would define the relative cost of a wrong command against a refusal that the threshold trade-off depends on.
- Independent annotators outside the project team.

### Unexamined Premise
The premise is that the displayed confidence is the right place to intervene. The tool runs a pre-filled command on one Enter, so the binding safety lever may be the execution design: confirmation or a dry run for risky commands. Calibration may not be the lever that matters. If so, the calibration results answer a secondary question. The paper raises this in the Discussion but does not evaluate it.

### Observations (Non-Defects)
- The accuracy and calibration targets are defined differently. For accuracy, a correct rejection counts as correct (it is among the 101/150). For ECE, it counts as outcome 0 with confidence 0. I reproduced 0.323 only under that coding; scoring rejections as correct gives 0.355. Both codings are defensible, but the paper should state which one it uses.
- Of the 49 "wrong answers", 11 are out-of-scope false accepts, at a mean confidence of about 72%. The other 38 are in-scope errors, at about 90%. Splitting them would sharpen the audit.
- The annotator file-copying incident is handled transparently by excluding the returned file. It needs no further action beyond what the paper reports.
- Stored external-check values match the paper. In `research/results/e1_clinc150_v1/summary.json` the tuned threshold rejects 86.02% and the detector 77.76% at their operating points; at the equal-cost thresholds the stored in-sample v0.2 rejections are 37 and 36 of 50. I confirmed these against the stored file but did not recompute them from raw scores.

#### CRITICAL
| # | Dimension | Issue Description | Evidence Anchor | Confidence | Field-Norm Boundary | Evidence-Crossing Rationale |
|---|-----------|-------------------|-----------------|------------|---------------------|-----------------------------|

#### MAJOR
| # | Dimension | Issue Description | Evidence Anchor | Confidence | Field-Norm Boundary | Evidence-Crossing Rationale |
|---|-----------|-------------------|-----------------|------------|---------------------|-----------------------------|
| M1 | D3 | The out-of-scope headline ("threshold, not hybrid") compares the rules at unequal operating points (20 vs 11 false rejections). At matched false rejections the benchmark ties (33/33 at 7), and externally at equal cost the ordering reverses (65% vs 77%). The abstract ("still beats"), Table 1 status and Conclusion overstate what the paper shows. | text: Sec. 5 Out-of-scope "On this benchmark, the gain comes from the threshold, not the hybrid." | 5 (recomputed from stored per-query scores) | Out-of-scope detectors are compared threshold-free (AUROC) or at a fixed operating point such as FPR at 95% TPR (Hendrycks and Gimpel 2017; Liang et al. 2018, ODIN). | The headline compares two thresholds that sit at different costs. The matched-cost comparisons the paper itself reports do not support the stated winner. |
| M2 | D3 | 35 of the 50 v0.2 out-of-scope queries were screened on the very raw BM25 score being thresholded. Recomputed: 34 of 35 score below 6.5 and 13 score 0. The tuned thresholds rose from 5.42–6.19 to 6.50–7.20. The "unscreened 15" confirmation applies thresholds tuned on screened-dominated data, so it is not independent. The only unconditioned evidence is 10 vs 7 of 15 (p = 0.25). | text: Sec. 5 Out-of-scope "threshold's lead over the detector therefore also appears on the unscreened queries, though 15 queries are few." | 4 (recomputed screening scores; threshold dependence inferred from the tuning protocol) | | |
| M3 | D3 | The pre-registered CLINC150 primary comparison again compares unequal-cost operating points. It uses general-domain (far-out-of-distribution) requests with no in-scope cost, and thresholds inflated by the screened set. It therefore cannot test the out-of-scope claim, and the only cost-controlled external comparison contradicts the benchmark ordering. | text: Sec. 4 External check "The primary comparison is the tuned threshold against the detector; a secondary one" | 4 (stored summary values confirmed, not recomputed from raw scores) | CLINC150's own evaluation reports in-scope accuracy jointly with out-of-scope recall (Larson et al. 2019). | Here only out-of-scope recall is measured, so the primary comparison cannot separate score quality from rejection aggressiveness. |
| M4 | D3 | Calibration is labelled "robust", yet the corrected v0.2.1 cuts the reduction to 58%, with the recalibrated ECE inside the noise floor on only 4 of 20 partitions. The main analysis stays on the version the authors know to be defective. | text: App. D v0.2.1 "The calibration result weakens: the recalibrated shipped ECE is within" | 5 (paper's own appendix) | | |
| M5 | D3 | The calibration gain is close to a base-rate mapping. Most confidences tie at the maximum, isotonic largely maps that block to its accuracy, and error ranking gets worse. It is an expected, textbook result, not a finding beyond the routine application of known techniques. | text: Sec. 5 Recalibration "ranking: correctness AUROC even drops (shipped, v0.1: 0.742 to 0.686), because each fold gets its own map." | 4 (inference from reported tie rates and AUROC) | | |
| M6 | D3 | The generalisation from one self-built tool, corpus and benchmark to a general lesson for shipped closed-set assistants exceeds the evaluation's scope. | text: Discussion "For a shipped closed-set assistant the three problems separate cleanly." | 4 (scope stated in Limitations) | | |
| M7 | D3 | The tool, corpus and benchmark come from the same people. 59 queries are AI-drafted and the annotators are team members, so artefacts of dataset construction are not ruled out for any headline claim. | text: Limitations "corpus and the benchmark were built by the same people, so queries may follow the corpus's phrasing more closely" | 4 (acknowledged by authors, untested) | | |
| M8 | D3 | Novelty is explicitly limited to a combination of standard measures and methods, and the attribution leg (M1 to M3) is weak. What remains distinguishable from routine BM25, isotonic and threshold tuning is thin for a main-venue research contribution. | text: Related Work "combination is what is new here, not any single method." | 3 (significance judgement; primarily a D6 matter) | | |

