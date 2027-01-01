# UI 设计系统与三方案蓝图（Anti-AI-Slop + HNUST 视觉识别）

## 1. 设计哲学与参考源

- **反对「AI 塑料感（AI Slop）」**：放弃紫/靛/粉渐变光球、玻璃拟态、无意义 Bento 图标堆砌、虚假呼吸灯与空洞大标语 Hero，回归真正服务长时间阅读、表格核账与赛务编排的实用美学。
- **方案 A 哲学源**：Swiss International Typographic Grid + Edward Tufte 学术旁注。
- **方案 B 哲学源**：Dieter Rams / Braun 功能主义工业仪表 + Linear 主从高密度工作台。
- **方案 C 哲学源**：原研哉（Kenya Hara）纸本留白 + Hobonichi 几乎日手账索引 + Are.na 策展档案墙。

## 2. HNUST 湖南科技大学文化与视觉元素

- **「T + 人」科技之峰叠影标识**：内联 24×24 锐利单色几何 SVG（`HnustPeakMark`），取意 “Technology” 之 `T` 与汉字 `人` 构成山峰叠影。
- **校训「唯实惟新，至诚致志」**：方案 A 报头印泥徽记（`MottoSeal`）与页脚书坊题跋。
- **校准「科大蓝」**：三套方案统一以科大蓝系为视觉锚点（`#154586` / `#124B8C` / `#1C4E5E`），集中定义在 `--wb-brand-primary`（若后续取得校方官方 VI PDF 精确色值，仅需替换该单一 Token）。
- **文庙山花脊纹**：方案 A 专属 `1px` 极细几何分割线（`TempleRidgeDivider`）。
- **樱花园与月湖四季**：方案 C 专属植物语义色（月湖深黛青、晚樱绛梅、涵虚青翠、丹桂琥珀）及校历带（`孟春樱园·维新杯 / 仲夏清荷 / 金秋丹桂 / 严冬腊梅`）。
- **真实校园场景语汇**：第三教学楼 101、南北校区、樱花杯、维新杯、四大真实职能组。

## 3. 反 AI 味硬红线（AS-01 – AS-10 & CR-01 – CR-06）

- **AS-01**：零紫/靛/粉渐变与光球，UI 外壳与卡片零 `linear-gradient` / `radial-gradient`。
- **AS-02**：零 `backdrop-filter: blur` 玻璃拟态。
- **AS-03**：导航、标题、按钮零装饰性 Emoji（`✨🤖🚀🔥💡🎉`）。
- **AS-04**：`1440×900` 首屏即见可操作真实业务数据，不做空旷 SaaS Hero。
- **AS-05**：克制圆角（A: `0–2px` 零阴影；B: `4–6px`；C: `8–12px`），零 `9999px` 胶囊按钮。
- **AS-06**：零虚假 `animate-pulse`/`animate-ping` 圆点；所有 KPI 由数据集实时聚合。
- **AS-07**：三套方案结构必须可量化区分（顶栏出版无侧栏 vs 左侧固定工程轨+主从分栏 vs 装订夹页签+策展卡片墙）。
- **AS-08**：100% 真实感 HNUST 脱敏数据，零 Lorem ipsum / John Doe。
- **AS-09**：WCAG 2.1 AA 对比度全覆盖（所有文本 ≥4.5:1，主阅读与主按钮 ≥7.0:1）。
- **AS-10**：100% 离线零外部 CDN/Google Fonts 请求。
- **CR-01–CR-06**：内联 SVG 标识、去特效后结构依旧清晰、等宽对齐数字 `tabular-nums`、禁用中文伪斜体、明显 `:focus-visible`、空状态提供一键重置。

## 4. 三套方案色彩与 WCAG 对比度基线

### 方案 A · 立言书院（Liyan Press · `data-scheme="a"`）
| Token | 色值 | 对比度与用途 |
|---|---|---|
| `--wb-bg-canvas` | `#FAF8F4` | 宣纸米白底 |
| `--wb-bg-surface` | `#FFFFFF` | 正文纸面 |
| `--wb-bg-subtle` | `#F1EDE4` | 表头与索引底 |
| `--wb-ink-primary` | `#1A1D21` | `15.95:1` [AAA] 正文与标题 |
| `--wb-ink-secondary` | `#4B525C` | `7.44:1` [AAA] 副标题与旁注 |
| `--wb-ink-muted` | `#5D646E` | `5.63:1` [AA] 索引号与落款 |
| `--wb-brand-primary` | `#154586` | `8.89:1` / 白字 `9.43:1` [AAA] 典籍科大蓝 |
| `--wb-accent` | `#A62626` | `6.76:1` [AA/AAA] 文庙朱砂印泥红 |

- **布局结构**：无左侧栏！顶部双线学术报头 + 脊纹 SVG → 水平文字页签 → 3 栏瑞士网格（主内容 + 右侧 Tufte「立言参赞」常驻旁注 AI 栏），衬线正文，`0–2px` 锐角，`box-shadow: none`。

### 方案 B · 科峰工坊（PeakCraft · `data-scheme="b"`）
| Token | 色值 | 对比度与用途 |
|---|---|---|
| `--wb-bg-canvas` | `#F4F6F9` | 冷灰工程托盘底 |
| `--wb-bg-surface` | `#FFFFFF` | 精密白面板 |
| `--wb-bg-chrome` | `#EBEEF3` | 左侧 `216px` 铝灰导航轨 |
| `--wb-ink-primary` | `#111827` | `16.39:1` [AAA] 主文本与数字 |
| `--wb-ink-secondary` | `#434E5E` | `7.79:1` [AAA] 字段标签 |
| `--wb-ink-muted` | `#5E6B7D` | `5.01:1` [AA] 快捷键与面包屑 |
| `--wb-brand-primary` | `#124B8C` | `8.05:1` / 白字 `8.71:1` [AAA] 精密工科蓝 |
| `--wb-accent` | `#AD4310` | `5.85:1` [AA] Braun 仪表琥珀锈红 |

- **布局结构**：左侧固定 `216px` 导航轨 + 顶部 `44px` 密集动作条（含 `⌘K` 与 `AI ⌘J`）+ 紧凑无衬线/等宽数字主从工作区 + 右侧滑出式 `⌘J` AI 命令抽屉，`4–6px` 倒角。

### 方案 C · 樱园月湖（Sakura & Moonlake · `data-scheme="c"`）
| Token | 色值 | 对比度与用途 |
|---|---|---|
| `--wb-bg-canvas` | `#FBF8F3` | 温润棉纸底 |
| `--wb-bg-surface` | `#FFFFFF` | 手账阅读页 |
| `--wb-bg-subtle` | `#F3ECE4` | 浅暖书签底 |
| `--wb-ink-primary` | `#1F2427` | `15.20:1` [AAA] 炭墨正文 |
| `--wb-ink-secondary` | `#4A4F55` | `7.85:1` [AAA] 辅助文字 |
| `--wb-ink-muted` | `#5F5A54` | `6.10:1` [AA] 日期与批注 |
| `--wb-brand-primary` | `#1C4E5E` | `8.78:1` / 白字 `9.32:1` [AAA] 月湖深黛青 |
| `--wb-accent` | `#943D4D` | `6.24:1` [AA] 晚樱绛梅 |

- **布局结构**：物理装订夹顶缘页签（与正文页衔接）+ HNUST 四季校历带 + 宽幅留白策展视图（含左侧 `4px` 彩签条带）+ 右下角克制可折叠「月湖伴读」AI 卡片，`10–12px` 棉纸圆角。
