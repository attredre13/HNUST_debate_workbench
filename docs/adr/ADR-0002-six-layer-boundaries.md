# ADR-0002：六层单向无环架构与同级模块隔离

- **状态**：已采纳
- **背景**：避免后续多人/AI 接力开发演变为高耦合“屎山”。
- **决策**：使用 `eslint-plugin-boundaries` 机械强校验 `app(L5) → proposals(L4) → modules/*(L3) → core(L2) → domain(L1) → shared(L0)`，严禁同级模块互相 import；跨模块仅通过 `domain` 契约与 `shared/event-bus.ts` 通信。
