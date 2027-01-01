# 架构总览（Architecture Memory）

## 六层单向无环结构（`eslint-plugin-boundaries` 机械强校验）

```text
L5 src/app/          Hash 路由、Scheme Hub、方案切换器、存储工具栏、⌘K 命令面板
       ↓
L4 src/proposals/    三套结构迥异外壳: proposal-a(立言书院) / proposal-b(科峰工坊) / proposal-c(樱园月湖)
       ↓
L3 src/modules/      五个孤立原子模块 (禁止同级互相 import):
                     knowledge-base | org-workbench | campus-tournament | treasury-cashier | ai-copilot
       ↓
L2 src/core/         双运行时核心: kb-engine (MiniSearch CJK + 分类器) | ai (BYOK) | storage | module-registry
       ↓
L1 src/domain/       Zod 4 Schema + TS 契约 + 纯业务不变量 (零 React/DOM)
       ↓
L0 src/shared/       --wb-* 基础 Token、离线 CJK 字体栈、HNUST T+人 SVG、EventBus、格式化工具
```

## 双运行时策略
- `src/domain/` 与 `src/core/kb-engine/`、`src/core/ai/heuristic-provider.ts` 无浏览器依赖，同时服务：
  1. Web SPA（`Vite` 静态构建，`base: './'`，兼容本地预览与 GitHub Pages）
  2. 本地 stdio MCP Server（`mcp/server.ts`，`@modelcontextprotocol/sdk`）
  3. 本地 CLI（`mcp/cli.ts`，`pnpm kb`）

## 样式技术栈决策
- 采用 **Pure Vanilla CSS + `--wb-*` 语义 Design Token**（不使用 Tailwind），确保极轻量化、零额外构建复杂度、100% 离线可用，并精准控制三套方案在圆角、阴影、字体、布局网格上的反 AI 味差异化。

## Git 存储约定
- 远端与本地均使用 **Git SHA-256** 对象格式（`extensions.objectformat = sha256`）。
- 克隆仓库必须使用 `git clone`，禁止手工 SHA-1 `git init`。
