# 非技术同学贡献与 AI 接力指南（CONTRIBUTING）

欢迎湖南科技大学校辩论队的每一位同学！你不需要会写专业代码，只要按照下面的步骤和 **AI 编程助手**（如 Cursor、Antigravity、Claude Code、GitHub Copilot）配合，就可以安全地维护知识库、更新赛务或提出新功能。

## 一、第一次下载项目（必看）

> **注意**：本仓库使用 Git SHA-256 格式，请直接运行 `git clone`，不要自己新建空仓库 `git init`！

```bash
git clone https://github.com/attredre13/HNUST_debate_workbench.git
cd HNUST_debate_workbench
bash scripts/setup.sh
pnpm dev
```

浏览器打开 `http://127.0.0.1:4173` 就能看到方案对比页和三个可交互 Demo。

## 二、哪些数据可以传 GitHub，哪些绝对不能传？

- **可以放 `data/fixtures/` 并上传 GitHub**：脱敏的示例辩题、公开资料稿、教学用示例账目。
- **绝对不要上传公开 GitHub（只放 `data/workspace/`）**：真实队员手机号/学号、真实微信付款截图、队内未公开的核心立论稿、含隐私的报销凭证。

## 三、想新增或修改功能怎么办？（三步走）

1. **先用中文写清小需求**：在 `docs/specs/` 里复制 `TEMPLATE.md`，写清楚你想解决什么问题、谁会用、有什么不能违反的队规。
2. **复制标准提示词发给 AI**：直接打开 `docs/prompts/new-feature-relay.md` 复制粘贴给你的 AI 工具（仓库根目录的 `AGENTS.md` 会自动约束 AI 不乱改架构）。
3. **提交前跑一次“体检命令”**：
   ```bash
   pnpm gate
   ```
   只要这一行全绿通过，说明没有破坏类型、架构边界、知识库规则、单元测试或打包构建，就可以放心提交 PR！

## 四、每次做 UI 改动要注意什么？

按照队内约定，重大 UI 迭代至少出 **三套结构不同的方案**（立言书院 / 科峰工坊 / 樱园月湖），并保持同一份数据夹具，不要出现紫粉渐变或花哨动画。详情可参考 `docs/prompts/ui-three-schemes-iteration.md`。

## 五、交接给下一位同学或下次对话

每次完成一个里程碑，记得让 AI 更新：
- `PROGRESS.md`（打勾并记下 commit）
- `docs/memory/active-context.md`（写清下一步做什么）
- `docs/memory/handover-log.md`（追加一行记录）

这样下个同学一打开就能无缝接着干，不用重新解释背景！
