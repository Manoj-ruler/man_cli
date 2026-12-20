# Editorial Decision Package

> **Simulated AI panel.** This package was produced by five role-separated AI review seats and an AI synthesizer, all from one model family. It is not a real editorial decision, not a prediction of any venue's decision, and not an acceptance probability.

## Calibration Resolution

`calibration_status: NOT_CALIBRATED`

Current runtime boundary: this package is not upgraded from any candidate or prose-named profile. `PROFILE_MEASURED` is unavailable until a closed profile artifact and replay validator bind the target fields to the completed panel's `execution_topology_sha256`.

## Criteria Binding

Explicitly **unbound** run. All five cards disclose `criteria_binding_unavailable` (EIC states it in its Review Body; the other four cards carry no #684 binding marker, consistent with an unbound run). No target venue was confirmed. **No venue-alignment claim is made anywhere in this package.** Where the EIC card discusses venue types (workshop vs. main track vs. applied conference), that is the seat's generic judgement, not alignment to any venue's official criteria. Binding conformance is not a score, failure condition, severity or verdict.

## Mechanical Audit (v3.6.2 Sprint Contract, three steps)

### Step 1 — Role-scoped scoring matrix

Only assessed scores from eligible seats count. `not_assessed` values from ineligible seats are excluded from numerator and denominator.

| Dim | Name | Priority | Eligible roles | Assessed eligible scores | Verdict (worst) |
|---|---|---|---|---|---|
| D1 | methodology_rigor | mandatory | methodology | methodology=warn | warn |
| D2 | domain_accuracy | mandatory | domain | domain=warn | warn |
| D3 | argumentative_coherence | mandatory | da, methodology | methodology=warn; da=block (block_class: repairable) | block |
| D4 | cross_disciplinary_relevance | high | perspective | perspective=warn | warn |
| D5 | writing_and_structure | normal | eic | eic=warn | warn |
| D6 | venue_fit_and_contribution | mandatory | eic | eic=warn | warn |

No seat declared a fatal block (the only block, DA on D3, is `repairable`). No dimension is unassessed.

### Step 2 — Failure-condition evaluation

| Condition | Severity | Quantifier | Expression | Evaluation | Fired |
|---|---|---|---|---|---|
| F1 | 95 | any | any mandatory dimension has a fatal block | No assessed eligible seat declared `block_class: fatal` on D1/D2/D3/D6 | false |
| F2 | 90 | any | any mandatory dimension scores 'block' | D3: 1 of 2 assessed eligible seats (da) = block; `any` ⇒ true | **true** |
| F3 | 70 | majority | two or more mandatory dimensions score 'warn' or worse | D1 (n=1, owner warn) true; D2 (n=1, owner warn) true; D3 (n=2, both seats ≥ warn) true; D6 (n=1, owner warn) true ⇒ 4 ≥ 2 | true |
| F4 | 60 | any | any high-priority dimension scores 'block' | D4 (only high dimension) = warn | false |
| F5 | 40 | any | any dimension scores 'warn' or worse | every dimension ≥ warn | true |
| F0 | 10 | all | every dimension scores 'pass' | no dimension passes | false |

All six expressions are in the recognised vocabulary.

### Step 3 — Precedence and decision

Fired: F2 (90), F3 (70), F5 (40). Highest severity is F2, action `major_revision`. The DA CRITICAL table in `da.phase2.md` is empty (header row only), so there are no CRITICAL IDs to adjudicate; DA findings are all in the MAJOR table (M1–M8).

```
dimension_verdicts: [D1=warn, D2=warn, D3=block, D4=warn, D5=warn, D6=warn]
fired_conditions: [F2, F3, F5]
da_critical_adjudications: []
editorial_decision=major_revision
```

The decision is not `accept`, so no DA-CRITICAL-vs-accept marker applies. The fired action was not softened. No scores were averaged, substituted or re-derived.

**Cross-model decision check:** not run (no consent-gated `ARS_CROSS_MODEL` transport in this run). Single-model synthesis.

---

## Part 1: Editorial Decision Letter

Dear Author(s),

Thank you for submitting your manuscript titled "Confidently Wrong: Auditing and Recalibrating the Confidence of a Shipped Natural-Language-to-Shell Command Retriever". It was reviewed through 5 role-separated review seats, including a Journal-Fit Reviewer role (EIC), a methodology reviewer (R1), a domain reviewer (R2), a cross-disciplinary perspective reviewer (R3) and a Devil's Advocate (DA). Their execution provenance is reported below and is not reduced to a binary independence claim. No target venue was confirmed, so this letter makes no claim about fit to any specific venue's criteria.

### Review Panel Provenance (#540/#740)

- **Typed artifact**: `provenance.json` (`schema_version: review-panel-provenance/1.0`), validated PASS by the dispatching layer
- **Artifact SHA-256**: `711c9659b230e54bb8f3d378249d6966792c026bcfda366b74e339bb26d4b142` (raw bytes, computed by the synthesizer at read time)
- **Panel ID**: `termassist-confidently-wrong-round-1`
- **Contract**: `reviewer/reviewer_full/v2`, contract SHA-256 `e9712090d2469fea15a37b8e22d4e137afbcb2bf38d5789939c5df56738ef7af`
- **Normalized manifest SHA-256**: `7112f828767ca3f9be1671f45d7b6ec3cd64447c9f4470ff8b8b961e10ccabd1`
- **Execution topology SHA-256**: `fe300c93a5f2a67a528a1cdfbd68a9e483429ddd34850d4f1d2410a2697344ef`
- **Fresh-context scope**: `within_panel_attempt_only` (does not compare retries or prior rounds; it is not evidence that any retry or later round used a context new to attempt history)

| Seat | Role ID | Actor type | Context ID | Peer outputs visible | Model family | Provider | Human reviewer ID |
|---|---|---|---|---|---|---|---|
| EIC | eic | model | subagent-ab8e2701dad4ec076 | false | anthropic-claude | anthropic | null |
| R1 | methodology | model | subagent-a2cdaefb39b087ff2 | false | anthropic-claude | anthropic | null |
| R2 | domain | model | subagent-ac25df7cc64601425 | false | anthropic-claude | anthropic | null |
| R3 | perspective | model | subagent-a1a155f380bc29b11 | false | anthropic-claude | anthropic | null |
| DA | da | model | subagent-a048c1c2f7dc4e585 | false | anthropic-claude | anthropic | null |

| Provenance axis | Status |
|---|---|
| Role-separated | true |
| Within-panel invocation-context separation (`fresh_context`) | true |
| Blind to peer outputs | true |
| Model-family distinct | false |
| Provider distinct | false |
| Human-reviewer distinct | false |

- **Binary independence claim**: Not computed (`independence_claim: not_computed_from_personas`). Role diversity proves only `role_separated`; the panel is not described as independent.
- **Correlated-error disclosure** (required; reason `same_model_family`): All model-executed review seats used one model family; role separation does not remove correlated-error risk.

Practical implication of that disclosure: where several seats agree below (for example R1, EIC and DA on the out-of-scope headline), the agreement is weaker evidence than agreement among reviewers from distinct model families or humans would be.

### Decision: Major Revision

Mechanical basis: condition F2 fired because the DA seat scored D3 (argumentative coherence, mandatory) `block` (repairable). F3 and F5 also fired; F2 has the highest severity.

### Consensus Analysis

Consensus is counted per sub-claim over the four non-DA seats (EIC, R1, R2, R3). Silence is not agreement. **No sub-claim reached CONSENSUS-4 or CONSENSUS-3.** The seats' assignments barely overlap by design (role-scoped dimensions), so the highest non-DA corroboration is 2/4.

#### Points of Agreement

No [CONSENSUS-4] or [CONSENSUS-3] items.

Corroborated findings (2/4 non-DA, no conflict), with DA corroboration where present:

- **SC-3 — Out-of-scope headline is stated more strongly than the evidence allows.** R1 W3 (Major) raised; EIC W2 (Major) corroborates, citing the equal-cost reversal on external requests as a reason the Discussion/Conclusion overstate. DA M1 and M3 corroborate. Silent: R2, R3. *2/4 + DA.*
- **SC-4 — Headline calibration figures use v0.2 although the corrected v0.2.1 weakens the result** (58% vs 78% reduction; recalibrated ECE within the noise floor on 4 of 20 partitions). EIC W3 (Major) raised; R1 W2 (Major) corroborates. DA M4 corroborates. Silent: R2, R3. *2/4 + DA.*
- **SC-9 — "OOD" is overloaded to mean out-of-scope.** EIC W8 (Minor) and R2 W6 (Minor). Silent: R1, R3. *2/4.*
- **SC-20 — Out-of-scope evidence is dominated by far-domain or everyday requests; an in-domain (uncovered terminal-task) out-of-scope evaluation is needed.** R2 W2 (Major) raised; R3 W2 (Major) corroborates. DA answer 10 corroborates. Silent: EIC, R1. *2/4 + DA.*

Single-reviewer findings with DA corroboration (1/4 non-DA + DA):

- SC-2 "the three problems separate cleanly" over-generalises from one tool: EIC W2 + DA M6.
- SC-5 contribution thin beyond standard technique: EIC W4 + DA M8 (and M5 in part). R2 W3 is related (the recalibration pattern is already known for code models) but makes a different claim and is counted separately (SC-22).
- SC-7 "audit" implies independence a self-audit lacks: EIC W6 + DA M7.
- SC-14 external primary comparison has no in-scope items, so it cannot rank the detectors: R1 W3 + DA M3.
- SC-16 binary calibration target undefined: R1 W5 + DA observation (ECE 0.323 reproduces only under the rejection-as-0 coding).
- SC-29 the editable pre-filled command, not the confidence, is the real oversight point: R3 W4 + DA "Unexamined Premise".
- SC-30 wrong-command vs refusal trade-off is not made decision-relevant: R3 W5 + DA "Missing Stakeholder Perspectives".

All other findings are single-reviewer findings (listed in the roadmap with their source).

**Reproduction checks (not findings, but they bear on credibility):** R1 independently recomputed the headline shipped-confidence numbers, all McNemar/Holm values and the Wilson/Clopper–Pearson intervals from stored results and found exact agreement (R1 Review Body; R1 S3); six GRIM checks are consistent (R1 AR1–AR6). DA independently reproduced 101/150, mean wrong-answer confidence 86.06%, 44.9% at 100% and ECE 0.323 (DA "Genuine strengths"). These are same-family checks (see the correlated-error disclosure).

#### Points of Disagreement

- **SC-1 — Is the evaluated configuration "the shipped tool"?** EIC W1 (Major) argues the title and framing say "shipped" but every headline number uses the repository corpus with 51 records never released; the released corpus appears only as a sensitivity rerun. R3 S3 credits the paper with auditing "a released tool as shipped, rather than a lab prototype". *Disagreement type: existence.*
  - **Editor's Resolution**: EIC W1 upheld; must fix. Rationale (evidence first): EIC W1 is anchored on the manuscript's own §3 Corpus text stating the 51 later records were never released, and R1 AR2 confirms the released-corpus rerun changes accuracy (88/150 = 58.7%). R3 S3 is anchored on the Ethics statement that the study does not change the published package, which does not address which corpus the headline numbers use. The two observations are compatible: the paper audits the shipped code, but its headline configuration is not the shipped configuration. The author must make that explicit.
- **SC-6 — Severity of the abstract/Results density problem.** EIC W5 rates it Major (abstract and §4 cannot be read once; version switching within paragraphs). R3 W6 rates the abstract issue Minor (unlabelled count pairs, undefined "equal cost"). *Disagreement type: severity.* Remedies are compatible.
  - **Editor's Resolution**: treated as must fix, with both seats' severities transported unchanged. Rationale (expertise first): writing and structure (D5) is owned by the EIC seat, and EIC W5 covers the Results section as well as the abstract, a wider scope than R3 W6. The abstract also has to be rewritten anyway for SC-3, SC-4 and SC-10.
- **D3 severity (DA block vs R1 warn).** DA scores D3 `block` (repairable): the out-of-scope attribution and the generalisation "do not meet" the stated strength (DA Criterion-Bound Judgements parts 3 and 5). R1 scores D3 `warn`: some conclusions are "worded more strongly than the evidence licenses" (R1 W3). *Disagreement type: severity.* Both seats agree on the substance (SC-3); they differ only in severity.
  - **Editor's Resolution**: The contract's worst-score rule (`any` quantifier on F2) settles the dimension verdict mechanically as `block`. The synthesizer does not arbitrate it away and does not soften the action. Both seats call the problem repairable by rewording and re-analysis, which is consistent with Major Revision rather than Reject.
- **DA M5 vs R1 S1/S4 on the recalibration result.** DA M5 argues the calibration gain is close to a base-rate mapping of one tied top bin and is textbook. R1 S1/S4 credit the calibration evaluation as properly referenced and robust to removing the screened queries. *Disagreement type: perspective difference.* The DA is not one of the four consensus seats.
  - **Editor's Resolution**: not resolved by the panel on evidence. The two claims are about different things: R1 evaluates the validity of the measurement, DA evaluates how significant the effect is. R1 W1 (wider refit intervals, direction survives) is compatible with both. Recorded as unresolved dissent. The author should address DA M5 directly, for example by reporting how much of the ECE reduction comes from remapping the top bin, and is not required to concede it.

### Decision Rationale

The mechanical decision is Major Revision (F2: DA block on mandatory D3). The reviewer cards support that outcome on substance. Every eligible seat scored its own dimension `warn` (D1, D2, D4, D5, D6), and no seat found a fatal defect. R1 recomputed the core numbers and found them exact, and the DA independently reproduced the audit leg. The finding that the shipped confidence is miscalibrated is therefore not in dispute (DA D3 part 1: MEETS).

What the panel disputes is how far the paper's conclusions go beyond that finding:
- **Out-of-scope attribution.** The claims "the threshold still beats the detector" and "a better retriever was not needed" compare rules at unequal operating points. At matched cost the benchmark shows a tie, and the external check shows a reversal (R1 W3, EIC W2, DA M1–M3).
- **Calibration headline.** The headline is reported on a version the authors know to be defective (EIC W3, R1 W2, DA M4), with intervals that omit calibrator-fitting variance (R1 W1).
- **Generalisation.** One self-built system is generalised into lessons that "separate cleanly" (EIC W2, DA M6).

The domain and perspective seats add that the out-of-scope evidence tests the easy, far-domain regime (R2 W2, R3 W2), and that the paper leaves out the code-model calibration and human-factors literatures its framing depends on (R2 W3, R3 W1).

Why not Minor Revision: SC-12, SC-14 and SC-20 call for re-analysis or new data, not only rewording, and a mandatory dimension is blocked. Why not Reject: every block and Major finding is marked repairable, the reproduction checks passed, and the seats repeatedly credit the paper's candour (EIC S2, S5, S6; DA "Genuine strengths"; R3 S1, S4). The revision should rescope the claims to what the matched-cost and corrected-version evidence supports, and either add the requested evaluations or state their absence as limits on the headline. The revised manuscript would need another review round.

### Blocking Issues (immutable source order)

| Transport ref | Blocking issue | Source reviewer(s) | Evidence anchor | Resolving roadmap item |
|---|---|---|---|---|
| R2 | Generalisation "the three problems separate cleanly" exceeds a single self-built system | EIC (W2), DA (M6) | text: §5 Discussion "For a shipped closed-set assistant the three problems separate cleanly." | R2 |
| R3 | Out-of-scope headline compares rules at unequal operating points; at matched cost the benchmark ties and the external result reverses | R1 (W3), EIC (W2), DA (M1, M3) | text: §6 Conclusion "a better retriever was not needed for out-of-scope requests" | R3 |
| R4 | Calibration headline and "robust" label are reported on v0.2 while the corrected v0.2.1 weakens the result | EIC (W3), R1 (W2), DA (M4) | text: Appendix D Benchmark v0.2.1 "We keep v0.2 as the analysed version because the" | R4 |

These three are the D3 sub-judgements the DA marked decision-bearing (DA Criterion-Bound Judgements parts 2, 3 and 5).

---

## Part 2: Revision Roadmap

Rows are in immutable source order: by the first source reference, in seat order EIC → R1 → R2 → R3 → DA, then by finding id. Severity, obligation and cost never set the order. `R<n>` and `S<n>` are transport references, not ranks. Severity and confidence are transported from the cards. No block manifest was bound in this run, so the targets below are manuscript locators, not block ids with allowed operations. The closed `revision-roadmap/1.0` JSON core is not emitted in this run; only this Markdown synthesis was requested.

### Required Revisions (Must Fix)

| Transport ref | Revision Item | Sub-Claim(s) | Severity | Evidence Anchor | Confidence | Source | Obligation class | Cost scope | Bounded consequence |
|---|---|---|---|---|---|---|---|---|---|
| R1 | Make the configuration being audited explicit: either make the released corpus primary or retitle/reframe as an audit of the tool's code with its development corpus | SC-1 | major | text: §3 Corpus "the 51 later records were committed shortly after the release and never" | 4 — editorial reading of §1 and §3 against the title | EIC W1 (disputed by R3 S3; arbitrated) | must_fix | section: title, abstract, §1, §3 Corpus | claim_scope_unsupported → claim: "shipped" framing |
| R2 | Rescope "separate cleanly"/"three different remedies" to this benchmark; open the Conclusion with the robust finding, then the unsettled ones | SC-2 | major | text: §5 Discussion "For a shipped closed-set assistant the three problems separate cleanly." | 4 — compared Discussion/Conclusion with v0.2.1 and external results | EIC W2; DA M6 | must_fix | sentence: first sentences of §5 and §6 | claim_scope_unsupported → claim: generalisation |
| R3 | Restate the out-of-scope result at matched cost: make the equal-cost comparison the headline external result, present the operating-point comparison as descriptive, and remove "still beats" and "not needed" | SC-3 | major | text: §6 Conclusion "a better retriever was not needed for out-of-scope requests" | 4 — follows from the check's design (R1); 4 (EIC); DA M1 5 | R1 W3; EIC W2; DA M1, M3 | must_fix | section: abstract, Table 1 status, §4 Out-of-scope, §6 | claim_scope_unsupported → claim: out-of-scope attribution |
| R4 | Report v0.2.1 alongside v0.2 in the abstract and Table 1 (or make v0.2.1 primary) | SC-4 | major | text: Appendix D Benchmark v0.2.1 "We keep v0.2 as the analysed version because the" | 3 — editorial judgement (EIC); 4 (R1); DA M4 5 | EIC W3; R1 W2; DA M4 | must_fix | section: abstract, Table 1, Appendix D | claim_scope_unsupported → table: Table 1 |
| R5 | Reduce the abstract to three or four numbers with units, define "equal cost", give each Results paragraph a one-sentence takeaway, move per-version numbers to tables | SC-6 | major (EIC W5); minor (R3 W6) | text: Abstract "the fixed rule rejects 17 and none, a hybrid detector 34 and 11" | 4 (EIC); 3 (R3) | EIC W5; R3 W6 (severity SPLIT; arbitrated) | must_fix | section: abstract, §4 | reader_traceability_reduced → section: abstract |
| R6 | Refit the calibrators (ideally the thresholds too) inside each bootstrap resample, report the widened intervals, and recompute the hybrid ECE test the same way | SC-12 | major | table: Table 1 (tab:claims), row "Shipped confidence: ECE before → after isotonic" | 4 — read bootstrap code and re-ran with refit | R1 W1 | must_fix | re_analysis: `review_r1_b_calibration.js` bootstrap; Table 1; Table 6 | evidence_gap_remains → table: Table 1 |
| R7 | Drop the two-version criterion as a robustness label; report the 59 added queries as a separate stratum; base robustness on refit intervals and the partition distribution | SC-13 | major | text: Table 1 caption "``robust'' means the interval excludes zero on both versions" | 4 — dependence stated in manuscript | R1 W2 | must_fix | re_analysis: Table 1 status column, Table 7 | claim_scope_unsupported → table: Table 1 |
| R8 | Add in-scope items to the external check (for example a held-out in-scope set) so it measures both error types, or state that it cannot rank the detectors | SC-14 | major | text: §6 Conclusion "a better retriever was not needed for out-of-scope requests" | 4 — follows from design | R1 W3; DA M3 | must_fix | new_data: §3/§4 External check | evidence_gap_remains → dataset: external check |
| R9 | Evaluate out-of-scope rejection on in-domain, uncovered terminal-task requests (e.g. NL2Bash/NLC2CMD utterances with no corpus record); report the terminal-task subset as the practically primary figure | SC-20 | major | text: §4 External check "requests written for a general-purpose task assistant: 4,500 from 150" | 4 (R2); 4 (R3) | R2 W2; R3 W2 | must_fix | new_data: out-of-scope evaluation; §4, Limitations | evidence_gap_remains → claim: out-of-scope conclusions |

### Required Item Details

**R1: Shipped vs evaluated configuration**
- **Problem**: Headline numbers come from the repository corpus, which includes 51 records that were never released. The title and abstract say "shipped".
- **Source**: EIC W1; R3 S3 holds the contrary view, and the arbitration upheld EIC (see Points of Disagreement).
- **Requirement**: Choose which configuration is primary and state it in the abstract's opening sentences.
- **Acceptance criteria**: The title, abstract and §1 name the evaluated configuration, and any released-corpus figures are labelled consistently.

**R2: Generalisation wording**
- **Problem**: "Separate cleanly" and "three different remedies" read as settled general lessons drawn from one self-built system.
- **Source**: EIC W2; DA M6.
- **Requirement**: Scope both statements to this benchmark and its caveats, and reorder the Conclusion so the robust finding comes first.
- **Acceptance criteria**: No sentence in §5 or §6 states a general lesson without a scope qualifier.

**R3: Out-of-scope attribution at matched cost**
- **Problem**: The headline compares rules at 20 vs 11 false rejections. At matched cost the benchmark ties and the external check reverses.
- **Source**: R1 W3; EIC W2; DA M1 and M3.
- **Requirement**: Lead with the matched-cost comparisons and treat the operating-point comparison as descriptive.
- **Acceptance criteria**: The abstract, Table 1 and §6 state the cost-matched results, including the external reversal, and no longer say the threshold "beats" the detector without a cost qualifier.

**R4: Corrected benchmark version in the headline**
- **Problem**: The headline is v0.2, but v0.2.1 cuts the reduction to 58%, within the noise floor on 4 of 20 partitions.
- **Source**: EIC W3; R1 W2; DA M4.
- **Requirement**: Put the v0.2.1 figures next to the v0.2 figures wherever headline calibration numbers appear.
- **Acceptance criteria**: The abstract and Table 1 report both versions, or report v0.2.1 as primary.

**R5: Abstract and Results density**
- **Problem**: More than a dozen numbers, unlabelled pairs, and version switching within paragraphs.
- **Source**: EIC W5 (Major); R3 W6 (Minor).
- **Requirement**: Apply both seats' fixes.
- **Acceptance criteria**: The abstract carries at most four numbers, each with units; "equal cost" is defined; each Results paragraph opens with a takeaway.

**R6: Calibrator-refit bootstrap**
- **Problem**: The intervals hold each fold's isotonic map fixed. With refitting, R1 obtained [28.8, 86.1]% and [42.3, 87.5]%.
- **Source**: R1 W1.
- **Requirement**: Refit inside the resamples and recompute the hybrid ECE test the same way.
- **Acceptance criteria**: Table 1, Table 6 and the abstract report refit-based intervals, and the bootstrap procedure is described in §4.

**R7: Robustness label**
- **Problem**: v0.2 contains v0.1, so agreement across the two versions is not a replication.
- **Source**: R1 W2.
- **Requirement**: Replace the label and stratify the 59 added queries.
- **Acceptance criteria**: The Table 1 status column no longer uses two-version agreement as a robustness criterion.

**R8: In-scope cost in the external check**
- **Problem**: The external set has no in-scope items, so rejection rate is not bounded by any cost.
- **Source**: R1 W3; DA M3.
- **Requirement**: Add an in-scope external set, or state the limitation where the external result is reported.
- **Acceptance criteria**: The external check either reports in-scope and out-of-scope errors jointly, or the abstract and §6 state that it cannot rank the detectors.

**R9: In-domain out-of-scope evaluation**
- **Problem**: Only 10 benchmark out-of-scope items are terminal tasks, and CLINC150 is far-domain.
- **Source**: R2 W2; R3 W2.
- **Requirement**: Build or map an in-domain out-of-scope set and report results on it.
- **Acceptance criteria**: The threshold-vs-detector comparison is reported on an in-domain out-of-scope set; if the set cannot be built, the counts and the reason are reported and the out-of-scope conclusions are scoped to far-domain requests.

### Suggested Revisions (Should Fix / Consider)

| Transport ref | Revision Item | Sub-Claim(s) | Severity | Evidence Anchor | Confidence | Source | Obligation class | Cost scope | Bounded consequence |
|---|---|---|---|---|---|---|---|---|---|
| S1 | State the transferable lesson (for example a reusable audit protocol), or position the paper explicitly as a single-system case study | SC-5 | major | text: §4 Results "is not expected to be calibrated; what the audit adds is how far off it is" | 3 — novelty from paper's own positioning | EIC W4; DA M8, M5 | should_fix | section: §1 Contributions, §2 | claim_scope_unsupported → claim: contribution |
| S2 | Call the work a self-audit or case study | SC-7 | minor | text: Limitations "corpus and the benchmark were built by the same people" | 4 | EIC W6; DA M7 | should_fix | sentence: title or §1 | interpretive_ambiguity_remains → claim: "audit" |
| S3 | Regenerate the appendix figures on the non-control population, or label them | SC-8 | minor | text: Appendix B Ambiguity and ablation "they include the canonical controls." | 4 | EIC W7 | should_fix | section: Appendix B | reader_traceability_reduced → figure: appendix figures |
| S4 | Use "out-of-scope (OOS)" consistently, including table labels; keep OOD for the cited literature | SC-9 | minor | text: §3 Benchmark "OOD (15; here, out-of-scope requests that no record serves)" | 4 (EIC); 4 (R2) | EIC W8; R2 W6 | should_fix | sentence: §2–§4, Tables 1, 4, 6 | interpretive_ambiguity_remains → manuscript |
| S5 | Add "general-domain, rejection-only" to the abstract's external-check sentence | SC-10 | minor | text: Abstract "On 4,500 unscreened external requests (pre-specified check)" | 3 | EIC W9 | should_fix | sentence: abstract | claim_scope_unsupported → section: abstract |
| S6 | Strip LaTeX comments that name internal revision logs before any source upload | SC-11 | minor | text: source header comment "Revision round 2 (T21, 2026-09-28): restructured per research/paper/review_round1" | 3 | EIC W10 | consider | other: LaTeX source comments | editorial_conformance_unmet → manuscript |
| S7 | Report a noise floor for each confidence distribution, or say that the quoted floor is for the recalibrated confidences | SC-15 | minor | text: §5 The shipped confidence "is five to six times the noise floor of a perfectly calibrated forecaster at this size" | 5 | R1 W4 | should_fix | sentence: §5 | reporting_requirement_unmet → claim: noise-floor ratio |
| S8 | Define the binary correctness outcome used for calibration and Brier, and add an in-scope-only calibration sensitivity check | SC-16 | minor | absence: §4 Methods (Metrics and statistics) — definition of the calibration outcome | 4 | R1 W5; DA observation | should_fix | section: §4 Methods | method_reproducibility_unresolved → section: §4 |
| S9 | Rename the verdict column as descriptive, or extend the multiplicity correction to every row that carries a verdict | SC-17 | minor | text: §4 Methods "confidence's recalibration and the tuned shipped threshold are outside this family" | 3 | R1 W6 | should_fix | sentence: Table 1 column | interpretive_ambiguity_remains → table: Table 1 |
| S10 | Choose the detector features inside the development folds, or freeze them on v0.1 and evaluate on the 59 added queries | SC-18 | minor | text: §4 Protocol "a leak that may flatter the detector's figures" | 4 | R1 W7 | should_fix | re_analysis: detector feature selection | evidence_gap_remains → claim: hybrid detector |
| S11 | Try mapping NL2Bash/NLC2CMD/NL2SH and Vo et al. PowerShell cases onto the cross-platform records, and report coverage | SC-19 | major | text: §3 Benchmark "Public natural-language-to-Bash benchmarks target Linux commands and do not map onto this Windows" | 4 | R2 W1 | should_fix | new_data: field-dataset subset | evidence_gap_remains → dataset: benchmark |
| S12 | Cite and discuss the near-vs-far out-of-scope distinction (Zhang et al. 2022; Larson et al.) | SC-21 | major | text: §4 External check "requests written for a general-purpose task assistant: 4,500 from 150" | 4 | R2 W2 | should_fix | section: §2, §5 | claim_scope_unsupported → claim: external check |
| S13 | Cite Spiess et al. (ICSE 2025) and Stengel-Eskin and Van Durme (TACL 2023), and restate the recalibration contribution as confirming a known pattern in a new setting | SC-22 | major | absence: §2 Related Work, Reliability paragraph — code/semantic-parsing calibration studies | 4 | R2 W3 | should_fix | section: §2 Reliability | claim_scope_unsupported → claim: recalibration novelty |
| S14 | Add a kNN or Mahalanobis detector over the existing MiniLM embeddings, or explain why it is omitted | SC-23 | minor | absence: §4 Methods, What is compared — established OOS detector | 3 | R2 W4 | consider | re_analysis: §4 comparators | evidence_gap_remains → claim: out-of-scope comparators |
| S15 | Add the NLC2CMD-style TF-IDF + logistic-regression confidence as a comparator, or justify leaving it out | SC-24 | minor | text: §4 Methods "Three retrievers: BM25, dense retrieval with a 384-dimensional MiniLM" | 3 | R2 W5 | consider | re_analysis: §4 comparators | evidence_gap_remains → claim: retrieval baselines |
| S16 | Cite command-risk work (for example Notaro et al. 2024, RedCode) and relate the rule-based classifier to it | SC-25 | minor | absence: §5 Risky wrong answers — command-risk literature | 3 | R2 W7 | consider | sentence: §5 Risky wrong answers | reader_traceability_reduced → section: §5 |
| S17 | Re-check the BashCoder-R1 entry against the published proceedings and quote its reward description | SC-26 | minor | text: §1 Introduction "trained with reinforcement learning on" | 2 | R2 W8 | consider | sentence: §1, bibliography | reporting_requirement_unmet → claim: BashCoder-R1 description |
| S18 | Position the audit against the trust-in-automation and confidence-display literature, and state that calibration is necessary but not shown sufficient for appropriate reliance | SC-27 | major | absence: Related Work "Reliability" paragraph — human-factors citations | 4 | R3 W1 | should_fix | section: §2, §5, §6 | claim_scope_unsupported → claim: user-facing significance |
| S19 | Qualify the confirmation recommendation with the risk of habituation and the false-alarm rate | SC-28 | minor | text: Ethical Considerations "recommend that such tools show a risk level and require explicit confirmation for high-risk commands" | 4 | R3 W3 | consider | sentence: Discussion, Ethics | interpretive_ambiguity_remains → section: Ethics |
| S20 | Soften "the only reliability signal" to "the only numeric signal"; frame command inspection as the hypothesis of the user study | SC-29 | minor | text: Introduction "The printed confidence is the only reliability signal a user gets" | 3 | R3 W4; DA Unexamined Premise | should_fix | sentence: §1, §5 | claim_scope_unsupported → claim: role of the confidence display |
| S21 | Add an illustrative cost-sensitive comparison of the operating points | SC-30 | minor | text: Discussion "a trade-off that should be set by the relative cost of a wrong command and a refusal" | 3 | R3 W5; DA Missing Stakeholders | should_fix | section: §5 | interpretive_ambiguity_remains → section: Discussion |
| S22 | Report the risky-wrong-answer rates with Wilson intervals, and state that the motivating harm is real but rare here | SC-31 | minor | table: risky-answers table (tab:risk), rows "of which wrong" and "at max. conf." | 3 | R3 W7 | should_fix | sentence: §5 Risky wrong answers | reporting_requirement_unmet → table: tab:risk |
| S23 | Address the threshold inflation caused by the 35 BM25-screened out-of-scope queries, and evaluate on an out-of-scope set not screened on retrieval scores | SC-32 | major | text: Sec. 5 Out-of-scope "threshold's lead over the detector therefore also appears on the unscreened queries, though 15 queries are few." | 4 | DA M2 | should_fix | re_analysis: threshold tuning, §4 | evidence_gap_remains → claim: unscreened confirmation |
| S24 | Respond to the base-rate-mapping reading of the calibration gain (unresolved dissent; see Points of Disagreement) | SC-33 | major | text: Sec. 5 Recalibration "ranking: correctness AUROC even drops (shipped, v0.1: 0.742 to 0.686), because each fold gets its own map." | 4 | DA M5 | should_fix | section: §5 Recalibration | interpretive_ambiguity_remains → claim: recalibration significance |

### Source-Traceability Checklist

- [ ] R1 — obligation `must_fix`: make the evaluated configuration explicit (EIC W1)
- [ ] R2 — obligation `must_fix`: rescope "separate cleanly" (EIC W2; DA M6)
- [ ] R3 — obligation `must_fix`: restate the out-of-scope result at matched cost (R1 W3; EIC W2; DA M1, M3)
- [ ] R4 — obligation `must_fix`: report v0.2.1 in the headline (EIC W3; R1 W2; DA M4)
- [ ] R5 — obligation `must_fix`: de-densify the abstract and Results (EIC W5; R3 W6)
- [ ] R6 — obligation `must_fix`: calibrator-refit bootstrap (R1 W1)
- [ ] R7 — obligation `must_fix`: replace the two-version robustness label (R1 W2)
- [ ] R8 — obligation `must_fix`: in-scope cost in the external check (R1 W3; DA M3)
- [ ] R9 — obligation `must_fix`: in-domain out-of-scope evaluation (R2 W2; R3 W2)
- [ ] S1 — obligation `should_fix`: transferable lesson or case-study positioning (EIC W4; DA M8)
- [ ] S2 — obligation `should_fix`: self-audit wording (EIC W6; DA M7)
- [ ] S3 — obligation `should_fix`: appendix figure population (EIC W7)
- [ ] S4 — obligation `should_fix`: OOS terminology (EIC W8; R2 W6)
- [ ] S5 — obligation `should_fix`: external-check qualifier in the abstract (EIC W9)
- [ ] S6 — obligation `consider`: strip source comments (EIC W10)
- [ ] S7 — obligation `should_fix`: noise-floor labelling (R1 W4)
- [ ] S8 — obligation `should_fix`: define the calibration target (R1 W5)
- [ ] S9 — obligation `should_fix`: descriptive status column (R1 W6)
- [ ] S10 — obligation `should_fix`: nested detector feature selection (R1 W7)
- [ ] S11 — obligation `should_fix`: field-dataset mapping (R2 W1)
- [ ] S12 — obligation `should_fix`: near-vs-far out-of-scope literature (R2 W2)
- [ ] S13 — obligation `should_fix`: code-model calibration citations (R2 W3)
- [ ] S14 — obligation `consider`: embedding-distance detector (R2 W4)
- [ ] S15 — obligation `consider`: NLC2CMD baseline (R2 W5)
- [ ] S16 — obligation `consider`: command-risk literature (R2 W7)
- [ ] S17 — obligation `consider`: BashCoder-R1 entry (R2 W8)
- [ ] S18 — obligation `should_fix`: human-factors literature (R3 W1)
- [ ] S19 — obligation `consider`: warning habituation (R3 W3)
- [ ] S20 — obligation `should_fix`: the editable command as the oversight point (R3 W4)
- [ ] S21 — obligation `should_fix`: cost-sensitive illustration (R3 W5)
- [ ] S22 — obligation `should_fix`: harm rates with intervals (R3 W7)
- [ ] S23 — obligation `should_fix`: threshold inflation from screening (DA M2)
- [ ] S24 — obligation `should_fix`: base-rate-mapping dissent (DA M5)

### Response Letter Template

Respond to every item above (R1–R9, S1–S24) using `templates/revision_response_template.md`. A declined item stays visible as unresolved; it is not silently dropped. Author triage (`will_address` / `wont_address` / `not_on_point`) is collected later in a separate sidecar.

---

## Part 3: Reviewer Report Summaries

### Journal-Fit Reviewer (EIC) Summary
- Recommendation: none stated in card; D5 = warn, D6 = warn (generic venue-type judgement, unbound) | Confidence: per finding, 3–4
- Key Point: A reasonable fit for a student-research workshop, and too narrow for a main track as it stands. The over-claims (shipped framing, "separate cleanly", v0.2 headline) can be fixed by rescoping the text, and the exposition is too dense (W1–W5).

### Reviewer 1 (Methodology) Summary
- Recommendation: none stated in card; D1 = warn, D3 = warn | Confidence: per finding, 3–5
- Key Point: The headline numbers and test statistics reproduce exactly. Recalibration intervals that omit calibrator-fitting variance overstate precision (W1), the "robust" label is not a replication (W2), and the external check cannot rank the detectors (W3).

### Reviewer 2 (Domain) Summary
- Recommendation: none stated in card; D2 = warn | Confidence: per finding, 2–4
- Key Point: Prior work is mostly described accurately, and the cited 2026 preprints exist. The benchmark is not anchored to field datasets (W1), the external out-of-scope check tests only the easy far-domain regime (W2), and the code-model calibration precedent is not cited (W3).

### Reviewer 3 (Perspective) Summary
- Recommendation: none stated in card; D4 = warn | Confidence: per finding, 3–4
- Key Point: The paper rightly makes no claims about user behaviour, but it does not engage the trust-in-automation literature its significance depends on (W1). Its out-of-scope evidence mostly covers requests that real terminal users rarely make (W2).

### Devil's Advocate Summary
- Recommendation: N/A — findings only; D3 = block (repairable)
- Key Challenge: No CRITICAL challenge was raised (the CRITICAL table is empty). The strongest MAJOR challenge is that the "threshold, not hybrid" out-of-scope headline is an artefact of the operating point: at matched cost the benchmark ties and the external check reverses (M1–M3). The audit leg survives; the attribution leg does not survive as stated.

---

## Quality Gates

- [x] All 5 cards read and cited (EIC, R1, R2, R3, DA).
- [x] Consensus and disagreement identified and labelled. There are no CONSENSUS-4 or CONSENSUS-3 items; four corroborated 2/4 findings; four recorded disagreements.
- [x] Every disagreement has a resolution and rationale; one (DA M5) is recorded as unresolved dissent.
- [x] Decision consistent with the cards: no seat recommended Accept or Reject; all eligible scores are warn, plus one repairable block.
- [x] Every roadmap item traces to a card finding (seat + W/M id).
- [x] Severity and confidence transported, not re-derived; the SC-6 severity split is shown with both values.
- [x] No synthesizer-authored findings. Manuscript instruction-injection: none reported by any seat (EIC and R3 checked explicitly).
- [x] Unbound run: no venue-alignment claim.

## Attachment: Acronym Check (advisory, #849)

### Acronym check (advisory; no reply needed)
Coverage: body (partial)
Not in this input: English abstract, Chinese abstract.
Not checked:
- Body, line 83: OOD (the initials before its parentheses do not spell it)
- Body, line 325: MiniLM (the initials before its parentheses do not spell it)
- Body, line 624: BM25 (the initials before its parentheses do not spell it)

| Scope | Line | Rule | Acronym | Uses |
|---|---|---|---|---|
| Body | 2 | Not defined | ONLY | 1 |
| Body | 5 | Not defined | LOG | 2 |
| Body | 20 | Not defined | AI | 19 |
| Body | 32 | Not defined | NL2SH | 2 |
| Body | 59 | Not defined | AUGRC | 8 |
| Body | 59 | Not defined | AURC | 6 |
| Body | 67 | Not defined | IDF | 1 |
| Body | 67 | Not defined | TF | 1 |
| Body | 71 | Not defined | TLDR | 1 |
| Body | 74 | Not defined | CLAI | 1 |
| Body | 87 | Not defined | SQL | 1 |
| Body | 97 | Not defined | ASCII | 1 |
| Body | 104 | Not defined | POSIX | 2 |
| Body | 116 | Defined after first use | ECE | 30 |
| Body | 120 | Not defined | NEEDS | 1 |
| Body | 357 | Not defined | OS | 2 |
| Body | 416 | Not defined | ACL | 2 |
| Body | 485 | Not defined | LEDGER | 1 |
| Body | 499 | Not defined | BY | 2 |
| Body | 499 | Not defined | CC | 2 |
| Body | 500 | Not defined | ONNX | 1 |
| Body | 502 | Not defined | CPU | 1 |
| Body | 502 | Not defined | GPU | 1 |
| Body | 502 | Not defined | MIT | 1 |
| Body | 697 | Not defined | CLI | 1 |
