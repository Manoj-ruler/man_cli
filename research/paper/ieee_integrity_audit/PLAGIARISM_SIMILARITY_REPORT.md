# Plagiarism and similarity report — TermAssist IEEE version

**Date:** 2026-10-12. **Artifact:** `research/paper/ieee_latex/main.pdf`, 14 pages, SHA-256
`8462eafac95b5940a5283348d7bbfed4c2f20f236ffdcda8f0035f9329b14260`. Audit only.

## 1. What was and was not run

- **Run:** 14 exact-phrase web searches (quoted strings) on sentences taken from every part of the paper.
- **Not run:** iThenticate, Crossref Similarity Check, Turnitin, or any IEEE screening system. None is
  accessible from this environment, and the paper was not uploaded anywhere.
- **Consequence:** there is **no numerical similarity score**. Web phrase search is not equivalent to a
  proprietary scan: it samples sentences, sees only indexed pages, and misses paywalled text.

## 2. Searches and results

| # | Section | Phrase searched | Result |
|---|---|---|---|
| 1 | Title | the full title | No match. Two other papers begin "Confidently Wrong" (S3) |
| 2 | Introduction | "Natural-language shell assistance can lower the barrier to command-line tools" | No match; the idea is common in the cited literature |
| 3 | Introduction | "printed confidence is the only reliability signal a user gets" | No match |
| 4 | Related work | "scored each prediction by utility and flag overlap, weighted by the confidence the system submitted" | No match |
| 5 | Related work | "retrieves commands from question-answer posts, filters them with manual-page and TLDR descriptions" | No match |
| 6 | Related work | "improves LLM translation with parsing, in-context and in-weight learning, and constrained decoding" | No exact match; near the cited source (S2a) |
| 7 | Related work | "shows that matched execution scores can hide command-path failures" | No exact match; echoes the cited paper's title (S2b) |
| 8 | Related work | "selective classifiers mostly catch irrelevant questions rather than wrong queries" | No exact match; near the cited source (S2c) |
| 9 | Methods | "which equals 1 whenever the two retrievers agree on the top command" | No match |
| 10 | Methods | "risk-coverage curves use expected risk under a random order within ties" | No match |
| 11 | Methods | "specified and frozen in a tagged commit before any of its queries was scored" | No match |
| 12 | Results | "a benchmark this size has little power for gains of this size" | No match; the idea is the cited Card et al. paper's |
| 13 | Conclusion | "is no better than a constant forecaster" + "command retriever" | No match |
| 14 | Ethics | "ran commands in disposable temporary directories on our own machine, not in an OS-level sandbox" | No match |

Not searched individually: table cells, figure captions, the appendix text beyond the samples above, and the
reference list.

## 3. Findings

| ID | Severity | Location | Source | Evidence | Classification |
|---|---|---|---|---|---|
| S1 | **Moderate (risk, not misconduct)** | Whole paper | The author's public GitHub repository | `raw.githubusercontent.com/Manoj-ruler/man_cli/research/improvement/research/paper/acl_latex/content.tex` returns HTTP 200. The IEEE text is generated from that file, so it is almost word-for-word public | Legitimate own work. A similarity scanner that indexes the page would report a very high match against it |
| S2a | No issue identified | §II, NL2SH sentence | [Westenfelder et al., arXiv 2502.06858](https://arxiv.org/pdf/2502.06858) | The source's abstract lists "constrained decoding, parsing, in-context learning and in-weight learning"; the paper lists the same four terms in another order, with the citation | Technical terms, cited |
| S2b | No issue identified | §II, QuoteBench clause | [QuoteBench, arXiv 2608.13547](https://arxiv.org/abs/2608.13547v1) | The clause paraphrases that paper's title, "How Matched Scores Can Hide Command-Path Failures", with the citation | Close to a title, cited |
| S2c | Minor | §II, text-to-SQL sentence | [Somov et al., arXiv 2501.09527](https://arxiv.org/html/2501.09527) | Source: a selective classifier "with a higher probability detects errors associated with irrelevant questions rather than incorrect query generations". Paper: "selective classifiers mostly catch irrelevant questions rather than wrong queries", with the citation | Close paraphrase with attribution; acceptable, could be reworded further |
| S3 | Minor (advisory) | Title | [arXiv 2608.23663](https://arxiv.org/abs/2608.23663), "Confidently Wrong, Silently So: Auditing Undetectable Failures of a Deployed On-Device Language Model"; [ACL 2023 workshop paper](https://aclanthology.org/2023.mmnlg-1.1/), "Confidently Wrong: Exploring the Calibration and Expression of (Un)Certainty of Large Language Models…" | Shared opening words and a similar "auditing a deployed system" frame. Different systems and findings. Neither is cited | Title resemblance, not textual overlap |

**No Critical or Major finding.** No sentence of the paper was found verbatim in another author's work.

## 4. Limits

- 14 sentences were sampled from a paper of roughly 8,000 words.
- Only publicly indexed pages are visible to web search.
- No proprietary database was consulted.
- The absence of a match is not proof that plagiarism is absent.
