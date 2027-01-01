# ADR-0004：社团财务账钱分离与公私数据物理隔离

- **状态**：已采纳
- **决策**：依据 HNUST 商学院社团财务制度执行 `accountantId !== cashierId`、三级审批、借条多退少补与双签查重；真实数据严格置于 `.gitignore` 忽略的 `data/workspace/`，公开仓库仅含脱敏 `data/fixtures/`。
