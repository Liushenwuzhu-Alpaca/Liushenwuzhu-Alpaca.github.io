# Astral Sanctuary 昼夜星盘

首页只展示精选、最近、造物、友邻四个板块。节气、建站天数、作者信息、文章和项目来自原站数据，不为凑齐卡片编写描述。此刻保留独立入口。正文在宽屏上保持 660px，弦线目录占独立右栏，不挤压正文。

## 昼夜主题与材质

- [`global.css`](../src/styles/global.css) 的 `:root` 是冰川白昼，`html.dark` 是黑曜夜色。文字用 `--ink`、`--ink-soft`、`--ink-faint`，结构线和铭文用 `--line`、`--glyph`，焦点用 `--optic`，印章用 `--seal`。提示块保留独立语义色。UnoCSS 通过 [`uno.config.ts`](../uno.config.ts) 引用这些变量。
- 卡片使用 `--paper-card`、`--hairline` 和 `--specular`，首页精选与造物右下角切去 14px。列表用发丝线区分，按钮用方框或文字，不做胶囊。23.5° 光柱与微星由 [`CelestialBackdrop.astro`](../src/components/CelestialBackdrop.astro) 绘制，跨页保留。减弱动效时保持静态。
- [`Head.astro`](../src/layouts/Head.astro) 在首屏和换页前同步主题。保存的 `theme` 优先于站点模式，`auto` 跟随系统。顶栏按钮与图鉴共用 [`Button.astro`](../src/components/Button.astro)，切换后派发 `theme-changed`，同步背景、评论和 Mermaid。调整底色时同步 [`config.ts`](../src/config.ts) 的 `themeColors`，供浏览器主题色使用。
- [`shiki-astrolabe.mjs`](../src/plugins/shiki-astrolabe.mjs) 输出 `var(--sh-*)`，高亮色在 [`markdown.css`](../src/styles/markdown.css) 映射。注释、关键词、字符串在两种代码底色上都要达到 4.5:1 对比度。
- Giscus 在独立 iframe 内，改色还要同步 [`theme-light.css`](../public/giscus/theme-light.css) 和 [`theme-dark.css`](../public/giscus/theme-dark.css)。[分享图](../src/pages/og/%5B...image%5D.ts) 固定用白昼配色，背景为 `src/assets/og/og-bg.png`，非文章页共用 `/og/_site.png`。

## 字体和文字

- 正文和标题用 `--serif`，西文装饰用 `--latin`，导航、说明用 `--sans`。`--mono` 使用 Maple Mono 拉丁与常用符号子集，中文注释回退系统字体。`public/fonts/` 仅保留两份子集和 `Hymmnos.woff2`，Noto Sans SC 的 OTF 仅用于构建分享图。
- 塔语仅用于 ASCII 铭文，独立于标题和正文，字号至少 `1.04rem`。中文译文只写入 `aria-label`，不放进可见文字或悬停提示。子页通过 [`PageHead.astro`](../src/components/PageHead.astro) 和 [`HymmnosChant.astro`](../src/components/HymmnosChant.astro) 渲染，文章咏唱名也用于生成 [`ChantIcon.astro`](../src/components/ChantIcon.astro)。
- [`Footer.astro`](../src/components/Footer.astro) 从[四季与常青池](../src/data/hymmnos.ts) 按本地日期轮换，同一天各页一致。页脚保留铭文、链接、版权三行和「向」印。404 页用「迷」印，统一由 [`Seal.astro`](../src/components/Seal.astro) 绘制。

## 组合 A 素材与交互

遮罩和图鉴在 `public/images/observatory/`。角色只在以下三个位置出现，不增加说明栏、切换栏或浮动挂件。

| 位置 | 素材与操作 |
| --- | --- |
| [首页星盘](../src/components/Astrolabe.astro) | 默认显示 `icons/HymmnosM.astro` 的 M-C 矢量星轨。点击圆心或按回车、空格切换朝右的 `lens-g2-mask.webp`。照准规从 23.5° 偏转至文章方位，不穿过圆心。 |
| [文章结尾](../src/pages/%5B...lang%5D/posts/%5Bslug%5D.astro) | 正文与系列之间放 `endpiece-h3-mask.webp`，纯图形，无下方文字。 |
| [352° 图鉴](../src/components/ObservatoryModal.astro) | 外环 352° 小星或文末尾饰发送 `open-observatory-modal`。`plate-night.webp` 与 `plate-day.webp` 裁入圆框，点击选图同步主题。Esc 或遮罩关闭。 |

标签页使用 [`favicon.svg`](../public/icons/favicon.svg)，搜索空态使用同款 V2-06 的无底色版本 [`ApertureMark.astro`](../src/components/icons/ApertureMark.astro)。搜索弹窗与 `/search/` 共用 Pagefind 资源，需在 `pnpm build` 后用 `pnpm preview` 验证，开发模式没有索引。

## 功能边界与待办

- 保持阅读纯净，不加阅读量挂件、音乐播放器、悬浮看板娘、语音气泡、鼠标特效或弹窗订阅。不做 PWA 离线缓存，不开启多语言内容维护。
- 待办：选定订阅服务后基于 RSS 接入 Newsletter；用 Giscus 增设独立留名墙。
