# ADR-0005：类 `ima` Dry-Run 安全门禁与双运行时 MCP 桥接

- **状态**：已采纳
- **决策**：`src/domain/` 与 `src/core/kb-engine/` 严禁引入 React/DOM，直接被 Web SPA、stdio MCP Server 与本地 CLI 复用；所有 AI 写操作默认 `dryRun: true`，必须人工 `确认写入`。
