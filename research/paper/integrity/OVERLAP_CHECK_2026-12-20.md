# Text-overlap ("plagiarism") check: `acl_latex/content.tex`, 2026-12-20

**Status: indicative only.** This is not a Turnitin or iThenticate similarity score. Those tools compare against
subscription full-text databases (publisher full texts, student-paper repositories) that this check cannot reach.
Run the venue's own checker (most ACL/IEEE venues run iThenticate on submission) before submitting.

Checked version: `content.tex` after the repositioning edit of 2026-12-20 (Introduction and Related Work now
anchored on NL2SH 2025, BashCoder-R1 2026 and Spiess et al. ICSE 2025; see "Repositioning" below).

## Method

1. **Cited sources (machine comparison).** Abstracts of all 35 cited references were fetched (arXiv API by id,
   otherwise Semantic Scholar by DOI or title; ShellFusion from page 1 of the authors' PDF). 26 of 35 abstracts
   were available. The 9 without one are statistics/method classics with no online abstract (Brier 1950,
   Cohen 1960, Holm 1979, McNemar 1947, Platt 2000, Robertson & Zaragoza 2009, Wilson 1927, Zadrozny & Elkan
   2001, 2002); none is quoted or paraphrased beyond naming the method.
   The manuscript prose (7,189 words; comments, tables and figures removed; citation keys stripped) was compared
   with each abstract by shared word 6-grams, shared 8-grams and the longest common run of words.
   Scripts: `integrity/overlap/fetch_abstracts.py`, `integrity/overlap/compare.py`.
2. **Web (exact-phrase search).** 12 distinctive sentences, chosen from the parts most likely to paraphrase
   other work (Introduction, Related Work, abstract, Discussion), were searched as exact phrases.

Limits: only abstracts of cited papers were compared, not their full texts; the web search covers 12 sentences,
not the whole paper; the search engine does not index paywalled full texts.

## Results: cited sources

| Source | Shared 6-grams | Shared 8-grams | Longest shared run (words) | Assessment |
|---|---:|---:|---:|---|
| Zhang et al. 2022 (NLP4ConvAI) | 3 | 1 | 8: "that are in domain but out of scope" | Term of art (the paper's "ID-OOS" category), cited in the same sentence. Acceptable; could be shortened to "in-domain out-of-scope requests". |
| Traub et al. 2024 (NeurIPS) | 3 | 1 | 8: "the area under the generalized risk coverage curve" | Name of the AUGRC metric that paper defines, cited. Acceptable. |
| Westenfelder et al. 2025 (NL2SH) | 1 | 0 | 6: "in weight learning and constrained decoding" | List of technique names in a cited one-clause summary. Acceptable. |
| Spiess et al. 2025 (ICSE) | 0 | 0 | 5: "calibrated out of the box" | Common phrase, cited. |
| All other 22 abstracts | 0 | 0 | at most 4 (for example "large language models llms", "out of scope queries", "natural language to bash") | Generic terminology. |

No sentence of the manuscript reproduces a sentence of any cited abstract. The longest shared runs are
technical names (a metric, a category of requests, a list of methods), each next to its citation.

## Results: web

| Sentence searched (exact phrase) | Section | Matches |
|---|---|---|
| "Retrieval over a fixed command list cannot invent a command" | Introduction | none |
| "a small lexical retriever runs offline and deterministically" | Introduction | none |
| "a BM25 retriever over a fixed Windows command list that shows users a confidence" | Abstract | none |
| "Its confidence is no better than a constant forecaster" | Abstract | none |
| "That metric folds confidence into one accuracy-like score" | Related Work | none |
| "retrieves commands from question-answer posts" + "manual-page and TLDR descriptions" | Related Work | none verbatim; only ShellFusion's own pages, which the sentence summarises and cites |
| "treats the command line as an environment for AI agents" | Related Work | none verbatim; only Project CLAI, which is cited |
| "matched execution scores can hide command-path failures" | Related Work | close to the QuoteBench title ("How Matched Scores Can Hide Command-Path Failures"), cited in the same sentence; see note |
| "selective classifiers mostly catch irrelevant questions rather than wrong queries" | Related Work | none verbatim; only Somov & Tutubalina 2025, cited |
| "improves LLM translation with parsing, in-context and in-weight learning, and constrained decoding" | Related Work | none verbatim; only the NL2SH paper, cited |
| "For a shipped closed-set assistant the three problems separate cleanly" | Discussion | none |
| "the risky wrong answers suggest safeguards independent of calibration" | Discussion | none |

**Note (QuoteBench).** The Related Work clause "QuoteBench shows that matched execution scores can hide
command-path failures" reuses six words of that paper's title. It is attributed, but a reviewer could read it as
an unquoted title. Optional fix: put the phrase in quotation marks or rephrase (for example "shows that equal
execution scores can mask failures introduced after generation").

## Conclusion

No verbatim or near-verbatim copying was found against the 26 cited-source abstracts available or the 12
sentences searched on the web. The only overlaps longer than five words are attributed technical names and one
attributed paraphrase of a paper title. This lowers but does not rule out the risk a full similarity check would
find: full texts of cited papers and paywalled literature were not compared.

## Repositioning done in the same change (for the record)

- **Introduction.** The paragraph now presents the newest closest work as its anchor: NL2SH (NAACL 2025) and
  BashCoder-R1 (ISSTA 2026) for LLM shell generation, and Spiess et al. (ICSE 2025) for calibration of code
  generators, "poorly calibrated out of the box" and improved by standard rescaling.
- **Related Work, Reliability.** Adds Stengel-Eskin & Van Durme (TACL 2023; already in the bib, now cited) and
  Spiess et al. 2025 as the closest calibration studies, stating that they concern generators while this paper
  studies a retriever's displayed score. Adds Zhang et al. (NLP4ConvAI 2022) on in-domain out-of-scope requests
  and says that the paper's general-domain external check does not test that case. This addresses ARS panel
  roadmap item M11 and Domain W2/W3.
- **Bibliography.** Two new entries, `spiess2025calibration` and `zhang-etal-2022-pre-trained`. Both are
  confirmed by Crossref for title, all authors, year, venue and pages (`verify_refs.js`, refs_audit.json 35/35
  found). No result, number or claim of the study changed. The claim trace is unchanged at 254 snippets and
  756 numbers, with 0 problems.
- **Build.** Both PDFs rebuilt. The body ends on page 8 (limit 8), with 0 undefined citations, 0 BibTeX
  warnings and 0 overfull boxes.
