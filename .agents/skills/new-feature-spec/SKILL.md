---
name: new-feature-spec
description: 按 HNUST 辩论工作台 L3 Spec-First 流程新增或修改功能
---
1. 先读 `AGENTS.md`、`docs/CATALOG.md` 与对应 `docs/specs/*.md`。
2. 在 `docs/specs/` 明确 Given/When/Then 规则，必要时先改 `src/domain/schemas/`。
3. 实现代码（严守 `eslint-plugin-boundaries` 六层边界），补充 `tests/unit/` 测试。
4. 执行 `pnpm gate` 全绿后更新 `PROGRESS.md` 与 `docs/memory/`。
