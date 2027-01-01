---
name: relay-handoff
description: 在里程碑收尾或配额中断前写入进度与上下文交接检查点
---
1. 运行 `pnpm gate` 与 `git status --short`（确保无 `.agents/teamwork/` 与 `data/workspace/`）。
2. 更新 `PROGRESS.md`、`docs/memory/active-context.md` 与 `docs/memory/handover-log.md`。
3. `git commit && git push origin main`，记录检查点哈希。
