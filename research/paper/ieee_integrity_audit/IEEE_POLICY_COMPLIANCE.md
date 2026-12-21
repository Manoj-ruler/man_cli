# IEEE policy compliance — TermAssist IEEE version

**Date:** 2026-10-12. **Audit only; no existing file was edited.**
**Status: PRELIMINARY, IEEE-wide.** The repository does not name the target IEEE conference, so no
conference-specific requirement could be checked.

## 1. Target conference

Not identifiable. `research/publication_tasks/IEEE_PLAN.md` says the venue is not named; `main.tex` says the
page limit, paper size, review type and author list are "not yet fixed". **Every venue-specific pass or fail
is therefore open.**

## 2. IEEE-wide policies (accessed 2026-10-09 and 2026-10-12)

| # | Policy | Source | Mandatory? | Paper status |
|---|---|---|---|---|
| P1 | AI-generated content "shall be disclosed in the acknowledgments section"; the AI system "shall be identified"; the sections using AI content "shall be identified" with "the level at which the AI system was used" | [Submission policies](https://conferences.ieeeauthorcenter.ieee.org/author-ethics/guidelines-and-policies/submission-policies/) | Mandatory | **Met.** The Acknowledgment names Claude (Anthropic), says "all sections", and states what it did |
| P2 | Work must be original, must not have "appeared elsewhere for publication", nor be "under review for another refereed publication"; prior and concurrent submissions must be disclosed | Same page, §1 | Mandatory | **Appears met.** No submission to any venue is recorded. The author must confirm |
| P3 | Plagiarism is "the use of someone else's work … without explicitly acknowledging the original author and/or source" | Same page, §2 | Mandatory | No case found (see the similarity report) |
| P4 | Recycled own text must be indicated and referenced | Same page, "Recycling Text" | Mandatory | No prior publication exists. The public repository is not a publication, but see S1 |
| P5 | Abstract: one paragraph, up to 250 words, "no abbreviations, footnotes, references, or mathematical equations" | [Structure your paper](https://conferences.ieeeauthorcenter.ieee.org/write-your-paper/structure-your-paper/) | Guidance | **Gap (minor).** 197 words in one paragraph, but it contains "BM25", "v0.1", "v0.2" and the symbol κ |
| P6 | 3–5 keywords | Same page | Guidance | Met: five index terms |
| P7 | For human research, the first footnote carries a statement that a review board approved the work or that it is exempt | Same page, "First Footnote" | Required when applicable | **Gap (moderate).** The paper has no such footnote. Its Ethics section says "no ethics board reviewed the annotation". Neither standard statement fits |
| P8 | Order of parts: abstract, index terms, introduction, body, conclusion, appendix, acknowledgment, references | IEEE Editorial Style Manual (linked from the [journals author center](https://journals.ieeeauthorcenter.ieee.org/your-role-in-article-production/ieee-editorial-style-manual/)) | Style | Met |
| P9 | References: one per number; more than six authors become "et al." | IEEE Reference Guide (same link) | Style | **Gap (minor).** One entry lists eleven authors |
| P10 | Final PDF: fonts embedded, no bookmarks or links, no security | [Meet IEEE Xplore requirements](https://conferences.ieeeauthorcenter.ieee.org/write-your-paper/meet-ieee-xplore-requirements/) | Mandatory at camera-ready | Fonts are embedded. Links and bookmarks were not checked; PDF eXpress was not run |
| P11 | Review is usually single-anonymous; many conferences offer no revision round | [Understand peer review](https://conferences.ieeeauthorcenter.ieee.org/understand-peer-review/) | Informational | The build shows the author's name |

## 3. Not found on IEEE's pages

- **No similarity threshold.** IEEE's CrossCheck page returned no readable content to this audit, and no page
  read states a percentage. Any threshold is set by the conference.
- **No rule on reference order.** The reference guide and style manual, as far as they could be read, state
  no ordering rule. The newest-first order is the mentor's choice.

## 4. Conference-specific items still open

Page limit; paper size; review type; similarity limit; deadline; fees; presentation rule; whether the conference
adds its own AI policy; whether it is listed by IEEE and its proceedings reach IEEE Xplore.
