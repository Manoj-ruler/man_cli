# Academic Audit Comparison: Original Audit vs ARS Independent Review

**Compared:**
- **Original audit (A):** `RESEARCH_PAPER_REVIEW.md`, together with §24–25 of `COMPLETE_PROJECT_AND_RESEARCH_AUDIT.md`. It was written by me, as a single reviewer, with my own re-scoring script.
- **ARS review (B):** `INDEPENDENT_ACADEMIC_REVIEW_ARS.md`. This combines the five-seat `academic-paper-reviewer` v1.11.1 panel under its sprint contract, the editorial synthesis, and my further recomputation and checks of references against primary sources.

**Date:** 2026-12-20. **Manuscript:** `research/paper/acl_latex/content.tex` at `c28e299`.

**Caveat on independence.** The same model family produced both A and B. The ARS seats had no access to A: they were forbidden from reading any `.md` audit file. I did see A while orchestrating B. Agreement between the two is therefore weaker evidence than agreement between unrelated human reviewers would be. Disagreements below are settled by evidence (code, data, primary sources), never by counting votes.

---

## 1. Where they agree

| # | Point | A | B (seats) | Evidence |
|---|---|---|---|---|
| 1 | The audit finding is correct: 101/150, 86.1% mean confidence on wrong answers, ECE 0.323 / 0.293 | Reproduced | Reproduced by me, the Methodology seat and the DA | Three separate recomputations from code and data |
| 2 | The contribution is an evaluation of one artefact, not a method; novelty suits a workshop, not a main track | §3, §13 | Journal-Fit W4, DA M8, Domain S2 | The paper's own "combination" sentence |
| 3 | Screening the out-of-scope set on the BM25 score favours the shipped-score threshold | §5 weakness 2 | DA M2, Methodology W7 (context) | Recomputed: 34/35 below 6.4952 (§6.1 of B) |
| 4 | Headline numbers should not sit on v0.2 while the corrected v0.2.1 is buried in an appendix | §10 item 4 | Journal-Fit W3, Methodology W2, DA M4 | `content.tex` Appendix D |
| 5 | The calibration target (hit definition) is not stated | §5 weakness 5 | Methodology W5, DA observation | `phase1_common.js` hit maps; 0.323 vs 0.355 |
| 6 | The abstract is too dense, and the Conclusion's first sentence overstates the result | §8 | Journal-Fit W2 and W5, Methodology W3, Perspective W6 | Abstract text |
| 7 | The external check is general-domain and measures rejection only | §5 weakness 6 | Methodology W3, Domain W2, DA M3 | §3 External check |
| 8 | Self-authorship of tool, corpus, benchmark and labels (including AI-drafted queries) is a validity threat | §5 weakness 1 | DA M7, Journal-Fit W6 | Limitations |
| 9 | The detector's features were chosen on the full data | §5 weakness 3 | Methodology W7 | Disclosed in §4 |
| 10 | A terminal-domain out-of-scope set not screened on retrieval scores is the most valuable new experiment | §11 item 1 | Domain W2, Perspective W2, DA question 10 | — |
| 11 | No user study and no generative baseline | §5 weakness 8, §11 | DA (stakeholders), Perspective W1 | — |
| 12 | Reproducibility infrastructure is exceptional | §5 "Sound" | Methodology S3, Journal-Fit S4 | 24/24 tests pass; guards and tracer |

---

## 2. Where they disagree, and how it was resolved

| # | Point | A said | B said | Resolution (evidence) |
|---|---|---|---|---|
| 1 | **Overall decision** | "Suitable for a student research workshop after **minor** revision" | **Major Revision** (mechanical: F2, from a repairable D3 block) | **B is right for the current draft.** A treated the out-of-scope overstatement as a wording matter. B shows that the matched-cost evidence *contradicts* the headline ordering (benchmark tie; external reversal of 65% vs 77%), so the central attribution claim must change, not just be hedged. Both agree that a workshop-ready version needs only text changes. The difference is in how much text: A listed 6 changes, B lists 11 major items (M1–M11). |
| 2 | **BashCoder-R1 bibliography title** | Wrong: "fix the title" from "Script" to "Code", and cite as arXiv | Correct as written | **B is right; A was wrong.** The ISSTA 2026 table of contents (`conference-publishing.com/toc/ISSTA26`) lists "…Bash **Script** Generation…". arXiv v1–v3 say "Code", and the arXiv comment says "Accepted to ISSTA 2026". The bib follows the version of record, and its comment says so. **A's required change 1 should be withdrawn.** |
| 3 | **Is "the shipped tool" accurate?** | Matches the code; ethics statement true | Journal-Fit W1: no, the headline corpus has 51 never-released records | **Both are partly right.** A checked the *code* (`cli/search.js` is byte-identical to the published 1.0.1). B checked the *corpus*: the headline corpus of 431 records (279 visible on Windows) is not the released 380 (240), and the released rerun gives 88/150. The framing needs fixing, as B says. |
| 4 | **Recalibration assessment** | "Partially robust" | Methodology W1: intervals too narrow (fixed-map bootstrap). DA M5: close to a base-rate mapping, and correctness AUROC drops | **B adds substance.** I verified the fixed map in `review_r1_b_calibration.js:45–46`; refit intervals are [28.8, 86.1]% and [42.3, 87.5]%. The AUROC drop (0.742 → 0.686) is in the paper. The direction holds; the claimed precision and novelty do not. |
| 5 | **Does the screening drive every result?** | Implies it undermines the out-of-scope comparison only | Methodology S4: recalibration survives without the 35 screened queries (72.8%) | **Consistent; B is more precise.** The screening affects the out-of-scope ordering, not the calibration finding. |
| 6 | **Severity of the abstract density problem** | One of six required changes | Journal-Fit: Major; Perspective: Minor | Kept as a must-fix (the Journal-Fit seat owns D5). This is a severity dispute, not a disagreement about substance. |

---

## 3. New weaknesses found by the ARS review (not in A)

| # | Weakness | Source | Verified by me? |
|---|---|---|---|
| N1 | **The α tie-break is misdescribed.** The paper says "ties go to 0.5"; the code picks the value closest to 0.5. Under the literal rule, the v0.1 Holm-significant accuracy result goes from p = 0.0156 to about 0.18. | My own recomputation during B (not a seat finding) | **Yes**, from the cached scores |
| N2 | **The bootstrap holds each calibrator fixed**, so the intervals ignore the variance of fitting the map. | Methodology W1 | **Yes**, code read; seat re-ran the bootstrap |
| N3 | **The noise floor is simulated from the recalibrated confidences**, while the paper says "same confidences". The raw ECE is about 9× the correct floor, not 5–6×. | Methodology W4 | **Yes**, code read (`:40–42`) |
| N4 | **"Robust on both versions" is not a replication**, because v0.2 contains v0.1. | Methodology W2 | Yes (§3 of the paper) |
| N5 | **The external primary comparison cannot rank the detectors**: no in-scope items, so rejection is unbounded by cost. | Methodology W3, DA M3 | Yes (by design) |
| N6 | **Uncited directly relevant work**: Spiess et al. ICSE 2025 (code-LLM calibration repaired by Platt scaling), Stengel-Eskin & Van Durme TACL 2023 (in the bib, uncited), and Notaro et al. 2024 (in the bib, uncited, although a risk classifier is used). | Domain W3, W7 | **Yes**, Spiess confirmed on arXiv 2402.02047 ("Published in ICSE'25") |
| N7 | **The in-domain vs out-of-domain out-of-scope distinction** (Zhang et al., NLP4ConvAI 2022) is not engaged; CLINC150 tests only the easy case. | Domain W2 | Yes (paper exists; ACL Anthology 2022.nlp4convai-1.2) |
| N8 | **No standard out-of-scope detector** (kNN, Mahalanobis) and **no NL-to-shell retrieval baseline** (TF-IDF with a logistic-regression confidence). | Domain W4, W5 | — |
| N9 | **No human-factors grounding.** Confidence displays often fail to improve user decisions (Vasconcelos et al. TOCHI 2024; Zhang, Liao & Bellamy FAT* 2020), and confirmations habituate (Akhawe & Felt 2013). | Perspective W1, W3 | **Yes**, Vasconcelos (DOI 10.1145/3702320) confirmed |
| N10 | **Practical relevance of the out-of-scope results is low**: only 10 of 50 are terminal tasks. | Perspective W2 | Paper text |
| N11 | **The editable pre-filled prompt** is the real oversight point and is never analysed; no cost-weighted trade-off view. | Perspective W4, W5; DA unexamined premise | — |
| N12 | **Verdict labels are attached to uncorrected intervals** outside the Holm family. | Methodology W6 | Paper text |
| N13 | **"OOD" is overloaded**; appendix figures include the controls; the abstract oversells the external check. | Journal-Fit W7–W9, Domain W6 | Paper text |
| N14 | **LaTeX source comments** name internal revision logs, which is an anonymity risk. | Journal-Fit W10 | Yes (header comments in `content.tex`) |
| N15 | **NLC2CMD "within 12%"** uses the team's best variant (0.472), not its leaderboard entry (0.429). | My reference audit during B | **Yes**, from the competition report |
| N16 | **Undefined acronyms**: AUGRC, AURC, NL2SH and others; ECE is defined after first use. | ARS acronym check (advisory) | Script output |

---

## 4. Strengths the original audit underplayed

| # | Strength | Source |
|---|---|---|
| S1 | Calibration is judged against *proper* references: an out-of-fold no-skill Brier forecaster, a noise floor, and three ECE estimators. This guards against reading a low ECE as informativeness. | Methodology S1 |
| S2 | The external-check intervals resample by **intent** (clustered), which handles dependence correctly. | Methodology S2 |
| S3 | Every McNemar, Holm, Wilson and Clopper–Pearson value in the paper recomputes correctly. | Methodology (hand-checked) |
| S4 | The screening does **not** drive the recalibration result (72.8% reduction without the 35 queries). | Methodology S4 |
| S5 | Table 1 gives each claim an explicit robust / fragile / descriptive status, which is exemplary for scoping claims (even though B argues the labels are too generous). | Journal-Fit S1 |
| S6 | Adverse results (the external reversal, the v0.2.1 weakening) are reported in the body *and the abstract*, not buried. | Journal-Fit S2, DA "genuine strengths" |
| S7 | Safeguards use concrete PowerShell mechanisms (`-Confirm`, `-WhatIf`), and the paper keeps calibration claims apart from user claims. | Perspective S1, S2 |
| S8 | The bibliography is unusually carefully sourced. No fabricated or misattributed citation was found across all 35 entries, and the project's documented metadata choices (BashCoder-R1, NL2SH authors, the BM25 monograph volume) hold up. | My reference audit |

---

## 5. Change in publication assessment

| Venue type | A (original) | B (ARS) | Net change |
|---|---|---|---|
| Student Research Workshop | "Ready after minor fixes (§10)" | Current draft: **borderline**. After text-only revisions M1–M6 and M11: **good fit** | **Downgraded for the current draft**; unchanged for a revised draft. The work needed is larger: about 11 changes against 6. |
| Applied IEEE / Springer (non-selective) | "Ready in content; needs a heavy cut" | Likely acceptable on rigour; needs a cut and reframing for a non-NLP audience | Essentially unchanged |
| Main-track ACL / EMNLP / ICSE or a journal | "Not ready" | "Not ready"; possible as short or findings only with independent data plus a second system or a user study | Unchanged |
| Overall recommendation | Minor revision (workshop) | **Major revision** | **Stricter**, for the reason in §2 row 1 |

**Why the assessment moved.** It moved for three evidence-based reasons, not because the panel was larger:
1. The out-of-scope headline is contradicted, not just weakened, by the paper's own matched-cost and external evidence. A noted the reversal but called the claim "correctly hedged in the body".
2. Three statistical-reporting defects that A missed: the α tie-break (N1), the fixed-map bootstrap (N2) and the noise-floor mislabel (N3). Each overstates certainty.
3. Missing directly relevant literature (N6, N7, N9) that a domain reviewer would raise.

One part of A should be **withdrawn**: the BashCoder-R1 title "fix" (§2 row 2).

**What did not change.** Neither review found fabrication, a mis-citation, or a result the code contradicts. Both find the audit leg reproducible, and both see the paper as a careful, honest, small evaluation study whose fixes are mostly in the text.

---

## 6. Corrections to apply to the original audit

These are listed here, not applied. Per your instructions, neither review edits the other's file.
1. `RESEARCH_PAPER_REVIEW.md` §4 and §10 item 1, and the same statement in `COMPLETE_PROJECT_AND_RESEARCH_AUDIT.md`: the BashCoder-R1 title is **correct** ("Script", per the ISSTA 2026 table of contents). The ISSTA venue is confirmed.
2. `RESEARCH_PAPER_REVIEW.md` §13: the recommendation should read "major revision (text-dominant); workshop-suitable after revision", not "minor revision".
3. Add N1–N3 to §5 (Methodology weaknesses), and N6, N7 and N9 to §4 (Literature).
