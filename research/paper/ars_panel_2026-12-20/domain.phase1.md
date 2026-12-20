## Contract Paraphrase

D1 (methodology_rigor, mandatory, owned by the methodology seat): From a domain vantage, this asks whether the study design, data handling, statistical reporting and reproducibility support meet the peer-review standard of the field. I will not score it, but where a design choice conflicts with established practice in the field I will flag it for the methodology seat.

D2 (domain_accuracy, mandatory, owned by me): This is my dimension. It asks whether the claims match the current state of evidence in the field, whether earlier work is described fairly and correctly, and whether terminology and reported results from the field are used without factual error. It covers how cited work is characterised, whether the evaluation resources and comparison systems reflect what the field actually uses, and whether claims of novelty or of a gap survive a check against the literature.

D3 (argumentative_coherence, mandatory, owned by the devil's advocate seat, also eligible for methodology): This asks whether the central thesis holds together internally, whether the evidence actually supports each claim, and whether any reasoning fallacy undermines the main argument. I will not score it; a domain misstatement that breaks the argument will be reported under D2.

D4 (cross_disciplinary_relevance, high, owned by the perspective seat): This asks whether framing, definitions and implications are understandable to readers from neighbouring fields and whether any cross-field claims are backed up. I will not score it.

D5 (writing_and_structure, normal, owned by the editor-in-chief seat): This asks whether the organisation, clarity, figures and tables and venue conventions are adequate. I will not score it.

D6 (venue_fit_and_contribution, mandatory, owned by the editor-in-chief seat): This asks whether the work suits the configured venue and makes an original, significant contribution for its readers. I will not score it, but my D2 findings on whether the claimed novelty holds against prior work are input the editor may use.

## Scoring Plan

### D2: domain_accuracy
dimension_id: D2
what_to_look_for: Whether each cited prior work exists and is described accurately; whether the related-work coverage includes the field's main lines of work on natural-language-to-command generation and retrieval, confidence calibration, selective prediction and out-of-scope detection, including recent work; whether the chosen evaluation sets and comparison systems are the ones the field would expect, or are justified when they are not; whether metric names, definitions and quoted results from external work are correct; and whether claims of novelty or of a research gap hold against existing literature.
what_triggers_block: One or more central claims of novelty or of a gap are contradicted by existing published work the manuscript omits, or a central comparison against a field-standard resource or system is presented in a way that misstates how that resource or system is defined or normally evaluated, so that the main conclusion needs re-scoping before it can stand.
what_triggers_warn: Coverage of the related literature is incomplete or dated, isolated citations are imprecise or have metadata errors, field-standard baselines or evaluation sets are missing without adequate justification, or terminology is used loosely, without any of these overturning the central claims.
what_triggers_fatal: A cited work is fabricated or a source is shown to say the opposite of what is attributed to it in support of a central claim, or the central contribution is shown to duplicate prior published work already established in the field, so that the domain basis of the paper cannot be rescued by revision.

criteria_binding_unavailable

[CONTRACT-ACKNOWLEDGED]
