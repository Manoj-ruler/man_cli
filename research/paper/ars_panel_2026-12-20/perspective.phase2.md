contract_role: perspective
## Dimension Scores

### D1: methodology_rigor
score: not_assessed

### D2: domain_accuracy
score: not_assessed

### D3: argumentative_coherence
score: not_assessed

### D4: cross_disciplinary_relevance
score: warn
trigger: "adjacent-field literature is thin or missing"

### D5: writing_and_structure
score: not_assessed

### D6: venue_fit_and_contribution
score: not_assessed

## Review Body

This card is written from a usable-security and human-automation-trust perspective. The manuscript's motivation is explicitly user-facing: a command-line tool prints a confidence percentage and runs the pre-filled command on a single Enter, so a miscalibrated number could plausibly lead users to run wrong or destructive commands. The authors are careful not to overclaim; they state repeatedly that no user study was run and that user effects are untested, so the block trigger (central user or safety claims resting on no evidence) does not fire. The interdisciplinary framing is nonetheless under-substantiated: the paper never engages the human-factors literature that would tell a reader whether, and how, a displayed confidence value changes reliance, and its practical-significance argument rests on an out-of-scope set dominated by requests a terminal user is unlikely to issue. Hence warn on D4. I did not assess IR or statistical detail (my configured blind spot); those belong to the methodology and domain seats. No instruction-injection text addressed to reviewers was found in the manuscript; the LaTeX comments are build notes.

### W1: No engagement with human trust-in-automation or confidence-display research
**Severity**: Major
**Evidence Anchor**: absence: Related Work "Reliability" paragraph and the cited bibliography keys — expected citations to automation-bias, trust-calibration or confidence-display user studies; checked Introduction, Related Work, Discussion, Conclusion, Limitations, Ethical Considerations
**Confidence**: 4 — core area of my configured expertise; I searched the full manuscript text for any human-factors citation
What is wrong: The paper's significance depends on the premise that the displayed percentage matters to what users do, but every cited reliability work is a machine-learning calibration or selective-prediction paper. The adjacent literature directly bears on that premise and partly challenges it: classic automation-misuse and appropriate-reliance work (Parasuraman and Riley, Human Factors 1997; Lee and See, Human Factors 2004); Zhang, Liao and Bellamy (FAT* 2020), who found that showing confidence scores helped calibrate trust but did not by itself improve decision accuracy; and Vasconcelos et al. (ACM TOCHI, vol. 32), who found that highlighting by raw generation probability gave programmers no measurable benefit while an edit-prediction signal did. Without these, an adjacent-field reader cannot judge whether recalibrating the number would change user behaviour at all. Where: Related Work (Reliability paragraph), Discussion. Fix: add a short paragraph positioning the audit against this literature, state explicitly that calibration is necessary but not shown sufficient for appropriate reliance, and frame the proposed user study in the Conclusion with a concrete outcome measure (for example, rate of executing wrong commands with raw vs. recalibrated vs. hidden confidence).

### W2: Out-of-scope set has limited practical relevance to real terminal users
**Severity**: Major
**Evidence Anchor**: text: Limitations, Out-of-scope evidence item, "Only 10 of the benchmark's out-of-scope queries are terminal tasks outside"
**Confidence**: 4 — practical-significance judgement from studying developer CLI use; the counts are the paper's own
What is wrong: The harm that matters for a command tool is a plausible terminal request the corpus does not cover being mapped to a wrong runnable command. Yet most out-of-scope items are everyday non-computing requests (the paper reports 34 of 50 on v0.2), the external CLINC150 check is general-domain, and only 10 benchmark items are uncovered terminal tasks, on which the rules reject 0, 7 and 4. The out-of-scope conclusions therefore speak mostly to a request type real users of a shell assistant rarely produce. The authors acknowledge this, but the headline and Conclusion still present the out-of-scope trade-off as a main finding. Where: abstract, Out-of-scope section, Conclusion. Fix: report out-of-scope results separately for the terminal-task subset as the practically primary figure, label the everyday-request results as secondary, and prioritize building a larger set of uncovered terminal tasks (ideally from real user logs) before drawing practical conclusions.

### W3: Confirmation and risk-prompt recommendations ignore warning habituation
**Severity**: Minor
**Evidence Anchor**: text: Ethical Considerations, "recommend that such tools show a risk level and require explicit confirmation for high-risk commands"
**Confidence**: 4 — warning design is a standard usable-security topic
What is wrong: Usable-security research shows that frequent confirmation dialogs and warnings habituate users and are clicked through (for example, Akhawe and Felt, USENIX Security 2013, on browser warning click-through). With a rule-based classifier that rates about 20 of roughly 120 answered v0.1 commands high or critical risk (Table on risky answers), confirmation would fire often, inviting habituation, while the classifier still misses some destructive commands. Where: Discussion final paragraph, Ethical Considerations. Fix: qualify the recommendation with the habituation risk, note the false-alarm rate a confirmation scheme would carry on this benchmark, and suggest designs that resist habituation (rarely triggered, command-specific, requiring the user to type or edit rather than press Enter).

### W4: The editable pre-filled prompt is not analysed as the actual point of human oversight
**Severity**: Minor
**Evidence Anchor**: text: Introduction, "The printed confidence is the only reliability signal a user gets"
**Confidence**: 3 — reasoning from human-oversight literature; no user data either way
What is wrong: The user also sees the full command text before pressing Enter, which is itself a reliability signal and the real safeguard. Whether users read it, and whether a high displayed confidence suppresses that reading (automation bias), determines practical harm more than the confidence's ECE does. The statement overstates the confidence's role and leaves the key behavioural question unframed. Where: Introduction, Discussion. Fix: soften the sentence to the only numeric signal, and state that harm depends on whether users inspect the shown command, which high displayed confidence may discourage; make this the hypothesis of the proposed user study.

### W5: Trade-off between wrong commands and refusals is never made decision-relevant
**Severity**: Minor
**Evidence Anchor**: text: Discussion, "a trade-off that should be set by the relative cost of a wrong command and a refusal"
**Confidence**: 3 — practical-significance judgement; IR detail outside my competence
What is wrong: Practitioners choosing an operating point need to know how many risky wrong runs each rule prevents per refusal it adds; the paper reports rejection and false-rejection counts but never connects them to the risk-weighted harm it measures in the risky-answers analysis. Where: Discussion, Out-of-scope section. Fix: add a small cost-sensitive illustration (for example, expected high-risk wrong answers executed versus in-scope refusals under each rule at two or three stated cost ratios), clearly labelled as illustrative.

### W6: Abstract is hard to follow for adjacent-field readers
**Severity**: Minor
**Evidence Anchor**: text: Abstract, "the fixed rule rejects 17 and none, a hybrid detector 34 and 11"
**Confidence**: 3 — readability judgement from outside the paper's home field
What is wrong: The abstract packs many unlabelled count pairs and undefined phrases (what the pairs count, what equal cost means) into a few sentences, so a human-factors or security reader cannot extract the user-relevant finding. Where: abstract. Fix: state each count with its unit (out-of-scope rejected / in-scope refused), define equal cost in a clause, and lead with the one user-relevant result.

### W7: Prevalence of the motivating harm is reported only as raw counts
**Severity**: Minor
**Evidence Anchor**: table: risky-answers table (tab:risk), rows "of which wrong" and "at max. conf."
**Confidence**: 3 — interpretation of the paper's own counts
What is wrong: The motivating case (a destructive command at maximum confidence for a benign request) occurs once per system per version, and wrong high-risk answers number 2 to 6. Readers need a rate with an interval to judge real-world significance, and the paper should say plainly that the motivating harm is real but rare on this benchmark, with a lower-bound caveat. Where: Risky wrong answers paragraph. Fix: report per-answered-query rates with Wilson intervals alongside the counts, and state the expected frequency a user would meet such a case.

### S1: Honest separation of system metrics from user effects
**Evidence Anchor**: text: Discussion, "Whether a better-calibrated number changes what users run is untested."
The authors do not slide from calibration error to claims about user behaviour; this restraint keeps the paper on the safe side of the block trigger and is exactly what an adjacent-field reader needs.

### S2: Concrete, platform-native safeguard proposals
**Evidence Anchor**: text: Discussion, "or require higher confidence before returning a high-risk command"
Tying recommendations to PowerShell's own confirm and dry-run mechanisms, and to a risk-dependent confidence bar, makes them implementable rather than generic.

### S3: Audit of a deployed artifact with direct relevance to current users
**Evidence Anchor**: text: Ethical Considerations, "This study does not change the published package, so its findings apply to current users"
Auditing a released tool as shipped, rather than a lab prototype, gives the work real-world relevance that most calibration papers lack.

### S4: Safety evidence reported without overclaiming
**Evidence Anchor**: text: Risky wrong answers paragraph, "We therefore make no safety claim."
Scoring the risk classifier, naming a destructive command it misses, and declining a safety claim is good practice from a security-review standpoint.
