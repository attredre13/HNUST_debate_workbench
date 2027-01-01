# 当前上下文（Active Context）

- **最后更新**：2027-01-01T08:58:00Z
- **执行模式**：单流检查点模式（Quota-Safe Checkpoint Mode，已关闭多智能体高消耗并行 fan-out）
- **当前阶段**：`M0` 完成收尾中 → 立即进入 `M1`（环境脚手架、产品与 UI 文档、L3 规范、L0 共享底座）
- **上一个已提交检查点**：待 M0 首次提交写入（`origin main` 此前为空仓库）
- **定时续跑状态**：服务端 `create_trigger` 返回 `failed_precondition`（缺少 OAuth offline grant，客户端无法修复）。已在 `PROGRESS.md` 记录目标 +2h 续跑时间（`2027-01-01T10:57:44Z` / 北京时间 `18:57:44`）与一键续跑口令。
- **关键约束**：
  - 使用 Pure Vanilla CSS + `--wb-*` 语义 Token（无 Tailwind、无 CDN）。
  - `.agents/teamwork/` 与 `data/workspace/` 严格保持 `.gitignore`，严禁提交。
  - `.agents/teamwork/survey_*/handoff.md` 仅作只读调研资料复用，不重复联网搜索。
  - 每完成一个里程碑立即更新 `PROGRESS.md`、`docs/memory/active-context.md`、`docs/memory/handover-log.md` 并 `git commit && git push origin main`。
- **下一步动作**：完成 M0 提交推送后，读取 `survey_explorer_1/handoff.md` 确认依赖版本，开始搭建 M1（`package.json`、ESLint 六层边界、产品/UI 文档、L0 `src/shared/`）。
