# Independent Academic Review (ARS): "Confidently Wrong: Auditing and Recalibrating the Confidence of a Shipped Natural-Language-to-Shell Command Retriever"

**Manuscript reviewed:** `research/paper/acl_latex/content.tex` (787 lines, about 8,100 words, 32 cited references; 35 bibliography entries, 3 uncited), at commit `c28e299` on `research/improvement`.
**Date:** 2026-12-20.
**Method:** the Academic Research Skills (ARS) `academic-paper-reviewer` skill in `full` mode under its sprint contract, plus my own recomputation from the repository and checks of references against primary sources.

> **What this is not.** This is a simulated review written by AI models. No human reviewer took part. The verdicts below are not an acceptance decision, and no score in this document is an acceptance probability. Every seat ran on the same model family as each other and as the assistant that helped write the paper, so their errors may be correlated (see §1.3).

---

## 1. Overall assessment

### 1.1 Verdict in one paragraph

The paper asks a real question: what does the confidence number of a natural-language-to-shell tool mean, given that the tool runs the command when the user presses Enter? Its answer to the audit question is correct, and I reproduced it from scratch. The shipped percentage is badly miscalibrated, and wrong answers average 86% confidence. The paper is weaker when it attributes fixes to remedies.
- **Recalibration:** the improvement is real, but it is reported on a benchmark version the authors know to be defective, and its intervals are too narrow.
- **Out-of-scope rejection:** the headline ("the gain comes from the threshold, not the hybrid") compares two rules at different costs, on a set that was partly screened on the score being thresholded. The paper's own matched-cost and external evidence does not support that ordering.
- **Hybrid accuracy:** the significant result on v0.1 depends on an α tie-break that the paper describes differently from the code.

The ARS panel's mechanical decision is **Major Revision**, with no CRITICAL (rejection-level) issue. My independent checks agree. For a student-research workshop, the work becomes a good submission after text-only rescoping (§13 items M1–M6), and the new experiments make it stronger. For a main-track venue it is not ready without new independent data.

### 1.2 ARS panel result (mechanical, checker-verified)

```
dimension_verdicts: [D1=warn, D2=warn, D3=block, D4=warn, D5=warn, D6=warn]
fired_conditions: [F2, F3, F5]
da_critical_adjudications: []
editorial_decision=major_revision
```

| Dimension | Seat(s) | Score | Bound trigger (copied verbatim from the seat's paper-blind Phase 1 plan) |
|---|---|---|---|
| D1 methodology_rigor (mandatory) | Methodology | warn | "Metrics are recomputable and tuning is separated from test data, but intervals are missing on secondary results" |
| D2 domain_accuracy (mandatory) | Domain | warn | "field-standard baselines or evaluation sets are missing without adequate justification" |
| D3 argumentative_coherence (mandatory) | DA = block (repairable); Methodology = warn | **block** | DA: "A headline claim rests on evidence that only partially supports it" |
| D4 cross_disciplinary_relevance (high) | Perspective | warn | "adjacent-field literature is thin or missing" |
| D5 writing_and_structure (normal) | Journal-Fit (EIC) | warn | from the seat's Phase 1 warn trigger |
| D6 venue_fit_and_contribution (mandatory) | Journal-Fit (EIC) | warn | "…clears the venue-type bar but is incremental or narrowly scoped" |

- **F2** (any mandatory dimension is block; severity 90) decides the outcome: major_revision.
- **F1** (fatal block) did not fire, because the DA classed its block as `repairable`.
- **Accept condition:** F0 (accept) did not fire either.
- **Devil's Advocate:** its CRITICAL table is empty. There were therefore no DA CRITICAL items to adjudicate, and the Accept-versus-CRITICAL escalation does not apply.

### 1.3 How the review was run (provenance and deviations, disclosed)

| Item | Status |
|---|---|
| Skill version | `academic-paper-reviewer` **v1.11.1**, installed from ARS commit `e79085d` (2026-09-25). The official repository is now at v3.24.6 (2026-12-13). You chose to keep the installed copy. |
| Checkpoint | The Phase 0 field analysis and the four configuration cards were shown to you. You confirmed "Run as proposed" before Phase 1 started. |
| Sprint contract | `reviewer/reviewer_full/v2`. Validated by `check_sprint_contract.py`, which passed with three warnings: D1, D2 and D6 each have only one eligible judge. |
| Phase 1 (paper-blind) | Five seats, each in a fresh subagent context. Each read only its agent file, the contract and the metadata. `check_phase_conformance.py --phase1-only` passed 5/5 on the first run. |
| Phase 2 (paper-visible) | Five cards. `check_phase_conformance.py` passed 5/5 on the first run, and again when I re-ran it myself. |
| Synthesis | `editorial_synthesizer_agent` ran in a fresh context. `check_panel_synthesis.py` passed (`PANEL-SYNTHESIS: PASS`), and again when I re-ran it myself. |
| Provenance (`review-panel-provenance/1.0`, validated: PASS) | role_separated **true**; fresh_context **true** (within this panel attempt only); blind_to_peer_outputs **true**; model_family_distinct **false**; provider_distinct **false**; human_distinct **false**. Correlated-error disclosure: *"All model-executed review seats used one model family; role separation does not remove correlated-error risk."* |
| Venue binding | No author-confirmed target context exists, so every seat disclosed `criteria_binding_unavailable`. No claim of fit with any venue's official criteria is made. |
| Cross-model check | Not run: `ARS_CROSS_MODEL` is unset. |
| Calibration status | `NOT_CALIBRATED`. The skill's reviewer scores have not been measured against real editorial decisions. |
| Read access deviation | The Methodology and DA seats were allowed read-only access to `research/experiments`, `research/results` (JSON only) and the benchmark data, so they could test reproducibility. All seats were forbidden from reading any `.md` audit or review file, including my earlier reports. |
| Panel files | [`research/paper/ars_panel_2026-12-20/`](research/paper/ars_panel_2026-12-20/README.md): `*.phase1.md`, `*.phase2.md`, `synthesis.md` (decision letter, roadmap, acronym attachment), `provenance.json`, `contract.json`, and `meth_work/`. Copied from the session scratchpad; the copy is byte-identical. |

**The skill has five seats; the requested report has seven perspectives.** The skill has seven *agents*, but only five are review *seats*: Journal-Fit (EIC), Methodology, Domain, Perspective and the Devil's Advocate. The other two are the field analyst and the editorial synthesizer. Your seven perspectives map onto them as follows:

| Your perspective | Source |
|---|---|
| R1 Technical / algorithmic | **Not an ARS seat.** Written by me (the orchestrator) from my own code reading and recomputation, plus the Methodology seat's D3 findings. |
| R2 Experimental / statistical | ARS Methodology seat (D1, D3) |
| R3 Novelty / literature | ARS Domain seat (D2), plus my reference audit (§8) |
| R4 Reproducibility / practical | **Not an ARS seat.** Written by me from my reproduction work, plus the Methodology seat's reproduction receipts and the Perspective seat's practical findings. |
| R5 Writing / presentation | ARS Journal-Fit seat (D5, D6) |
| R6 Independent domain expert | ARS Perspective seat (D4): a usable-security and human-automation-trust researcher |
| R7 Devil's Advocate | ARS Devil's Advocate seat (D3) |

R1 and R4 did not pass through the sprint contract or the conformance checkers, and the mechanical decision in §1.2 does not use them.

---

## 2. Contribution

The paper makes four claims:
1. **An audit** of the confidence shown by a released BM25 command retriever. It reports accuracy 101/150 (67.3%), an expected calibration error (ECE) of 0.323 / 0.293, and a mean confidence of 86% on wrong answers.
2. **Recalibration.** Cross-validated isotonic regression cuts ECE by 79% / 78%, and the Brier skill score goes from below zero to positive.
3. **Out-of-scope rejection.** A tuned threshold on the shipped score rejects more out-of-scope requests than a hybrid BM25 + MiniLM detector (46/50 vs 34/50 on v0.2).
4. **Hybrid fusion.** BM25 + MiniLM ranks errors better (AURC/AUGRC), while its accuracy gain is labelled "fragile".

A pre-specified external check on CLINC150, frozen at tag `e1-protocol-v1` before scoring, and a two-annotator agreement study (κ = 0.98) support these claims.

**Assessment.** The contribution is an *evaluation* of one artefact: the paper proposes no new method. It says so itself ("the combination is what is new here, not any single method"). Its value lies in its care and transparency:
- every tuned quantity is fitted on development folds only;
- tied confidences are handled in the risk-coverage metrics;
- the external analysis was frozen before scoring;
- adverse results are reported in the paper body.

The panel and I agree that the *audit leg* is a sound, reproducible empirical finding. The *attribution legs* (calibration and out-of-scope rejection) are overstated as written.

---

## 3. Novelty

- **Methods:** none are new. BM25, MiniLM bi-encoder retrieval, min-max fusion, isotonic, Platt and histogram calibration, ECE, AURC/AUGRC, McNemar with Holm correction, and threshold tuning are all standard.
- **Application:** the new part is applying this reliability toolkit to a released natural-language-to-command tool that runs commands on Enter. I found no prior paper that audits calibration of a shipped NL-to-shell retriever.
- **Closest prior work:**
  - The NLC2CMD competition (Agarwal et al., PMLR 133) used a confidence-weighted metric. One entry, AINixCLAISimple, used TF-IDF retrieval with a logistic-regression confidence adjuster.
  - Spiess et al. (ICSE 2025, verified) showed that code LLMs are miscalibrated and that Platt scaling repairs much of it. **This paper does not cite it.**
  - Stengel-Eskin & Van Durme (TACL 2023, vol. 11, pp. 1213–1231) studied calibration in semantic parsing. It is in `references.bib` but never cited.
- **Verdict:** the novelty is enough for a student-research workshop or an applied-reliability track. It is not enough for a main ACL, EMNLP or ICSE track. The paper's own claim to novelty is suitably modest, but the Discussion and Conclusion phrase findings as general lessons (Journal-Fit W2, DA M6).

---

## 4. Technical correctness

The system description matches the code: `cli/search.js` and `cli/index.js`, with BM25 at k1 = 1.2 and b = 0.75, a +15 substring bonus, `confidence = min(round(s/8·100),100)`, and a 30% refusal threshold. The research code does what the paper says, with the following exceptions. I verified each one in the code; none invalidates a headline number.

| # | Finding | Evidence | Effect |
|---|---|---|---|
| T1 | **The α tie-break is described differently from the code.** The paper says "ties go to 0.5" (`content.tex:515`). The code (`research/experiments/run_hybrid.js:78–89`) chooses the tied α *closest to* 0.5. | My recomputation from the cached BM25 and dense scores. The code's rule reproduces the paper exactly: α = [0.3, 0.3, 0.3, 0.3, 0.5], 79/110, discordant pairs (7, 0). Under the literal wording ("0.5 if tied, otherwise the first maximum"), v0.1 fold 2 picks α = 0.2. That gives 77/110, discordant pairs (7, 2), and an exact McNemar p of about 0.18 instead of 0.0156. | The paper's only Holm-significant accuracy result (v0.1 hybrid vs BM25, Holm-adjusted 0.047) depends on a tie-breaking convention in one fold. The selected α values are disclosed, and 19 of 20 v0.1 partitions give p = 0.016 under the code's rule, so the result is real under that rule. It is not robust to the rule, and the stated rule is wrong. |
| T2 | **The noise floor is mislabelled.** The paper says the floor uses "the same confidences and n" (`content.tex:174–175`). The code simulates it from the *isotonic* confidences (`review_r1_b_calibration.js:40–42`). | I read the code. The Methodology seat recomputed the floor from the raw confidences: 0.034 / 0.032 (95th percentiles 0.053 / 0.051). | The "five to six times the noise floor" for the raw ECE (`content.tex:240`) is conservative. Against the correct floor it is about 9×. The direction of the claim is unaffected, but the description is wrong. |
| T3 | **The bootstrap holds each calibrator fixed.** | `review_r1_b_calibration.js:45–46` resamples pooled out-of-fold predictions with each fold's isotonic map frozen. The Methodology seat refitted the maps inside 2,000 resamples. | The intervals widen from [44, 84]% to [28.8, 86.1]% on v0.1, and from [52, 87]% to [42.3, 87.5]% on v0.2. They still exclude zero. The precision claimed in Table 1 and the abstract is overstated. |
| T4 | **The calibration target is not defined in the paper.** | The `phase1_common.js` hit maps count only answered-and-correct as a hit. A correctly rejected out-of-scope query is a *non-hit* at confidence 0, yet it counts as *correct* in the 101/150 accuracy. | This definition reproduces 0.323 / 0.293. Counting correct rejections as hits gives 0.355 / 0.385 (my figures; the DA reproduced 0.355). Either coding is defensible; the paper must state which it uses. Found independently by me, the Methodology seat (W5) and the DA. |
| T5 | **The equal-cost thresholds are not exactly equal.** | Stored s4 = 5.4377 refuses 10/159 in-scope queries; fused4 = 0.9179 refuses 11/159. | Disclosed in the paper; minor. |

---

## 5. Methodology

**Sound:**
- Five-fold stratified cross-validation (seed 42), with α, thresholds and calibrators selected on development folds only, then repeated on 20 partitions.
- The 25 verbatim-intent controls are excluded from headline numbers.
- ECE is reported with three estimators, Brier skill is measured against an out-of-fold base-rate forecaster, and risk-coverage metrics are tie-aware.
- Exact McNemar tests, with a mid-p sensitivity check.
- The external analysis was genuinely pre-registered: tag `970c54f` precedes the scoring commit `63d71af`.
- The Methodology seat called the design "unusually careful for a paper of this size". I agree.

**Weak:**
1. **Benchmark dependence and self-authorship.**
   - v0.2 contains v0.1, so the two share their 121 answerable queries.
   - 59 of the 209 queries were drafted by an AI agent.
   - The tool, corpus and benchmark were built by the same people, and the annotators are team members or friends.
   - Methodology W2 and DA M7 raise this. The paper discloses it.
2. **The out-of-scope set was screened on the thresholded score** (§6, the central methodological weakness).
3. **The hybrid detector's features were chosen on the full data.** The paper discloses this (Methodology W7). It matters because the external equal-cost result in the hybrid's favour inherits the same choice.
4. **The statistics are exploratory.** The Holm family of four comparisons was fixed after the results were seen. About a dozen other verdicts in Table 1 sit on uncorrected intervals (Methodology W6).
5. **The external check measures rejection only.** It has no in-scope cost (Methodology W3, DA M3).
6. **Exact-match scoring** under-credits equivalent commands. It also over-credits 3–4 POSIX commands that would fail in PowerShell; the paper discloses this.

---

## 6. Experimental validity

### 6.1 The 35 added out-of-scope queries (special scrutiny requested)

| Fact | Status |
|---|---|
| 35 of the 50 v0.2 out-of-scope queries were added after v0.1 and kept only if their raw BM25 score was ≤ 7.39 (disclosed in the paper). | Paper |
| s-quantiles of the 35 added queries: [0, 0, 4.42, 4.99, 7.39]. **34 of 35 fall below the main tuned threshold of 6.4952.** At least a quarter score exactly 0; the DA counted **13 of 35 at exactly 0**. | **Independently reproduced** (by me and, separately, by the DA) |
| s-values of the 15 original out-of-scope queries: [0, 0, 0, 0, 4.24, 4.94, 4.94, 5.10, 5.24, 5.32, 5.44, 5.83, 6.84, 7.30, 7.88]. 12 of 15 are below 6.4952, and the maximum (7.88) is *above* the 7.39 screening cap. | **Independently reproduced** |
| 24 of the 134 in-scope v0.2 queries also score below 7.39. | **Independently reproduced** |
| The tuned thresholds rose from v0.1 [6.19, 5.42, 5.42, 5.42, 5.42] to v0.2 [6.4952, 6.4952, 6.4952, 7.1978, 6.4952]. Four of the five folds share one value. | **Independently reproduced**; matches the stored E1 thresholds exactly |
| The paper's check on the "15 unscreened" queries applies thresholds tuned on v0.2, where screened queries make up 70% of the out-of-scope set. | Inference (DA M2); I agree |
| Methodology S4: removing the 35 screened queries leaves a 72.8% ECE reduction (0.2669 → 0.0727, n = 149). | Seat-computed; I have not re-run it |

**Interpretation.** The screening rule selects out-of-scope queries that the shipped-score threshold rejects easily. It also raises the threshold, which is then carried over to CLINC150. Both effects favour the tuned shipped threshold *by construction*.

The only comparison that this construction leaves untouched is v0.1, before the queries were added: tuned threshold 10/15 vs detector 7/15. That difference is not significant (p = 0.25 by the DA's count).

The screening does **not** drive the recalibration finding (Methodology S4). It does undermine the paper's ordering of the out-of-scope rules.

### 6.2 The CLINC150 comparison (special scrutiny requested)

- **What it tests.** It is apt only as a far-from-domain rejection check. CLINC150 banking and travel intents share almost no vocabulary with a shell corpus. Zhang et al. (NLP4ConvAI 2022, verified) separate in-domain from out-of-domain out-of-scope requests, a distinction a reviewer will expect the paper to engage. CLINC150 contains only the out-of-domain kind; the paper does not engage that work (Domain W2).
- **No in-scope items.** The rejection rate is therefore unbounded by cost. The primary comparison, each rule at its own v0.2 operating point (86.02% vs 77.76%), mostly shows that the tuned threshold rejects more readily: on v0.2 it refuses 20 in-scope queries against the detector's 11.
- **Matched cost reverses the order.** The only cost-matched external comparison favours the hybrid: 64.56% vs about 77%, a difference of −12.5 points [−16.2, −8.9].
- **The paper partly concedes this.** The Discussion says "Which score to threshold is not settled". But the abstract ("the threshold still beats the detector") and the Conclusion ("a better retriever was not needed for out-of-scope requests") overstate it. The Methodology, DA and Journal-Fit seats all flag this (synthesis SC-3).

### 6.3 Benchmark selection and dataset quality

- **No field dataset.** There is no anchor to NL2Bash, NLC2CMD or NL2SH. The paper's reason, that those benchmarks are Linux-only, is weaker than stated: 145 corpus records are marked `os: ["all"]`, which I verified (Domain W1).
- **Few terminal-task out-of-scope queries.** Only 10 of the 50 out-of-scope queries are terminal tasks the corpus does not cover; 34 are everyday requests (Perspective W2). The practically relevant out-of-scope case is therefore barely measured.
- **Annotation agreement is partly by construction.** κ = 0.98 and 0.9674 are confirmed only against `research/results/annotation/annotation_results.json`. The codebook adopts the benchmark's own definitions, so some agreement is built in.

### 6.4 Baseline fairness

- **The fixed rule is a straw man** for out-of-scope rejection: any tuned threshold beats it.
- **The shipped threshold and the detector are tuned the same way**, but they end up at different operating points (DA question 5).
- **No standard out-of-scope detector** is compared, such as kNN or Mahalanobis distance on the MiniLM embeddings (Domain W4).
- **No NL-to-shell retrieval baseline** is compared, such as TF-IDF with a logistic-regression confidence (Domain W5).
- **No generative LLM baseline**, although the framing sets retrieval against generation (my earlier audit; DA).

---

## 7. Statistics

- **Correct:** the Methodology seat recomputed every exact McNemar p, mid-p, asymptotic p and Holm-adjusted value in the family table, and every Wilson and Clopper–Pearson interval quoted. All match.
- **Intervals too narrow** for recalibration (T3).
- **"Robust on both versions" is not a replication**, because v0.2 contains v0.1 (Methodology W2).
- **Multiple testing is post hoc:** the Holm family was fixed after the results were seen, and Table 1's verdict column reads as confirmatory (Methodology W6).
- **Power:**
  - The v0.1 accuracy result rests on 7 discordant queries.
  - The v0.2 hybrid-over-BM25 result rests on 8. Its significance flips with the choice of test: exact p = 0.070, mid-p 0.039.
  - The v0.1 result is also sensitive to the α tie-break (T1).
  - Card et al. (EMNLP 2020) argue that comparisons this small are underpowered. The paper cites that work but does not report a power analysis.
- **The base-rate mapping question is unresolved.** About 73% of shipped confidences tie at the maximum. Isotonic regression largely maps that block to its accuracy (about 70%), and correctness AUROC *drops* from 0.742 to 0.686. The DA (M5) calls the gain calibration-in-the-large, a textbook effect. The Methodology seat credits the evaluation design. The synthesizer recorded this as an **unresolved dissent** for the author to answer. My view: both are right. The ECE reduction is real, but it carries little ranking information, and the paper should say so in the main text.

---

## 8. Literature and citation audit

I checked all 35 bibliography entries against primary or official sources (ACL Anthology, PMLR, AAAI OJS, NeurIPS proceedings, arXiv, DOI and publisher pages, and the ISSTA 2026 table of contents). **No fabricated reference was found.**

| Key | Verified | Notes |
|---|---|---|
| lin-etal-2018-nl2bash | LREC 2018, L18-1491 | OK |
| agarwal2021nlc2cmd | PMLR 133:302–324; arXiv 2103.02523 | OK. The paper says the TF-IDF entry came "within 12% of the best". That uses the team's best variant (0.472 against 0.532). The team's final leaderboard entry was 0.429, because the "+Adjusted Conf" model failed to upload. The claim is accurate but should say which number it uses. |
| westenfelder2025nl2sh | NAACL 2025 long, pp. 11135–11147 | The Anthology lists **5** authors; the arXiv and PDF author line lists **6** (including Miguel Tulla). The bib follows the paper and documents the choice. Acceptable, but some style checkers will flag it. |
| li2026quotebench | arXiv 2608.13547 | OK (preprint) |
| vo2024execution | arXiv 2405.06807 | OK (preprint; no venue) |
| yu2026bashcoderr1 | **ISSTA 2026 table of contents** (conference-publishing.com/toc/ISSTA26): "…Bash **Script** Generation…"; arXiv 2606.27733 says "…Bash **Code** Generation…"; arXiv comment "Accepted to ISSTA 2026" | **The bib title is correct: it follows the version of record.** This reverses my earlier audit, which wrongly asked for the title to be "fixed". The DOI 10.1145/3832094 is listed but did not resolve when the project checked it; omitting it is reasonable. |
| wang2026bm25wins | arXiv 2607.26497 | Exists. Uncited. |
| notaro2024commandrisk | arXiv 2412.01655 | Exists. **Uncited, although the paper uses a command-risk classifier** (Domain W7). Cite it in the Risky-wrong-answers paragraph. |
| card2020littlepower | EMNLP 2020, pp. 9263–9274 | OK |
| robertson2009bm25 | FnTIR 3(4):333–389, DOI 10.1561/1500000019 | OK (Crossref's re-deposit differs; the choice is documented in the bib) |
| reimers-gurevych-2019-sentence | EMNLP-IJCNLP 2019, pp. 3982–3992 | OK |
| wang2020minilm | NeurIPS 33, pp. 5776–5788 | OK |
| guo2017calibration | ICML 2017, PMLR 70:1321–1330 | OK |
| naeini2015ece | AAAI 29, DOI 10.1609/aaai.v29i1.9602 | OK |
| zadrozny2002isotonic | KDD 2002, pp. 694–699 | OK |
| zadrozny2001binning | ICML 2001, pp. 609–616 | OK (pages from secondary listings; flagged in the bib) |
| platt2000probabilistic | Advances in Large Margin Classifiers, pp. 61–74 | OK |
| brier1950verification | Monthly Weather Review 78:1–3 | OK |
| geifman2017selective | NeurIPS 30 | OK |
| geifman2019aurc | ICLR 2019, arXiv 1805.08206 | OK as a citation for AURC, which some sources attribute to the earlier Geifman et al. 2018 preprint of this same work |
| traub2024overcoming | NeurIPS 2024 spotlight, DOI 10.52202/079017-0076 | OK (introduces AUGRC; correctly used) |
| hendrycks2017baseline | ICLR 2017 | OK |
| kamath-etal-2020-selective | ACL 2020, pp. 5684–5696 | OK |
| larson-etal-2019-evaluation | EMNLP-IJCNLP 2019, pp. 1311–1316 | OK |
| dong-etal-2018-confidence | ACL 2018, pp. 743–753 | OK |
| stengel-eskin2023calibrated | TACL 11:1213–1231 | Exists. **Uncited, and it is directly relevant** (Domain W3). |
| somov2025texttosql | AAAI 39(23):25137–25145 | OK |
| mcnemar1947note, holm1979simple, wilson1927probable, cohen1960coefficient | Classic papers; metadata as in the bib | OK |
| zhang2022shellfusion | ICSE 2022, DOI 10.1145/3510003.3510131 | OK |
| zhou2023docprompting | ICLR 2023 | OK |
| agarwal2020clai | arXiv 2002.00762 (IBM; 8 authors) | OK |
| roelofs2022mitigating | AISTATS 2022, PMLR 151:4036–4054 | OK |

**Missing work a reviewer will expect** (all confirmed to exist by the panel or by me):
- Spiess et al., ICSE 2025, "Calibration and Correctness of Language Models for Code" (arXiv 2402.02047). This is the closest calibration precedent.
- Zhang et al., NLP4ConvAI 2022, which distinguishes in-domain from out-of-domain out-of-scope intents.
- Human-factors work (Perspective W1):
  - Vasconcelos et al., ACM TOCHI 2024 (DOI 10.1145/3702320): generation-probability highlighting did not help programmers.
  - Zhang, Liao & Bellamy, FAT* 2020: showing confidence improved trust calibration but not decision accuracy.
  - Parasuraman & Riley 1997 and Lee & See 2004, on how far users rely on automation.
  - Akhawe & Felt, USENIX Security 2013, on warning habituation (Perspective W3).
- Standard out-of-scope detectors: kNN or Mahalanobis on the embeddings, and the energy or ODIN family. Conformal or risk-controlled selective prediction, for example CICC (den Hengst et al., 2024), which gives coverage guarantees the F1-tuned threshold lacks.
- InterCode (NeurIPS 2023 Datasets & Benchmarks) for executable Bash evaluation.
- Recent work on command safety. The CARE (arXiv 2607.21642) and SABER (arXiv 2606.01317) preprints exist; I did not check their contents.

**Citation-to-claim support.** Every cited claim I checked is supported by its source: NLC2CMD's confidence-weighted metric and TF-IDF entry, AUGRC's motivation, CLINC150's composition, and Kamath et al.'s calibrator-based abstention. I found no misattributed citation.

---

## 9. Reproducibility

| Result | Status | How verified |
|---|---|---|
| 101/150 = 67.3% accuracy; 49 wrong answers | **Independently reproduced** | My own scorer using `cli/search.js` on the benchmark; also reproduced by the Methodology and DA seats |
| Mean confidence on wrong answers 86.1; 44.9% (22/49) at 100 | **Independently reproduced** | As above |
| v0.1: 72/110 answerable correct, 4/15 OOD; v0.2: 95/134, 17/50 | **Independently reproduced** | My scorer |
| ECE 0.323 / 0.293; top-bin shares 77% / 63%, accuracy 70% / 73%, mean confidence 99 | **Independently reproduced** | My code (same hit definition as T4) and the Methodology seat's |
| Isotonic ECE 0.069 / 0.063, reductions 79% / 78% | **Independently reproduced** | sklearn: 0.0697 / 0.0627. Methodology seat with the repository library: 0.0692 / 0.0630 (78.6% / 78.5%). The stored value of 78.56% rounds to 79%. |
| Brier skill raw −0.227 / −0.058, recalibrated 0.205 / 0.325 | **Independently reproduced** | My code; matches the stored file |
| Tuned-threshold out-of-scope results (10/15 with 9/110 refused; 46/50 with 20/134 refused) and per-fold thresholds | **Independently reproduced** | My F1-max cross-validation from the stored fold assignments |
| CLINC150 shipped-score rejection: P1 25.31 / 25.53 / 86.02 (one fold 92.2) / 64.56%; P2 19.1 / 19.8 / 83.4 / 59.7% | **Independently reproduced** | Recomputed from `cli/search.js` scores on the frozen query files |
| Hybrid v0.2: α = 0.5 in every fold; 101/134 correct; discordant (7, 1); detector 34/50 rejected at 11 refused | **Independently reproduced** | From the cached BM25 and dense scores |
| Hybrid v0.1: 79/110; discordant (7, 0); detector 7/15 rejected at 6 refused | **Reproduced under the code's tie-break only** (T1) | From the cached scores |
| McNemar, Holm, Wilson and Clopper–Pearson values | **Recomputed by hand by the Methodology seat** | From the discordant counts |
| Hybrid detector on CLINC150 (77.76%; equal-cost 37 vs 36 of 50 in-sample) | **Confirmed only in stored files** | `research/results/e1_clinc150_v1/summary.json`. Recomputing would need 5,500 new embeddings. |
| κ = 0.98 / 0.9674 | **Confirmed only in stored file** | `research/results/annotation/annotation_results.json` |
| Bootstrap CIs, AURC/AUGRC, the 20 partitions, the v0.2.1 table, noise floors | **Confirmed only in stored files** (noise floor recomputed by the Methodology seat; see T2) | Not re-run by me |

**Infrastructure.** The repository has guard assertions, a claim tracer (`trace_claims.js`), frozen-input hashes and a clean-clone reproduction log. `node --test research/tests/*.test.js` passes 24/24. Reproducibility is far above typical student work.

---

## 10. Paper-to-code discrepancies

| # | Paper says | Code or data says | Severity |
|---|---|---|---|
| D1 | α "ties go to 0.5" (`content.tex:515`) | The tied value closest to 0.5 is chosen (`run_hybrid.js:78–89`) | Moderate: it decides a significance result (T1) |
| D2 | Noise floor "with the same confidences" (`content.tex:174–175`) | Simulated from the isotonic confidences (`review_r1_b_calibration.js:40–42`) | Minor: conservative (T2) |
| D3 | Calibration target not stated | Hit = answered and correct; a correct rejection is a non-hit at confidence 0 (`phase1_common.js`) | Minor: undefined (T4) |
| D4 | Bootstrap intervals presented without qualification | The calibrator is held fixed across resamples | Moderate: intervals too narrow (T3) |
| D5 | Title and abstract say "shipped" | Headline numbers use the repository corpus: 431 records, 279 visible on Windows. The released 1.0.1 package has 380 records, 240 visible on Windows; the 51 extra records were never published. | Moderate: framing (Journal-Fit W1). The paper discloses this in §3 and reports a released-corpus rerun (88/150). |
| D6 | (not discussed) | The packaged snippet `killall -9 node` has no `os` field, so it is indexed on every OS; telemetry reports `success: true` before the command runs; a failed command exits 0 (`cli/index.js:73–81`) | Minor for the paper; relevant to its safety framing |

No claim about the shipped retriever's behaviour is contradicted by `cli/search.js` or `cli/index.js`.

---

## 11. Seven reviewer reports

### R1: Technical / algorithmic (orchestrator-authored; not an ARS seat)

**Summary.** The algorithms are implemented as described, apart from the four description gaps in §4 (T1–T4).

**Main concern.** The α tie-break (T1). The paper's single Holm-significant accuracy result is conditional on a convention the paper misstates. Under the stated rule, v0.1 fold 2 selects α = 0.2, and p rises from 0.0156 to about 0.18.

**Secondary concerns:**
- Min-max fusion is keyed by command string, so the fused top-1 score equals 1.0 whenever both retrievers agree. That compresses the hybrid detector's score range near the top.
- The +15 substring bonus makes the shipped score bimodal, which is why 64–73% of confidences tie at the maximum. Any monotone recalibration can then do little more than calibrate the tied block in aggregate.

**Requests:**
- Correct the tie-break text and report the v0.1 result under both rules.
- Show the distribution of the fused score.
- State the hit definition.

**Recommendation:** minor revision on technical grounds. These are description fixes; no result is wrong under the code's rule.

### R2: Experimental / statistical (ARS Methodology seat; D1 warn, D3 warn)

**Strengths:**
- Calibration is measured against proper references: an out-of-fold no-skill forecaster, a noise floor and three estimators.
- The external check was pre-registered, with intervals clustered by intent.
- The stored results reproduce, and the screening does not drive the recalibration result (S4).

**Weaknesses:**
- **W1 (Major):** the bootstrap ignores the variance of fitting the calibrator; refit intervals are [28.8, 86.1]% and [42.3, 87.5]%.
- **W2 (Major):** "robust on both versions" is not a replication, and the weakest case carries the label (v0.2.1: 58%, within the noise floor on 4 of 20 partitions).
- **W3 (Major):** the external primary comparison cannot rank the detectors, yet the Conclusion leans on it.
- **W4 (Minor):** the noise floor is mislabelled.
- **W5 (Minor):** the calibration target is not defined.
- **W6 (Minor):** verdict labels sit on uncorrected intervals.
- **W7 (Minor):** the detector features were chosen on the full data.

**Arithmetic receipts:** AR1–AR6 are consistent. AR7 cannot be computed, because the asymptotic p of 0.034 is printed without its statistic.

**Overall:** directionally supported; precision overstated in places.

### R3: Novelty / literature (ARS Domain seat; D2 warn)

**Strengths:**
- NLC2CMD is described accurately.
- The novelty claim is hedged, and the 2026 preprints are real.
- The general-domain nature of the external check is disclosed.

**Weaknesses:**
- **W1 (Major):** no anchor to a field dataset, and the "Linux-only" justification is weaker than stated.
- **W2 (Major):** CLINC150 is far-from-domain, and the paper does not engage the work showing that in-domain out-of-scope requests are the hard case.
- **W3 (Major):** prior calibration studies of code and semantic-parsing models (Spiess et al. 2025; Stengel-Eskin & Van Durme 2023) are not cited.
- **W4 (Minor):** no standard out-of-scope detector is compared.
- **W5 (Minor):** no NL-to-shell retrieval baseline.
- **W6 (Minor):** "OOD" and "out-of-scope" are used interchangeably.
- **W7 (Minor):** command-risk work is not cited.
- **W8 (Minor):** the BashCoder-R1 entry is only partly verified. **Resolved by me in the paper's favour:** the ISSTA 2026 table of contents uses the bib's title.

### R4: Reproducibility / practical (orchestrator-authored; not an ARS seat)

**Reproducibility:** excellent. Every headline number I recomputed from code matched (§9). The remaining unverified figures are only in stored files and are clearly logged.

**Practical concerns:**
- The headline configuration was never published (D5).
- The paper's motivating hazard is a destructive command at maximum confidence, but the shipped `killall -9 node` snippet is indexed on every OS (D6).
- The fixed version (`product/1.1`) is unpublished, so current users still see the uncalibrated number. The paper's ethics statement is therefore accurate, but no mitigation is available to them.
- The Perspective seat adds three points:
  - W4: the editable pre-filled prompt is the real point of human oversight, and the paper never analyses it.
  - W5: the trade-off between running wrong commands and refusing valid ones is never turned into a cost-weighted view a practitioner could use to choose a threshold.
  - W2: only 10 of 50 out-of-scope items are terminal tasks.

**Recommendation:** release the recalibration map in the product, or say plainly that no user-facing fix has shipped. Add a cost-weighted threshold-selection figure.

### R5: Writing / presentation (ARS Journal-Fit seat; D5 warn, D6 warn)

**Strengths:**
- The claims table carries an explicit status for each claim.
- Adverse results are reported in the body.
- Real pre-specification.
- Exact reproduction of the tool's baseline (0/150 mismatches).
- Candid disclosure of annotation conditions.
- A specific Limitations section.

**Weaknesses:**
- **W1 (Major):** "shipped" framing, although the evaluated corpus was never shipped.
- **W2 (Major):** "separate cleanly" and "three different remedies" overstate the result.
- **W3 (Major):** headline numbers come from the defective v0.2.
- **W4 (Major):** the contribution is thin above workshop level.
- **W5 (Major):** the abstract and Results are too dense (a dozen or more numbers, unexplained shorthand).
- **W6 (Minor):** "audit" implies an independence that a self-audit lacks.
- **W7 (Minor):** the appendix figures include the controls.
- **W8 (Minor):** "OOD" is overloaded.
- **W9 (Minor):** the abstract oversells the external check.
- **W10 (Minor):** LaTeX source comments name internal revision logs, which is an anonymity risk.

**Venue view:** a reasonable fit for a student-research workshop; too narrow for a main ACL-family track; would need reframing for an applied IEEE or Springer audience.

### R6: Independent domain expert (ARS Perspective seat: usable security and trust in automation; D4 warn)

**Strengths:**
- Calibration metrics are kept apart from claims about users.
- The safeguards use PowerShell's own mechanisms (`-Confirm`, `-WhatIf`).
- The tool is audited as released.
- Safety evidence is reported without claiming the tool is safe.

**Weaknesses:**
- **W1 (Major):** no engagement with research on human trust in automation or on displaying confidence. The paper's significance assumes the displayed number changes what users do, and the cited HCI evidence suggests it may not.
- **W2 (Major):** out-of-scope practical relevance is low (10 of 50 are terminal tasks; CLINC is general-domain).
- **W3 (Minor):** recommended confirmations ignore warning habituation, and about 20 of 121 answered v0.1 commands are high or critical risk.
- **W4 (Minor):** the editable prompt is not analysed as the point of oversight.
- **W5 (Minor):** no cost-weighted trade-off view.
- **W6 (Minor):** abstract notation is hard for adjacent fields.
- **W7 (Minor):** the motivating harm is reported only as raw counts.

### R7: Devil's Advocate (ARS DA seat; D3 block, repairable; 0 CRITICAL, 8 MAJOR)

§12 gives the full case. MAJOR items:
- **M1:** unequal-cost out-of-scope headline.
- **M2:** screening on the thresholded score.
- **M3:** CLINC150 primary comparison at unequal cost, with no in-scope cost.
- **M4:** "robust" recalibration weakens on v0.2.1.
- **M5:** the calibration gain is close to a base-rate mapping.
- **M6:** over-generalisation from one system.
- **M7:** dataset-construction artefacts are not ruled out.
- **M8:** thin novelty.

### Where the reviewers disagree, and how it was resolved (by evidence, not by vote)

| Point | Positions | Resolution |
|---|---|---|
| Is the audited configuration "the shipped tool"? | Journal-Fit W1: no. Perspective S3: praises auditing the tool as shipped. | **Journal-Fit upheld.** The synthesizer and I agree: §3 states that 51 of the evaluated records were never released, and the released-corpus rerun gives 88/150, not 101/150. Perspective S3 is right about the *code*, wrong about the *corpus*. |
| How severe is the abstract density problem? | Journal-Fit W5: Major. Perspective W6: Minor. | Both severities are kept. Made must-fix because the Journal-Fit seat owns D5. |
| D3: block or warn? | DA: block (repairable). Methodology: warn. | Settled mechanically by the contract's worst-score rule. Both agree on substance; they differ only on whether the out-of-scope overstatement is "only partially supported" or "worded more strongly than licensed". I side with the DA: the matched-cost evidence contradicts the headline ordering, it does not merely weaken it. |
| Is the calibration gain only a base-rate mapping? | DA M5: yes, textbook. Methodology S1/S4: the evaluation is sound. | **Unresolved in the panel.** My view: both hold (§7). The fact that correctness AUROC drops is the decisive evidence, and it belongs in the main text. |
| BashCoder-R1 citation | Domain W8 and my earlier audit: title mismatch. Project bib: follows the version of record. | **Project upheld**, from the primary source (ISSTA 2026 table of contents). |

---

## 12. Devil's Advocate: the rejection case

*From the DA card, condensed. The DA's own words are marked as quotes.*

Strip away the hedging and the paper makes three claims:
1. A heuristic score was never a probability. The authors concede this was expected.
2. Isotonic regression fixes that in-distribution. This is a textbook result on 125–184 items. Because 73% of confidences tie at the maximum, isotonic largely maps that block to its base rate, and the ranking gets worse.
3. A tuned threshold rejects more out-of-scope requests than a fixed one. This *"collapses under the paper's own controls."*
   - At equal false rejections the two scores tie on the benchmark. The DA's computation gives 33/33 at 7; at the stored equal-cost thresholds it is 37 vs 36.
   - On external data at equal cost, the ordering reverses (65% vs 77%).
   - The headline is therefore an operating-point artefact, amplified by 35 out-of-scope queries (70% of the set) that were screened on the very score being thresholded.

The pre-registered CLINC150 comparison repeats the unequal-cost design on general-domain requests with no in-scope cost, so it *"could not have tested the paper's out-of-scope claim."* What remains is a carefully documented self-audit of one author-built tool, scored on an author-built, partly AI-written benchmark. The claim to a general lesson (*"the three problems separate cleanly"*) rests on a single system.

**The ten questions you asked:**

| # | Question | DA answer (my verdict where it differs) |
|---|---|---|
| 1 | Is the problem important? | Yes: tools that run a command on Enter make confidence safety-relevant. |
| 2 | Is it only an engineering audit of one tool? | Substantially yes: one tool, one corpus, one platform, all built by the authors. |
| 3 | Is novelty overstated? | Mostly not in Related Work; yes in the Discussion and Conclusion. |
| 4 | Are the benchmarks too small or self-constructed? | Both: 15 or 50 out-of-scope queries (10 terminal tasks), 59 AI-drafted queries, annotators from the team. |
| 5 | Are baselines weak or tuned unfairly? | The fixed rule is a straw man. Both tuned rules are tuned the same way but compared at different costs. No standard out-of-scope detector or generative baseline. |
| 6 | Could the results be artefacts of dataset construction? | Partly. Out-of-scope ordering: yes (screening). Recalibration: no (Methodology S4). |
| 7 | Do the statistics support the claims? | The audit and ranking claims, yes. The accuracy gain, no (fragile, and it depends on the tie-break). Out-of-scope superiority, no. |
| 8 | Is the CLINC150 comparison apt? | Only as a far-from-domain rejection sanity check; it cannot rank the detectors. |
| 9 | Would a strong reviewer reject it? | At a main venue, major revision or reject. At a workshop or findings venue, plausible after rescoping. |
| 10 | What single change would most improve it? | Re-frame the out-of-scope comparison around score quality at matched cost (AUROC; rejection at a fixed false-rejection count), on a fresh terminal-domain out-of-scope set **not** screened on retrieval scores, with in-scope items in the external check. |

**DA's unexamined premise.** The binding safety lever may be the execution design (confirm or dry-run risky commands), not calibration.

**Adjudication.** The DA listed no CRITICAL items, and I agree none is warranted. Every MAJOR item is repairable: M1–M4 and M6 by rescoping text, M2 and M3 fully only with new data. The rejection case succeeds against the paper's *attribution* claims as written. It fails against the *audit* claim, which I reproduced exactly.

---

## 13. Major revisions (must fix)

Ordered by importance. "Text" means no new experiment is needed.

| # | Revision | Source | Type |
|---|---|---|---|
| M1 | Restate the out-of-scope result at matched cost. Lead with the equal-cost comparisons, including the external reversal; make the operating-point comparison descriptive; remove "still beats" and "a better retriever was not needed". | Methodology W3; Journal-Fit W2; DA M1, M3 (synthesis R3) | Text |
| M2 | Report v0.2.1 alongside v0.2 in the abstract and Table 1, or make v0.2.1 primary. | Journal-Fit W3; Methodology W2; DA M4 (R4) | Text |
| M3 | Rescope "separate cleanly" and "three different remedies" to this benchmark; open the Conclusion with the robust audit finding. | Journal-Fit W2; DA M6 (R2) | Text |
| M4 | Make the evaluated configuration explicit: either the released corpus is primary, or retitle and reframe ("…with its development corpus"). | Journal-Fit W1 (R1) | Text |
| M5 | Fix the four description errors: the α tie-break (and report v0.1 under both rules), the noise-floor wording, the calibration-target definition, and that the bootstrap holds the map fixed. | My T1–T4; Methodology W4, W5 | Text plus a small re-run |
| M6 | Shorten the abstract to three or four numbers with units, define "equal cost", and give each Results paragraph a one-sentence takeaway. | Journal-Fit W5; Perspective W6 (R5) | Text |
| M7 | Refit calibrators inside each bootstrap resample; report the wider intervals and recompute the hybrid ECE test the same way. | Methodology W1 (R6) | Re-analysis on existing data |
| M8 | Replace "robust on both versions" with a criterion that does not double-count shared items; stratify the 59 added queries. | Methodology W2 (R7) | Re-analysis on existing data |
| M9 | Add in-scope items to the external check, or state where the result is reported that it cannot rank the detectors. | Methodology W3; DA M3 (R8) | New data, or text |
| M10 | Evaluate out-of-scope rejection on in-domain terminal tasks not covered by the corpus, not screened on retrieval scores; otherwise scope all out-of-scope conclusions to far-from-domain requests. | Domain W2; Perspective W2; DA question 10 (R9) | New data, or text |
| M11 | Cite and position against Spiess et al. 2025 and Stengel-Eskin & Van Durme 2023, and present recalibration as confirming a known pattern in a new setting. | Domain W3 | Text |

## 14. Minor revisions

- Use "out-of-scope (OOS)" consistently; keep "OOD" for the cited literature (Journal-Fit W8, Domain W6).
- Add "general-domain, rejection-only" to the abstract's external-check sentence (Journal-Fit W9).
- Call it a self-audit or case study (Journal-Fit W6, DA M7).
- Regenerate the appendix figures without the controls, or label them (Journal-Fit W7).
- Rename Table 1's verdict column as descriptive, or correct every row that carries a verdict (Methodology W6).
- Cite Notaro et al. 2024 where the risk classifier is used (Domain W7).
- Add human-factors references and soften any implied user effect (Perspective W1, W3).
- State that the NLC2CMD "within 12%" figure uses the team's best variant (0.472), not its leaderboard entry (0.429).
- Report the motivating harm (a destructive command at maximum confidence) as a rate with an interval (Perspective W7).
- Split the 49 wrong answers into 11 out-of-scope false accepts (about 72% confidence) and 38 in-scope errors (about 90%) (DA observation).
- State in the main text that correctness AUROC falls after recalibration (DA M5).
- Strip LaTeX source comments before any source upload (Journal-Fit W10).
- Define the acronyms the ARS check flags. AUGRC, AURC, NL2SH, CLAI and TLDR are never defined, and ECE is defined after its first use (`synthesis.md` attachment). This is advisory; some flags are LaTeX artefacts (ONLY, LOG, NEEDS).

## 15. Additional experiments (by value per cost)

1. **A fresh terminal-domain out-of-scope set** (about 100 queries), written by people outside the project and not screened on any retrieval score. For example, NL2Bash utterances whose commands have no corpus record. Report AUROC and rejection at fixed false-rejection counts. This addresses M1, M10 and DA M2 in one experiment.
2. **An in-scope external set** paired with CLINC150, so the external check measures both error types (M9).
3. **Standard out-of-scope detectors** on the MiniLM embeddings (kNN, Mahalanobis) and a **conformal / risk-controlled** rejection rule with a coverage guarantee (Domain W4).
4. **Refit-bootstrap** and **v0.1 under both tie-breaks** (M5, M7). These cost minutes on existing data.
5. **A generative baseline**: a small local LLM producing PowerShell, with its own confidence signal. This substantiates the retrieval-versus-generation framing.
6. **Dense-only confidence as a fourth remedy.** The stored file `research/results/phase1/phase1_t1_controls_excluded.json` shows the MiniLM-only confidence already has a raw ECE of 0.104 / 0.084, against 0.323 / 0.293 for the shipped score. The paper does not report this. *(Confirmed only in the stored file.)*
7. **A small user study** (even n ≈ 20) on whether a calibrated number or a risk prompt changes what people execute. This is the paper's own stated motivation (Perspective W1).

## 16. Publication suitability

These are simulated assessments, not acceptance probabilities. No venue binding was confirmed, so none of this claims fit with a specific call's official criteria.

| Venue type | Current draft | After M1–M6 (text only) | After M1–M11 plus experiments 1–2 |
|---|---|---|---|
| ACL / EACL / NAACL Student Research Workshop | Borderline (the overstated attribution claims would draw criticism) | **Good fit**: a careful, honest, reproducible evaluation | Strong |
| Applied IEEE / Springer conference (non-selective) | Likely acceptable on rigour; needs a cut to the page limit and reframing for a non-NLP audience | Acceptable | Acceptable |
| Main-track ACL / EMNLP / NAACL, ICSE / FSE, or a good journal | Not ready | Not ready (single self-built system, thin novelty) | Possible as a short or findings paper only with independent data, a second system or a user study |

**Practical points:**
- Submit to one venue only: the repository plans EACL SRW, ICMIB/Springer and IEEE, and all three forbid dual submission.
- The public, named repository makes double-blind review fragile.
- The extensive AI involvement is disclosed, as required, but some reviewers will discount the work for it.

## 17. Final recommendation

**Major Revision.** This is the mechanical ARS decision (F2, from a repairable D3 block), and my independent verification agrees with it.

- **The core audit is correct and reproducible.** I recomputed it from scratch, the panel checked it independently, and nothing contradicts it.
- **The remedy attributions are overstated as written:**
  - the out-of-scope ordering is an artefact of operating point and screening;
  - the recalibration precision and "robust" label are too strong, given v0.2.1 and the fixed-map bootstrap;
  - the v0.1 accuracy significance depends on an α tie-break the paper misstates.
- **Most of the fix is rescoping text** (M1–M6 and M11, perhaps two to three days of work). That would make the paper a good student-research-workshop submission. The new out-of-scope data (experiment 1) is the single change that would most improve it, and the precondition for anything beyond a workshop.
- **No fabrication, mis-citation or result contradicted by the code was found.**

---

*Panel files are in [`research/paper/ars_panel_2026-12-20/`](research/paper/ars_panel_2026-12-20/README.md): the five Phase 1 and Phase 2 cards, `synthesis.md` (Editorial Decision Letter with Revision Roadmap R1–R9 / S1–S24 and the acronym attachment), `provenance.json`, `contract.json`, and the Methodology seat's `meth_work\` scripts. No existing repository file was modified to produce this review.*
