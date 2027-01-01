# AGENTS.md — HNUST Debate Workbench 工程宪法（L1）

> **授权范围**：本工作台仅授权 **湖南科技大学（HNUST）校辩论队** 内部使用。代码与脱敏虚拟夹具（`data/fixtures/`）托管于 GitHub；真实队员隐私、账目与核心辩论稿严格保存在本地 `.gitignore` 隔离的 `data/workspace/`（或私有仓库）。

## 1. 接力与断点续跑（开工必读）
1. 阅读 `PROGRESS.md`、`docs/memory/active-context.md` 与 `PROJECT.md`。
2. 执行 `git status && git log -n 10 --oneline`，确认上一个已提交检查点，**切勿重复执行已完成里程碑**。
3. 本仓库与 GitHub `origin` 使用 **Git SHA-256** 对象格式（`extensions.objectformat = sha256`）。严禁手工执行 SHA-1 `git init` 或硬编码 40 位哈希；新成员一律使用 `git clone`。

## 2. 六层单向无环架构（机械化强校验）
依赖方向只允许严格向下，由 `eslint-plugin-boundaries` 在 `pnpm lint` / `pnpm gate` 中强制拦截：
- `L5 app`（`src/app/`）：Hash 路由、Scheme Hub、方案切换器、存储工具栏、⌘K 命令面板
- `L4 proposals`（`src/proposals/proposal-{a,b,c}/`）：三套结构迥异的 HNUST UI 方案外壳
- `L3 modules`（`src/modules/*/`）：五个高内聚原子功能模块（`knowledge-base`、`org-workbench`、`campus-tournament`、`treasury-cashier`、`ai-copilot`）——**严禁同级模块相互 import**！跨模块通信仅通过 `src/domain/` 契约与 `src/shared/event-bus.ts`
- `L2 core`（`src/core/`）：CJK `MiniSearch` 检索、四类辩题分类器、BYOK `IAIProvider`、`IStorageAdapter`、`ModuleRegistry`
- `L1 domain`（`src/domain/`）：Zod 4 Schema、TypeScript 契约、纯业务不变量（**零 React / DOM 依赖**）
- `L0 shared`（`src/shared/`）：语义 `--wb-*` Design Token、离线 CJK 字体栈、HNUST `T+人` SVG、EventBus、格式化工具

## 3. 领域铁律（严禁绕过）
- **知识库**：正交双轴（按辩题四分类：事实/政策/脑洞/价值；按比赛三级：年份→校赛/外赛→比赛名）；`materials/papers/pdf/` 与 `materials/papers/caj/` **严格分离**；辩论稿 `推论稿` 与 `结辩价值稿` 允许缺省。
- **组织架构**：严格 1 名队长 + x 名副队 + x 名组长（副队与组长可重合，人数去重）；四大真实职能组（赛事/常务/财宣/运营）；双身份（辩手+部门）与 `OKP` 积分（需领队核验）。
- **校赛管理**：`维新杯` 每场**至少 1 位学长姐在现场**；`队内赛` 采用 **北大三人赛制·A组**；`南北赛决赛+维新杯开幕式` 5 阶段流程与 **2–3 名礼仪** 校验。
- **经费出纳**：**账钱分离**（`accountantId !== cashierId`）；三级审批（`<¥50` / `¥50–¥100 含` / `>¥100 预算+指导老师`）；大额预支借条多退少补 vs 小额垫付实报实冲；双签票据与重复发票号拦截；月度账实平衡差额 `¥0.00`。
- **AI 接口（类 ima）**：所有写入/改分类动作默认 `dryRun: true`，必须经用户确认卡片（`确认写入`）后方可落盘；`src/domain/` 与 `src/core/kb-engine/` 保持双运行时兼容 Web SPA、本地 stdio MCP Server 与 CLI。

## 4. UI 反 AI 味与离线规范
- 技术栈：**Pure Vanilla CSS + `--wb-*` 语义 Token**（不使用 Tailwind，无外部 CDN / Google Fonts 请求，100% 离线可用）。
- **AS-01–AS-10 红线**：零紫/靛/粉渐变与光球、零 `backdrop-filter: blur` 玻璃拟态、零装饰性 Emoji（`✨🤖🚀🔥💡🎉`）、零 `animate-pulse` 虚假脉冲点、零 Lorem ipsum、WCAG 2.1 AA（正文 ≥4.5:1，主阅读与主按钮 ≥7.0:1）。
- **三方案差异化**：每次 UI 迭代至少提供三套结构不同方案（`proposal-a` 立言书院 / `proposal-b` 科峰工坊 / `proposal-c` 樱园月湖），共享同一份领域数据夹具。

## 5. 开发与交付闭环（L3 Spec-First）
1. 先改 `docs/specs/` 或 `src/domain/schemas/`，再写实现与测试。
2. 提交前运行 **`pnpm gate`**（`typecheck && lint && kb:validate && test && build`），严禁削弱测试或 ESLint 规则。
3. 每个里程碑完成后同步更新 `PROGRESS.md`、`docs/memory/active-context.md` 与 `docs/memory/handover-log.md`，确认 `.agents/teamwork/` 与 `data/workspace/` 未入暂存区后再 commit & push。
4. 若某模块存在专属 `AGENTS.md`（如 `mcp/AGENTS.md`），先读就近文件。

## 6. 记忆与文档索引
- 进度与断点续跑：`PROGRESS.md`
- 总体架构：`PROJECT.md` · `docs/memory/architecture.md`
- 产品与 UI 蓝图：`docs/PRODUCT_DESIGN.md` · `docs/UI_DESIGN_SYSTEM.md`
- 非技术同学接力指南：`docs/CONTRIBUTING.md` · `docs/prompts/`
- 可复用资产目录：`docs/CATALOG.md`
- 关键决策：`docs/adr/`
