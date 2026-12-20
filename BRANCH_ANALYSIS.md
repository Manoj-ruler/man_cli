# TermAssist — Branch and Git History Analysis

**Audit date:** 2026-12-20 · **Auditor:** Claude Opus 5.5 (Claude Code), read-only investigation
**Repository:** `Manoj-ruler/man_cli` (remote `origin`), local checkout `termassist/` on `research/improvement` at `c28e299`
**Method:** `git branch -a -vv`, `git log --all --graph`, `git rev-list --left-right --count`, `git diff --stat A...B`, `git show`, `git worktree list`, `git tag`, `git stash list`. No checkout, fetch, commit or push was performed. **Remote state is as last fetched; `git fetch` was not run**, so any branch pushed to GitHub after the last fetch is not covered.

---

## 1. Git overview

| Item | Value |
|---|---|
| Current branch | `research/improvement` (tracks `origin/research/improvement`, in sync) |
| HEAD | `c28e299` "paper: final-audit fixes F1-F6" (2026-10-05) |
| Local branches | 4: `master`, `research/baseline`, `research/improvement`, `product/1.1` |
| Remote-tracking branches | 3: `origin/master`, `origin/research/baseline`, `origin/research/improvement` (+ `origin/HEAD → origin/master`) |
| Local-only branch | **`product/1.1`** has no upstream: it exists only on this machine |
| Worktrees | 2: main checkout (`research/improvement`) and `../termassist-product` (`product/1.1`) |
| Tags | 6: `v1.0-research-baseline`, `v0.1-validated-benchmark`, `v0.2-hybrid-research`, `v1.0-research-final`, `v0.2-validated-benchmark`, `e1-protocol-v1` |
| Stashes | none |
| Commits | 215 reachable from all refs; 213 on `research/improvement` |
| Merge commits | 2 (`da6db82`, `b5e26f8`), both on the research line, both merging remote copies |
| Uncommitted state | Untracked only: `research/paper/icmib_2026/`, `research/paper/ieee_integrity_audit/`, `research/paper/ieee_latex/`, `research/publication_tasks/IEEE_PLAN.md`. No modified tracked files. |

### Branch topology (actual, simplified)

```mermaid
gitGraph
  commit id: "bb30a7e init (Apr 14)"
  commit id: "209d0d0 FAISS/embed.py"
  commit id: "2d1aad5 BM25 replaces FAISS"
  commit id: "68fef07 tag v1.0-research-baseline"
  branch research/baseline
  commit id: "a74aec3 probe"
  commit id: "4443ec0 tag v0.1-validated-benchmark"
  checkout main
  commit id: "83576fa master tip (Aug 20)"
  checkout research/baseline
  merge main id: "b5e26f8 merge master"
  commit id: "bd6216c baseline tip (Sep 14)"
  branch research/improvement
  commit id: "896cb46 tag v0.2-hybrid-research"
  commit id: "acfe3a9 tag v1.0-research-final"
  commit id: "0110768 tag v0.2-validated-benchmark"
  commit id: "b8fc20c (Sep 29)"
  branch product/1.1
  commit id: "767e15b cli 1.1"
  commit id: "e504914 product tip"
  checkout research/improvement
  commit id: "970c54f tag e1-protocol-v1"
  commit id: "c28e299 HEAD (Oct 5)"
```

(`main` in the diagram is the `master` branch; Mermaid's gitGraph names its first branch `main`.)

Ancestry is strictly linear: `master ⊂ research/baseline ⊂ research/improvement`, and `product/1.1` forks from `research/improvement` at `b8fc20c`. **Nothing on `master` or `research/baseline` is absent from `research/improvement`** (`git log research/baseline..master` is empty; `master...research/improvement` = 0 / 179).

---

## 2. Branch-by-branch investigation

### 2.1 `master` — `83576fa` (2026-08-20), tracks `origin/master`, default branch

- **Purpose:** the product: Next.js 16 web dashboard (Supabase auth, snippets, query history, blog) and the CLI published to npm as `@manoj-ruler/termassist@1.0.1`.
- **Content:** `app/`, `components/`, `lib/`, `proxy.ts`, `supabase/migrations/001_init.sql`, `types/database.ts`, `cli/` (BM25 retriever, 431-record `commands.json` with 5 fields), README.
- **Unique commits:** none relative to the other branches.
- **Status:** stale since 2026-08-20. Its `cli/index.js` header still claims "local FAISS vector search" (corrected on `research/improvement` in `663d02d`). Its README advertises "100% Offline & Private" and "< 5ms" latency (see main report §18).
- **Unfinished work visible here:** settings-page sync toggle not persisted; "delete account" only deletes rows; no tests; no CI.

### 2.2 `research/baseline` — `bd6216c` (2026-09-14), tracks origin, 20 commits ahead of master, 0 behind

- **Purpose:** build and freeze benchmark v0.1 and reproduce the shipped tool's baseline.
- **Changes vs master:** 48 files, +37,504 / −1. Outside `research/`, only `package.json` (adds `research:probe`). Adds `research/datasets/` (benchmark v0.1, review queue, adjudication), `research/probe_baseline.js`, `research/run_baseline.js`, `research/diagnostics.js`, baseline result files.
- **Key commits:** `a74aec3` probe; `e4a7bbb` dataset structure; `5a11101` adjudication docs; `4443ec0` **tag `v0.1-validated-benchmark`**; `4da0372` baseline eval suite; `b5e26f8` merge master; `ab53509`…`0a6e67d` diagnostic data dumps; `518adec`, `bd6216c` hash verification and independent reproduction.
- **Unique functionality:** none — fully contained in `research/improvement`. It is a historical milestone branch only.
- **Observation:** six "chore/feat: add … analysis" commits on 2026-08-20 add generated data with near-identical messages; they are bulk artifact commits, not code.

### 2.3 `research/improvement` — `c28e299` (2026-10-05), HEAD, 179 ahead of master, 0 behind

- **Purpose:** the full research programme and the paper.
- **Changes vs master:** 497 files, +529,369 / −865. Outside `research/`, only four files:
  - `cli/data/commands.json` — schema migration (`f9e7ca7`) that **adds** `command_id`, `risk_level`, `source`, `validation_status`. Verified in this audit: for all 431 records the five fields the CLI reads (`intent`, `command`, `category`, `description`, `os`) are identical to master.
  - `cli/index.js` — header comment only (FAISS → BM25), `663d02d`.
  - `.gitignore` (+2 research cache paths), `package.json` (+`research:probe`).
- **Adds:** ~100 experiment scripts (`research/experiments/`), benchmarks v0.2 and v0.2.1, CLINC150 copy (`research/data_external/clinc150/`), results tree, tests (`research/tests/`), paper sources (ACL LaTeX, markdown drafts), three rounds of AI-simulated review, integrity/claim-trace reports, task plans.
- **Unfinished/uncommitted:** IEEE/Springer retargeting (untracked: `ieee_latex/`, `ieee_integrity_audit/`, `icmib_2026/templates/`, `publication_tasks/IEEE_PLAN.md`, dated 2026-10-09 to 10-12). These are not version-controlled, so the IEEE PDF (`ieee_latex/main.pdf`) is identified by no commit.
- **Dependencies:** `research/` scripts `require('../../cli/search.js')` and read `cli/data/`; the research results are pinned to CLI 1.0.1 behaviour.

### 2.4 `product/1.1` — `e504914` (2026-09-30), **local only**, worktree `../termassist-product`

- **Fork point:** `b8fc20c` on `research/improvement`; 2 commits ahead, 74 behind `research/improvement`.
- **Purpose:** CLI 1.1 safety release, **implemented and tested but not published** (per `PRODUCT_1_1.md`).
- **Files (vs fork point, 16 files, +1,444 / −128):**
  - Added: `cli/risk.js` (rule-based tiers, typed `run` confirmation for high/critical), `cli/placeholders.js` (refuse template commands such as `kill -9 PID`), `cli/test/cli.test.js`, `cli/test/units.test.js`, `cli/test/helpers/stub.js`, `PRODUCT_1_1.md`, `research/experiments/product_1_1_eval.js`, `research/results/product_1_1/eval.json`.
  - Modified: `cli/index.js` (+flags `--help/--version`, real exit codes, post-execution telemetry with true `success`), `cli/search.js` (whole-token bonus `bonusApplies`, `risk_level` returned), `cli/sync.js`, `cli/config.js` (snippets in `~/.termassist/`), `cli/package.json` (`engines`, `files`, correct repo URL), READMEs.
  - Deleted: `cli/data/custom_snippets.json` (the packaged `killall -9 node` snippet).
- **Unique functionality:** **yes — the only branch with unique code.** Fixes the most serious product issues found in the paper (no risk gate, accidental-substring bonus, `--version` treated as a query, shipped snippet).
- **Merge status:** never merged, deliberately: `PRODUCT_1_1.md` says merging into `research/improvement` breaks 6 of 21 research tests that pin 1.0.1 behaviour.
- **Risk:** the branch has no remote. A disk loss loses the only copy of the safety fixes. Push it (author's decision).
- **Claims not re-verified here:** "25/25 pass on Node 20.12.0 and 24.2.0" — not re-run in this audit (would require checking out or running inside the other worktree).

---

## 3. Branch comparison matrix

| Dimension | `master` | `research/baseline` | `research/improvement` | `product/1.1` |
|---|---|---|---|---|
| Ahead/behind master | — | +20 / 0 | +179 / 0 | +107 / 0 (via fork) |
| Remote | yes | yes | yes | **no** |
| Last commit | 2026-08-20 | 2026-09-14 | 2026-10-05 | 2026-09-30 |
| Web app (`app/`, `lib/`, `supabase/`) | baseline | = master | = master | = master |
| CLI code | 1.0.1 | = master | 1.0.1 (comment fix) | **1.1** (risk gate, placeholders, flags) |
| Retrieval algorithm | BM25 + substring bonus | same | same (dense/hybrid only in `research/experiments`) | BM25 + whole-token bonus |
| Corpus | 431 × 5 fields | same | 431 × 9 fields (additive) | 431 × 9 fields |
| Packaged snippet | `killall -9 node` | same | same | removed |
| Database schema | `001_init.sql` | same | same | same |
| API routes | 4 routes | same | same | same |
| Tests | none (`test_filter.js` manual script) | none | `research/tests/` 24 tests | +`cli/test/` 25 tests |
| Security changes | — | — | — | risk gate, snippet relocation |
| Research | — | benchmark v0.1, baseline | everything (v0.2, v0.2.1, E1, paper) | `product_1_1_eval.js` |
| Unique work | none | none | paper, all experiments | **CLI 1.1** |

---

## 4. Historical development analysis

| Period | Commits (examples) | What happened |
|---|---|---|
| 2026-04-14 | `bb30a7e`, `7d64f44`, `5303f05`, `209d0d0`, `86b3949` | Next.js scaffold; dashboard, Supabase, API routes. **First retriever was Python sentence-transformers + FAISS** (`cli/embed.py`, `cli/data/index.npy`). |
| 2026-04-17 | `2d1aad5`, `aabd171`, `c6b4a06`, `0cb7f62` | **Major rewrite: FAISS/embeddings dropped** (`embed.py` and the 390 KB `index.npy` deleted); BM25 in `cli/search.js`; interactive mode. Abandoned approach: embedding search in the product. |
| 2026-04-18/19 | `60af8db`…`68fef07` | Auth pages, OAuth callback, blog, video hero, OS filtering (`b27228a`), corpus expanded. Tag `v1.0-research-baseline` at `68fef07`. Commit messages such as "authentication", "favicon", "readme" are uninformative. |
| 2026-08-13/20 | `a74aec3`…`83576fa` | Research begins on `research/baseline`: probe, benchmark v0.1 built and adjudicated, frozen (`4443ec0`). |
| 2026-09-14 | `518adec`…`b25a5aa` (~25 commits) | "Phases 1–20" in one day: reproduction, dense retrieval, hybrid with nested CV, ablation A0–A6, OOD, isotonic calibration, functional eval, safety classifier, McNemar, figures, manuscript, "decision gate", benchmark v0.2 frozen, and "critical non-replication found" (`b25a5aa`). The pace indicates heavily automated (AI-agent) execution; the paper's AI disclosure confirms this. |
| 2026-09-15 | `d203c6f`, `7676429`, `1a0479c` | v1.0 research spec, bootstrap CIs + Holm, Split B, preregistration document (written after results; the paper later removes the "pre-registered" claim, `29fa0b9`). |
| 2026-09-25/26 | `9070b2c`…`e909fb3` | ACL LaTeX paper; first independent re-label κ = 0.63 (below target); overclaims "first / independent / pre-registered" removed. |
| 2026-09-28/29 | `1537a1b`…`b8fc20c` | Three AI-simulated review rounds (Major → Minor revision), reframing as an audit, system audit, CLI 1.1 forked to `product/1.1`. |
| 2026-09-30 | `6bba840`…`d8cba4c` | External check E1 on CLINC150: protocol frozen at tag `e1-protocol-v1` (`970c54f`) before scoring (`63d71af`). |
| 2026-10-01/02 | `9158a9c`…`047497e` | Two-annotator study (κ = 0.98), benchmark v0.2.1, re-analysis, clean-clone reproduction. |
| 2026-10-05 | `26fb919`…`c28e299` | Ethics/checklist, final publication audit, fixes F1–F6. |
| 2026-10-09/12 | untracked | IEEE/Springer retargeting plan and IEEE build, not committed. |

**Regression-prone changes:** the schema migration of `cli/data/commands.json` (any non-additive change would silently alter every research result; guarded by `research/experiments/verify_freeze_inputs.js`); merging `product/1.1` (changes retrieval scores and confidence).

**Current direction:** publication (venue undecided between EACL SRW, ICMIB/Springer and an IEEE venue), with the product line paused at an unpublished 1.1.

---

## 5. Limitations of this branch investigation

- `git fetch` was not run; remote branches created after the last fetch are not covered.
- `product/1.1` was inspected by diff and by reading `PRODUCT_1_1.md` in its worktree; its tests were not executed.
- Commit authorship/timestamps were taken at face value; the "frozen before scoring" claim for E1 rests on commit order (`970c54f` precedes `63d71af`), which a single author controls.
