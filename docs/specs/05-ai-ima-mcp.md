# Spec 05：类 `ima` AI 助手与本地 MCP Server
- **目标模块**：`src/modules/ai-copilot/`、`src/core/kb-engine/`、`mcp/`
- **规则**：
  1. 检索基于 `MiniSearch` + `Intl.Segmenter('zh-CN')` + unigram/bigram，回答必须附 `[1]` 可追溯信源。
  2. 所有写操作与批量分类工具默认 `dryRun: true`，必须经用户确认卡片点击 `确认写入` 或显式 `dryRun: false` 方可落盘。
  3. MCP stdio Server 暴露 6 个 Resources、7 个 Tools、4 个 Prompts，与 Web SPA 共用 `src/domain/` 与 `src/core/kb-engine/`。
- **验收**：`pnpm gate`
