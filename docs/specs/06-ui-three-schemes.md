# Spec 06：三套差异化 HNUST UI 方案与对比总览页
- **目标模块**：`src/proposals/proposal-{a,b,c}/`、`src/app/`
- **规则**：
  1. 路由 `#/`（方案对比总览）、`#/schemes/{a,b,c}/{knowledge,org,tournaments,treasury}`，根节点标注 `data-scheme` 与 `data-active-module`。
  2. 切换方案保留当前模块与用户已修改状态。
  3. 三套方案必须结构迥异且满足 `AS-01–AS-10` 与 `CR-01–CR-06`（零紫粉渐变、零玻璃拟态、零 Emoji、零外部 CDN、WCAG ≥4.5:1 / 主文 ≥7:1）。
- **验收**：`pnpm gate && pnpm test:e2e`
