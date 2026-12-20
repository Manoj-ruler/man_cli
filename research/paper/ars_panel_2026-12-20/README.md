# ARS review panel files, 2026-12-20

These are the raw outputs of the simulated Academic Research Skills (ARS) review of `research/paper/acl_latex/content.tex` at commit `c28e299`. The review ran `academic-paper-reviewer` v1.11.1 in `full` mode under the sprint contract `reviewer/reviewer_full/v2`. The write-up is in [`../../../INDEPENDENT_ACADEMIC_REVIEW_ARS.md`](../../../INDEPENDENT_ACADEMIC_REVIEW_ARS.md).

All seats ran on one model family, and no human reviewer took part. The outputs are simulated review, not an acceptance decision or probability.

| File | What it is |
|---|---|
| `contract.json` | The sprint contract, with the runtime `generated_at` field filled in |
| `metadata.json` | Title, field and word count: the only paper information the seats saw in Phase 1 |
| `<seat>.phase1.md` | Each seat's paper-blind scoring plan (eic = Journal-Fit, methodology, domain, perspective, da = Devil's Advocate) |
| `<seat>.phase2.md` | Each seat's paper-visible review card |
| `synthesis.md` | Editorial Decision Letter, Revision Roadmap (R1–R9, S1–S24), reviewer summaries and the acronym-check attachment |
| `provenance_manifest.json`, `provenance.json` | Panel provenance input and the built, validated `review-panel-provenance/1.0` artifact |
| `acronyms.txt` | Output of `check_acronyms.py` (advisory) |
| `manuscript.tex`, `manuscript_plain.txt` | Byte-identical copies of `acl_latex/content.tex` at `c28e299`. The conformance checker needs them for its blindness test. Do not edit them. |
| `meth_work/` | The Methodology seat's read-only recomputation scripts and their outputs |

**Re-checking.** The scripts are in `~/.claude/skills/scripts/`. Run them on these files, for example:

```
python check_phase_conformance.py --contract contract.json --role da --phase1 da.phase1.md --phase2 da.phase2.md --manuscript manuscript.tex --metadata metadata.json
python check_panel_synthesis.py --contract contract.json --report eic.phase2.md --report methodology.phase2.md --report domain.phase2.md --report perspective.phase2.md --report da.phase2.md --roles eic,methodology,domain,perspective,da --synthesis synthesis.md
python review_panel_provenance.py validate provenance.json
```

All of these passed on 2026-12-20. Paths inside the cards and the scripts in `meth_work/` refer to the original scratchpad location; the files' content is unchanged.
