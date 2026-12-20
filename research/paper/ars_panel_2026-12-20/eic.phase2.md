contract_role: eic
## Dimension Scores

### D1: methodology_rigor
score: not_assessed

### D2: domain_accuracy
score: not_assessed

### D3: argumentative_coherence
score: not_assessed

### D4: cross_disciplinary_relevance
score: not_assessed

### D5: writing_and_structure
score: warn
trigger: "Readable overall but with redundancy, unclear or under-captioned tables, inconsistent terms or numbers repeated with drift between sections"

### D6: venue_fit_and_contribution
score: warn
trigger: "The contribution clears the venue-type bar but is incremental or narrowly scoped"

## Review Body

Editorial summary. The manuscript audits the confidence display of a small BM25 natural-language-to-Windows-command retriever, recalibrates it with isotonic regression, compares a tuned rejection threshold against a hybrid lexical-dense detector, and adds a pre-registered external rejection check on CLINC150. No target venue was confirmed, so the venue-fit judgement below is against the generic bar of an NLP student-research workshop and, secondarily, a general applied IEEE/Springer conference; I make no claim about any specific call's official criteria (criteria_binding_unavailable). I found no instruction-injection text in the manuscript. No web search was run for this seat; novelty judgements rest on the manuscript's own positioning and are left to the domain seat for verification.

Venue fit. For a student-research workshop the paper is a reasonable fit: it asks a stated research question, reports negative and mixed results honestly, and is unusually careful about what is exploratory. For a main-track ACL-family venue the contribution would be too narrow: one self-built tool, one corpus, an expected miscalibration finding, and standard remedies. For an applied IEEE/Springer conference the empirical care exceeds the usual bar, but the framing as an NLP reliability audit would need to be made accessible to a non-NLP readership. I score D6 warn rather than block because the core finding survives every caveat the authors report, and the over-claims identified below are repairable by rescoping text, not by new experiments. D5 is warn: the paper is reconstructible, but its density, caveat stacking and population switching impose a heavy reading cost.

### W1: Title and framing say "shipped" but the evaluated configuration was never shipped
**Severity**: Major
**Evidence Anchor**: text: §3 Corpus "the 51 later records were committed shortly after the release and never"
**Confidence**: 4 — editorial reading of §1 and §3 against the title
What is wrong: the title, abstract and contributions describe an audit of a shipped/published tool, but every headline number uses the repository corpus, which adds 51 records never released. The released corpus is reported only as a sensitivity rerun. Where: title, abstract, §1, §3 Corpus. Fix: either make the released configuration the primary object (and report the repository corpus as the variant), or retitle and reframe as an audit of the tool's code with its development corpus, stating this in the abstract's first sentences.

### W2: Discussion and Conclusion overstate how cleanly the findings separate
**Severity**: Major
**Evidence Anchor**: text: §5 Discussion "For a shipped closed-set assistant the three problems separate cleanly."
**Confidence**: 4 — compared Discussion/Conclusion wording with the paper's own v0.2.1 and external results
What is wrong: the paper's own results show the recalibration result weakening on the corrected benchmark, the score ordering reversing on external requests at equal cost, and the hybrid's accuracy gain being fragile. Statements such as "separate cleanly" and "three different remedies" read as settled conclusions that the evidence does not carry. Where: first sentence of §5 and first sentence of §6. Fix: replace with scoped wording (on this benchmark, with these caveats), and lead the Conclusion with the robust finding (uncalibrated displayed confidence; recalibration helps on held-out benchmark labels) followed by the unsettled ones.

### W3: Headline numbers are reported on a version the authors know to be defective
**Severity**: Major
**Evidence Anchor**: text: Appendix D Benchmark v0.2.1 "We keep v0.2 as the analysed version because the"
**Confidence**: 3 — editorial judgement on reporting choice; the statistical consequence is for the methodology seat
What is wrong: the corrected v0.2.1 removes label defects and materially weakens the calibration headline (58% reduction instead of 78%, within the noise floor on 4 rather than 13 of 20 partitions), yet v0.2 remains the headline version and v0.2.1 sits in an appendix. The freezing rationale is legitimate for provenance but readers will cite the abstract figures. Where: abstract, Table 1, Appendix D. Fix: report v0.2.1 alongside v0.2 in Table 1 and the abstract, or make v0.2.1 primary and keep v0.2 as the frozen record.

### W4: The research contribution beyond standard technique is thin for anything above a workshop
**Severity**: Major
**Evidence Anchor**: text: §4 Results "is not expected to be calibrated; what the audit adds is how far off it is"
**Confidence**: 3 — novelty judgement from the paper's own positioning; no independent literature search by this seat
What is wrong: the paper concedes that the miscalibration is expected and limits its novelty to a combination of established measures applied to one tool. Without a second system, a user-facing outcome, or a generalizable lesson, the work risks reading as a careful engineering report. Where: §1 Contributions, §2 last paragraph, §4. Fix: state explicitly what transferable lesson a reader building other closed-set assistants gains (for example a reusable audit protocol with its decision rules), and either add a second retriever/tool or explicitly position the paper as a single-system case study suited to a workshop.

### W5: Exposition is too dense for the abstract and main results to be read once
**Severity**: Major
**Evidence Anchor**: text: Abstract "the fixed rule rejects 17 and none, a hybrid detector 34 and 11"
**Confidence**: 4 — direct reading of the abstract and §4
What is wrong: the abstract packs over a dozen numbers, unexplained shorthand ("outside our test family", "equal cost", paired counts without units) and several caveats into one paragraph; §4 repeats this pattern, switching among v0.1, v0.2, v0.2.1, with/without controls, and in-sample/out-of-fold numbers within single paragraphs. A reviewer cannot extract the main finding quickly. Where: abstract; §4 Out-of-scope requests. Fix: limit the abstract to three or four numbers with units; move per-version and sensitivity numbers to tables; give each Results paragraph a one-sentence takeaway before its caveats.

### W6: "Audit" framing implies independence that a self-audit lacks
**Severity**: Minor
**Evidence Anchor**: text: Limitations "corpus and the benchmark were built by the same people"
**Confidence**: 4 — disclosed in §1 and Limitations
What is wrong: the authors built the tool, corpus and benchmark; this is disclosed, but "audit" in the title and contributions suggests an external evaluation. Fix: call it a self-audit or case study in the title or first paragraph.

### W7: Appendix figures use a different population from the main text
**Severity**: Minor
**Evidence Anchor**: text: Appendix B Ambiguity and ablation "they include the canonical controls."
**Confidence**: 4 — compared figure captions with main-text population statement
What is wrong: the main text excludes the 25 controls throughout, but the appendix figures and the Split B table include them, so numbers drift between text and figures. Fix: regenerate figures on the non-control population, or label every such figure prominently.

### W8: Overloaded use of OOD
**Severity**: Minor
**Evidence Anchor**: text: §3 Benchmark "OOD (15; here, out-of-scope requests that no record serves)"
**Confidence**: 4 — terminology check across §2-§4
What is wrong: OOD is redefined as out-of-scope while §2 cites out-of-distribution detection, and both terms appear in tables. Fix: use one term (out-of-scope) consistently and keep OOD only for the cited literature.

### W9: External check is presented in the abstract as stronger support than it provides
**Severity**: Minor
**Evidence Anchor**: text: Abstract "On 4,500 unscreened external requests (pre-specified check)"
**Confidence**: 3 — reading of abstract against §3 External check and Limitations
What is wrong: the check is general-domain and measures rejection only, as the body says, but the abstract does not, so a reader may take it as confirming shell-domain out-of-scope behaviour. Fix: add "general-domain, rejection-only" to the abstract sentence.

### W10: Source comments expose internal revision paths
**Severity**: Minor
**Evidence Anchor**: text: source header comment "Revision round 2 (T21, 2026-09-28): restructured per research/paper/review_round1"
**Confidence**: 3 — comments are invisible in the PDF but would surface if the source is uploaded
What is wrong: LaTeX comments name internal revision logs, review rounds and a disclosure ledger; harmless in the PDF, but an anonymity and professionalism risk if source files are submitted or posted. Fix: strip comments before any source upload.

### S1: Claims table with explicit evidential status
**Evidence Anchor**: table: Table 1 (tab:claims), Status column
Every headline claim is paired with intervals on both versions and a robust/fragile/descriptive label, which is exemplary for scoping claims.

### S2: Adverse results are reported rather than buried
**Evidence Anchor**: text: §4 Out-of-scope requests "On these requests, then, the benchmark's ordering of"
The external reversal and the v0.2.1 weakening are reported in the body and abstract, which is the honesty a workshop audience should reward.

### S3: A genuinely pre-specified external analysis
**Evidence Anchor**: text: §3 External check "One analysis was specified and frozen in a tagged commit before any of its"
Freezing one confirmatory analysis and labelling everything else exploratory is uncommon and valuable at this venue type.

### S4: Exact reproduction of the tool's baseline
**Evidence Anchor**: text: §3 The published tool "archived baseline outputs exactly (0/150 mismatches)"
The audited outputs are tied to the archived baseline, which supports reproducibility.

### S5: Candid disclosure of annotation conditions
**Evidence Anchor**: text: Limitations "the annotators are friends of"
Annotator relationships, AI authorship of queries and the first failed agreement check are all disclosed.

### S6: Thorough Limitations section
**Evidence Anchor**: text: Limitations "Only 10 of the benchmark's out-of-scope queries are terminal tasks outside"
The Limitations section names the main threats to validity specifically rather than generically.
