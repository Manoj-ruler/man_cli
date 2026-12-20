# TermAssist — Complete Project and Research Audit

**Audit date:** 2026-12-20 · **Auditor:** Claude Opus 5.5 (Anthropic) in Claude Code, read-only
**Repository:** `C:\Users\manoj\OneDrive\Desktop\MAN-CLI\termassist` (remote `github.com/Manoj-ruler/man_cli`)
**Checked-out state:** branch `research/improvement`, HEAD `c28e299` (2026-10-05); four untracked IEEE/Springer paths (see §4)
**Companion reports:** [`BRANCH_ANALYSIS.md`](BRANCH_ANALYSIS.md) (full git investigation) and [`RESEARCH_PAPER_REVIEW.md`](RESEARCH_PAPER_REVIEW.md) (standalone academic review)

> **Independence notice.** The same AI model family helped write the paper, the research code and earlier internal audits in this repository (disclosed in the paper's Acknowledgements and `research/paper/AI_DISCLOSURE_LEDGER.md`). This audit is not an independent human review. To reduce that bias I re-derived key numbers with my own script rather than the project's pipeline (§24).

### Legend used throughout

- **[V]** Verified in this audit (code read, command run, or number recomputed).
- **[D]** Documented in the repository but not re-executed here.
- **[A]** Assumption or inference.
- **[R]** Recommendation.

### What was done (and not done)

| Action | Done? |
|---|---|
| Read all product source (`cli/`, `app/`, `lib/`, `proxy.ts`, `supabase/`, `types/`) | Yes (blog content file `app/blog/[slug]/page.tsx`, 1,562 lines of static prose, was skimmed only) |
| Read the paper completely (`research/paper/acl_latex/content.tex`, 787 lines, + `main.tex`) | Yes |
| Read core research modules (`lexical_search.js`, `hybrid_fusion.js`, `isotonic.js`, `phase1_common.js` ECE) | Yes; the other ~95 experiment scripts were inventoried, not line-audited |
| Run `node --test "research/tests/*.test.js"` | Yes: **24/24 pass** (Node 24.2.0, win32) |
| Run `eslint` and `tsc --noEmit --incremental false` on the web app | Yes: **232 lint problems (224 errors)**; **tsc 0 errors** |
| Independent re-scoring of the shipped retriever on v0.1/v0.2 | Yes (scratch script outside the repo) |
| Run the full research pipeline (`run_all.js` etc.) | **No** — it rewrites committed result files, which this read-only audit must not do |
| `next build`, `npm install`, `git fetch`, branch checkout | **No** |
| Online literature checks | 4 searches (§21) |
| Source code modified | **No.** `git status` before and after tests/lint is identical; only the three report files were added |

---

## 1. Executive Summary

**What the project is.** TermAssist is (a) a Node.js CLI (`npm i -g @manoj-ruler/termassist`, v1.0.1) that maps an English request to one shell command from a fixed 431-record corpus with BM25, shows a "confidence %", and executes the command when the user presses Enter; (b) an optional Next.js 16 + Supabase web dashboard for query history, custom snippets and a CLI API token; and (c) a large research programme (`research/`, ~500 files) that audits the CLI's confidence and produced an ACL-format paper, *"Confidently Wrong: Auditing and Recalibrating the Confidence of a Shipped Natural-Language-to-Shell Command Retriever."*

**Architecture.** There is **no AI/ML in the product**. The CLI is a ~550-line offline lexical retriever; the web app is a thin CRUD client over Supabase with Row-Level Security, plus four service-role API routes for the CLI. Dense retrieval (MiniLM via `@xenova/transformers`), hybrid fusion and isotonic calibration exist **only** as offline research scripts. The first product version used Python + FAISS embeddings (`209d0d0`); this was abandoned on 2026-04-17 (`2d1aad5`).

**Most important technical problems.**
1. **[V] Command execution safety (High).** The shipped CLI runs the retrieved command on a single Enter, with no risk display or confirmation (`cli/index.js:85-102`); destructive commands are returned for benign requests (e.g., "open the config file" → `winget uninstall package-name --purge`, reproduced). A packaged snippet `killall -9 node` with no `os` field is indexed on every platform (`cli/data/custom_snippets.json`). Fixes exist on the **unpublished, local-only** branch `product/1.1`.
2. **[V] Open-redirect bypass (Medium).** `safeNextPath` (`lib/auth-redirect.ts:12`) rejects `//host` but accepts `/\host`, which the WHATWG URL parser resolves to `https://host/` (verified with Node's `URL`).
3. **[V] API tokens stored and compared in plaintext** (`supabase/migrations/001_init.sql:77-82`, `app/api/*/route.ts`), readable back in the UI; rate limiting exists on one route only, is in-memory, and keys on a spoofable `x-forwarded-for`.
4. **[V] Misleading UI/claims:** "Delete All Data … permanently delete your account" deletes rows only; the "Auto-sync" toggle does nothing; README/CLI claim "100% private — commands never leave your computer" while the optional sync uploads query text and matched commands; telemetry always reports `success: true` and is sent before execution.
5. **[V] Quality gaps:** no CI, no product tests on `master`, 224 ESLint errors (219 `react/no-unescaped-entities` in the blog file), duplicated BM25 code, index rebuilt from disk on every call/keystroke.

**Research verdict (honest).** The paper is a **careful, reproducible, honestly hedged small evaluation study of the author's own tool**, not a methodological contribution. Its descriptions of the tool match the code exactly, and I reproduced its headline baseline numbers independently (accuracy 101/150 = 67.3 %, wrong-answer mean confidence 86.1 %, ECE 0.323/0.293). Its weaknesses: a small self-authored benchmark (150/209 queries, 59 drafted and adjudicated by an AI agent), out-of-scope queries **screened by the very score that later wins**, exploratory statistics, remedies that are textbook, and a central finding (a heuristic `s/8` percentage is miscalibrated) that is close to expected. **Suitable for a student research workshop after minor fixes; not competitive for a main conference or reputable journal without new independent data and a generative baseline.**

**Biggest paper–implementation gaps.** None contradicting. Under-reported: the shipped snippet, false "success" telemetry, exit code 0 on failure, the unpublished 1.1 fix, and the calibration target definition (correct OOD rejections count as non-hits — not stated in the paper). One citation error: BashCoder-R1's bib title ("Script" vs arXiv "Code"), venue unconfirmed.

---

## 2. Project Overview

| Aspect | Finding |
|---|---|
| Name | TermAssist (`@manoj-ruler/termassist`; repo `man_cli`) |
| Problem | Users forget shell syntax; LLM assistants need network/API keys and can hallucinate. TermAssist offers offline, deterministic lookup from a curated list. |
| Target users | Developers/students on Windows (primary in research), Linux, macOS |
| Primary languages | JavaScript (CLI, research), TypeScript/TSX (web), SQL (schema), LaTeX (paper) |
| Frameworks | Next.js 16.2.3 (App Router, `proxy.ts` replaces middleware), React 19.2.4, Tailwind 4, Recharts 3, lucide-react; Supabase (`@supabase/ssr` 0.10, `supabase-js` 2.103); CLI: `@inquirer/prompts` 8, `chalk` 4 |
| Package managers | npm (three lockfiles: root, `cli/`, `research/`) |
| Runtime | Node.js (CLI declares `>=14` — wrong, `@inquirer/prompts` needs ≥20.12; fixed on `product/1.1`); research pinned to Node 24.2.0 |
| Deployment | Web: Vercel (`termassist.vercel.app` referenced in `cli/config.js:16`, README) [A: no Vercel config in repo]; CLI: npm registry |
| External services | Supabase (Postgres, Auth incl. Google OAuth), npm, Hugging Face Hub (research model download only) |
| Database | Supabase Postgres, 3 tables, RLS |
| AuthN/AuthZ | Web: Supabase cookie session; CLI: bearer token in `api_tokens` validated with service-role key |
| AI/ML | None in product. Research: `Xenova/all-MiniLM-L6-v2` (ONNX, CPU), isotonic/Platt/histogram calibration, hand-written |

---

## 3. Repository Inventory

565 tracked files (`git ls-files`), of which ~490 are under `research/`.

| Path | Role | Notes |
|---|---|---|
| `cli/` | **The shipped product** | `index.js` (entry/execution), `search.js` (BM25), `interactive.js` (live search), `sync.js` (HTTP to dashboard), `config.js` (`~/.termassist/config.json`), `data/commands.json` (431 records), `data/custom_snippets.json` (1 packaged snippet), `test_filter.js` (manual check script, not a test runner), `package.json` (`"test": "echo \"No tests yet\""`) |
| `app/` | Next.js App Router | landing `page.tsx` (440 l), `auth/{login,signup,callback}`, `dashboard/{page,commands,snippets,settings,layout}`, `api/{queries,snippets,snippets/[id]}`, `blog/` (static posts in a 1,562-line TSX file), `error.tsx`, `not-found.tsx` |
| `components/` | UI | `ui/*` primitives, `layout/*` (Navbar, Sidebar, Header), `snippets/*` (card, modal), `charts/QueryBarChart.tsx`, `terminal/*` (video hero on the landing page; `TerminalDemo.tsx` is imported nowhere — dead code) |
| `lib/` | Helpers | Supabase browser/server clients, `auth-redirect.ts`, `termassist-npm.ts` |
| `proxy.ts` | Next 16 request proxy (formerly middleware) | session refresh, `/dashboard` guard |
| `supabase/migrations/001_init.sql` | Only migration | 3 tables, RLS, trigger, indexes |
| `types/database.ts` | Hand-written DB types | not generated; drift risk |
| `hooks/` | Empty directory (untracked-empty) | dead |
| `public/`, root `.mp4` | Demo video duplicated (root 1.7 MB and `public/`) | duplicate asset |
| `research/datasets/` | Benchmarks v0.1, v0.2, v0.2.1 (+ CSV), adjudication, annotation materials | core research data |
| `research/experiments/` | ~100 scripts | many `X.js` / `X_v0_2.js` duplicates |
| `research/results/` | Result JSON/CSV/MD per phase and version | committed outputs |
| `research/tests/` | 24 tests pinning CLI 1.0.1 behaviour | `node:test` |
| `research/paper/` | ACL LaTeX (`acl_latex/`), markdown drafts, review rounds 1–3 (AI-simulated), integrity/claim trace, IEEE build (untracked) | |
| `research/release_check/npm-1.0.1/` | Extracted published package | used to compare released vs repo corpus |
| `research/data_external/clinc150/` | Pinned CLINC150 test sets | CC BY 3.0 |
| `research/*.md` | ~20 plans/status/reports | heavy process documentation |
| `.env.local` (gitignored) | Contains Supabase URL, anon key **and service-role key** | never committed (`git log --all -- '.env*'` empty) [V]; values not reproduced |
| `.env.local.example` | **Empty (0 bytes)** | onboarding gap |
| `next.config.ts` | Security headers; `transpilePackages: ['three', '@react-three/fiber', '@react-three/drei']` | **stale**: no Three.js dependency exists |
| `.vscode/`, `.claude/` | Editor/agent config | |
| `.github/` | **Absent** | no CI/CD |

**Dead/unused/inconsistent:** `hooks/` empty; `TerminalDemo.tsx` was replaced by the video hero (`9adb438`) and is imported nowhere (the blog post only describes it in prose, and wrongly says it is on the homepage) [V]; API routes `POST /api/snippets`, `PUT/DELETE /api/snippets/[id]` are **not called by the CLI** (it only uses `GET /api/snippets` and `POST /api/queries`) nor by the web UI (which uses Supabase directly) [V]; Three.js config; `cli/package.json` repository URL `github.com/manoj/termassist` points to a different account [V].

---

## 4. Git Branch and History Analysis

Summary (full detail in `BRANCH_ANALYSIS.md`):

- **4 local branches, 3 remote-tracking**, 6 tags, 2 worktrees, no stashes, 215 commits.
- Linear containment: `master (83576fa) ⊂ research/baseline (bd6216c) ⊂ research/improvement (c28e299)`; `product/1.1 (e504914)` forks at `b8fc20c` and is **local only**.
- Only `product/1.1` holds unique, unmerged code (CLI 1.1 safety release).
- Milestones: Apr 14 FAISS prototype → Apr 17 BM25 rewrite → Apr 19 dashboard/auth/blog → Aug 13–20 benchmark v0.1 → Sep 14 "Phases 1–20" in one day → Sep 25 ACL paper → Sep 30 E1 frozen and run → Oct 2 annotation study → Oct 5 final audit → Oct 9–12 IEEE retargeting (uncommitted).
- Limitation: no `git fetch`; remote state as of last fetch.

## 5. Branch-by-Branch Comparison

| | `master` | `research/baseline` | `research/improvement` | `product/1.1` |
|---|---|---|---|---|
| Ahead/behind master | — | 20/0 | 179/0 | 107/0 |
| Product code changes | baseline | none | comment in `cli/index.js`; additive corpus fields | risk gate, placeholders, flags, exit codes, whole-token bonus, snippet relocation, tests |
| Web/DB/API changes | — | none | none | none |
| Research | none | v0.1 + baseline | everything | 1.1 retrieval eval |
| Remote | yes | yes | yes | **no** |
| Merge advice [R] | — | can be deleted or kept as tag | keep frozen for paper | push to remote; merge to `master` after pointing research at a frozen 1.0.1 copy (as `PRODUCT_1_1.md` advises) |

---

## 6. Overall System Architecture

### 6.1 High-level architecture (as implemented)

```mermaid
flowchart LR
  subgraph Local["User machine (offline by default)"]
    U[User] -->|termassist "query"| IDX[cli/index.js]
    IDX --> SR[cli/search.js<br/>BM25 + substring bonus]
    SR --> CJ[(cli/data/commands.json<br/>431 records)]
    SR --> CS[(cli/data/custom_snippets.json)]
    IDX --> INQ["@inquirer/prompts<br/>editable prompt"]
    INQ -->|Enter| EX[child_process.execSync<br/>powershell.exe / sh]
    IDX --> CFG[(~/.termassist/config.json)]
    IDX -. if sync_enabled .-> SY[cli/sync.js]
  end
  subgraph Cloud["Vercel + Supabase (optional)"]
    API["/api/queries<br/>/api/snippets"] -->|service-role key| DB[(Supabase Postgres<br/>RLS)]
    WEB[Next.js dashboard] -->|anon key + user session| DB
    WEB --> AUTH[Supabase Auth<br/>email + Google OAuth]
  end
  SY -->|Bearer ta_… token, HTTPS| API
  B[Browser] --> WEB
```

### 6.2 Component interaction

```mermaid
flowchart TB
  P[proxy.ts] -->|getUser, refresh cookies| SA[Supabase Auth]
  P -->|no user & /dashboard*| L[/auth/login]
  L -->|signInWithPassword / signInWithOAuth| SA
  SA -->|code| CB[/auth/callback route.ts]
  CB -->|exchangeCodeForSession; redirect safeNextPath(next)| D[/dashboard]
  D --> DS[dashboard/page.tsx: counts]
  D --> DC[commands/page.tsx: history + chart]
  D --> DN[snippets/page.tsx: CRUD]
  D --> DT[settings/page.tsx: token, delete data]
  DS & DC & DN & DT -->|lib/supabase/client.ts anon key, RLS| PG[(Postgres)]
  CLI[cli/sync.js] --> Q[api/queries POST] & G[api/snippets GET]
  Q & G -->|SUPABASE_SERVICE_ROLE_KEY, bypasses RLS| PG
```

### 6.3 Data flow

```mermaid
flowchart LR
  Q[query text] --> T[tokenize: lowercase, strip non [a-z0-9 -], drop 16 stopwords]
  T --> S[BM25 over intent+category+description of OS-visible records]
  S --> B[+15 if stripped query ⊂ stripped intent or vice versa]
  B --> M[argmax score s]
  M --> C["confidence = min(round(s/8·100),100); 0 if s<2"]
  C -->|<30| R[print 'No confident match', exit 1]
  C -->|≥30| P[print command + confidence]
  P --> E[editable prompt → execSync]
  P -. sync on .-> TL["POST {query_text, matched_command, category, response_time_ms, success:true}"]
  TL --> CQ[(command_queries)]
```

### 6.4 Request lifecycle (CLI one-shot)

```mermaid
sequenceDiagram
  participant U as User
  participant I as index.js
  participant S as search.js
  participant P as inquirer input
  participant X as execSync
  participant A as /api/queries
  U->>I: termassist "list files"
  I->>S: search(query)
  S->>S: buildIndex() — reads commands.json + snippets from disk
  S-->>I: {command, category, confidence, score}
  alt confidence < 30
    I-->>U: "No confident match" (exit 1)
  else
    I-->>U: command + confidence
    opt sync_enabled && api_token
      I--)A: logQuery(success:true) fire-and-forget
    end
    I->>P: prompt(default=command)
    U->>P: Enter (or edit)
    P-->>I: finalCommand
    I->>X: execSync(finalCommand, shell=powershell.exe on win32)
    X-->>U: output (failure → message, exit 0)
  end
```

### 6.5 Database relationships

```mermaid
erDiagram
  AUTH_USERS ||--o{ COMMAND_QUERIES : "user_id (cascade)"
  AUTH_USERS ||--o{ CUSTOM_SNIPPETS : "user_id (cascade)"
  AUTH_USERS ||--o{ API_TOKENS : "user_id (cascade)"
  COMMAND_QUERIES { uuid id PK; uuid user_id FK; text query_text; text matched_command; text category; int response_time_ms; bool success; timestamptz created_at }
  CUSTOM_SNIPPETS { uuid id PK; uuid user_id FK; text label; text command; text description; text_array tags; timestamptz created_at; timestamptz updated_at }
  API_TOKENS { uuid id PK; uuid user_id FK; text token UK; timestamptz created_at }
```

### 6.6 Deployment

```mermaid
flowchart LR
  DEV[Developer laptop] -->|git push| GH[GitHub man_cli]
  DEV -->|npm publish cli/| NPM[npm registry @manoj-ruler/termassist 1.0.1]
  GH -. "[A] Vercel Git integration (no config in repo)" .-> VC[Vercel: Next.js app]
  VC --> SB[Supabase project]
  NPM --> USERS[npm i -g → user machines]
```

**Architectural observations [V]:**
- Two data paths to the same tables: browser uses anon key + RLS; API routes use the **service-role key** and enforce ownership manually with `.eq("user_id", tokenRow.user_id)`. Correct today, but any forgotten filter in a future route is a cross-tenant leak.
- No server components fetch data; every dashboard page is `"use client"` and queries Supabase from the browser.
- No caching, queues or background jobs. CLI telemetry is a fire-and-forget promise; `index.js` then awaits user input, so the request usually completes [A].
- State management: local React state only.

---

## 7. Technology Stack

| Layer | Technology | Version (package.json) |
|---|---|---|
| Web framework | Next.js App Router, Turbopack default [A] | 16.2.3 |
| UI | React, Tailwind CSS 4, lucide-react, Recharts | 19.2.4 / ^4 / ^1.8 / ^3.8 |
| Backend | Next.js route handlers | — |
| DB/Auth | Supabase (`@supabase/ssr`, `@supabase/supabase-js`) | ^0.10.2 / ^2.103 |
| CLI | Node.js, `@inquirer/prompts`, `chalk` | ^8.4.1 / ^4.1.2 |
| Research | Node 24, `@xenova/transformers` (ONNX MiniLM) | ^2.17.2 |
| Paper | LaTeX (ACL style, IEEEtran) | — |
| Lint/type | ESLint 9 + `eslint-config-next`, TypeScript 5 | — |

`npm audit --omit=dev --offline` in `cli/` reported 0 vulnerabilities; offline mode relies on the local cache, so this is **not a reliable vulnerability scan** [V/limitation].

---

## 8. Module-by-Module Investigation

### 8.1 `cli/search.js` (192 lines) — retrieval core [V]

- **`tokenize(text)` (l.11-13):** lowercases, removes every character except `a-z0-9`, whitespace and `-`, splits, drops 16 stopwords (l.9). Non-Latin queries become empty → confidence 0.
- **`buildIndex()` (l.15-67):** reads `commands.json` synchronously **on every call** (l.19), filters by `os.platform()` (`all` or current platform), appends `custom_snippets.json` (silently ignored if corrupt, l.30-32; records without `os` are kept on all platforms, l.27). Documents = `intent + category + description` tokens (l.36-39). Computes df and IDF `ln(1 + (N − df + 0.5)/(df + 0.5))` (l.54) and raw term-frequency maps.
- **`search(query)` (l.69-134):** BM25 with k1 = 1.2, b = 0.75 (l.79-80); `avgdl` recomputed per call (l.83); **+15 bonus** if the alphanumeric-stripped query is a substring of the stripped intent or vice-versa (l.107-111). Strict `>` keeps the first record on ties (l.113). Confidence `min(round(s/8·100),100)`, forced to 0 if `s < 2.0` (l.121-126).
- **`searchMany(query, limit=7)` (l.136-190):** duplicates the scoring loop for the interactive list; returns the first 7 corpus records for empty input.
- **Problems:** (i) code duplication between `search` and `searchMany`; (ii) index rebuilt from disk per call and per keystroke in interactive mode — O(N·L) per call, ~280 docs so it is fast enough (I measured 11.9 ms mean over 50 calls on this OneDrive-hosted checkout; the paper reports 3.3 ms on its run); (iii) substring bonus fires on accidental substrings: reproduced `"tar"` → `docker compose up -d` (100 %), `"bye"` → `Get-ChildItem -Recurse -Filter '*.log'` (100 %), `"--version"` → `pip install package-name==1.2.3` (100 %), `"system"` → `sudo reboot` (100 %) [V]; (iv) the bonus makes confidence saturate: any bonus hit gives s ≥ 15 → 100 %.

### 8.2 `cli/index.js` (115 lines) — entry and execution [V]

- `sync`/`--sync` subcommand → `sync.pullSnippets` (l.30-41).
- No args → `launchInteractiveMode()` (l.49-51); `responseTimeMs = 1` is a hard-coded placeholder (l.51).
- Query → `search()`; refuse if `confidence < 30 || !command` (l.58-61), exit 1.
- **Telemetry before execution** with `success: true` hard-coded (l.73-81).
- Editable prompt pre-filled with the command (l.85-97); Ctrl+C exits 0.
- **`execSync(finalCommand, {stdio:'inherit', shell: powershell.exe on win32})` (l.101-102)**; a failing command prints a message and the process exits 0 (l.103-105).
- No `--help`/`--version`: these are treated as search queries.
- **Security posture:** the user is the trust boundary; but the prompt defaults to the retrieved command, so a single Enter executes whatever was retrieved, including synced snippets (see §18 F-5).

### 8.3 `cli/interactive.js` (33 lines) [V]
`@inquirer/prompts.search` calling `searchMany(input)` on every keystroke; returns the chosen command to `index.js`, which executes it the same way.

### 8.4 `cli/sync.js` (127 lines) [V]
- `logQuery` (l.19-60): POST JSON to `{api_url}/api/queries` with bearer token, 5 s timeout; supports `http:` URLs (token would travel in cleartext if a user configures one).
- `pullSnippets` (l.65-125): GET `/api/snippets`, maps `label→intent`, first tag → category, **writes `cli/data/custom_snippets.json` inside the installed package directory** (l.101-102). Under a global install this can need elevated permissions and is wiped by upgrades. Synced records have no `os` field → indexed on every OS.

### 8.5 `cli/config.js` (60 lines) [V]
Reads/creates `~/.termassist/config.json` with defaults `{api_token:'', api_url:'https://termassist.vercel.app', sync_enabled:false}`. The token is stored in plaintext with default file permissions. There is no CLI command to set the token; users hand-edit JSON (instructions in `settings/page.tsx:189`).

### 8.6 `app/api/queries/route.ts` (87 lines) [V]
In-memory rate limiter `Map<ip,{count,reset}>` 60/min (l.4-20), keyed on raw `x-forwarded-for` (l.24, spoofable, unbounded map growth, per-instance on serverless). Bearer token → `api_tokens` lookup with **service-role client** (l.34-44). Validates only `query_text` and `matched_command` presence (l.55); no length limits or type checks. Returns Supabase `error.message` to the client on failure (l.77).

### 8.7 `app/api/snippets/route.ts`, `[id]/route.ts` [V]
Same token pattern; no rate limit; `PUT` performs no validation (l.30-44), so a body without `label`/`command` sends `undefined` fields [A: supabase-js drops undefined keys, so fields are left unchanged]. Ownership enforced by `.eq("user_id", …)`. Three of four handlers are unused by any client.

### 8.8 `app/auth/*`, `lib/auth-redirect.ts`, `proxy.ts` [V]
- Login/signup: `signInWithPassword`, `signUp`, `signInWithOAuth` (Google) with `redirectTo …/auth/callback?next=${next}` (`login/page.tsx:22-39`), `next` not URL-encoded.
- Callback (`route.ts:5-21`): exchanges code, redirects to `new URL(safeNextPath(next), origin)`.
- **`safeNextPath` (l.7-16)** blocks values not starting with `/` and those starting with `//`, but **not `/\evil.example`**, which `new URL` resolves to `https://evil.example/` [V via Node].
- `proxy.ts` (l.4-58): standard Supabase SSR cookie refresh; redirects anonymous `/dashboard*` to login and logged-in `/auth*` (except callback) to dashboard. API routes pass through (they do their own token auth). Matcher excludes static assets.

### 8.9 Dashboard pages [V]
- `dashboard/page.tsx`: three Supabase calls (counts with `head:true`, last query). Tip text claims "your actual commands never leave your machine … Only execution logs are shared" (l.219) although logs contain the query and command.
- `dashboard/commands/page.tsx`: `select("*")` with no limit (l.49-52) → PostgREST default row cap (1,000 on Supabase by default [A]) silently truncates history; filtering/pagination client-side (20/page).
- `dashboard/snippets/page.tsx`: CRUD via browser client and RLS; optimistic delete without error handling (l.102-106); update errors ignored.
- `dashboard/settings/page.tsx`: token `ta_` + `crypto.randomUUID()` without dashes (122 random bits, adequate) (l.56); deletes existing tokens by `.gt("created_at","2000-01-01")` relying on RLS (l.59); token displayed and re-readable (l.35-42); **`syncEnabled` checkbox is local state only, never persisted or used** (l.22, 218-220); **"Delete All Data" deletes rows but not the auth user**, despite the confirm dialog saying it will "permanently delete your account" (l.82-95).
- `dashboard/layout.tsx`: client-side email fetch and sign-out.

### 8.10 `supabase/migrations/001_init.sql` [V]
3 tables with FKs to `auth.users` `on delete cascade`, RLS on all tables, policies for select/insert/delete (+update for snippets). **No update policy for `command_queries`/`api_tokens`** (fine, intended). `custom_snippets` update policy has `using` but no `with check`, so a user could update a row's `user_id` to another user's id [A: Postgres applies `using` as `with check` when the latter is absent for UPDATE — so this is actually safe; noted as informational]. Trigger maintains `updated_at`. Indexes on `user_id`, `created_at desc`, `token` (redundant with the `unique` constraint index).

### 8.11 Research modules (selected) [V for those read, D otherwise]
- `research/experiments/lexical_search.js`: independent replica of BM25 exposing all candidate scores; validated against `cli/search.js` by `validate_lexical_replica.js` [D].
- `dense_search.js` / `build_embeddings.js`: MiniLM embeddings of "Intent / Description / Category / Platform", cosine similarity, local cache.
- `hybrid_fusion.js` (50 l): per-query min-max normalisation of both lists keyed **by command string** (records sharing a command collapse to one entry), `α·lex + (1−α)·dense`, argmax. When both top-1s coincide the fused score is exactly 1.0 → saturating confidence (disclosed in the paper).
- `isotonic.js` (72 l): pool-adjacent-violators with tie aggregation and two self-checks; step-function predict with boundary extrapolation. Correct implementation.
- `phase1_common.js:64-69`: 10-bin equal-width ECE; Wilson, exact McNemar, bootstrap helpers.
- `safety_classifier.js` (60 l): regex tiers; `product/1.1`'s `cli/risk.js` is a derived, stricter copy.
- Duplication: most pipeline steps exist twice (`run_X.js`, `run_X_v0_2.js`), plus `phase1_*`, `review_r1_*` re-analyses — high maintenance cost, but each is guarded against committed values.

**Cross-cutting code issues:** no circular dependencies found in the product; tight coupling of research to `cli/` paths (25 scripts per `PRODUCT_1_1.md`); swallowed errors (`catch {}` in `search.js:30`, `config.js:31`, telemetry `.catch(()=>{})`), error details leaked from API routes.

---

## 9. Complete Feature Documentation

| # | Feature | Entry point | Implementation | Data/API | Auth | Status |
|---|---|---|---|---|---|---|
| F1 | One-shot NL → command → execute | `termassist "<query>"` | `cli/index.js:53-106`, `search.js:69` | local JSON | none | **Fully implemented** (no safety gate) |
| F2 | Interactive live search | `termassist` (no args) | `interactive.js`, `searchMany` | local | none | Fully implemented |
| F3 | OS-aware filtering | implicit | `search.js:20,27` | `os` field | — | Implemented; snippets without `os` leak to all OSes |
| F4 | Confidence display & refusal | implicit | `search.js:121-126`, `index.js:58` | — | — | Implemented; uncalibrated (paper) |
| F5 | Query telemetry sync | config `sync_enabled` | `index.js:73-81`, `sync.js:19` | `POST /api/queries` → `command_queries` | bearer token | Implemented; `success` always true; sent before execution |
| F6 | Snippet pull | `termassist sync` | `sync.js:65` | `GET /api/snippets` | bearer | Implemented; writes into package dir |
| F7 | CLI config | `~/.termassist/config.json` | `config.js` | file | — | Implemented; manual editing only |
| F8 | Sign-up / login (email, Google) | `/auth/signup`, `/auth/login` | Supabase Auth | `auth.users` | — | Implemented [D: not executed live] |
| F9 | Route protection | all routes | `proxy.ts` | — | session | Implemented |
| F10 | Dashboard overview | `/dashboard` | `dashboard/page.tsx` | counts | session+RLS | Implemented |
| F11 | Query history, search, chart | `/dashboard/commands` | `commands/page.tsx`, `QueryBarChart` | `command_queries` | session+RLS | Implemented; unbounded select, client-side filter |
| F12 | Snippet CRUD | `/dashboard/snippets` | `snippets/page.tsx`, `SnippetModal` | `custom_snippets` | session+RLS | Implemented; weak error handling |
| F13 | API token generate/regenerate | `/dashboard/settings` | `settings/page.tsx:50-74` | `api_tokens` | session+RLS | Implemented; plaintext |
| F14 | "Auto-sync snippets" toggle | settings | `settings/page.tsx:22,218` | none | — | **Broken/non-functional (UI only)** |
| F15 | Delete all data | settings | `settings/page.tsx:82-95` | 3 tables | session+RLS | **Partially implemented** (account remains; UI text misleading) |
| F16 | Snippet API (POST/PUT/DELETE) | `/api/snippets*` | route handlers | `custom_snippets` | bearer | Implemented but **unused** by any client |
| F17 | Blog / knowledge base | `/blog`, `/blog/[slug]` | hard-coded `POSTS` object | none | — | Implemented (static content) |
| F18 | Landing page + demo video | `/` | `app/page.tsx`, `HeroVideoBackground` | — | — | Implemented |
| F19 | Research: dense, hybrid, calibration, OOD, safety classifier, E1, annotation analysis | `research/experiments/*` | offline scripts | results JSON | — | **Experimental**, extensive, reproducible per docs [D] |
| F20 | CLI 1.1: risk tiers + typed confirmation, placeholder refusal, flags, exit codes | `product/1.1` | `cli/risk.js`, `cli/placeholders.js` | — | — | **Implemented, unpublished, unmerged, local-only** |

---

## 10. User Journey and Execution Flows

1. **Offline CLI user:** `npm i -g @manoj-ruler/termassist` → `termassist "undo last commit"` → sees `git reset --soft HEAD~1`, `confidence: 100%` → Enter → executed via PowerShell. No account, no network (first run creates `~/.termassist/config.json`).
2. **Dashboard user:** sign up (email or Google) → `/dashboard` → Settings → Generate token `ta_…` → copy JSON block into `~/.termassist/config.json`, set `sync_enabled: true` → each answered CLI query POSTs a log → `/dashboard/commands` shows history and a response-time chart → create snippets in `/dashboard/snippets` → `termassist sync` pulls them into the CLI index.
3. **Failure paths:** low confidence → exit 1; Ctrl+C → exit 0; command fails → exit 0 with message; sync fails → message, exit 1; telemetry failure → silently ignored.

---

## 11. Database Architecture

See §6.5. Data moves only via (a) the browser client under RLS, (b) API routes with the service-role key. No transactions are used; token regeneration is delete-then-insert from the browser (`settings/page.tsx:59-65`), so a failed insert leaves the user with no token [V]. No soft deletes, no retention policy for `command_queries`, no constraint on text lengths. `types/database.ts` is hand-maintained (no `supabase gen types` script).

## 12. API Documentation

| Method | Route | Purpose | Auth | Request | Responses |
|---|---|---|---|---|---|
| POST | `/api/queries` | Log a CLI query | `Authorization: Bearer ta_…` (looked up in `api_tokens`) | JSON `{query_text*, matched_command*, category?, response_time_ms?, success?}` | 201 `{data}`; 400 missing fields; 401 no/invalid token; 429 >60/min per `x-forwarded-for`; 500 `{error: <supabase message>}` or "Internal server error" |
| GET | `/api/snippets` | List user's snippets | Bearer | — | 200 `{data:[…]}` newest first; 401; 500 |
| POST | `/api/snippets` | Create snippet | Bearer | `{label*, command*, description?, tags?}` | 201; 400; 401; 500 |
| PUT | `/api/snippets/{id}` | Update snippet | Bearer | `{label, command, description, tags}` (unvalidated) | 200; 401; 500 (incl. not-found via `.single()`) |
| DELETE | `/api/snippets/{id}` | Delete snippet | Bearer | — | 200 `{success:true}` even if nothing matched; 401; 500 |
| GET | `/auth/callback` | OAuth code exchange | — | `?code&next` | 302 to `next` or `/auth/login?error=auth-callback-failed` |

No CORS configuration (same-origin defaults); no CSRF tokens needed for bearer APIs; cookie-authenticated mutations happen only through Supabase client calls.

## 13. External Integrations

| Integration | Sent | Received | Failure handling |
|---|---|---|---|
| Supabase Auth | credentials / OAuth | session cookies | errors shown on login page; callback redirects to error |
| Supabase Postgres (anon, browser) | queries under user JWT | rows | mostly ignored (`data || []`) |
| Supabase Postgres (service role, API) | token lookup, inserts | rows | 500 with raw message |
| Google OAuth (via Supabase) | redirect | code | as above |
| TermAssist API (from CLI) | query text, matched command, category, latency | — / snippets | telemetry swallowed; sync error printed |
| npm registry | package | — | — |
| Hugging Face Hub (research only) | model download | ONNX weights | `check_model_cache.js` [D] |

Secrets: `.env.local` holds the service-role key locally (gitignored, never committed [V]). If the deployment's environment were misconfigured, `process.env.SUPABASE_SERVICE_ROLE_KEY!` would be `undefined` and the API would 500 — no startup validation.

---

## 14. Algorithm and Technical Analysis

| Algorithm | Where | Concept | Complexity | Assessment |
|---|---|---|---|---|
| BM25 (Okapi) | `cli/search.js:69-134` | `Σ idf(t)·tf(k1+1)/(tf+k1(1−b+b·dl/avgdl))`, IDF with +1 smoothing (non-negative) | Index build O(Σ doc tokens) per call; scoring O(N·|q|); space O(vocab·N) sparse | Appropriate for a ~280-doc closed set; rebuild-per-call is wasteful but cheap; no stemming/synonyms, so paraphrases fail |
| Substring bonus (+15) | `search.js:107-111` | heuristic exact-intent boost | O(N·L) | Causes accidental 100 % matches; 1.1's whole-token rule (`bonusApplies`) is the right fix |
| Confidence mapping | `search.js:121-126` | linear `s/8` capped | O(1) | Not a probability; uncalibrated by design |
| Dense retrieval | `research/experiments/dense_search.js` | MiniLM-L6 384-d mean-pooled embeddings, cosine | O(N·d) per query | Research only |
| Hybrid fusion | `hybrid_fusion.js` | per-query min-max, convex combination, α tuned by CV | O(N) | Standard; fused top-1 saturates at 1.0 |
| Isotonic regression (PAV) | `isotonic.js` | monotone step calibrator | O(n log n) fit | Correct; small n ⇒ high variance (paper's 20-partition analysis shows this) |
| Platt / histogram binning | research | logistic / 10-bin | — | Comparators |
| Threshold tuning | research | F1-maximising threshold on dev folds | O(n log n) | No coverage guarantee; [R] conformal risk control is a principled alternative |
| Risk classifier | `safety_classifier.js`, `product/1.1:cli/risk.js` | regex tiers | O(patterns) | Lower bound only (paper: misses `git checkout -- .`) |
| Statistics | `phase1_common.js` etc. | exact McNemar, Wilson, bootstrap, Holm, AURC/AUGRC tie-aware | — | Correctly chosen for small samples |

**Alternatives [R]:** BM25F with field weights (intent > description); stemming/lemmatisation; query-expansion with a synonym list per category; learning-to-rank over a few features; conformal prediction for abstention; small local LLM re-ranker with retrieval constraint (keeps "cannot invent a command").

## 15. AI/ML Investigation

- **Product:** no model, no embeddings, no LLM, no network calls in the retrieval path [V]. Marketing statements "no AI, no GPU" are accurate.
- **History:** initial Python sentence-transformers + FAISS prototype (`cli/embed.py`, `cli/data/index.npy`, commits `209d0d0`, `5303f05`) removed in `2d1aad5`.
- **Research:** inference-only use of a pretrained encoder (no training, no fine-tuning); calibrators are fit on ≤ 209 labels. This is "API/library integration + classical statistics", not ML research.
- **AI in the research process:** per the paper's Acknowledgements, Claude drafted every section, wrote and ran the analysis code, drafted/adjudicated 59 benchmark queries, assigned OOD subtype labels, and simulated peer review. This is disclosed, but it is material to how reviewers will weigh benchmark independence.

## 16. Testing and Code Quality

| Check | Result |
|---|---|
| `research/tests/` (4 files: golden queries, confidence formula, index composition, CLI flow with stubbed `child_process`/prompts/network) | **24/24 pass** [V]; no repository changes after the run [V] |
| `cli/package.json` `test` | `echo "No tests yet"` |
| `cli/test_filter.js` | ad-hoc script; checks Unix `find` is excluded on Windows |
| `product/1.1` `cli/test/` | 25 tests claimed passing on Node 20.12/24.2 [D] |
| Web app tests | **none** |
| ESLint (`app components lib proxy.ts types`) | **232 problems: 224 errors, 8 warnings** — 219 `react/no-unescaped-entities` (blog), 7 unused vars, 3 `no-html-link-for-pages`, 1 each `set-state-in-effect`, `immutability`, `exhaustive-deps` [V] |
| TypeScript `tsc --noEmit` | **0 errors** [V] |
| CI | none |
| Coverage tooling | none |

Test quality: the research tests are good characterisation tests (golden values read from frozen files, execution stubbed fail-closed). They intentionally pin 1.0.1 behaviour, including its bugs (e.g., `"a failing command … exits 0"`), so they are regression guards for the paper, not correctness tests for the product.

## 17. Performance and Scalability

- CLI: per-call disk read + JSON parse + index build. Measured mean 11.9 ms/call over 50 warm calls in this OneDrive-synced checkout [V]; paper reports 3.3 ms in its run (process start-up excluded); README claims "< 5 ms". Process start-up (Node + `@inquirer/prompts`) dominates real latency [A, not measured]. Interactive mode rebuilds per keystroke — fine for 280 docs, linear in corpus size.
- Web: history page loads all rows client-side (no server pagination); Supabase row cap truncates silently; chart computed in the browser. Index on `(user_id)` and `(created_at desc)` separately; a composite `(user_id, created_at desc)` would serve the history query better [R].
- API: token lookup per request (indexed); in-memory rate-limit map grows without eviction (memory leak per instance; serverless instances recycle, limiting impact) [V].
- Research: embedding the corpus is cached; CPU only.

## 18. Security and Reliability

| ID | Severity | Component | Evidence | Impact | Verification | Remediation [R] |
|---|---|---|---|---|---|---|
| S-1 | **High** (user safety) | `cli/index.js:85-102` | Retrieved command pre-filled; single Enter runs it; no risk display; destructive answers for benign requests (reproduced "open the config file" → `winget uninstall package-name --purge`) | Data loss / unintended system changes | [V] code + reproduction (not executed) | Publish `product/1.1` (risk tiers + typed confirmation, placeholder refusal) |
| S-2 | **High** (user safety) | `cli/data/custom_snippets.json` | Packaged `killall -9 node` without `os` → indexed everywhere; query "force quit out of all node instances"-like requests hit it | Kills all Node processes on Linux/macOS | [V] | Ship no snippets; store user snippets in `~/.termassist/` (done in 1.1) |
| S-3 | **Medium** | `lib/auth-redirect.ts:12`, `app/auth/callback/route.ts:14` | `/\evil.example` passes `safeNextPath`; `new URL()` → `https://evil.example/` | Post-login open redirect (phishing) | [V] local URL-parser test; **not tested against the live site** | Reject any `\`, parse with `new URL(next, origin)` and require `url.origin === origin` |
| S-4 | **Medium** | `001_init.sql:77-82`, settings page | Tokens stored plaintext, readable back, compared by equality | DB read or XSS exposure yields usable tokens | [V] | Store SHA-256 hash, show once, add expiry/last-used, scopes |
| S-5 | **Medium** | `cli/sync.js:101`, `search.js:23-33`, `index.js:101` | Synced snippet commands are attacker-controlled if the dashboard account/token is compromised and are executed on Enter | Remote command injection into the user's terminal workflow (still requires Enter) | [V] path traced | Show provenance ("snippet from dashboard"), risk-gate snippets, sign or confirm on first use |
| S-6 | **Medium** | `app/api/queries/route.ts:4-26`; other routes | Rate limit only on one route, in-memory, per instance, key = raw `x-forwarded-for` | Brute-force/flood of token endpoints; spoofable | [V] | Platform rate limiting (Vercel/Upstash), key on verified client IP / token |
| S-7 | Medium (privacy/trust) | README, `cli/README.md:8`, `dashboard/page.tsx:219` | "Commands never leave your computer" while sync uploads query and command text | Misleading privacy claim | [V] | Reword: "offline by default; optional sync uploads query text and matched command" |
| S-8 | Medium (data rights) | `settings/page.tsx:82-95` | "Permanently delete your account" deletes rows only | User believes account deleted | [V] | Server route using admin API `auth.admin.deleteUser`, or honest wording |
| S-9 | Low | API routes | `error.message` returned to client | Schema/info disclosure | [V] | Log server-side, return generic error |
| S-10 | Low | `cli/sync.js:24-26` | `http:` api_url accepted | Token in cleartext if misconfigured | [V] | Refuse non-HTTPS except localhost |
| S-11 | Low | API routes | No input size limits | Large payload storage abuse | [V] | Validate lengths/types (zod) |
| S-12 | Low | `cli/config.js` | Token file created with default permissions | Local disclosure on shared machines | [V] | `mode: 0o600` |
| S-13 | Info | `next.config.ts` | No CSP/HSTS; deprecated `X-XSS-Protection` | Defence-in-depth | [V] | Add CSP, HSTS |
| S-14 | Info | `.env.local` | Service-role key present locally, gitignored, never committed | None currently | [V] | Keep; fill `.env.local.example` with variable names only |
| S-15 | Info | XSS | No `dangerouslySetInnerHTML`/`innerHTML`/`eval` in `app components lib` | — | [V] grep | — |
| S-16 | Info | SQL injection | All DB access via supabase-js query builder | — | [V] | — |

**Reliability:** telemetry `success:true` regardless of outcome (`index.js:79`); exit code 0 on failed execution; corrupt snippet file silently ignored; token regeneration not atomic; history truncation. Engines field wrong (`>=14`), so installs on Node 14–20.11 fail at runtime [D per `PRODUCT_1_1.md`].

---

## 19. Research Paper Summary

- **Primary paper:** `research/paper/acl_latex/content.tex` via `main.tex` (camera-ready) and `main_review.tex` (anonymised); PDF `main.pdf`. IEEE variant generated by `research/paper/ieee_latex/make_ieee.js` (untracked). Older drafts: `manuscript.md`, `manuscript_SRW_long.md`.
- **Title:** "Confidently Wrong: Auditing and Recalibrating the Confidence of a Shipped Natural-Language-to-Shell Command Retriever." Author: Manoj Kumar Gaddam, SRKR Engineering College.
- **Structure:** Abstract; Introduction + contributions; Related Work; System and Benchmark; Methods (comparisons, 5-fold protocol, metrics, external check); Results (claims table, shipped confidence, recalibration, OOD, hybrid, risky answers); Discussion; Conclusion; Limitations; Ethics; Acknowledgements (AI disclosure); Appendices A (spec), B (Holm, sensitivity, 20 partitions, test choice, Split B, ablation, figures), C (CLINC150 external check), D (two-annotator study, v0.2.1).
- **Headline results:** shipped confidence no better than a constant forecaster; wrong answers avg 86 % confidence; isotonic −79 %/−78 % ECE (−58 % on v0.2.1); tuned threshold 46/50 OOD at 20/134 false rejections vs detector 34/50 at 11; external CLINC150: threshold 86 % vs detector 78 %, but 65 % vs 77 % at equal cost; hybrid better AURC/AUGRC, fragile accuracy gain; κ = 0.98.
- **Supporting documents:** `CLAIMS_TRACE.md` (number-to-file trace), `STAGE4_5_INTEGRITY_REPORT.md`, `final_audit/`, `T6_LITERATURE_VERIFICATION.md`, review rounds 1–3 (AI-simulated), `limitations.md`, `RESPONSIBLE_NLP_CHECKLIST_DRAFT.md`, `AI_DISCLOSURE_LEDGER.md`, `ieee_integrity_audit/` (untracked).

## 20. Research Problem and Objectives

Clear, narrow, and answerable. Meaningful in that a tool executing on Enter makes displayed confidence safety-relevant. But miscalibration of an ad-hoc linear score is expected (the paper says so), and the "gap" is defined by one artifact. Objectives (audit, attribution of remedies, release of benchmark and trace) are met within their stated scope. See `RESEARCH_PAPER_REVIEW.md` §2.

## 21. Literature Review and Related Work

Coverage is good for NL→shell and calibration/selective prediction. Online verification in this audit:

| Reference | Check | Result |
|---|---|---|
| `westenfelder2025nl2sh` | ACL Anthology | **Verified**, NAACL 2025 long, pp. 11135–11147 ([link](https://aclanthology.org/2025.naacl-long.555)) |
| `li2026quotebench` | arXiv | **Verified**, arXiv 2608.13547 ([link](https://arxiv.org/pdf/2608.13547)) |
| `vo2024execution` | arXiv | **Verified**, arXiv 2405.06807 ([link](https://arxiv.org/pdf/2405.06807)) |
| `yu2026bashcoderr1` | arXiv | Preprint exists (2606.27733, [link](https://arxiv.org/pdf/2606.27733)); **bib title says "Script", arXiv says "Code"** (`references.bib:83`); ISSTA 2026 venue **not confirmed** by me |
| Others (classics: BM25, Guo 2017, Naeini 2015, Zadrozny, Platt, Geifman, Traub, Hendrycks, Larson, Kamath, Dong, McNemar, Holm, Wilson, Cohen, Card, Reimers, Wang MiniLM, ShellFusion, DocPrompting, NL2Bash, NLC2CMD, CLAI) | not re-checked here | project's `T6_LITERATURE_VERIFICATION.md` records primary-source checks [D] |

Missing: InterCode ([NeurIPS 2023 D&B](https://proceedings.neurips.cc/paper_files/paper/2023/hash/4b175d846fb008d540d233c188379ff9-Abstract.html)), Tellina (Lin et al. 2017), conformal/risk-controlled selective prediction, LLM uncertainty estimation, practical tool comparators.

## 22. Novelty and Originality Assessment

Every technique is established (BM25, isotonic/Platt, threshold OOD, min-max hybrid fusion, tie-aware AURC/AUGRC). Novelty lies only in **applying this evaluation to a released NL→shell tool and separating three remedies while weighing OOD rejection against false rejections**. The paper now claims exactly this ("that combination is what is new here, not any single method"), which is accurate. Novelty: **adequate for a student workshop, low for a main venue.** The contribution type is an *application/evaluation study*.

## 23. Methodology Review

Sound: nested choice of all tuned quantities on development folds; 20-partition robustness; controls excluded; tie-aware metrics; pre-frozen external check (tag `e1-protocol-v1`, `970c54f`, precedes scoring `63d71af` [V]); extensive reproducibility guards.

Weak: (1) small, dependent, self-/AI-authored benchmark; (2) OOD additions screened by low BM25 score (≤ 7.39) with tuned thresholds 6.50–7.20 just below — circular in favour of the shipped score; (3) hybrid detector features chosen on full data; (4) exploratory statistics; (5) calibration target definition unstated in the paper (answered-and-correct only; correct rejections count as non-hits at confidence 0 — I verified this reproduces 0.323/0.293, whereas counting them as hits gives 0.355/0.385); (6) external check is general-domain and rejection-only; (7) exact-match scoring; (8) no user data, no user study, no generative baseline; (9) annotators are friends/team members, codebook adopts benchmark definitions.

## 24. Experimental Evaluation (with independent re-computation)

Independent script (`indep.js`, kept in the session scratchpad, not in the repo) loading `cli/search.js` and `research/datasets/termassist_bench_{v0.1,v0.2}_validated.json`, with my own scoring rule (OOD correct iff s < 2.0; in-scope correct iff answered and command ∈ {gold} ∪ acceptable):

| Quantity | Paper | Re-computed | Match |
|---|---|---|---|
| v0.1 overall accuracy | 67.3 % (101/150) | 101/150 = 67.3 % | ✔ |
| v0.1 wrong answers / mean confidence / at 100 % | 49 / 86 % / 44.9 % | 49 / 86.1 / 44.9 % | ✔ |
| v0.1 non-control in-scope hits | 72/110 | 72/110 | ✔ |
| v0.1 OOD rejected (fixed rule) | 4/15 | 4/15 | ✔ |
| v0.2 non-control in-scope hits | 95/134 | 95/134 | ✔ |
| v0.2 OOD rejected (fixed rule) | 17/50 | 17/50 | ✔ |
| Raw ECE, controls excluded (v0.1 / v0.2) | 0.323 / 0.293 | 0.323 / 0.293 (paper's hit definition) | ✔ |
| Top-bin share / accuracy / mean conf | 77 %, 63 % / 70 %, 73 % / 99 % | 77 %, 63 % / 70 %, 73 % / 99 | ✔ |
| All 25 controls correct | yes | yes | ✔ |
| Windows-visible corpus / with snippet | 279 / 280 | 145 `all` + 134 `win32` = 279; +1 snippet | ✔ |
| Released corpus | 380 (240 Windows) | 380 (240) from `research/release_check/npm-1.0.1/` | ✔ |
| E1 tuned vs detector (known intents) | 86.0 % vs 77.8 % | `summary.json`: 3871/4500, 3499/4500 | ✔ (traced, not recomputed) |
| κ two annotators | 0.98 | `annotation_results.json`: 0.98, 0.9674 | ✔ (traced) |
| Mean retrieval latency | 3.3 ms (indicative) | 11.9 ms (this machine, 50 calls) | differs; both indicative |

Not re-computed (would require running the research pipeline, which rewrites committed files): hybrid/dense accuracy, calibration after isotonic, bootstrap intervals, Holm values, AURC/AUGRC, 20-partition results, v0.2.1 table, safety table. These are guarded by the project's own scripts and a recorded clean-clone reproduction [D, `research/REPRODUCE.md`].

**Sufficiency:** sample sizes are small (discordant pairs 7–8); significance claims are correctly labelled exploratory; the only confirmatory analysis (E1) is rejection-only and out-of-domain. Screenshots/demos play no evidential role (good).

## 25. Research Paper vs Actual Implementation

| Paper claim | Implementation | Evidence | Assessment |
|---|---|---|---|
| Tokenizer lowercases, keeps ASCII letters/digits/spaces/hyphens, 16 stopwords | Same | `cli/search.js:9-13` | Fully supported |
| BM25 k1 = 1.2, b = 0.75 over intent+category+description | Same | `search.js:37,79-80` | Fully supported |
| +15 when stripped query ⊂ intent or contains it; "tar" matches "start" | Same; reproduced | `search.js:107-111`; re-run | Fully supported |
| Confidence = min(round(s/8·100),100), 0 if s < 2.0 | Same | `search.js:121-126`; test `confidence_formula.test.js` | Fully supported |
| Refuses below 30 % | `confidence < 30` | `index.js:58` | Fully supported |
| Enter runs via PowerShell on Windows, default shell elsewhere | `shell = win32 ? powershell.exe : undefined` | `index.js:101-102` | Fully supported |
| No risk level shown | none printed | `index.js:67-68` | Fully supported |
| Retrieval local; sync off by default | default `sync_enabled:false` | `config.js:17`; `sync.js` | Fully supported |
| 431 records, 279 Windows-visible (145 + 134), each a distinct intent | 279 unique intents among Windows-visible | recount | Fully supported |
| Index holds one packaged snippet → 280 | `killall -9 node` | `cli/data/custom_snippets.json`; `index_composition.test.js` | Fully supported (safety implication under-discussed) |
| Released package: identical code, 380-record corpus | `search.js` identical modulo CRLF; 380 records | `research/release_check/npm-1.0.1/package/` | Fully supported (`index.js` differs only in a comment) |
| Study changed none of the executable code or fields the tool reads | Only comment + additive fields | diff `master..research/improvement`; field-equality check over 431 records | Fully supported |
| Hybrid: min-max per query, α·BM25 + (1−α)·dense, confidence = fused top-1 (1.0 when tops agree) | Same | `research/experiments/hybrid_fusion.js:7-49` | Fully supported |
| Isotonic = PAV, fit on dev folds | PAV with tie aggregation | `isotonic.js:20-54` | Supported (fold discipline not line-audited [D]) |
| None of calibrators/detectors/dense/hybrid is part of the published tool | Absent from `cli/` | grep | Fully supported |
| Baseline reproduced exactly (0/150 mismatches) | Independent re-score matches | §24 | Fully supported |
| Latency 3.3 ms | 11.9 ms here | §24 | Not verifiable as stated (machine-dependent; labelled indicative) |
| External check frozen before scoring | tag precedes scoring commits | `970c54f` < `63d71af` | Supported (single-author commit order) |
| κ = 0.98, both annotators independent | numbers in results; independence self-reported | `research/results/annotation/` | Number supported; independence **not verifiable** |
| Calibration "hit" definition | answered-and-correct only | `phase1_common.js`, `release01_published_corpus_check.js:83` | Implemented but **not stated in paper** |

**Implementation features the paper does not discuss:** the web dashboard and telemetry (only "optional query-sync"); `success:true` and pre-execution logging; exit code 0 on failure; the unpublished CLI 1.1 with risk gate (relevant to the Discussion's recommendations, which read as if no fix exists); interactive mode (also executes on selection); OS-less synced snippets.

## 26. Academic Writing Review

Precise, honest, consistent terminology; mathematically correct definitions; tables accurate where traced. Main problems: an abstract with ~20 numbers and internal jargon ("outside our test family"); dense, multi-caveat sentences throughout; headline uses the most favourable version (v0.2 rather than corrected v0.2.1); Conclusion's opening sentence slightly stronger than post-E1 evidence; most figures in appendices; bib title error (BashCoder-R1); page-count note inconsistency (`main.tex` says body ends p. 8; `REPRODUCE.md` recorded p. 7 for an earlier build). Anonymity is fragile because the repository is public and named.

## 27. Strengths

1. Exact agreement between paper and code on every checked system detail; headline baseline numbers reproduce independently.
2. Exceptional reproducibility discipline: frozen inputs with hashes, guards that abort on mismatch, claim trace, clean-clone reproduction logs, tagged pre-specified protocol.
3. Honest self-correction history (removal of "first/independent/pre-registered"; disclosure of κ = 0.63 failure; v0.2.1 corrections that weaken results).
4. Appropriate small-sample statistics and tie-aware metrics.
5. Product is genuinely offline, small, and deterministic; schema uses RLS; no XSS/SQLi sinks found.
6. A safety fix (1.1) was designed with mutation-checked tests.

## 28. Weaknesses

1. Single-artifact, self-audited study; small, dependent, partly AI-authored benchmark.
2. OOD screening circularity; external check out-of-domain and rejection-only.
3. Textbook remedies; limited generalisable insight.
4. No generative baseline, no real users, no user study.
5. Product: unsafe execution UX, plaintext tokens, open-redirect bypass, misleading privacy/delete claims, dead features, no CI/tests for the web, 224 lint errors.
6. Process overhead: ~20 planning/status documents and duplicated scripts make the repository hard to navigate for a newcomer.

## 29. Critical Issues

| # | Issue | Area | Why critical |
|---|---|---|---|
| C-1 | Published CLI executes destructive commands on a single Enter; fix unpublished and only on a local-only branch | Product safety | Affects current users; the paper's own Ethics section recommends the fix |
| C-2 | `product/1.1` has no remote | Repository | Single point of loss for the only safety fixes |
| C-3 | OOD benchmark screened by the winning score | Research validity | Undercuts the headline OOD comparison |
| C-4 | Venue undecided across EACL SRW / ICMIB (Springer) / IEEE with an untracked IEEE build | Publication | Dual-submission and version-identification risk |
| C-5 | Open-redirect bypass in auth callback | Web security | Exploitable for phishing after real login |

## 30. Recommended Improvements

**Product (priority order) [R]:**
1. Push `product/1.1`; publish 1.1 after the RELEASE-03 manual checks listed in `PRODUCT_1_1.md` (author action).
2. Fix `safeNextPath` (reject `\`, compare parsed origin).
3. Hash API tokens; show once; add expiry; rate-limit all token routes at the platform edge.
4. Make "delete account" real (server route with admin API) or reword; remove or implement the sync toggle.
5. Correct privacy wording in README, `cli/README.md`, dashboard tips.
6. Add CI (lint, `tsc`, `research/tests`, `cli/test`), fix the 219 unescaped-entity errors (move blog prose to MDX/JSON), remove stale Three.js config, fill `.env.local.example`.
7. Server-side pagination for history; composite index `(user_id, created_at desc)`.
8. Cache the BM25 index in memory for interactive mode; merge `search`/`searchMany`.

**Research [R]:** see §31 and `RESEARCH_PAPER_REVIEW.md` §10–11 (fix bib title; state calibration target; shorten abstract; promote v0.2.1; pick one venue; add terminal-domain unscreened OOD set written by outsiders; real/opt-in user queries; generative baseline; conformal rejection; second platform; small user study).

## 31. Research Publication Readiness

| Venue | Readiness | Required |
|---|---|---|
| ACL/EACL/NAACL Student Research Workshop | **Ready after minor fixes** | §30 research items 1–5 of the paper review |
| Springer/IEEE regional conference (e.g., ICMIB 2026 template present in `research/paper/icmib_2026/templates/`) | Content ready; must be cut to the page limit (~6 pages), appendices moved to the repository | Confirm venue legitimacy and indexing (the project's own `IEEE_PLAN.md` flags this); commit the venue sources |
| Main-track NLP/SE conference or reputable journal | **Not ready** | Independent, larger, terminal-domain benchmark; real queries; generative baseline; a contribution that generalises beyond one tool |

## 32. Final Honest Verdict

1. **Research or software project?** Primarily a software project with a genuine, small empirical audit study attached. The research is real (measured, reproducible), not a demo dressed as research.
2. **Actual contribution:** a careful audit of one released tool's displayed confidence, with an attribution of three standard remedies and an OOD cost trade-off, plus a reproducibility package.
3. **Technically meaningful?** Yes, modestly; the engineering of the evaluation is the strongest part.
4. **Novelty sufficient?** For a student workshop, yes; otherwise no.
5. **Experiments convincing?** For the baseline miscalibration — yes (reproduced). For OOD and hybrid conclusions — only partially (circular screening, small n, exploratory tests, reversal on external data).
6. **Claims supported?** Yes as currently hedged; no claim contradicted by code.
7. **Biggest academic weaknesses:** self-built small benchmark, screening circularity, textbook remedies, no generative/user evaluation, heavy AI authorship of text and data.
8. **Strict reviewer:** "An audit of the author's own heuristic tool; the main finding is expected; the benchmark is not independent."
9. **Additional experiments:** unscreened terminal-domain OOD set by outsiders; real queries; LLM baseline; conformal rejection; second platform; user study.
10. **Before submission:** fix BashCoder-R1 citation; state the calibration target; simplify the abstract; promote v0.2.1; choose one venue; version-control the submitted sources; publish the CLI fix (the Ethics section implies awareness of current-user risk).
11. **Suitable as a student research paper?** Yes — above typical student rigour.
12. **For a reputable conference/journal:** new independent data, a generative comparison and a generalisable finding are required.

---

## Investigation checklist (Phase 14)

| Check | Status |
|---|---|
| Every discoverable branch examined | ✔ 4 local + 3 remote-tracking; remote not re-fetched |
| All significant directories inspected | ✔ product fully; research inventoried, core modules read; ~95 research scripts not line-audited |
| Every major feature traced | ✔ F1–F20 (§9); live web flows not executed (no running deployment used) |
| Paper read completely | ✔ ACL `content.tex` lines 1–788 + `main.tex` |
| Paper claims cross-checked | ✔ §25 (system claims exhaustively; statistical results traced or listed as not re-computed) |
| Findings carry evidence | ✔ file:line, commits, commands |
| Diagrams reflect code | ✔ drawn from the traced paths in §8 |
| Limitations disclosed | ✔ below |
| No source modified | ✔ `git status` unchanged except the three new report files |
| Reports consistent | ✔ shared numbers cross-checked across the three files |

## Remaining limitations of this audit

- Research pipeline not re-run (it overwrites committed results); hybrid/calibration/bootstrap/E1 numbers are traced to result files, not recomputed.
- No live testing of the deployed web app, Supabase policies, or OAuth flow; S-3 verified with the URL parser only.
- `product/1.1` tests not executed; `next build` not run; `npm audit` was offline-only.
- `git fetch` not performed.
- Only four references verified online.
- The auditor is the same model family that co-authored the work.
