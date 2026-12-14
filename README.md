<div align="center">

# 🤖 具身智能周刊

**Embodied AI Weekly** — 人形机器人 · 灵巧操作 · 世界模型 · 自主导航

每周精选具身智能领域的前沿论文、开源项目、工程实践与行业动态，
以「核心亮点 + 团队参考」的工程视角解读，帮团队快速锁定值得跟进的信息。

[![Deploy](https://img.shields.io/github/actions/workflow/status/kingdream-cn/embodied-ai-weekly/deploy.yml?style=flat-square&label=Deploy&logo=githubactions&logoColor=white)](https://github.com/kingdream-cn/embodied-ai-weekly/actions/workflows/deploy.yml)
[![Website](https://img.shields.io/website?style=flat-square&url=https%3A%2F%2Fkingdream-cn.github.io%2Fembodied-ai-weekly%2F&up_message=online&down_message=offline&label=Website)](https://kingdream-cn.github.io/embodied-ai-weekly/)
[![VitePress](https://img.shields.io/github/package-json/dependency-version/kingdream-cn/embodied-ai-weekly/dev/vitepress?style=flat-square&label=VitePress&color=646CFF&logo=vite&logoColor=white)](https://vitepress.dev/)
[![Node](https://img.shields.io/badge/Node.js-%3E%3D%2020-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Last Commit](https://img.shields.io/github/last-commit/kingdream-cn/embodied-ai-weekly?style=flat-square&label=Last%20Commit)](https://github.com/kingdream-cn/embodied-ai-weekly/commits/main)
[![Stars](https://img.shields.io/github/stars/kingdream-cn/embodied-ai-weekly?style=social)](https://github.com/kingdream-cn/embodied-ai-weekly/stargazers)

🌐 **在线阅读：[kingdream-cn.github.io/embodied-ai-weekly](https://kingdream-cn.github.io/embodied-ai-weekly/)**

📮 **团队投稿：[打开周刊投稿表单](https://github.com/kingdream-cn/embodied-ai-weekly/issues/new?template=submission.yml)** · **开发协作：[AGENTS.md](AGENTS.md)**

</div>

---

## 📖 项目概述

**具身智能周刊** 是一个面向具身智能从业者与爱好者的每周内容精选站点，聚焦 **人形机器人、灵巧操作、世界模型、自主导航** 等方向。

每期从顶会论文、行业报告、技术社区与视频平台中筛选真正值得花时间的内容，按固定板块归档，并给出工程视角的解读：

- 🎯 **核心亮点**：一句话讲清这条内容到底讲透了什么；
- 🔧 **团队参考**：站在工程团队角度，说明这条内容对我们意味着什么、该怎么做。

站点基于 **VitePress** 构建，全站静态生成（SSG），内容以 Markdown 文件维护，推送 `main` 分支后由 **GitHub Actions** 自动构建并发布到 **GitHub Pages**。所有周刊归档均可在在线阅读站点中查阅与全文搜索。

> 💡 适合人群：具身智能 / 机器人方向的算法工程师、系统工程师、产品与研究者，以及希望快速跟进该领域的团队。

---

## 📸 项目截图

| 首页（Hero + 往期周刊网格） | 周刊详情页（板块卡片 + 侧栏大纲） |
| :---: | :---: |
| ![首页](screenshots/home.png) | ![周刊详情页](screenshots/issue-42.png) |

---

## ✨ 功能特性

- 🗂️ **七大内容板块**：行业洞察、精选教程 & 学习资源、开源项目 & 行业案例、工程实战 & 踩坑记录、硬件测评 & 选型雷达、极客茶水间 & 脑暴碰撞、顶会前沿 & 论文速递；
- 🎯 **「核心亮点 + 团队参考」双视角解读**：不止有摘要，更有落地参考价值；
- 🎨 **板块配色系统**：每个板块拥有独立淡彩底色与边框配色，卡片样式随之联动，一眼区分内容类型；
- 🌓 **明暗主题切换**：钉钉风浅色主题（品牌色 `#1677FF`）与深色主题自由切换；
- 🔍 **站内全文搜索**：基于 VitePress 本地索引，无需外部服务；
- 🧭 **右侧大纲精准跳转**：卡片内的条目标题（三级标题）会被大纲解析，长文阅读不迷路；
- 📚 **归档自动聚合**：`issues/*.md` 内容文件自动生成卡片网格（标题、日期、摘要、标签），无需手动维护列表；
- 📅 **更新节奏稳定**：以周为单位持续更新（当前已更新至第 46 期）；
- 📱 **响应式布局**：桌面与移动端均有良好阅读体验；
- 🚀 **CI/CD 自动部署**：推送到 `main` 即自动构建并上线 GitHub Pages。

---

## 🧰 技术栈

| 类别 | 技术 | 说明 |
| --- | --- | --- |
| 静态站点框架 | [VitePress](https://vitepress.dev/) `^1.6` | 基于 Vite 与 Vue 3 的静态站点生成器 |
| 内容增强 | [markdown-it-container](https://github.com/markdown-it/markdown-it-container) `^4.0` | 实现 `::: card`、`::: key-points` 周刊卡片容器 |
| 主题样式 | 原生 CSS（VitePress 设计令牌） | 钉钉风配色、板块强调色、明暗双主题 |
| 数据层 | VitePress Content Loader | 自动扫描 `issues/*.md`，生成归档卡片数据 |
| 构建运行时 | Node.js ≥ 20 | 本地与 CI（Node 20）构建环境 |
| 部署 | GitHub Actions + GitHub Pages | `main` 分支推送触发自动构建发布 |

---

## 🚀 快速开始

### 环境要求

- **Node.js ≥ 20**（推荐 LTS）
- npm（随 Node 附带即可）

### 本地运行

```bash
# 1. 克隆仓库
git clone git@github.com:kingdream-cn/embodied-ai-weekly.git
cd embodied-ai-weekly

# 2. 安装依赖
npm install

# 3. 启动开发服务器（热更新）
npm run docs:dev
# 打开 http://localhost:5173/embodied-ai-weekly/
```

### 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run docs:dev` | 启动本地开发服务器（支持热更新） |
| `npm run docs:build` | 构建生产产物到 `dist/` |
| `npm run docs:preview` | 本地预览构建产物 |

---

## 📦 部署方式

### 方式一：GitHub Actions 自动部署（推荐，本项目采用）

仓库已内置工作流 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，推送 `main` 分支后自动完成 **构建 → 发布 GitHub Pages** 全流程；也可在 Actions 页面手动触发（`workflow_dispatch`）。

**首次启用步骤：**

1. 进入仓库 `Settings → Pages`，将 **Source** 设置为 **GitHub Actions**；
2. 推送任意提交到 `main` 分支（或手动触发工作流）；
3. 构建完成后访问 `https://<owner>.github.io/<repo>/`。

**关于 `base` 路径：**

- 本项目部署为**项目站点**，`.vitepress/config.mjs` 默认使用 `base: '/embodied-ai-weekly/'`，CI 构建时会通过 `BASE` 环境变量按仓库名自动注入；
- 若部署为**用户/组织站点**（`<owner>.github.io` 根路径），将 `BASE` 设为 `'/'`（或直接修改配置中的默认值）。

### 方式二：手动构建，部署到任意静态托管

```bash
npm run docs:build      # 产物输出到 dist/
```

将 `dist/` 目录整体上传到 Nginx、Vercel、Netlify、OSS/COS 等任意静态托管服务即可（注意同步调整 `base` 路径）。

---

## 📖 使用说明

### 浏览站点

- 顶部导航切换 **首页 / 往期周刊**；
- 首页卡片网格展示全部期次（标题、日期、摘要、标签），点击进入对应期次；
- 周刊详情页左侧为**分期导航**，右侧为**本页目录**（可跳转到具体条目），支持明暗主题切换；
- 使用顶部搜索框（或 `Ctrl / ⌘ + K`）进行站内全文搜索。

### 撰写新一期周刊

**第 1 步：新建内容文件**，在 `issues/` 目录下创建 `issue-XX.md`，并填写 frontmatter：

```markdown
---
title: "2026具身周刊 - 第 43 期"
date: 2026-10-19
description: "本期一句话导读，将展示在首页卡片上。"
tags:
  - 顶会风向
  - 端侧部署
---

# 2026具身周刊 - 第 43 期

> 📅 **发布时间**：2026-10-19 &nbsp;|&nbsp; 🏷️ **核心议题**：xxx、yyy、zzz

---

## 💡 行业洞察

::: card insight
### 1. [端侧风向] [条目标题（指向原文的真实链接）](https://example.com)

- **核心亮点：** 提炼内容价值与关键结论。
- **团队参考：** 站在工程团队角度的行动建议。
- **载体：** B 站视频 · 10 分钟速览
:::
```

**第 2 步：使用卡片容器**。每个条目用 `::: card <板块标识>` 包裹，板块标识与配色对应关系如下：

| 板块 | 容器标识 | 卡片配色 |
| --- | --- | :---: |
| 💡 行业洞察 | `insight` | 暖黄 |
| 📚 精选教程 & 学习资源 | `tutorial` | 中性灰 |
| 🛠️ 开源项目 & 行业案例 | `opensource` | 浅粉 |
| ⚙️ 工程实战 & 踩坑记录 | `practice` | 浅蓝 |
| 🛒 硬件测评 & 选型雷达 | `review` | 浅紫 |
| ☕ 极客茶水间 & 脑暴碰撞 | `lounge` | 淡咖 |
| 📑 顶会前沿 & 论文速递 | `paper` | 浅绿 |

> 开关容器需成对书写（`::: card insight` … `:::`）；条目标题使用三级标题 `###`，确保能被右侧大纲解析并精准跳转。

**第 3 步：更新侧边栏**，在 `.vitepress/config.mjs` 的 `themeConfig.sidebar` 中补充新一期链接。

**第 4 步：本地运行 `npm run docs:build` 并预览确认无误后**，将改动提交到独立分支并发起 PR。经负责人审核合入 `main` 后，现有 GitHub Actions 自动构建并发布网站。

---

## 📂 项目结构

```text
embodied-ai-weekly/
├── .github/workflows/deploy.yml   # GitHub Actions 自动部署工作流
├── .vitepress/
│   ├── config.mjs                 # 站点配置（导航 / 侧边栏 / 搜索 / 卡片容器）
│   └── theme/
│       ├── index.ts               # 主题入口
│       ├── style.css              # 钉钉风设计令牌与卡片样式
│       ├── issues.data.ts         # 周刊数据加载器（扫描 issues/*.md）
│       └── components/
│           └── IssuesGrid.vue     # 「往期周刊」卡片网格组件
├── issues/                        # 周刊正文（Markdown，每期一个文件）
│   ├── index.md                   # 往期周刊归档页
│   ├── issue-37.md
│   └── ...                        # issue-XX.md
├── public/                        # 静态资源（logo 等，构建时原样拷贝）
├── screenshots/                   # README 项目截图
├── AGENTS.md                      # AI 编程助手的仓库协作指引
├── README.md                      # 项目介绍与团队投稿说明
├── index.md                       # 首页（Hero + 往期周刊网格）
└── package.json
```

---

## 🤝 贡献指南

### 投稿流程

每周六 15:00（北京时间）切换收稿期次。15:00 前创建的投稿归本期，15:00 起创建的投稿归下一期。投稿 Issue 会自动绑定对应 Milestone，维护者可以在 Issue 右侧手动调整。

1. 打开[周刊投稿表单](https://github.com/kingdream-cn/embodied-ai-weekly/issues/new?template=submission.yml)，每篇内容单独创建一个 Issue。
2. 填写公开 HTTPS 原文链接、推荐理由、可核对要点和团队参考建议。
3. 提交后检查 Issue 处于 `Open` 状态，并带有 `待审核` 标签。
4. 编辑审核后使用唯一状态标签。`已收录` 为绿色，`暂不收录` 为红色，`待审核` 为黄色。
5. 周刊发布后，关闭已审核的投稿 Issue。已收录使用 `Completed`，暂不收录使用 `Not planned`。

投稿 Issue 公开可见，请勿提交成员姓名映射、内部资料、密钥或其他隐私。修改同一篇内容时编辑原 Issue，推荐另一篇内容时新建 Issue。

### 期次与统计

Milestone 按“第 N 期”命名并长期保持 Open，历史期次和当前期次都在同一个列表中。收稿时间、发布状态和全部投稿入口写在 Milestone 描述里。不要给已发布期次设置 GitHub 截止日期，避免产生误导性的逾期提示。

Milestone 描述中的“投稿完成率”按本期提交过的应交成员人数去重计算，例如 10/16 为 62.5%。GitHub 右侧的原生进度条只反映关联 Issue 的关闭比例，不能代表成员投稿完成率。

常用搜索语句如下，查看已关闭投稿时不要附加 `is:open`。

| 用途 | 搜索语句 |
| --- | --- |
| 本期待审核 | `is:issue milestone:"第N期" label:待审核` |
| 本期已收录 | `is:issue milestone:"第N期" label:已收录` |
| 本期暂不收录 | `is:issue milestone:"第N期" label:暂不收录` |
| 未归期投稿 | `is:issue is:open no:milestone "[投稿]" in:title` |

### 网站内容

新一期周刊放在 `issues/issue-XX.md`，沿用现有 frontmatter、二级板块、`::: card <kind>` 容器和“核心亮点 / 团队参考 / 载体”结构。内容加载器会自动扫描 `issues/*.md`，侧边栏仍在 `.vitepress/config.mjs` 中维护。

本地验证使用 `npm ci` 和 `npm run docs:build`。完成后从 `main` 建短期分支，提交一个 PR，写明改动和验证结果。PR 合入 `main` 后会自动构建并发布网站，合入后的分支会自动删除。

### AI 协作

开发者或 AI 编程助手开始前请先阅读根目录 [AGENTS.md](AGENTS.md)。公开仓库只保存投稿、周刊正文和网站代码，私有台账、成员身份映射、通知凭据和访问令牌保留在私有侧。

## 📬 联系方式

- **GitHub**：[@kingdream-cn](https://github.com/kingdream-cn)
- **问题反馈**：[提交 Issue](https://github.com/kingdream-cn/embodied-ai-weekly/issues)
- **在线阅读**：[https://kingdream-cn.github.io/embodied-ai-weekly/](https://kingdream-cn.github.io/embodied-ai-weekly/)

---

<div align="center">

**如果这份周刊对你有帮助，欢迎 ⭐ Star 支持一下！**

<sub>Made with ❤️ by kingdream-cn · Powered by VitePress</sub>

</div>
