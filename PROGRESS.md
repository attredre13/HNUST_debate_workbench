# PROGRESS.md — 总目标、计划与断点续跑台账

> **单流检查点原则**：为应对配额限制，本项目已切换为**低消耗单流检查点模式**（不启动多智能体并行 fan-out）。每完成一个里程碑立即更新本文件与 `docs/memory/`，并执行 `git commit && git push origin main`。

## 1. 锁定总目标（Goal Statement）

为 **湖南科技大学（HNUST）校辩论队** 构建并提交纯本地、零服务器、依托 GitHub 共享的内部工作台（`HNUST_debate_workbench`），完整涵盖：
1. **环境与工程治理**：轻量 Vite + React 19 + TypeScript 5.9 + **Pure Vanilla CSS（`--wb-*` 语义 Token，无 Tailwind / 无外部 CDN）**；ESLint 六层单向无环边界；仓库内置 `AGENTS.md` + 工具薄桥接 + `.cursor/rules/` + `docs/memory/` + `docs/CONTRIBUTING.md`（面向非技术同学）+ `docs/prompts/` + L3 Spec-First 规范。
2. **四大核心业务域 + 《3.15例会》全量融合**：
   - 知识库（双轴正交：辩题四分类 + 年/校赛外赛/比赛名；`pdf/` 与 `caj/` 严格分离；资料稿；一辩/攻防/推论?/结辩价值?；辩题积累与查重）
   - xx 届组织架构与管理（1 队长 + x 副队 + x 组长可重合去重、四大组职责/成员/绩效打分、双身份、家 vs 运行机构定调、OKP 领队核验、换届交接）
   - 校赛管理（维新杯每场 ≥1 学长姐在场、队内赛北大三人赛制·A组+梗墙、南北赛决赛+维新杯开幕式 5 阶段+2–3 名礼仪、外赛初筛漏斗）
   - 经费出纳管理（HNUST 社团财务规范：账钱分离 `accountantId !== cashierId`、三级审批、大额借条多退少补 vs 小额实报实冲、双签票据与重复发票拦截、月度差额 `¥0.00` 公示表、押金与固定资产）
3. **产品设计与三套反 AI 味 UI Demo**：完整 `docs/PRODUCT_DESIGN.md`、`docs/UI_DESIGN_SYSTEM.md` 与脱敏虚拟数据夹具（`data/fixtures/`），以及结构迥异、WCAG 达标、融入 HNUST 元素的三套可交互 Demo：**方案 A《立言书院》**、**方案 B《科峰工坊》**、**方案 C《樱园月湖》** + 对比总览页（`#/`）。
4. **类 `ima` AI 接口与扩展性**：应用内 citation 溯源问答 + Dry-Run 写操作确认卡（`确认写入`）+ 本地 stdio MCP Server + 本地 CLI（`pnpm kb`）+ `public/llms.txt` + GitHub Actions CI/Pages 工作流。

## 2. 定时续跑状态（Auto-Resume Trigger）

- **目标 +2h 续跑时间**：`2027-01-01T10:57:44Z`（北京时间 `2027-01-01T18:57:44+08:00` / 欧洲中部时间 `2027-01-01T11:57:44+01:00`）
- **TriggerService 创建结果**：`FAILED_PRECONDITION`（服务端报错：当前账户缺少 TriggerService 所需的有效 OAuth offline grant，`unauthorized_client`，VM 内无法自行修复）。
- **人工 2h 续跑方法**：若配额耗尽中断，请在 **北京时间 18:57（2h 后）** 直接在当前对话发送：**`继续`**（或在重新授权 `/schedule` 后让系统继续），AI 将自动读取本文件从最近一个 `git commit` 检查点无缝接力。

## 3. 里程碑检查点清单（M0–M6）

| 里程碑 | 内容摘要 | 状态 | Commit | 验证命令 |
|---|---|---|---|---|
| **M0** | 锁定 Goal、计划、断点续跑台账、`.gitignore`、`AGENTS.md` + 工具桥接、`.cursor/rules/`、`docs/memory/`，首次 SHA-256 推送 | `DONE` | `6f12048` | `git status --short`（无 `.agents/teamwork/`） |
| **M1** | 开发环境脚手架（`package.json`, `tsconfig`, `vite`, `vitest`, `eslint` 六层边界, `.agents/environment.json`, `scripts/setup.sh`）、产品与 UI 设计文档、L3 Specs/ADRs/Prompts/Skills、L0 `src/shared/` | `DONE` | (本轮 M1 提交) | `pnpm typecheck && pnpm lint && pnpm build` |
| **M2** | L1 `src/domain/` Zod Schema 与业务不变量、L2 `src/core/`（CJK MiniSearch、分类器、BYOK AI、Storage、Registry）、HNUST 2024–2026 脱敏 `data/fixtures/`、`scripts/validate-kb.ts`、单元测试 | `IN_PROGRESS` | — | `pnpm typecheck && pnpm lint && pnpm kb:validate && pnpm test` |
| **M3** | L3 五个严格同级隔离原子模块（`knowledge-base` / `org-workbench` / `campus-tournament` / `treasury-cashier` / `ai-copilot`）+ 模块测试 | `PENDING` | — | `pnpm typecheck && pnpm lint && pnpm test` |
| **M4** | L4 三套结构迥异 HNUST UI 方案（`立言书院` / `科峰工坊` / `樱园月湖`）+ L5 Hash 路由、对比总览页、切换器、存储工具栏、`⌘K` | `PENDING` | — | `pnpm typecheck && pnpm lint && pnpm kb:validate && pnpm test && pnpm build` |
| **M5** | 本地 stdio MCP Server、CLI (`mcp/cli.ts`)、`scripts/generate-llms-txt.ts`、`public/llms.txt`、GitHub CI/Pages 工作流、集成测试 | `PENDING` | — | `pnpm gate` |
| **M6** | `TEST_INFRA.md`、`tests/e2e/run_e2e.py`、`TEST_READY.md`、浏览器实机视觉审查三套方案、全量验证、收尾记忆更新与最终推送 | `PENDING` | — | `pnpm gate && pnpm test:e2e` |

- **Next Action**：进入 `M2`，实现 L1 `src/domain/` Zod 4 Schema 与纯业务不变量、L2 `src/core/`（CJK `MiniSearch` + 启发式分类器 + BYOK AI + Storage + Registry）、脱敏 `data/fixtures/`、`scripts/validate-kb.ts` 与单元测试。

## 4. 断点续跑协议（任何新会话/新成员必读）

```bash
cd /home/antigravity/attredre13/HNUST_debate_workbench
git status && git log -n 10 --oneline
cat PROGRESS.md
cat docs/memory/active-context.md
```

**续跑铁律**：
1. **不要重复执行**状态为 `DONE` 且已有 commit 哈希的里程碑。
2. 仓库使用 **Git SHA-256**（`extensions.objectformat = sha256`），拉取请始终用 `git clone`，不要重新 `git init`。
3. 严禁把 `.agents/teamwork/` 或 `data/workspace/` 加入 git 暂存区。
4. 调研产物（若本机存在 `.agents/teamwork/survey_*/handoff.md`）可直接作为只读参考，避免重复联网消耗配额。
5. 只有在 `M0–M6` 全部 `DONE`、`pnpm gate` 与 `pnpm test:e2e` 全部通过、浏览器审查无缺陷且已 `git push origin main` 后，才输出 `<!-- GOAL_COMPLETE -->`。
