# 可复用资产目录（CATALOG）

新增代码前先查本表，避免重复造轮子（DRY）。

| 层级 | 路径 | 职责 / 导出 |
|---|---|---|
| L0 | `src/shared/tokens.css` | 统一 `--wb-*` 语义 Design Token、离线 CJK 字体栈、基础原子类（`.wb-btn`, `.wb-card`, `.wb-badge`, `.wb-table`） |
| L0 | `src/shared/hnust-motifs.tsx` | `HnustPeakMark`（`T+人` SVG）、`TempleRidgeDivider`（文庙脊纹）、`MottoSeal`（`唯实惟新` 印泥徽记） |
| L0 | `src/shared/event-bus.ts` | `eventBus`（类型安全跨模块事件：`citation:open`, `dataset:mutated`, `toast:show`, `command-palette:open`, `ai-drawer:toggle`） |
| L0 | `src/shared/formatters.ts` | `formatCny`, `estimateSpeechMinutes`, `computeTextSimilarity`, `formatShortDate` |
| L1 | `src/domain/` | (M2) Zod 4 Schema、TS 契约与纯业务不变量 |
| L2 | `src/core/` | (M2) CJK `MiniSearch` 检索引擎、四类辩题分类器、BYOK `IAIProvider`、`IStorageAdapter`、`ModuleRegistry` |
| L3 | `src/modules/` | (M3) `knowledge-base`, `org-workbench`, `campus-tournament`, `treasury-cashier`, `ai-copilot` |
| L4 | `src/proposals/` | (M4) `proposal-a`（立言书院）, `proposal-b`（科峰工坊）, `proposal-c`（樱园月湖） |
| L5 | `src/app/` | (M4) Hash 路由、对比总览页、方案切换器、存储工具栏、`⌘K` 命令面板 |
| MCP | `mcp/` | (M5) stdio MCP Server 与本地 CLI (`pnpm kb`) |
