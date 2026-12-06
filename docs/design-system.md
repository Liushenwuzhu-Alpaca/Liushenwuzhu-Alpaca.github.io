# 视觉系统、彩蛋与功能边界

本文档记录博客当前的 **Astrolabe（星盘纸墨）** 视觉架构、配色联动点、彩蛋机制以及明确的功能边界。色板具体色值以 [`src/styles/global.css`](../src/styles/global.css) 和 [`src/config.ts`](../src/config.ts) 为单一事实源。

## 视觉架构与设计令牌

- **核心基调**：纸墨阅读器 + 星盘/咏唱几何装饰（`Astrolabe.astro`、`ChantIcon.astro`）。正文保持约 660px（~37 汉字）最佳阅读栏宽，卡片采用无渐变纸面层次、统一圆角 `--radius: 4px` 与暖调阴影 `--shadow-1` / `--shadow-2`。
- **字体分工**（定义于 [`src/styles/global.css`](../src/styles/global.css)）：
  - `--serif`：`Noto Serif SC Variable`（中文正文与标题）
  - `--latin`：`Cormorant Garamond`（西文衬线与编号/装饰数字）
  - `--mono`：自托管 `Maple Mono NF CN`（代码、标签、元信息、印章）
  - `Hymmnos`：自托管 `public/fonts/Hymmnos.woff2`，专用于塔语彩蛋装饰（仅覆盖 ASCII 拉丁字形），保持与正文/标题字体栈隔离。
- **颜色系统**：
  - 全站颜色经由 CSS 变量控制，含全局固定语义色 `--seal`（印泥色，亮/暗双值）与提示块语义色 `--note` / `--tip` / `--important` / `--warning` / `--caution`（与 `uno.config.ts` 同步）。
  - 五套星盘色板：4 套常驻色板（`brass` 铜 [默认] / `silver` 银 / `verdigris` 青 / `ink` 墨）+ 1 套 Konami 隐藏色板（`violet` 檀），每套均完整定义亮暗两版 `--paper`、`--paper-card`、`--ink`、`--ink-soft`、`--ink-faint`、`--line`、`--hairline`、`--accent`、`--glyph`、`--code-bg`。
- **动效原则**：过渡克制且统一响应 `prefers-reduced-motion`（在减弱动态效果偏好下静默或取消位移动画）。

## 修改或新增色板的联动地图

改动配色逻辑或增删色板时，检查以下所有位置，确保无遗漏：

1. [`src/config.ts`](../src/config.ts)：注册 `themePalettes` 或 `secretPalettes`（含 `<meta name="theme-color">` 用的 `light`/`dark` 与菜单色块 `swatch`）。
2. [`src/styles/global.css`](../src/styles/global.css)：定义 `:root[data-palette="<id>"]` 与 `html.dark[data-palette="<id>"]` 亮暗两套令牌。
3. [`src/layouts/Head.astro`](../src/layouts/Head.astro) 与 [`src/components/Button.astro`](../src/components/Button.astro)：首屏防闪烁恢复脚本与切换循环逻辑（隐藏色板需通过 Konami 解锁标记校验后才允许生效）。
4. [`src/styles/markdown.css`](../src/styles/markdown.css) 与 [`src/plugins/shiki-astrolabe.mjs`](../src/plugins/shiki-astrolabe.mjs)：Shiki 代码高亮全部输出 `var(--sh-*)`，在 `markdown.css` 中映射到全局令牌，通常自动跟随色板；调整高亮对比度时改 `markdown.css`。
5. `public/giscus/theme-light.css` 与 `public/giscus/theme-dark.css`：Giscus 评论区 iframe 无法继承页面 CSS 变量，若调整默认纸/墨基础色调需同步更新这两份样式表。

## 彩蛋与个人印记地图

| 彩蛋 / 印记 | 实现位置 | 规则与修改方式 |
|---|---|---|
| Konami 隐藏色板「檀」 | [`src/components/Button.astro`](../src/components/Button.astro)、[`src/layouts/Head.astro`](../src/layouts/Head.astro) | 任意页面输入 `↑↑↓↓←→←→BA` 永久解锁 `violet`（「檀」），并入色板切换序列 |
| 隐藏色板专属塔语 | [`src/components/Footer.astro`](../src/components/Footer.astro) | `data-palette="violet"` 激活时，页脚箴言后以印泥色浮现 `cEzE dand.`（「成为门扉」） |
| 页脚季节塔语池 | [`src/data/hymmnos.ts`](../src/data/hymmnos.ts)、[`src/components/Footer.astro`](../src/components/Footer.astro) | 按日期取模轮换（同日全站一致），结合四季池（春 3-5 / 夏 6-8 / 秋 9-11 / 冬 12-2 月）与常青池；`hm` 仅限 ASCII，`zh` 仅写入 `aria-label` 不直接显示 |
| 子页塔语与几何图标 | [`src/components/PageHead.astro`](../src/components/PageHead.astro)、[`src/components/HymmnosChant.astro`](../src/components/HymmnosChant.astro)、[`src/components/ChantIcon.astro`](../src/components/ChantIcon.astro) | 各子页通过 `<PageHead hm="..." zh="..." icon="..." />` 统一渲染；首页卷首题记通过 `<HymmnosChant variant="epigraph" />` 独立呈现 |
| 404 塔语结界 | [`src/pages/404.astro`](../src/pages/404.astro) | 展示塔语 `Rrha ki ra tie yor ini en nha`（「到这里来」）配「迷」字印章 |
| 朱砂印章 | [`src/components/Seal.astro`](../src/components/Seal.astro) | 页脚默认「向」字印章，404 页传入 `char="迷"`，统一使用 `--seal` 变量 |
| 书写统计与随便看看 | [`src/utils/stats.ts`](../src/utils/stats.ts)、[`src/components/RandomPost.astro`](../src/components/RandomPost.astro) | 构建时统计全站字数与建站天数；「随便看看」从 `atom.xml` 随机跳转文章 |

## 功能边界与待办

### 刻意不做（设计护栏）

- **保持阅读纯净**：不加入阅读量计数挂件、音乐播放器、看板娘、鼠标特效、弹窗订阅。
- **保持 660px 栏宽**：当前宽度对应每行约 37 汉字，维持最佳中文阅读行长，不盲目加宽。
- **不做 PWA 离线缓存**：静态博客收益有限而缓存失效排查成本高。
- **不开启多语言内容**：框架底层保留 `moreLocales` 能力，但单人博客维持纯简体中文以控制维护成本。
- **字号线暂不重构**：整体调整标题字阶涉及全站排版回归，未立项前保持现有层级。

### 剩余待办

- [ ] **Newsletter 订阅**：待选定 Buttondown 或竹白拿到订阅地址后基于现有 RSS 接线。
- [ ] **留名墙（Guestbook）**：基于已启用的 Giscus 增设无主题留言页。
