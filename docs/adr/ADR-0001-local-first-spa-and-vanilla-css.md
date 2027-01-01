# ADR-0001：纯本地静态 SPA 与 Pure Vanilla CSS 决策

- **状态**：已采纳（2027-01-01）
- **背景**：当前无托管服务器，要求纯本地运行、依托 GitHub 共享，且未来维护者可能非技术背景。
- **决策**：采用 `Vite + React 19 + TypeScript 5.9 + Pure Vanilla CSS (--wb-* 语义 Token)`；不使用 Tailwind、不引入外部 CDN。
- **后果**：100% 离线可用，打包体积轻量，三套 UI 方案在圆角/阴影/字体/布局网格上实现精确隔离与零样式污染。
