# 提示词包：新增/修改功能接力（复制发给 AI）

```text
请先阅读根目录 AGENTS.md、PROGRESS.md、docs/memory/active-context.md 和 docs/CATALOG.md。
本次任务：<用大白话描述你想新增或修改的功能>
要求：
1. 先按 L3 Spec-First 在 docs/specs/ 更新或新建 1 页规格书（含 Given/When/Then 规则）。
2. 严禁破坏六层架构边界（同级 src/modules/* 不得互相 import，src/domain 不得引入 React/DOM）。
3. 数据必须脱敏放入 data/fixtures/，真实隐私不得入库。
4. 完成后运行 pnpm gate 并全部通过，同时更新 PROGRESS.md 与 docs/memory/。
```
