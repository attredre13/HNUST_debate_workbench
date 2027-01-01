# Project: HNUST Debate Workbench (湖南科技大学校辩论队内部工作台)

> **Authorization & Scope**: 本工作台仅授权 **湖南科技大学（HNUST）校辩论队** 内部使用。代码与脱敏虚拟示例数据（`data/fixtures/`）托管于 GitHub 仓库，真实队内人员/财务/核心辩论稿数据严格隔离于本地 `data/workspace/`（已 `.gitignore`）或团队私有数据仓库。

---

## Architecture

### Core Architectural Principles
1. **Zero-Server, Local-First + GitHub Data Sharing**: Pure static SPA (`Vite + React 19 + TypeScript 5.9 [pinned <6.1] + Pure Vanilla CSS + --wb-* Semantic Design Tokens`) requiring zero hosted backend servers. Data lives as Git-friendly JSON + Markdown + separated `pdf/`/`caj/` folders synced via Git/GitHub PRs, local File System Access API (`showDirectoryPicker`), or portable JSON/Markdown bundle import/export.
2. **Dual-Runtime Pure Domain Core**: `src/domain/` (Zod 4 schemas, TS types, pure business invariants) and `src/core/kb-engine/` (`MiniSearch` CJK search with `Intl.Segmenter` + unigram/bigram fallback, heuristic classifier, RAG retriever) have **zero browser-DOM/React imports**, allowing the Web SPA, local stdio **MCP Server** (`@modelcontextprotocol/server@2.6.0`), and local CLI to execute the exact same logic with zero duplication.
3. **6-Layer Strictly Acyclic Architecture (Anti-"屎山" Mechanical Enforcement)**:
   - `app (L5)` → `proposals (L4)` → `modules/* (L3, isolated from sibling modules)` → `core (L2)` → `domain (L1)` → `shared (L0)`
   - Enforced mechanically via `eslint-plugin-boundaries@7.4.5` inside `pnpm lint` and `pnpm gate`.
   - Sibling modules (`knowledge-base`, `org-workbench`, `campus-tournament`, `treasury-cashier`, `ai-copilot`) MUST NEVER import each other's internals; cross-module interaction goes solely through `src/domain/` contracts and `src/shared/event-bus`.
4. **Declarative Plugin & Multi-Proposal Presentation Shell**:
   - Future capabilities plug in via `WorkbenchModule` registry (1 folder + 1 manifest registration).
   - 3 genuinely distinct HNUST UI Design Schemes (`proposal-a`: 立言书院, `proposal-b`: 科峰工坊, `proposal-c`: 樱园月湖) share the exact same domain layer, semantic `--wb-*` CSS token contract, and realistic HNUST fixture dataset, while implementing completely distinct spatial layouts, navigation paradigms, materiality, typography, and `ima`-style AI interactions.
5. **L3 Engineering Governance & Non-Tech Contributor Relay**:
   - Spec-before-code (`docs/specs/`), Schema-as-source-of-truth (`src/domain/schemas/`), Architecture Decision Records (`docs/adr/`), Reusable Asset Index (`docs/CATALOG.md`), Git-committed Project Memory (`docs/memory/`), copy-paste Chinese AI prompts (`docs/prompts/`), immutable `pnpm gate`, and canonical root `AGENTS.md` + thin tool shims (`CLAUDE.md`, `GEMINI.md`, `.cursor/rules/*.mdc`, `.github/copilot-instructions.md`).
6. **Git SHA-256 Compatibility**:
   - Both local `.git/config` and GitHub `origin` use `extensions.objectformat = sha256`. All docs & scripts instruct `git clone` (never manual SHA-1 `git init`) and never assume 40-char SHA-1 hashes.

---

## Code Layout

```text
HNUST_debate_workbench/
├── .gitignore                        # MUST ignore .agents/teamwork/, data/workspace/, node_modules/, dist/, .env.local
├── README.md                         # Project overview, quickstart, 3-scheme preview guide, architecture map
├── PROJECT.md                        # Living global architecture, feature inventory, milestones & contracts
├── TEST_INFRA.md                     # E2E Testing Track methodology, feature matrix & runner spec
├── TEST_READY.md                     # E2E Testing Track completion signal & coverage summary
├── AGENTS.md                         # Canonical AAIF agent constitution (<180 lines; scoped cleanly to repo dev)
├── CLAUDE.md                         # Thin shim importing AGENTS.md
├── GEMINI.md                         # Thin shim pointing to AGENTS.md (repo root ONLY)
├── package.json                      # Peer-verified scripts & pinned dependencies (typescript@^5.9.3)
├── tsconfig.json                     # Strict TypeScript config
├── vite.config.ts                    # Static SPA build with GitHub Pages relative/env base
├── vitest.config.ts                  # happy-dom unit & integration test config
├── eslint.config.js                  # ESLint 10 + typescript-eslint + eslint-plugin-boundaries 6-layer DAG
├── index.html                        # Offline-first entry HTML (ZERO external Google Fonts/CDN links)
├── .cursor/rules/                    # Glob-scoped .mdc rules (00-architecture, 10-domain-data, 20-ui-anti-slop, 30-mcp-ai)
├── .github/
│   ├── copilot-instructions.md       # Thin bridge -> AGENTS.md
│   └── workflows/
│       ├── ci-gate.yml               # L3 CI gate (SHA-256 safe)
│       └── deploy-pages.yml          # Static SPA + llms.txt deployment
├── docs/
│   ├── PRODUCT_DESIGN.md             # Master Product Design & Domain PRD (Modules 1–4 + AI + Local-First)
│   ├── UI_DESIGN_SYSTEM.md           # Anti-AI-Slop Philosophy, HNUST VI Guide & 3-Scheme Blueprints
│   ├── CATALOG.md                    # Reusable components, hooks, tokens & contracts index
│   ├── CONTRIBUTING.md               # Plain-Chinese onboarding for non-tech HNUST students
│   ├── memory/                       # project-brief.md, architecture.md, active-context.md, handover-log.md, glossary.md
│   ├── specs/                        # L3 feature PRDs (01-kb through 06-ui-schemes)
│   ├── adr/                          # ADR-0001 through ADR-0005
│   └── prompts/                      # Copy-paste Chinese AI relay prompt packs
├── data/
│   ├── fixtures/                     # Public synthetic 2024–2026 HNUST demo dataset (ZERO real PII)
│   │   ├── kb/
│   │   │   ├── materials/papers/pdf/ # Strictly separated PDF paper metadata cards & notes
│   │   │   ├── materials/papers/caj/ # Strictly separated CAJ paper metadata cards & conversion status
│   │   │   ├── materials/briefs/     # 资料稿 Markdown
│   │   │   ├── scripts/              # <Year>/<校赛|外赛>/<Tournament>/<Topic>/{一辩稿,攻防稿,推论稿?,结辩价值稿?}.md
│   │   │   └── motions.json          # 12辩题 (3 each: 事实/政策/脑洞/价值)
│   │   ├── org/term-22.json          # 第22届组织架构、四组职责、16+2脱敏成员、表现打分、OKP与定调
│   │   ├── tournaments/2026-spring.json # 维新杯(含W06缺学长姐阻断样例)、队内赛(北大三人赛A组+梗墙)、南北赛决赛+开幕式、6外赛
│   │   └── finance/2026-03.json      # 2026年3月台账(账实平衡¥1,827.00 + FIN-202603-06拦截样单) + 常务组固定资产
│   └── workspace/                    # .gitignore'd real private HNUST team workspace
├── public/
│   ├── llms.txt                      # Auto-generated AI discovery index
│   └── kb-tools.schema.json          # Auto-generated JSON Schema catalog for AI tools
├── src/
│   ├── shared/                       # L0: --wb-* base tokens, offline CJK stacks, HNUST T+人 SVG, EventBus, formatters
│   ├── domain/                       # L1: Zod schemas, TS types, pure invariants (KB/Org/Tournament/Treasury/Plugins)
│   ├── core/                         # L2: MiniSearch CJK RAG, classifier, IAIProvider, IStorageAdapter, ModuleRegistry, fixtures loader
│   ├── modules/                      # L3: Atomic isolated modules (NEVER sibling-import)
│   │   ├── knowledge-base/
│   │   ├── org-workbench/
│   │   ├── campus-tournament/
│   │   ├── treasury-cashier/
│   │   └── ai-copilot/
│   ├── proposals/                    # L4: 3 structurally distinct HNUST UI design schemes
│   │   ├── proposal-a/               # 方案 A: 立言书院 (Liyan Press — Swiss Grid + Tufte Marginalia)
│   │   ├── proposal-b/               # 方案 B: 科峰工坊 (PeakCraft — Braun Functionalism + Linear Master-Detail)
│   │   └── proposal-c/               # 方案 C: 樱园月湖 (Sakura & Moonlake — Kenya Hara + Hobonichi + Are.na)
│   ├── app/                          # L5: Scheme Hub (/), Hash Router, Proposal Switcher, Storage Toolbar, Command Palette
│   └── main.tsx                      # Entry point
├── mcp/
│   ├── AGENTS.md                     # Scoped Node/MCP conventions
│   ├── server.ts                     # Stdio MCP Server (@modelcontextprotocol/server@2.6.0)
│   └── cli.ts                        # Local CLI (search/classify/validate/audit/export-llms)
├── scripts/
│   ├── validate-kb.ts                # Validates data/fixtures against Zod + pdf/caj + treasury + file size caps
│   └── generate-llms-txt.ts          # Emits public/llms.txt & public/kb-tools.schema.json
└── tests/
    ├── unit/                         # Vitest domain/core/module unit tests
    ├── integration/                  # MCP stdio JSON-RPC & CLI integration tests
    └── e2e/                          # Opaque-box 4-tier Playwright + CLI/MCP E2E suite (owned by E2E Track)
```

---

## Feature Inventory

Every feature discovered across all 3 Step 0 Survey reports is mapped to an Implementation Track Milestone (`M1`–`M6`) — **zero unassigned features**.

| # | ID | Category | Feature | Description | Milestone | Source |
|---|---|---|---|---|---|---|
| 1 | `F01` | Env & Governance | Dev Environment & Peer-Verified Stack | Vite 8 + React 19 + pinned TS `^5.9.3` + Tailwind 4 + Zod 4 + ESLint 10 + Vitest 5 + `.gitignore` (`.agents/teamwork/`, `data/workspace/`) + SHA-256 Git hygiene | `M1` | Survey 1 |
| 2 | `F02` | Env & Governance | 6-Layer Mechanical Boundary Lint | `eslint-plugin-boundaries@7.4.5` enforcing `app→proposals→modules→core→domain→shared` & blocking sibling module cross-imports | `M1` | Survey 1 |
| 3 | `F03` | Env & Governance | L3 Governance & Non-Tech Docs | `docs/PRODUCT_DESIGN.md`, `docs/UI_DESIGN_SYSTEM.md`, `docs/specs/`, `docs/adr/`, `docs/CATALOG.md`, plain-Chinese `docs/CONTRIBUTING.md`, `docs/prompts/`, one-command `pnpm gate` | `M1` | Survey 1, 2, 3 |
| 4 | `F04` | Env & Governance | Repo-Native Agent Rules & Memory | Canonical root `AGENTS.md` (<180 lines) + thin shims (`CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `.cursor/rules/*.mdc`) + `docs/memory/` (`project-brief`, `architecture`, `active-context`, `handover-log`, `glossary`) | `M1` | Survey 1 |
| 5 | `F05` | Design System | Unified Semantic Token Contract & Offline CJK Typography | `--wb-*` CSS variables, offline CJK stacks (`Noto Serif/Sans/Mono CJK SC` prioritized for Linux/macOS/Windows, 0 CDN), `tabular-nums`, no faux-italic CJK, WCAG 2.1 AA/AAA (`≥4.89:1` everywhere) | `M1` | Survey 3 |
| 6 | `F06` | HNUST VI | HNUST Visual Motifs (`T+人` SVG, 校训印章, 科大蓝, 脊纹/四季) | Inline 24×24 geometric `T+人` 科技之峰叠影 SVG mark, `唯实惟新，至诚致志` archival seal/colophon/epigraph, calibrated 科大蓝 palette, 1px 文庙山花脊纹 divider, real campus venues & 4-season timeline | `M1` / `M4` | Survey 3 |
| 7 | `F07` | Module 1: KB | Dual-Axis Orthogonal Classification View | All 3 KB sub-modules pivot seamlessly between Axis 1 (`按辩题四分类：事实/政策/脑洞/价值`, AI+manual) and Axis 2 (`按比赛三级：年份→校赛/外赛→比赛名`, manual) without file duplication | `M2` / `M3` | Survey 1, 2 |
| 8 | `F08` | Module 1: KB | 4-Category Motion Classifier (AI Auto + Manual Override) | Classifies motions into `事实题/政策题/脑洞题/价值题` with rationale, confidence, secondary boundary tags, AI/manual provenance, and deterministic offline heuristic fallback | `M2` / `M3` | Survey 2 |
| 9 | `F09` | Module 1: KB | Materials KB — Strict `pdf/` vs `caj/` Paper Separation | Enforces separated `materials/papers/pdf/` and `materials/papers/caj/` folders, blocks misplaced extensions, shows CAJ browser/RAG limitation & `caj2pdf` conversion status | `M2` / `M3` | Survey 1, 2 |
| 10 | `F10` | Module 1: KB | Materials KB — Research Briefs (`资料稿`) | Manages structured preparation briefs with Markdown preview, contributor attribution, and source-citation verifiability check | `M2` / `M3` | Survey 2 |
| 11 | `F11` | Module 1: KB | Debate Speech Archive (4-Tier + Optional Drafts) | `Year → 校赛/外赛 → 辩题` with `一辩稿`, `攻防稿`, optional `推论稿`, optional `结辩价值稿`; supports valid missing optional slots + estimated reading time (260–320 chars/min) | `M2` / `M3` | Survey 1, 2 |
| 12 | `F12` | Module 1: KB | Motion Bank (`辩题积累`) & Duplicate Detection | Stores motions across all 4 types with pro/con stances, source tournament, usage history, and ≥85% similarity duplicate warning | `M2` / `M3` | Survey 2 |
| 13 | `F13` | Module 1: AI | `ima`-Like In-App AI Knowledge Copilot | CJK `MiniSearch` (`Intl.Segmenter` + unigram/bigram) citation-grounded Q&A, tag-scoped retrieval, BYOK `IAIProvider` (Offline Heuristic / OpenAI-Compatible / Ollama), mandatory **Dry-Run Mutation Card** before writes/classifications | `M2` / `M3` | Survey 1, 2, 3 |
| 14 | `F14` | Module 2: Org | Term-Based Org Architecture (`第XX届`) with Role Overlap | Enforces strictly 1 Captain (`队长`), `x` Vice-Captains (`副队`), `x` Group Leads (`组长`) allowing **Vice-Captain + Group Lead overlap** with deduplicated headcount across 4 real groups (`赛事/常务/财宣/运营`) | `M2` / `M3` | Survey 1, 2 |
| 15 | `F15` | Module 2: Org | Functional Group Workbench & Performance Scoring | Per-group responsibilities, member roster, 4-dimension performance rubric scoring (delivery 30% / quality 30% / collaboration 20% / initiative 20%) + mandatory coaching note on low scores | `M2` / `M3` | Survey 2 |
| 16 | `F16` | Module 2: Org | Dual-Identity Profile ("辩手 + 部门") & Ethos Mode (`家 vs 运行机构`) | Parallel debater record + department service record per member; configurable team ethos (`温情共同体/制度化运行/混合双轨`) preventing harsh dropout on exam-week absences | `M2` / `M3` | Survey 2 |
| 17 | `F17` | Module 2: Org | Configurable OKP Points Engine & Leader Verification | Preserves `OKP` verbatim as HNUST-internal configurable points formula tied to leader-verified match data (`pending_leader_verify` vs verified) with per-point audit trail | `M2` / `M3` | Survey 2 |
| 18 | `F18` | Module 2: Org | Activity Health, Team Lead Dispatch, Senior Q&A & Handover | Enthusiasm health indicators, 常务组 team-lead schedule, "向学长姐请教（不拘束）" board (with gentle prompt for self-prep), and term handover checklist blocking unresolved IOUs/assets | `M2` / `M3` | Survey 2 |
| 19 | `F19` | Module 3: Tourn | 维新杯 Full Workflow & Hard Rule Validators | 16-college bracket/matches, 4-group Kanban, **hard guard: ≥1 senior member on-site per match**, college recusal & time-overlap conflict check for varsity staff, odd judge count validation | `M2` / `M3` | Survey 2 |
| 20 | `F20` | Module 3: Tourn | 队内赛 & Verified 北大三人赛制·A组 Engine | Name-voting (`名称待定`), flexible Mon/Tue scheduling, cross-group staff claim allowed, verbatim **北大三人赛制·A组** (3v3, 9 phases, 22m timed, single-sided interrogation + 5s answer protection) live timer/runbook, plus 财宣 meme/梗 archive | `M2` / `M3` | Survey 2 |
| 21 | `F21` | Module 3: Tourn | 南北赛决赛 + 维新杯开幕式 5-Stage Run-of-Show | Joint ceremony ops console: `表演赛 → 开幕式（抽签）→ 决赛及点评 → 颁奖 → 抽签`, 4-group prep checklist (posters/banners/MC cards/timers/costumes/invoices), **2–3 etiquette count validator** | `M2` / `M3` | Survey 2 |
| 22 | `F22` | Module 3: Tourn | Campus Match Execution SOP & External Tournament Funnel | Check-in/forfeit/3-ballot scoring SOP + external online debate screening funnel (`联赛 / 主题赛 / 整活赛`) with risk/reputation tracking & OKP/deposit linkage | `M2` / `M3` | Survey 2 |
| 23 | `F23` | Module 4: Finance | Accounting–Cashier Segregation (`账钱分离`) | Hard invariant `accountantId !== cashierId` (`会计管账 / 出纳管钱`), blocking self-approval and role overlap per HNUST Business School rules & 《会计法》§37 | `M2` / `M3` | Survey 1, 2 |
| 24 | `F24` | Module 4: Finance | 3-Tier Amount Approval Routing & Split-Expense Guard | `<¥50` Group Lead, `¥50–¥100 (inclusive)` Committee, `>¥100` Budget + Faculty Advisor; warns on suspected split-reimbursements summing across thresholds | `M2` / `M3` | Survey 2 |
| 25 | `F25` | Module 4: Finance | Advance IOU Settlement (`多退少补`) vs Small Reimbursement | `>¥100` advance IOU write-off auto-computing refund/top-up balance vs `≤¥100` out-of-pocket reimbursement; blocks over-budget write-off without supplemental approval | `M2` / `M3` | Survey 2 |
| 26 | `F26` | Module 4: Finance | Receipt Compliance Verification & Duplicate Invoice Guard | Checks formal invoice/stamped receipt (or special no-receipt written note), back-side black-pen purpose + `经手人/证明人` dual-signature, payment screenshot, and duplicate invoice number rejection | `M2` / `M3` | Survey 2 |
| 27 | `F27` | Module 4: Finance | Monthly Transparency Report, Deposit Tracking & Fixed Assets Handover | Exact balance reconciliation (`opening + income - expense === cash + card + deposits + openIOUs`, delta `¥0.00`), Markdown export, external deposit overdue alert, and 常务组 fixed asset handover | `M2` / `M3` | Survey 2 |
| 28 | `F28` | Storage & Sync | Local-First Storage Adapters & Public/Private Data Split | `IStorageAdapter` supporting Fixture Demo (public synthetic `data/fixtures/`), Chrome/Edge File System Access API local folder mount, cross-browser JSON export/import, and GitHub REST PR sync + internal-use posture | `M2` / `M4` | Survey 1, 2 |
| 29 | `F29` | Multi-Scheme UI | Scheme A (`立言书院 / Liyan Press`) Interactive Demo | Top double-ruled editorial masthead (NO left sidebar), 3-col Swiss Grid + Tufte `立言参赞` marginalia AI rail, serif prose, `0–2px` sharp print rules, 0 shadow, `#FAF8F4`/`#154586`/`#A62626` | `M4` | Survey 3 |
| 30 | `F30` | Multi-Scheme UI | Scheme B (`科峰工坊 / PeakCraft`) Interactive Demo | Fixed left `216px` app rail + `44px` action strip + `⌘K` + Master-Detail split pane, sans+mono telemetry, `4–6px` machined panels, `#F4F6F9`/`#124B8C`/`#AD4310`, `⌘J` slide-over AI command drawer | `M4` | Survey 3 |
| 31 | `F31` | Multi-Scheme UI | Scheme C (`樱园月湖 / Sakura & Moonlake`) Interactive Demo | Physical fused binder folder-tabs + Are.na associative folio card wall with `4px` Hobonichi margin tabs + wide reading sheet + 4-season ribbon, `10–12px` cotton paper, `#FBF8F3`/`#1C4E5E`/`#943D4D`, quiet bottom-right `月湖伴读` AI sheet | `M4` | Survey 3 |
| 32 | `F32` | Multi-Scheme UI | Scheme Hub (`/`), Context-Preserving Switcher & Anti-AI-Slop Gates | Neutral `#F7F6F2` comparative gallery + decision matrix, seamless Scheme A/B/C switching preserving active module & state, 100% pass on `AS-01`–`AS-10` & `CR-01`–`CR-06` + responsive `1440/1024/375` | `M4` | Survey 3 |
| 33 | `F33` | External AI & CI | Local Stdio MCP Server, CLI, `llms.txt` & GitHub Workflows | `@modelcontextprotocol/server@2.6.0` stdio server (Resources/Tools/Prompts + dry-run), local `pnpm kb` CLI, auto-generated `public/llms.txt` & `kb-tools.schema.json`, CI gate & Pages deploy workflows | `M5` | Survey 1 |
| 34 | `F34` | Verification & Git | Full 4-Tier E2E + Tier-5 Adversarial Hardening & Clean Git Delivery | Pass 100% opaque-box E2E Tiers 1–4, complete Tier-5 adversarial hardening loop, update `docs/memory/`, clean SHA-256 Git commit & push to `origin main` with zero `.agents/teamwork/` leakage | `M6` | Survey 1, 2, 3 |

---

## Milestones

### Checkpointed Single-Stream Execution (See [`PROGRESS.md`](./PROGRESS.md))
| # | Name | Scope | Dependencies | Exclusive Write Ownership | Status | Notes |
|---|---|---|---|---|---|---|
| `M0` | `M0_goal_resume_foundation` | `.gitignore`, `PROGRESS.md`, `AGENTS.md` + tool shims, `.cursor/rules/`, `docs/memory/`, trigger status note, initial SHA-256 push | `none` | Root governance, memory & resume ledger | `IN_PROGRESS` | Single-stream checkpoint #1 |
| `M1` | `M1_env_docs_governance` | Dev toolchain (`package.json`, ESLint 6-layer DAG, Vite/Vitest/TS), `src/shared/` tokens/SVG/utils, `docs/PRODUCT_DESIGN.md`, `docs/UI_DESIGN_SYSTEM.md`, L3 specs/ADRs/prompts/skills | `M0` | Root configs, `docs/**`, `.agents/skills/**`, `index.html`, `src/shared/**` | `PLANNED` | Pure Vanilla CSS (no Tailwind) |
| `M2` | `M2_domain_core_fixtures` | `src/domain/` Zod schemas & business invariants, `src/core/` CJK MiniSearch RAG / classifier / AI & Storage adapters / registries, realistic 2024–2026 HNUST `data/fixtures/`, `scripts/validate-kb.ts`, unit tests | `M1` | `src/domain/**`, `src/core/**`, `data/fixtures/**`, `scripts/validate-kb.ts`, `tests/unit/**` | `PLANNED` | Dual-runtime, zero React/DOM |
| `M3` | `M3_feature_modules` | 5 isolated atomic modules (`knowledge-base`, `org-workbench`, `campus-tournament`, `treasury-cashier`, `ai-copilot`) with real interactive state + module tests | `M2` | `src/modules/**`, `tests/unit/modules/**` | `PLANNED` | Sibling-isolated |
| `M4` | `M4_three_ui_schemes` | 3 structurally distinct HNUST UI Schemes (`proposal-a`, `proposal-b`, `proposal-c`), Comparative Scheme Hub (`/`), Hash Router, context-preserving switcher, Storage Toolbar, `⌘K`, Anti-AI-Slop & WCAG checks | `M3` | `src/proposals/**`, `src/app/**`, `src/main.tsx`, `src/styles/**` | `PLANNED` | 立言书院 / 科峰工坊 / 樱园月湖 |
| `M5` | `M5_ai_mcp_ci` | Local stdio MCP Server, CLI (`mcp/cli.ts`), `scripts/generate-llms-txt.ts`, `public/llms.txt` & `kb-tools.schema.json`, GitHub CI/Pages workflows, MCP integration tests | `M2` | `mcp/**`, `scripts/generate-llms-txt.ts`, `public/**`, `.github/workflows/**`, `tests/integration/**` | `PLANNED` | Reuses L1/L2 directly |
| `M6` | `M6_final_e2e_hardening_git` | `TEST_INFRA.md`, `tests/e2e/run_e2e.py`, `TEST_READY.md`, browser visual audit of all 3 schemes, final `pnpm gate && pnpm test:e2e`, `docs/memory/` closeout & clean SHA-256 push | `M4`, `M5` | Whole-project QA, `docs/memory/`, Git closeout | `PLANNED` | Emit GOAL_COMPLETE only after pass |

---

## Interface Contracts

### 1. Stable User-Facing Routes & Shell Attributes (Opaque-Box Contract for UI & E2E)
- **Preview Server**: `pnpm preview --host 127.0.0.1 --port 4173 --strictPort` → `http://127.0.0.1:4173/`
- **Hash Routes** (guaranteed compatible with both local preview and GitHub Pages):
  - `#/` — Scheme Hub (方案对比总览页, `[data-scheme="hub"]`)
  - `#/schemes/a` (`#/schemes/a/knowledge`, `#/schemes/a/org`, `#/schemes/a/tournaments`, `#/schemes/a/treasury`) — 方案 A · 立言书院 (`[data-scheme="a"]`)
  - `#/schemes/b` (`#/schemes/b/knowledge`, `#/schemes/b/org`, `#/schemes/b/tournaments`, `#/schemes/b/treasury`) — 方案 B · 科峰工坊 (`[data-scheme="b"]`)
  - `#/schemes/c` (`#/schemes/c/knowledge`, `#/schemes/c/org`, `#/schemes/c/tournaments`, `#/schemes/c/treasury`) — 方案 C · 樱园月湖 (`[data-scheme="c"]`)
- **Mandatory Landmarks & Accessible Labels**:
  - Root container carries `data-scheme="hub" | "a" | "b" | "c"` and `data-active-module="hub" | "knowledge" | "org" | "tournaments" | "treasury"`.
  - Primary navigation landmarks use `<nav aria-label="主导航">` and scheme switcher uses `aria-label="方案切换"`.
  - All primary buttons/tabs/inputs use clear Chinese visible text matching domain terminology (`知识库`, `组织架构`, `校赛管理`, `经费出纳`, `按辩题分类`, `按比赛分类`, `PDF`, `CAJ`, `一辩稿`, `攻防稿`, `推论稿`, `结辩价值稿`, `事实题`, `政策题`, `脑洞题`, `价值题`, `维新杯`, `队内赛`, `北大三人赛`, `南北赛决赛`, `账钱分离`, `OKP`, `确认写入`, `导出`).

### 2. Canonical Package Scripts & CLI Contracts
Required scripts in `package.json`:
- `pnpm dev` — Vite dev server
- `pnpm build` — Generates `public/llms.txt` & `public/kb-tools.schema.json` (if script present) + `vite build` → `dist/`
- `pnpm preview` — Static preview of `dist/`
- `pnpm typecheck` — `tsc --noEmit`
- `pnpm lint` — ESLint 10 + `typescript-eslint` + `eslint-plugin-boundaries`
- `pnpm kb:validate` — Runs `scripts/validate-kb.ts` (Zod validation + `pdf/` vs `caj/` separation + treasury invariants + file size cap)
- `pnpm test` — Vitest unit + integration tests (`vitest run`)
- `pnpm test:e2e` — `python3 tests/e2e/run_e2e.py --tier all`
- `pnpm kb` — Local KB CLI (`tsx mcp/cli.ts`, supporting subcommands `search`, `classify`, `validate`, `audit`, `export-llms`)
- `pnpm mcp:start` — Starts local stdio MCP server (`tsx mcp/server.ts`)
- `pnpm gate` — Runs `pnpm typecheck && pnpm lint && pnpm kb:validate && pnpm test && pnpm build`

### 3. TypeScript Layered Contracts (`src/domain` ↔ `src/core` ↔ `src/modules` ↔ `src/proposals`)
- `IStorageAdapter`: `{ mode: 'fixture-demo' | 'local-fs' | 'github-api'; isReadOnly: boolean; loadSnapshot(): Promise<WorkbenchDataset>; saveEntity(...); exportBundle(): Promise<Blob>; importBundle(file: File): Promise<WorkbenchDataset>; syncToGitHubPR?(...): Promise<{ prUrl: string }>; }`
- `IAIProvider`: `{ id: string; label: string; requiresApiKey: boolean; classifyMotion(title: string, context?: string): Promise<MotionClassificationResult>; answerWithCitations(query: string, chunks: RetrievedChunk[]): Promise<GroundedAnswer>; }`
- `IKnowledgeBaseService`: `{ search(query: string, filters?: KBSearchFilters): RetrievedChunk[]; listByAxis(axis: 'motion-type' | 'tournament-tree'): TreeNode[]; previewMutation(op: KBMutationOp): DryRunPatch; applyMutation(patchId: string): ValidationResult<WorkbenchDataset>; validateIntegrity(): IntegrityReport; }`
- `WorkbenchModule`: `{ id: 'knowledge' | 'org' | 'tournaments' | 'treasury'; version: string; title: string; shortTitle: string; navOrder: number; routeSegment: string; Component: React.ComponentType<ModuleViewProps>; aiTools?: McpToolDescriptor[]; }`
  - `ModuleViewProps` receives `{ dataset, onMutateDataset, schemeVariant: 'editorial' | 'engineering' | 'stationery', kbService, aiProvider, onOpenCitation, onRequestAiAction }` so every module renders natively in each of the 3 schemes' spatial ergonomics while keeping zero coupling to `src/proposals/`!
- `DesignProposalSpec`: `{ id: 'a' | 'b' | 'c'; code: 'proposal-a' | 'proposal-b' | 'proposal-c'; name: string; subtitle: string; designPhilosophy: string; hnustMotifSummary: string; layoutSummary: string; variant: 'editorial' | 'engineering' | 'stationery'; Shell: React.ComponentType<ProposalShellProps>; }`

### 4. MCP Server Contract (`mcp/server.ts`, stdio JSON-RPC 2.0)
- **Resources**: `hnust-kb://manifest`, `hnust-kb://motions`, `hnust-kb://scripts`, `hnust-kb://materials`, `hnust-org://term/22`, `hnust-finance://summary/2026-03`
- **Tools**: `kb_search`, `kb_get_document`, `kb_classify_motion`, `kb_list_by_axis`, `kb_upsert_motion` (`dryRun` default `true`), `kb_audit_missing_assets`, `treasury_reconcile_summary`
- **Prompts**: `draft_first_speech_from_kb`, `build_rebuttal_cards`, `classify_debate_motion`, `monthly_finance_audit`

### 5. Anti-AI-Slop & Structural Differentiation Gates (Mandatory for M4 & E2E)
- **AS-01**: Zero purple/violet/indigo-cyan gradients or blurred glow orbs (`linear-gradient`/`radial-gradient` forbidden on UI chrome/cards).
- **AS-02**: Zero `backdrop-filter: blur` glassmorphism on cards/nav/sidebars.
- **AS-03**: Zero decorative emojis (`✨`, `🤖`, `🚀`, `🔥`, `💡`, `🎉`) in UI chrome/headings/buttons.
- **AS-04**: Real actionable workbench data visible above the fold on every scheme (`1440×900`, no bloated SaaS hero).
- **AS-05**: Disciplined radii (`0–2px` Scheme A, `4–6px` Scheme B, `8–12px` Scheme C; zero `9999px` pill buttons/cards; `box-shadow: none` on Scheme A).
- **AS-06**: Zero vanity metrics or `animate-pulse`/`animate-ping` dots; every KPI computed live from dataset.
- **AS-07**: Measurable structural differentiation across Schemes A / B / C (A: top horizontal masthead, NO left sidebar, serif body, 3-col marginalia; B: fixed left `216px` rail + Master-Detail split, sans+mono body, `⌘J` drawer; C: fused binder folder-tabs + Are.na associative folio card wall + quiet bottom-right AI sheet).
- **AS-08**: 100% authentic HNUST fixtures (zero Lorem ipsum / John Doe / 测试辩题1).
- **AS-09**: 100% WCAG 2.1 AA contrast (`≥4.5:1` all text, `≥7.0:1` primary text & CTA).
- **AS-10**: 100% offline-capable (0 external CDN/Google Fonts requests) and all primary interactive controls mutate real state.
- **CR-01–CR-06**: Integrated `T+人` SVG mark, effect-removal integrity, `tabular-nums`, no faux-italic CJK, visible `:focus-visible`, explicit empty states with 1-click reset.

---

## Survey Artifact References (Read-Only Authoritative Sources)
Sub-orchestrators and Explorers MUST read `ORIGINAL_REQUEST.md` first and reference these verified Step 0 Survey reports rather than re-researching settled facts:
1. **Original User Request**: `/home/antigravity/attredre13/HNUST_debate_workbench/.agents/teamwork/ORIGINAL_REQUEST.md`
2. **Survey 1 (Repo, Env, Tech Stack, L3, Agent Rules/Memory, ima/MCP)**: `/home/antigravity/attredre13/HNUST_debate_workbench/.agents/teamwork/survey_explorer_1/handoff.md`
3. **Survey 2 (Debate Domain Specs, 北大三人赛A组, 3.15例会, HNUST Treasury Rules, Fixtures Blueprint)**: `/home/antigravity/attredre13/HNUST_debate_workbench/.agents/teamwork/survey_spec_miner_2/handoff.md`
4. **Survey 3 (Anti-AI-Slop Philosophy, HNUST VI, Verified WCAG Tokens, 3-Scheme Blueprints)**: `/home/antigravity/attredre13/HNUST_debate_workbench/.agents/teamwork/survey_spec_miner_3/handoff.md`
