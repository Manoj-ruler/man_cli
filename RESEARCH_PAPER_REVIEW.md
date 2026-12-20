# Review: "Confidently Wrong: Auditing and Recalibrating the Confidence of a Shipped Natural-Language-to-Shell Command Retriever"

**Manuscript reviewed:** `research/paper/acl_latex/content.tex` (+ `main.tex`), commit `c28e299` on `research/improvement` (ACL/EACL Student Research Workshop long-paper format; 8 body pages, 32 references, 4 appendices). The untracked IEEE version (`research/paper/ieee_latex/content.tex`) is generated from the same source by `make_ieee.js`; a diff shows only citation/section-macro and keyword changes.
**Reviewer:** Claude Opus 5.5 (Anthropic), via Claude Code, 2026-12-20.
**Conflict notice for the supervisor:** the same AI model family drafted and revised this paper (disclosed in its Acknowledgements). This review is therefore **not an independent human review**; treat it as a structured self-critique and obtain at least one human reviewer.
**What was independently checked:** I re-scored the shipped retriever on both benchmarks with my own script (not the project's pipeline), ran the project's 24 tests, cross-checked the system description against the code, and verified four references online. Details in `COMPLETE_PROJECT_AND_RESEARCH_AUDIT.md` §24–25.

---

## 1. Summary of the paper

The author built and published a CLI tool (npm `@manoj-ruler/termassist` 1.0.1) that maps English requests to one of 279 Windows-visible shell commands using BM25 plus a +15 substring bonus, prints `confidence = min(round(s/8·100),100)%`, refuses below 30 %, and runs the (editable) command on Enter. The paper audits that confidence on a self-built benchmark (v0.1: 150 queries; v0.2: 209, a superset) and attributes improvements to three standard remedies: isotonic recalibration (ECE −79 % / −78 %), a cross-validated rejection threshold on the shipped score (rejects 46/50 OOD at 20/134 false rejections on v0.2), and a BM25+MiniLM hybrid (better risk-coverage ranking; accuracy gain fragile). A pre-specified external check on CLINC150 (rejection only) partially reverses the benchmark's ordering of the two OOD scores. A two-annotator study (κ = 0.98) supports the AI-drafted labels.

## 2. Research problem

- **Clear and narrow:** yes. "How reliable is the confidence a shipped closed-set command retriever shows, and what do recalibration, a tuned threshold and a hybrid retriever each fix?"
- **Meaningful:** moderately. Tools that run commands on Enter make displayed confidence safety-relevant. But the audited confidence is an ad-hoc linear rescaling of an unnormalised BM25 score; that it is uncalibrated is expected, and the paper itself says so (§5, "not expected to be calibrated"). The interesting part is the *attribution* and the OOD trade-off, not the miscalibration.
- **Research gap:** stated as a *combination* ("not any single method"), limited to a dated targeted search. This is honest but weak: a gap defined as "nobody audited this particular tool's confidence" is close to tautological.
- **Self-audit:** the audited tool, its corpus, the benchmark and the paper share one author (plus an AI agent). The paper discloses this, but it limits external validity and invites a conflict-of-interest critique.

## 3. Novelty and originality

| Element | Status in literature | Novel here? |
|---|---|---|
| BM25 retrieval of commands | NLC2CMD entries, ShellFusion | No |
| Isotonic / Platt / histogram recalibration | Zadrozny & Elkan 2001/2002, Platt 2000, Guo 2017 | No |
| Threshold-based OOD on a confidence score | Hendrycks & Gimpel 2017; CLINC150 OOS baselines | No |
| BM25 + dense min-max fusion | Standard hybrid retrieval | No |
| Tie-aware AURC/AUGRC, noise floor, Brier skill | Geifman 2019; Traub 2024; standard | No (careful application) |
| Audit of a *released* NL→shell tool's displayed confidence, with OOD rejection weighed against false rejections | Not found in the paper's search or mine | **Yes, as an application/evaluation study** |

**Verdict:** the contribution is an *evaluation methodology applied to one artifact*, not a new algorithm or model. The claims are appropriately modest in the current draft (earlier "first/independent/pre-registered" claims were removed in `29fa0b9`). Novelty is sufficient for a student research workshop; insufficient for a main-track ACL/EMNLP/ICSE paper.

## 4. Literature review

**Strengths:** covers the NL→Bash line (NL2Bash, NLC2CMD, NL2SH, ShellFusion, DocPrompting, CLAI, QuoteBench, PowerShell execution eval), calibration and selective prediction canon, CLINC150, text-to-SQL error detection. Citations are used in context accurately for the ones I checked.

**Verified online by this review:**
- NL2SH — NAACL 2025 long paper, Westenfelder et al., confirmed ([ACL Anthology](https://aclanthology.org/2025.naacl-long.555)).
- QuoteBench — arXiv 2608.13547 (Aug 2026), confirmed ([arXiv](https://arxiv.org/pdf/2608.13547)).
- Execution-based NL→Bash/PowerShell evaluation — arXiv 2405.06807, confirmed ([arXiv](https://arxiv.org/pdf/2405.06807)).
- BashCoder-R1 — arXiv 2606.27733 exists ([arXiv](https://arxiv.org/pdf/2606.27733)), **but** (a) its arXiv title says "Bash *Code* Generation" while `references.bib:83` says "Bash *Script* Generation" (the project's own `T6_LITERATURE_VERIFICATION.md:119` notes "Code", not "Script", yet the bib entry was not fixed); (b) I could not confirm the ISSTA 2026 venue from a primary source (the project relies on an arXiv comment). **Fix the title; cite as arXiv unless proceedings are confirmed.**

**Missing or under-discussed work a reviewer may ask for:**
- InterCode (Yang et al., NeurIPS 2023 D&B) — execution-feedback Bash benchmark ([NeurIPS](https://proceedings.neurips.cc/paper_files/paper/2023/hash/4b175d846fb008d540d233c188379ff9-Abstract.html)).
- Tellina / Lin et al. 2017 program-synthesis precursor to NL2Bash.
- Conformal prediction / risk-controlled selective prediction (gives coverage guarantees the tuned threshold lacks).
- LLM confidence/verbalised-uncertainty work, since the paper's own framing is "retrieval vs. generation".
- Practical comparators (shell history search, `tldr`/cheat-sheet tools, LLM CLI assistants) at least qualitatively.

## 5. Methodology

**Sound:**
- Five-fold CV with all tuned quantities (α, thresholds, calibrators) chosen on development folds; repeated on 20 partitions.
- Controls (25 verbatim-intent queries) excluded from headline numbers — a good catch.
- Tie-aware risk-coverage metrics (64–73 % of confidences tie at max).
- A genuinely pre-specified external check (tag `e1-protocol-v1` at `970c54f` precedes scoring commit `63d71af`).
- Reproducibility infrastructure is exceptional: guards, claim trace (`trace_claims.js`), frozen-input hashes, clean-clone reproduction logs.

**Weaknesses:**
1. **Benchmark is small, self-authored, dependent.** v0.2 contains v0.1; 59/209 queries were drafted *and adjudicated* by an AI agent; queries were written by the corpus authors.
2. **OOD set screened against retrieval scores.** All 35 added OOD queries were kept *because* their BM25 score was ≤ 7.39; the tuned thresholds (6.50–7.20) sit just below. This is a circularity that directly favours the shipped-score threshold. The paper discloses it, but it undermines the headline OOD comparison, and the external check indeed reverses the ordering at equal cost (65 % vs 77 %).
3. **Feature leakage in the hybrid detector:** features chosen by inspecting class means on the full data (disclosed).
4. **Statistics are exploratory** (Holm family fixed after results). Accuracy differences rest on 7–8 discordant queries; v0.2 hybrid-over-BM25 flips with the test choice (exact p = 0.070, mid-p 0.039).
5. **Definition of "hit" for calibration is not stated in the paper.** The code (`research/experiments/phase1_common.js:64` with the `hit` maps; `release01_published_corpus_check.js:83`) counts only answered-and-correct as a hit, so a *correct rejection* of an OOD query is a non-hit at confidence 0. I confirmed this: with that definition I reproduce ECE 0.323/0.293 exactly; counting correct rejections as hits gives 0.355/0.385. Both are defensible, but the paper must state which one (the confidence is "P(returned command is correct)").
6. **External check measures rejection only** and is general-domain (CLINC150), i.e. far-from-domain OOD, the easy case.
7. **Exact-match scoring against a gold command** under-credits equivalent commands and over-credits POSIX commands that would fail in PowerShell (disclosed: 3–4 such credits).
8. **No user data, no user study, no generative baseline.** The tool's web dashboard can collect opt-in real queries; not used.

## 6. Results vs. claims

| Claim | Evidence | Assessment |
|---|---|---|
| Shipped confidence no better than constant forecaster | Brier skill −0.23 [−0.45, 0.01], −0.06 [−0.26, 0.15] | Supported (interval includes zero = "no skill shown", not "worse") |
| Wrong answers average 86 % confidence (v0.1) | Re-scored independently: 49 wrong, mean 86.1, 44.9 % at 100 | **Reproduced exactly** |
| Isotonic cuts ECE 79 % / 78 % | Supported on seed 42; weaker on v0.2.1 (58 %) and within noise floor on only 13/20 (v0.2) and 4/20 (v0.2.1) partitions | Partially robust; the abstract's "79 % and 78 %" is the most favourable partition/version |
| Tuned threshold beats hybrid detector on OOD | 46 vs 34 of 50 at 20 vs 11 false rejections; equal-cost comparison is in-sample; external check reverses at equal cost | Different operating points, not dominance; claim is correctly hedged in the body, less so in the Conclusion's first sentence |
| Hybrid ranks errors better | AURC/AUGRC intervals exclude 0 on v0.1/v0.2; AUGRC interval reaches 0 on v0.2.1 | Supported but modest |
| Hybrid accuracy gain "fragile" | 7–8 discordant pairs | Correctly labelled |
| κ = 0.98 | `research/results/annotation/annotation_results.json` | Number traced; annotators are friends/team members; codebook adopts benchmark definitions (agreement partly by construction) |
| External check 86 % vs 78 % | `e1_clinc150_v1/summary.json`: 3871/4500, 3499/4500 | Traced |

## 7. Paper vs. implementation (summary)

Every description of the shipped tool that I checked matches the code (`cli/search.js`, `cli/index.js`): tokenizer and 16 stopwords (`search.js:9-13`), BM25 k1 = 1.2, b = 0.75 (`:79-80`), +15 bonus (`:107-111`), confidence formula and 2.0 floor (`:121-126`), 30 % refusal (`index.js:58`), PowerShell on win32 (`index.js:101`), no risk display, sync off by default (`config.js:17`), 279 Windows-visible records (145 `all` + 134 `win32`), packaged snippet → 280, released corpus 380 records / 240 Windows-visible. `cli/search.js` is byte-identical (modulo line endings) to the published 1.0.1 package copy in `research/release_check/`. The study changed no field the CLI reads (verified for all 431 records). **No claim was found to be contradicted by the code.** One indicative number differs in my environment: mean retrieval latency 11.9 ms (50 calls) vs the paper's 3.3 ms; the paper correctly calls its figure indicative.

**Implementation facts the paper under-discusses:** the packaged snippet is `killall -9 node` with no `os` field, so it is indexed on every OS (`cli/data/custom_snippets.json`); a failed command exits 0; telemetry reports `success: true` before execution (`index.js:73-81`); the fixed version (1.1, branch `product/1.1`) exists but is unpublished, so the paper's ethics statement "findings apply to current users" remains true.

## 8. Writing quality

- **Precise and honest**, with unusually thorough disclosure. Terminology is correct.
- **Readability is the main problem.** The abstract contains ~20 numbers and phrases such as "outside our test family" that a reader cannot parse without the Methods. Many paragraphs carry three or more nested caveats. A reviewer will find it hard to extract the take-home message.
- **Conclusion's first sentence** ("three problems had three different remedies, and a better retriever was not needed for out-of-scope requests") is stronger than the evidence after the external check; it is immediately qualified, but lead with the qualified version.
- Figures are relegated to appendices except Fig. 7; one reliability diagram in the body is good. Tables are dense but correct.
- Internal inconsistency: `main.tex` note says the body ends on page 8; `REPRODUCE.md` records "body ends on page 7 of 8" for an earlier build. Re-measure before submission.
- **Anonymity:** the repository is public and named; double-blind review is fragile (the paper acknowledges reliance on reviewers not searching).

## 9. What a strict reviewer would say

1. "This is an audit of the author's own hobby tool with a heuristic confidence; showing that `s/8` is uncalibrated is not a research finding."
2. "The benchmark is tiny, built by the same people (and an LLM) who built the corpus, and the OOD set was filtered by the very score that then wins."
3. "All remedies are textbook. Where is the insight that generalises beyond this tool?"
4. "No comparison to an LLM-based assistant, which is what users actually use."
5. "Statistics are post hoc; the one pre-registered analysis is general-domain and rejection-only."
6. "Too many hedges; I cannot tell what the paper claims."
7. "Extensive AI involvement (drafting every section, authoring and adjudicating queries, simulated reviews)." Disclosure satisfies ACL/IEEE policy, but some reviewers will discount the work.

## 10. Required changes before submission

1. Fix the BashCoder-R1 bib title; verify its venue or cite as arXiv.
2. State the calibration target (hit = answered and correct; correct rejections at confidence 0 count as non-hits).
3. Shorten the abstract to ≤ 6 numbers; lead with the one robust finding (miscalibration + recalibration) and the OOD trade-off.
4. Make v0.2.1 the headline version or report v0.2 and v0.2.1 side by side in the main text (the corrected benchmark weakens calibration and AUGRC; burying it in Appendix D will look selective).
5. Decide the venue and submit to one only (the repo plans EACL SRW, ICMIB/Springer and IEEE; dual submission is prohibited by all three).
6. Commit or otherwise version the IEEE sources if that is the submission.

## 11. Experiments that would materially strengthen the work

1. **Terminal-domain OOD set not screened by retrieval score**, written by people outside the project (e.g., Linux-only NL2Bash tasks as OOD for the Windows corpus, plus answerable paraphrases written by outsiders).
2. **Real user queries** from the opt-in sync (with consent) or a small field study, to test whether the recalibration map transfers.
3. **A generative baseline** (a small local LLM producing PowerShell) with its own confidence signal, on the same benchmark, to substantiate the retrieval-vs-generation framing.
4. **Conformal / risk-controlled rejection** with a coverage guarantee, compared to the F1-tuned threshold.
5. **Second platform** (Linux view of the same corpus, 297 visible records) to test whether conclusions depend on the Windows filter.
6. **A small user study** on whether a calibrated number or a risk prompt changes what people execute — the paper's own stated motivation.

## 12. Publication readiness

| Venue type | Readiness | Comment |
|---|---|---|
| Student research workshop (ACL/EACL/NAACL SRW) | **Ready after minor fixes (§10)** | Good fit: careful, reproducible, honest evaluation by a student. Acceptance plausible, not assured. |
| Regional/Springer/IEEE conference (e.g., ICMIB, general IEEE CS conference) | Ready in content; needs a heavy cut to ~6 pages | Likely acceptable at a non-selective venue; verify the venue is genuinely indexed (the project's own IEEE plan already flags this). |
| Main-track ACL/EMNLP/NAACL, ICSE/FSE, or a reputable journal | **Not ready** | Requires §11 items 1–3 at minimum, a larger independently authored benchmark, and a contribution that generalises beyond one tool. |

## 13. Overall verdict

This is a **genuine, small empirical study** wrapped around a **software project**; it is not a novel method. Its strengths are rigour of bookkeeping, reproducibility and honesty about limitations — well above typical student work. Its weaknesses are scale, self-authorship of tool + benchmark + labels, an OOD screening circularity, and a contribution whose headline (a heuristic percentage is miscalibrated) is close to expected. **Recommendation: suitable for a student research workshop after minor revision; not competitive for a main conference without new, independent data and a generative baseline.**
