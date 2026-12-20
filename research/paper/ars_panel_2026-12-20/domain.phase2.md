contract_role: domain
## Dimension Scores

### D1: methodology_rigor
score: not_assessed

### D2: domain_accuracy
score: warn
trigger: "field-standard baselines or evaluation sets are missing without adequate justification"

### D3: argumentative_coherence
score: not_assessed

### D4: cross_disciplinary_relevance
score: not_assessed

### D5: writing_and_structure
score: not_assessed

### D6: venue_fit_and_contribution
score: not_assessed

## Review Body

I reviewed the manuscript and its bibliography from the viewpoint of natural-language-to-shell research and confidence and out-of-scope evaluation. I checked a sample of citations with web searches: NLC2CMD, QuoteBench, the Bash/PowerShell execution evaluation, BashCoder-R1, and CLINC150-related out-of-scope work. Prior work is mostly described accurately. The novelty claim is carefully hedged, and every 2026 preprint I checked exists with matching authors and title. The domain problems are these. The benchmark is not tied to any field dataset, and the reason given for that is weaker than stated. The external out-of-scope check uses the easy, far-from-domain kind of out-of-scope data, without engaging the literature showing that in-domain out-of-scope requests are the hard case. The closest prior finding for the recalibration result, from calibration studies of code models, is not cited. None of these overturns the paper's central audit claims, which concern one shipped tool. Together they limit how far the findings generalise and how new they look, which fits the D2 warn criterion.

### W1: Benchmark not anchored to any field dataset; the justification is weaker than stated
**Severity**: Major
**Evidence Anchor**: text: §3 Benchmark "Public natural-language-to-Bash benchmarks target Linux commands and do not map onto this Windows"
**Confidence**: 4 (familiar with NL2Bash, NLC2CMD and NL2SH test sets; checked Vo et al. 2024 on arXiv)
What is wrong: every in-scope result rests on queries written by the tool's own authors and an AI agent. Field datasets are ruled out in one sentence. Yet §3 reports that 145 of the 279 Windows-visible records are cross-platform, so part of a NL2Bash-style test set could map onto the corpus. The paper also cites an execution-based evaluation that covers PowerShell (Vo et al. 2024, which has a PowerShell suite). The claim that public benchmarks are Linux-only therefore does not fully hold under the paper's own citations.
Fix: try the mapping and report it. Filter NL2Bash, NLC2CMD or NL2SH test utterances to those whose gold utility matches a cross-platform corpus record, and evaluate the shipped confidence and the recalibration on that subset. Also take the PowerShell cases from Vo et al. that the corpus covers. If coverage is too low, report the counts so readers can see the mapping failed.

### W2: The external out-of-scope check uses far-from-domain data without engaging the in-domain out-of-scope literature
**Severity**: Major
**Evidence Anchor**: text: §4 External check "requests written for a general-purpose task assistant: 4,500 from 150"
**Confidence**: 4 (familiar with the CLINC150 and in-domain out-of-scope detection literature; confirmed Zhang et al., NLP4ConvAI 2022, on the ACL Anthology)
What is wrong: Zhang et al. (2022), "Are Pre-trained Transformers Robust in Intent Classification?", show that out-of-scope utterances from the same domain as the supported intents are much harder than CLINC150-style general out-of-scope requests, and that keyword overlap drives the errors. This study's dangerous case is exactly that: a terminal task the corpus does not cover, which shares words with corpus records. The external check therefore tests the easy regime. The conclusion about which score to threshold, which reverses between benchmark and CLINC150, is read without that framing. The paper does acknowledge that the check is general-domain, but it does not place the result within the field's distinction between near and far out-of-scope data.
Fix: cite and discuss the near-versus-far out-of-scope distinction (Zhang et al. 2022; also Larson et al.'s own discussion). Build an in-domain out-of-scope set, for example NL2Bash or NLC2CMD utterances whose gold utilities have no corpus record. Report the threshold-versus-detector comparison on that set as the test that matters for a command tool.

### W3: Prior calibration studies of code and semantic-parsing models are not cited
**Severity**: Major
**Evidence Anchor**: absence: §2 Related Work, Reliability paragraph — expected calibration studies of code-generation and semantic-parsing models, notably Spiess et al. ICSE 2025 and Stengel-Eskin and Van Durme TACL 2023; checked Related Work, Methods, Discussion, Conclusion and the cited bibliography entries
**Confidence**: 4 (confirmed Spiess et al. on the ICSE 2025 programme page and arXiv 2402.02047; Stengel-Eskin and Van Durme 2023 is in references.bib but never cited)
What is wrong: the recalibration result is one of the paper's main contributions: a shipped confidence is badly miscalibrated, and standard post-hoc rescaling repairs most of it. Spiess et al. (ICSE 2025, "Calibration and Correctness of Language Models for Code") report the same pattern for code models: high raw ECE, which Platt scaling and similar rescaling improve. Stengel-Eskin and Van Durme (TACL 2023) study calibration in semantic parsing. The bibliography already holds the latter, but it is never cited. The novelty statement is narrow enough to survive. Still, without these works readers cannot see that the finding replicates a known pattern in a new, retrieval-based setting rather than being a new phenomenon.
Fix: cite both works in the Reliability paragraph. Restate the recalibration contribution as confirming that known code-model pattern for a lexical closed-set retriever, and say what differs here: a deterministic score, a confidence shown to users, and run-on-Enter.

### W4: No out-of-scope detectors from the field are compared
**Severity**: Minor
**Evidence Anchor**: absence: §4 Methods, What is compared — expected at least one established out-of-scope or OOD detector beyond a threshold on a top score, such as a nearest-neighbour or Mahalanobis distance on the sentence embeddings; checked Methods, Results out-of-scope paragraphs, Appendix A specification and Appendix C
**Confidence**: 3 (OOD detection literature; detector choice also bears on methodology)
What is wrong: all three rules threshold a single top score. The field's standard near-out-of-scope baselines work on embedding-space distance, and the MiniLM embeddings the study already computes would support them. Without one, the claim that a better retriever was not needed for out-of-scope requests rests on a narrow comparison set.
Fix: add a k-nearest-neighbour or Mahalanobis distance detector over the existing MiniLM embeddings, tuned under the same protocol, or explain why it was left out.

### W5: No retrieval baselines from the NL-to-shell literature
**Severity**: Minor
**Evidence Anchor**: text: §4 Methods "Three retrievers: BM25, dense retrieval with a 384-dimensional MiniLM"
**Confidence**: 3 (NLC2CMD system descriptions)
What is wrong: the paper cites an NLC2CMD entry that used TF-IDF retrieval with a learned confidence model, which is directly comparable to recalibrating a lexical score. The study does not reproduce that approach as a baseline. The only comparators are generic IR components.
Fix: add the NLC2CMD-style TF-IDF retriever with its logistic-regression confidence as a comparator, or state why it is not applicable to a closed corpus.

### W6: "OOD" and "out-of-scope" are used interchangeably
**Severity**: Minor
**Evidence Anchor**: text: §3 Benchmark "OOD (15; here, out-of-scope requests that no record serves)"
**Confidence**: 4 (standard terminology in the OOD and intent-detection literature)
What is wrong: in the cited literature, OOD usually means a covariate or semantic distribution shift, while out-of-scope (Larson et al.) means a request outside the supported intents. The paper redefines OOD as out-of-scope but keeps the OOD label in tables and the ablation, and cites Hendrycks and Gimpel's OOD work for what is out-of-scope detection.
Fix: use "out-of-scope (OOS)" throughout, including the labels in Tables 1, 4 and 6, and keep "OOD" only for the general concept.

### W7: The command-risk literature is not cited, although a risk classifier is used
**Severity**: Minor
**Evidence Anchor**: absence: §5 Risky wrong answers — expected citation of prior command-line risk classification or risky-code benchmarks, such as Notaro et al. 2024 (in references.bib, uncited) or RedCode; checked Related Work, the Risky wrong answers paragraph, Table 4 caption, Limitations and Ethics
**Confidence**: 3 (aware of the command-risk and code-agent safety benchmarks; did not read them in full)
What is wrong: the safety analysis relies on a home-made rule-based classifier and no prior work is cited. Readers cannot judge it against learned command-risk classifiers.
Fix: cite the relevant work and say briefly how the rule-based classifier relates to it.

### W8: The BashCoder-R1 entry is only partly verified
**Severity**: Minor
**Evidence Anchor**: text: §1 Introduction "trained with reinforcement learning on"
**Confidence**: 2 (confirmed the arXiv record, title and GRPO framing; could not confirm the ISSTA 2026 version of record or that the rewards are static-analysis-based)
What is wrong: the bibliography uses a version-of-record title that differs from the arXiv title, and notes that the DOI does not resolve. The paper describes the method as RL on static-analysis rewards, but the abstract I could see describes robustness-aware GRPO and did not confirm that detail.
Fix: re-check the entry against the published proceedings and quote the reward description from the paper itself.

### S1: NLC2CMD is described accurately
**Evidence Anchor**: text: §2 Related Work "entry used TF-IDF retrieval with a logistic-regression model that lowered confidence on likely-wrong"
The competition paper (arXiv 2103.02523) describes a TF-IDF retrieval entry and a logistic-regression confidence adjustment of exactly this kind. The point that the competition metric folds confidence into a single score is also accurate. This is the most relevant prior work for the paper's framing, and it is represented correctly.

### S2: Novelty claim is hedged and recent preprints are real
**Evidence Anchor**: text: §2 Related Work "combination is what is new here, not any single method."
The gap claim is limited to a combination and backed by a stated search scope. QuoteBench (arXiv 2608.13547), the Bash/PowerShell execution evaluation (arXiv 2405.06807) and BashCoder-R1 (arXiv 2606.27733) all exist with matching authors, and their one-line summaries match their abstracts.

### S3: The general-domain nature of the external check is disclosed
**Evidence Anchor**: text: Limitations, External check "Its requests are general-domain, written for a task assistant, so it does not"
The Limitations section states plainly that CLINC150 does not establish behaviour on out-of-scope terminal tasks. That honesty lowers W2 from a misrepresentation to a missing framing.
