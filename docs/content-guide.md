# 内容维护与部署指南

本指南面向日常写作、站点数据维护与部署操作。完整脚本列表以 [`package.json`](../package.json) 为准，集合字段类型以 [`src/content.config.ts`](../src/content.config.ts) 为准。

## 日常命令

```bash
pnpm dev           # astro check + 本地热更新预览（内置 NODE_USE_ENV_PROXY=1）
pnpm new-post slug # 在 src/content/posts/ 下生成文章骨架
pnpm format-posts  # 使用 autocorrect-node 整理 src/content/ 下中英文排版间距
pnpm lint          # ESLint 检查（pnpm lint:fix 自动修复）
pnpm build         # 完整发布校验：astro check + astro build + apply-lqip + pagefind
```

推送到 `main` 分支后，[`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) 自动构建并发布至 `https://liushenwuzhu-alpaca.github.io/`。

## 写文章

文章位于 `src/content/posts/`（`.md` / `.mdx`），字段定义见 [`src/content.config.ts`](../src/content.config.ts)。以下为源码 schema 未体现的业务规则：

- **置顶精选 (`pin`)**：取 `0-99`，`> 0` 时进入首页「精选」区（最多展示 4 篇），数值越小越靠前；首页「最近」区展示最新 5 篇。
- **系列文章 (`series`)**：多篇文章填写同名 `series` 后自动生成编号系列盒；仅 1 篇时不渲染。
- **文章咏唱名 (`hymmnos`)**：可选 ASCII 字符串，在标题下方以 Hymmnos 字体渲染，同时作为首页和文章页 `ChantIcon` 几何图标的生成种子（未填时回退为 `slug`）。命名沿用 Ar tonelico 体系（`EXEC_` 正纯律 / `METHOD_` 新约）。
- **草稿 (`draft`)**：`draft: true` 仅本地可见，不参与线上发布。
- **配图与 LQIP**：文章配图放在同名子目录 `src/content/posts/<slug>/` 下，正文中用相对路径引用（如 `![](<slug>/01.jpg)` 或 `./<slug>/01.png`）。执行 `pnpm build` 时 `scripts/apply-lqip.ts` 会扫描生成占位色并更新 `src/assets/lqip-map.json`，提交文章时一并提交该文件。
- **代码块增强**：由 [`src/plugins/shiki-astrolabe.mjs`](../src/plugins/shiki-astrolabe.mjs) 提供三种扩展语法：
  - 文件名标签：` ```ts title="src/foo.ts" `
  - 行高亮：` ```ts {1,3-5} `
  - Diff 标注：行末追加 `// [!code ++]` 或 `// [!code --]`（亦支持 `#`、`--`、`<!-- -->`、`/* */` 注释格式）
- **自动元信息**（无需手动维护）：
  - **生长状态与修订次数**：见 [`src/utils/postmeta.ts`](../src/utils/postmeta.ts)（发布 `< 30` 天为「种子」，`90` 天内有 `updated` 为「生长中」，其余为「常青」；`REV` 显示源文件的提交次数并链接 GitHub 历史，无法读取时留空值标记）。
  - **节气日期**：见 [`src/utils/solarterm.ts`](../src/utils/solarterm.ts)（2000-2099 年发布日恰逢节气时自动附注）。
  - **上一篇/下一篇、相关文章（按共享标签最多 3 篇）、阅读进度条、OG 图（`dist/og/*.png`）、站内全文搜索（Pagefind + `/` 快捷键弹窗）**：均在构建期自动生成。

## 各类内容与数据入口

| 内容类型 | 维护位置 | 格式与行为说明 |
|---|---|---|
| 此刻 / 说说 (`/now/`) | `src/content/moments/*.md` | 建议命名 `YYYY-MM-DD-关键词.md`，frontmatter 仅需 `date: YYYY-MM-DD`，按日期倒序展示 |
| 关于页 (`/about/`) | `src/content/about/about-zh.md` | 正文 Markdown |
| 友邻 (`/friends/` 与首页前 3 项) | [`src/data/friends.ts`](../src/data/friends.ts) | 追加 `Friend` 对象（`name` / `url` / 可选 `avatar` / `desc`） |
| 造物 / 项目 (`/projects/` 与首页前 4 项) | [`src/data/projects.ts`](../src/data/projects.ts) 与 [`src/pages/[...lang]/projects.astro`](../src/pages/%5B...lang%5D/projects.astro) | 首页优先展示 GitHub 置顶仓库，不足 4 项按项目页顺序补充公开仓库，拉取失败时回退到 `src/data/projects.ts`；参与协作的非本人仓库写在 `projects.astro` 顶部的 `collaborations` 数组（为空时不渲染） |
| 书单影单 (`/books/`) | [`src/pages/[...lang]/books.astro`](../src/pages/%5B...lang%5D/books.astro) | 编辑顶部 `entries` 数组，`type` 取 `'book'` 或 `'movie'`，`rating`（1-5）可选 |
| 装备页 (`/uses/`) | [`src/pages/[...lang]/uses.astro`](../src/pages/%5B...lang%5D/uses.astro) | 编辑顶部 `data` 分组数组，空分组不渲染 |
| 相册 (`/photos/`) | `src/assets/photos/` 与 [`src/pages/[...lang]/photos.astro`](../src/pages/%5B...lang%5D/photos.astro) | 放入图片（`jpg/jpeg/png/webp/avif`），按文件名前缀排序（如 `01-雪山.jpg`）；配文与日期写在 `photos.astro` 的 `descMap`（键为不含扩展名的文件名） |
| 站点信息 / 页脚链接 / 评论 / 统计 | [`src/config.ts`](../src/config.ts) | 统一维护站点元信息、`footer.links`、Giscus 与 Umami 配置 |

## 外部集成与部署

- **Giscus 评论**：已接入本仓库 GitHub Discussions（`General` 分类），管理评论直接前往仓库 Discussions 页面；评论区亮暗样式表位于 `public/giscus/theme-light.css` 与 `public/giscus/theme-dark.css`。
- **Umami 统计**：`src/config.ts` 中 `seo.umamiAnalyticsID` 为公开站点 ID，经 Partytown 加载（广告拦截插件屏蔽本地访问属正常行为）。后台查看地址：`https://cloud.umami.is`。
- **GitHub Pages（默认）**：推送 `main` 即触发 Actions 构建部署；workflow 使用 `fetch-depth: 0` 以保证文章修订次数统计完整。
- **Docker（备用自托管）**：根目录提供 [`Dockerfile`](../Dockerfile)、[`docker-compose.yml`](../docker-compose.yml) 与 [`deploy/nginx.conf`](../deploy/nginx.conf)，执行 `docker compose up -d --build` 后监听 `http://127.0.0.1:8080`。
