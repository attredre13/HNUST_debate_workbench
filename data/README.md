# 数据目录说明（公开夹具 vs 私有数据隔离）

> 本仓库使用 **Git SHA-256** 对象格式（`extensions.objectformat = sha256`）。拉取代码请始终使用 `git clone`，切勿自行重新 `git init`。

## 目录分层

- `data/fixtures/`：**公开脱敏虚拟演示夹具**（可提交 GitHub）。包含 2024–2026 湖南科技大学虚拟辩题、资料稿、辩论稿、组织架构、赛务流程与月度平衡账目样例，**严禁出现真实学号、手机号、真实票据或未公开校队核心稿件**。
- `data/workspace/`：**本地私有真实数据目录**（已在 `.gitignore` 中忽略）。真实队内名单、报销凭证、核心备赛稿请放于此目录，或托管于队内私有 Git 仓库。

## 论文格式严格分离规范

```text
data/fixtures/kb/materials/papers/
├── pdf/    # 仅允许 .pdf 及其 metadata .json
└── caj/    # 仅允许 .caj 及其 metadata .json（标注浏览器受限与 caj2pdf 转换状态）
```

`pnpm kb:validate` 会自动拦截混放扩展名的文件。
