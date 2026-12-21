# Citation and reference audit — TermAssist IEEE version

**Date:** 2026-10-12. **Artifact:** `research/paper/ieee_latex/main.pdf` and `main.bbl`. Audit only.

## 1. What was checked, and how

| Check | Method | Result |
|---|---|---|
| Every cited key exists in the bibliography | Build log | 0 undefined citations; 32 references printed |
| Every reference exists | The project's `integrity/verify_refs.js` run of **2026-10-05** (arXiv, Crossref, Semantic Scholar). **Not re-run today**, because it overwrites its output file | 32 of 32 found |
| Three references, confirmed again today | Today's web searches returned the primary pages | QuoteBench (arXiv 2608.13547), NL2SH (arXiv 2502.06858), Somov et al. (arXiv 2501.09527): titles match |
| Reference order | `main.bbl` | Newest first, 2026 to 1927, as the mentor asked |
| Figures and tables from other works | Read of the paper | None. All figures and tables are the author's. CLINC150 is used as data, attributed, with its CC BY 3.0 licence stated |

## 2. Findings

| ID | Severity | Location | Evidence | Recommended action |
|---|---|---|---|---|
| C1 | Minor | Reference list, Larson et al. | Eleven authors are listed in full. The IEEE Reference Guide says: "If there are more than six names listed, use the primary author's name followed by 'et al.'" | Shorten to the first author and "et al." |
| C2 | Minor | Text citations | The ACL wording was converted mechanically. Phrases such as "(the NLC2CMD competition, [10])" and "(NL2SH; [4])" read oddly in a numbered style | Reword these six parenthetical citations |
| C3 | Minor | Reference order | Citation numbers appear out of sequence in the text (the first one cited is [19]). This follows from the newest-first order. No IEEE rule against it was found, but it is unusual | Confirm with the mentor that this is intended |
| C4 | Unverified | Citation contexts | Whether each cited source supports the exact claim made was checked in the earlier Stage 4.5 and final audits for the ACL text, which is the same text. It was not re-checked source by source today | Rely on those audits, or re-read the 32 contexts |
| C5 | Minor | Related work | Two recent papers with a similar title and theme are not cited (see S3 in the similarity report) | Consider citing arXiv 2608.23663 if it is relevant after reading it. Do not cite it unread |

**No fabricated or unverifiable reference was found.** No reference is marked unverified.

## 3. Unsupported or uncited distinctive claims

None found in the passages read. Statements about the tool's behaviour are traced to its source code by the
project's claim trace, and literature statements carry citations.
