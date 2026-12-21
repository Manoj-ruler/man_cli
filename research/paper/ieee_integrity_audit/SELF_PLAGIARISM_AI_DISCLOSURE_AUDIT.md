# Self-plagiarism and AI-disclosure audit — TermAssist IEEE version

**Date:** 2026-10-12. Audit only.

## 1. Prior publication and duplicate submission

| Question | Evidence | Result |
|---|---|---|
| Has the paper been published? | A web search for the exact title returns no match | No publication found |
| Has it been submitted anywhere? | The task records show an ACL-format version prepared for the EACL 2027 student workshop and a template download for ICMIB-2026. Neither record shows a submission | **No submission is recorded. The author must confirm this**, because a submission made outside this repository would not be visible here |
| Is there a preprint? | None found by title | None found |
| Is the text public? | The ACL-format source and PDFs are in the public GitHub repository | **Yes** (finding S1). It is not a publication, and reusing it is not self-plagiarism, but it is public text |
| Do earlier project reports overlap? | The repository holds earlier drafts and revision logs of the same paper | Same work at earlier stages, not separate publications |

**Assessment.** No self-plagiarism or duplicate-publication issue was found. IEEE requires that the paper is
not under review elsewhere; that holds only as long as it is submitted to one venue.

## 2. AI-use disclosure

**IEEE requirement:** AI-generated content must be disclosed in the acknowledgments, naming the system, the
sections, and the level of use.

**The paper's Acknowledgment** (hand-written for the IEEE version, `ack.tex`) says that Claude (Anthropic):

- "drafted and revised the text of all sections";
- "wrote the analysis code";
- "drafted part of the benchmark queries and the annotation materials and assigned the out-of-scope kind
  labels";
- "proposed several of the reported analyses, including the pre-specified external check".

It also says no annotation label was assigned by an AI tool and that no AI tool is an author.

| Check | Evidence | Result |
|---|---|---|
| System named | "Claude (Anthropic), used through Claude Code" | Met |
| Sections named | "all sections" | Met |
| Level of use stated | drafted, revised, wrote code, proposed analyses | Met |
| Consistent with the documented use | `research/paper/AI_DISCLOSURE_LEDGER.md`; commit trailers | **Consistent.** The compact statement omits the model version names and the separately built web dashboard, which is not content of this article |
| Consistent with the paper body | §III, Limitations, Ethics and Appendix D all state the AI-drafted queries, kind labels and codebook examples | Consistent |
| AI-generated material presented as verified evidence | The AI-drafted queries were re-labeled by two human annotators; the AI-assigned kind labels are called "unchecked" in the text | Disclosed as such |
| References fabricated by AI | 32 of 32 verified against primary records on 2026-10-05 | None found |

**Assessment.** The disclosure meets IEEE's stated requirement and matches the record. Its extent is large.
How a programme committee responds to that is outside what this audit can determine.

## 3. Human-research statement

IEEE's author guidance asks that, for human research, the first footnote state that a review board approved
the work or that it is exempt. The paper reports a two-annotator study and says, in its Ethics section, that
"no ethics board reviewed the annotation". **There is no first-footnote statement, and neither standard
statement is true for this study.** This is a compliance gap that needs the mentor's or the institution's
decision (finding P7).

## 4. Other integrity observations

| ID | Severity | Evidence | Recommended action |
|---|---|---|---|
| A1 | Minor | The Ethics section says code and data "are withheld from the review version for anonymity". This IEEE build shows the author's name and is not an anonymous review version | Reword for the venue's review type |
| A2 | Minor | The IEEE folder is not committed, so no commit pins the audited PDF | Commit it, so the version is recorded |
| A3 | Informational | The author list has one name. The sample paper from the same college lists a faculty guide and co-authors | Fix the author list before submission; IEEE does not allow authorship changes late in the process |
