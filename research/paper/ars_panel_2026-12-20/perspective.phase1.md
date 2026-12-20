## Contract Paraphrase

D1 (methodology_rigor, mandatory, owned by the methodology seat): from a cross-disciplinary vantage, this asks whether the design, data handling, statistical reporting and reproducibility support would satisfy a reviewer from the paper's home field. I will not score it, but I will note where a usable-security or human-factors reader would need methodological detail (for example, how evaluation conditions relate to real usage) in order to trust the reported numbers.

D2 (domain_accuracy, mandatory, owned by the domain seat): this asks whether claims match current evidence in the field, whether prior work is represented faithfully, and whether terminology and reported results are free of factual error. I will not score it; I may flag places where adjacent literatures (human-automation trust, automation bias, warning design) are cited or characterised, so the domain seat can check them.

D3 (argumentative_coherence, mandatory, owned by the devil's advocate with the methodology seat also eligible): this asks whether the central thesis hangs together, whether the evidence actually carries the claims, and whether any reasoning fallacy undermines the main argument. I will not score it; I will report to the panel any gap between what is measured and what is claimed about downstream users.

D4 (cross_disciplinary_relevance, high priority, owned by my seat): this asks whether framing, definitions and implications are understandable to readers from neighbouring fields, and whether any claim that reaches into another discipline is backed by evidence or appropriate citation. For my seat this centres on whether statements about users, trust, safety and real-world consequence are substantiated rather than asserted.

D5 (writing_and_structure, normal priority, owned by the editor-in-chief seat): this asks about organisation, clarity, figure and table quality, and adherence to venue conventions. I will not score it; I may note jargon that blocks an adjacent-field reader.

D6 (venue_fit_and_contribution, mandatory, owned by the editor-in-chief seat): this asks whether the work suits the configured venue and makes an original, significant contribution for its readers. I will not score it, and because no venue binding was supplied I make no venue-alignment claim.

## Scoring Plan

### D4: cross_disciplinary_relevance
dimension_id: D4
what_to_look_for: Whether key technical terms (confidence, calibration, abstention, out-of-scope) are defined so a human-factors or usable-security reader can follow them; whether any claim about how users perceive, rely on, or act upon a displayed confidence value is backed by user evidence or cited human-automation-trust and automation-bias literature; whether safety implications (risky command execution, confirmation prompts, warnings) are framed with appropriate scope; and whether practical significance outside the lab is argued from evidence rather than assumed.
what_triggers_block: The work makes central claims about user trust, user decisions, safety, or real-world harm reduction that rest on no user study, no behavioural evidence, and no cited human-factors literature, so the interdisciplinary implication that motivates the contribution is unsubstantiated.
what_triggers_warn: User-facing or safety implications are plausible and partly supported, but they are stated more strongly than the evidence allows, adjacent-field literature is thin or missing, key terms are left undefined for non-specialists, or the limitations do not acknowledge that system-level metrics are not evidence about human behaviour.

criteria_binding_unavailable

[CONTRACT-ACKNOWLEDGED]
