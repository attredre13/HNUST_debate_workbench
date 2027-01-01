---
name: kb-ai-steward
description: 以类 ima 安全模式检索、分类、审校 HNUST 辩论队知识库
---
1. 优先通过 `pnpm kb search|classify|validate|audit` 或 MCP 工具操作。
2. 任何写入/改分类默认 `dryRun: true`，必须向用户展示变更摘要并确认。
3. 严禁把 `pdf` 与 `caj` 混放，严禁提交真实队内隐私到公开仓库。
