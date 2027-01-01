# HNUST Debate Workbench · 湖南科技大学校辩论队内部工作台

> **授权声明**：本工作台仅授权 **湖南科技大学（HNUST）校辩论队** 内部使用。仓库代码与 `data/fixtures/` 脱敏虚拟演示数据公开托管；真实队员隐私、报销票据与未公开辩论稿严格隔离于 `.gitignore` 忽略的 `data/workspace/` 或队内私有仓库。

> **重要提醒（Git SHA-256）**：本仓库使用 Git SHA-256 对象格式（`extensions.objectformat = sha256`）。请务必使用 `git clone` 获取仓库，**切勿**手工执行 SHA-1 `git init`。

## 核心亮点

1. **纯本地 · 零服务器 · GitHub 共享**：纯静态 Vite + React 19 + TypeScript 5.9 + **Pure Vanilla CSS（`--wb-*` 语义 Token，无 Tailwind / 无外部 CDN / 100% 离线）**，支持夹具演示、本地目录挂载（File System Access API）、便携 JSON 导入/导出与 GitHub PR 同步配置。
2. **四大业务域 + 《3.15例会》全量落地**：
   - **知识库**：正交双轴（按辩题四分类 + 按年份→校赛/外赛→比赛名）；论文 `materials/papers/pdf/` 与 `materials/papers/caj/` 严格分离；资料稿；四层辩论稿（`推论稿` / `结辩价值稿` 允许缺省）；辩题积累与查重。
   - **第 22 届组织架构与管理**：1 队长 + x 副队 + x 组长（支持重合且去重统计）、四大真实职能组（赛事/常务/财宣/运营）、双身份（辩手+部门）、四维绩效打分、`OKP` 积分（领队核验）、队伍定调（家 vs 运行机构）。
   - **校赛管理**：`维新杯`（每场 ≥1 位学长姐在现场校验）、`队内赛`（名称待定 + **北大三人赛制·A组** 9 环节计时器 + 梗墙）、`南北赛决赛+维新杯开幕式`（5 阶段流程 + 2–3 名礼仪）、外赛初筛漏斗（联赛/主题赛/整活赛）。
   - **经费出纳管理**：依湖南科技大学社团财务规范设计——**账钱分离**（`accountantId !== cashierId`）、三级审批（`<¥50` / `¥50–¥100` / `>¥100 预算+指导老师`）、大额借条多退少补 vs 小额实报实冲、双签票据与重复发票拦截、月度账实平衡（差额 `¥0.00`）、押金与固定资产交接。
3. **三套反 AI 味 HNUST UI 方案（共享同一套数据与功能）**：
   - **方案 A《立言书院 / Liyan Press》**：瑞士网格 + Tufte 旁注，顶栏双线报头 + 文庙脊纹，典籍科大蓝 `#154586` + 印泥朱砂 `#A62626`，零阴影锐利出版感。
   - **方案 B《科峰工坊 / PeakCraft》**：Braun 功能主义 + Linear 主从分栏，左侧 `216px` 固定导航轨 + `44px` 工具条 + `⌘K`/`⌘J` 抽屉，精密工科蓝 `#124B8C` + 仪表琥珀 `#AD4310`。
   - **方案 C《樱园月湖 / Sakura & Moonlake》**：原研哉留白 + 几乎日手账 + Are.na 卡片墙，装订夹标签页 + HNUST 四季校历带 + 右下角可折叠 `月湖伴读` AI 抽屉，月湖黛青 `#1C4E5E` + 晚樱绛梅 `#943D4D`。
4. **类 `ima` AI 协作 + MCP Server / CLI**：
   - 内置 CJK `MiniSearch` 溯源问答与 **Dry-Run 写操作确认卡**（`确认写入` 后才生效）。
   - 双运行时核心 `src/domain/` 与 `src/core/kb-engine/` 直接驱动本地 stdio MCP Server（`pnpm mcp:start`）与 CLI（`pnpm kb`）。

## 快速启动

```bash
git clone https://github.com/attredre13/HNUST_debate_workbench.git
cd HNUST_debate_workbench
bash scripts/setup.sh
pnpm dev
```

打开本地预览地址 `http://127.0.0.1:4173/`，即可进入 **方案对比总览页（`#/`）**，一键体验三套方案：
- `#/schemes/a`（立言书院）
- `#/schemes/b`（科峰工坊）
- `#/schemes/c`（樱园月湖）

## 工程校验门禁（L3）

```bash
pnpm gate       # 一键运行 typecheck + lint(含六层架构边界) + kb:validate + test + build
pnpm test:e2e   # 运行端到端检查（含离线零CDN、反AI味、对比度、CLI/MCP校验）
```

## 文档导航

- 进度与断点续跑：[`PROGRESS.md`](./PROGRESS.md)
- 产品设计 PRD：[`docs/PRODUCT_DESIGN.md`](./docs/PRODUCT_DESIGN.md)
- UI 设计系统与三方案蓝图：[`docs/UI_DESIGN_SYSTEM.md`](./docs/UI_DESIGN_SYSTEM.md)
- 非技术同学接力指南：[`docs/CONTRIBUTING.md`](./docs/CONTRIBUTING.md)
- 可复用资产目录：[`docs/CATALOG.md`](./docs/CATALOG.md)
- AI Agent 宪法：[`AGENTS.md`](./AGENTS.md)
- 关键架构决策：[`docs/adr/`](./docs/adr/)
