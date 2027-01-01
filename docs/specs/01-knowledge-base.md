# Spec 01：知识库模块（双轴正交 · PDF/CAJ 分离）
- **目标模块**：`src/modules/knowledge-base/`
- **规则**：
  1. Given 任意资料/辩论稿/辩题，When 在「按辩题分类（事实/政策/脑洞/价值）」与「按比赛分类（年→校赛/外赛→比赛名）」间切换，Then 展示同一源数据，零复制。
  2. Given 论文上传或登记，When 扩展名 `.pdf` 试图放入 `caj/` 或 `.caj` 放入 `pdf/`，Then 校验器拒绝。
  3. Given 辩论稿包，When 缺失 `推论稿` 或 `结辩价值稿`，Then 仍为合法稿件并标明「可缺省」。
  4. Given 新增辩题，When 与既有辩题 bigram Jaccard 相似度 `≥0.85`，Then 显示疑似重复警告。
- **验收**：`pnpm gate`
