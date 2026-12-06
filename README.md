# Liushenwuzhu-Alpaca's Blog

个人静态博客源码仓库，在线地址：<https://liushenwuzhu-alpaca.github.io/>

基于 [Astro 6](https://astro.build/) 与 [Retypeset](https://github.com/radishzzz/astro-theme-retypeset) 深度定制为 **Astrolabe（星盘纸墨）** 视觉系统，记录计算机专业学习笔记、项目实践与生活片段。

## 特性概览

- **星盘纸墨视觉**：铜 / 银 / 青 / 墨四套亮暗双色板 + Konami 隐藏色板「檀」，代码块通过 CSS 变量自动联动主题色。
- **完整静态能力**：Pagefind 全文搜索（`/` 快捷键弹窗）、Giscus 评论、Umami 统计、自动 OG 图、LQIP 渐进占位图、RSS / Atom 与 Sitemap。
- **个人印记与彩蛋**：文章生长状态与 Git 修订次数、节气日期、系列文章、此刻流 `/now/`、书单 `/books/`、装备 `/uses/`、相册 `/photos/`、朱砂印章与 Ar tonelico 塔语（Hymmnos）彩蛋。

## 快速开始

```bash
pnpm install       # 安装依赖（pnpm@10.33.0）
pnpm dev           # 类型检查并启动本地开发预览
pnpm lint          # 运行 ESLint 检查
pnpm build         # 类型检查 + 构建 + LQIP 注入 + Pagefind 索引
```

## 仓库文档导航

- [`AGENTS.md`](AGENTS.md) - 面向 AI Agent 的仓库入口、核心约定与完成标准
- [`docs/content-guide.md`](docs/content-guide.md) - 写文章、配图、各类内容数据维护与部署指南
- [`docs/design-system.md`](docs/design-system.md) - Astrolabe 视觉体系、色板联动地图、彩蛋机制与功能边界

## 致谢

本站在 [astro-theme-retypeset](https://github.com/radishzzz/astro-theme-retypeset) 基础上二次开发而成，感谢原作者及上游社区。仓库沿用 [MIT License](LICENSE)。
