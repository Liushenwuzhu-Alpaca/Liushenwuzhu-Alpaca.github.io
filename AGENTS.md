# AGENTS.md

Liushenwuzhu-Alpaca 的 Astro 6 静态个人博客（基于 `astro-theme-retypeset` 定制 Astral Sanctuary 昼夜星盘，部署于 `https://liushenwuzhu-alpaca.github.io`）。

## 按需参考（Context Pointers）

- **内容写作、数据维护、部署运维**（写文章/配图、发此刻、改友链/项目/书单/装备/相册、调整评论或统计、Docker/Pages 部署）-> 读 [`docs/content-guide.md`](docs/content-guide.md)
- **昼夜主题、组合 A 素材、352° 图鉴、字体、动效、塔语、功能边界与待办** -> 读 [`docs/design-system.md`](docs/design-system.md)
- **源码即事实源**：可用脚本看 `package.json`，集合 frontmatter schema 看 `src/content.config.ts`，站点配置看 `src/config.ts`，样式令牌看 `src/styles/global.css`。

## 仓库约定与踩坑

- **只改跟踪目录**：`improve/` 与 `.agents/` 均在 `.gitignore` 中，属于本地实验/技能目录，正式改动限定在仓库跟踪文件内。
- **构建链与 LQIP 缓存**：`pnpm build` 依次执行 `astro check`、`astro build`、`pnpm apply-lqip` 与 `pagefind --site dist`。新增或替换文章图片后，`apply-lqip` 会更新 `src/assets/lqip-map.json`，需随文章一并提交。
- **路由斜杠**：`astro.config.ts` 固定 `trailingSlash: 'always'`，所有站内链接以 `/` 结尾。
- **完整 Git 历史**：文章修订次数由 `src/utils/postmeta.ts` 执行 `git log --follow` 统计，CI 与构建环境保持完整历史（`fetch-depth: 0`）。
- **昼夜联动**：组件引用 `src/styles/global.css` 的语义变量。顶栏和 352° 图鉴共用 `src/components/Button.astro` 的主题切换，勿在单个组件维护第二份主题状态。改色时按设计文档核对首屏、代码、评论和 OG。
- **字体分工**：正文与标题使用 `--serif` / `--latin`，代码与标签使用 `--mono`；`Hymmnos` 专用于 ASCII 装饰，中文译文仅放在 `aria-label`。OG 构建字体留在 `src/assets/og/fonts/`，不得放回 `public/`。
- **语言与格式**：站点 UI 文案使用简体中文；新增或大幅修改文章后可运行 `pnpm format-posts` 统一中英文间距。仓库配置了 `simple-git-hooks` + `lint-staged`，提交前会对暂存的 `.js/.mjs/.ts/.astro` 运行 `eslint --fix`。
- **设计护栏**：保持 660px 阅读栏宽；组合 A 角色仅出现在星盘内镜、文末尾饰和 352° 图鉴。不引入阅读量挂件、音乐播放器、悬浮看板娘、弹窗订阅、PWA 与多语言内容维护。

## 完成标准

任何代码、配置或内容变更在交付前必须全部满足：

1. `pnpm build` 退出码为 0 且类型检查、构建、LQIP 与 Pagefind 索引均无报错。
2. `pnpm lint` 退出码为 0。
3. 若涉及新增或变更文章图片，确认 `src/assets/lqip-map.json` 已同步更新。
