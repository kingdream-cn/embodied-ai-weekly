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

</div>

## 本期投稿 · 第 48 期

**收集：2026-11-15～11-21｜截稿：11 月 21 日 15:00（北京时间）**

[提交投稿](https://github.com/kingdream-cn/embodied-ai-weekly/issues/new?template=submission.yml) · [本期全部](https://github.com/kingdream-cn/embodied-ai-weekly/issues?q=is%3Aissue%20milestone%3A%22%E7%AC%AC48%E6%9C%9F%22) · [待审核](https://github.com/kingdream-cn/embodied-ai-weekly/issues?q=is%3Aissue%20milestone%3A%22%E7%AC%AC48%E6%9C%9F%22%20label%3A%E5%BE%85%E5%AE%A1%E6%A0%B8) · [已收录](https://github.com/kingdream-cn/embodied-ai-weekly/issues?q=is%3Aissue%20milestone%3A%22%E7%AC%AC48%E6%9C%9F%22%20label%3A%E5%B7%B2%E6%94%B6%E5%BD%95) · [弃用](https://github.com/kingdream-cn/embodied-ai-weekly/issues?q=is%3Aissue%20milestone%3A%22%E7%AC%AC48%E6%9C%9F%22%20label%3A%E5%BC%83%E7%94%A8) · [期次列表（新期在前）](https://github.com/kingdream-cn/embodied-ai-weekly/milestones?direction=desc&sort=title&state=open)

每期一个 **Milestone**。通过“周刊投稿”表单提交时，GitHub 默认添加 **待审核**；工作流会在主分支初始化三个审核标签，并为漏贴标签的新投稿补上“待审核”。

维护者可在 Issue 右侧 **Labels（标签）** 手动选择 **待审核**、**已收录** 或 **弃用**。添加新状态后，工作流会自动移除另外两个状态标签。需要关闭时，收录用 **completed**，不采用用 **not planned**。编辑按收集日期绑定期次，并确认截稿后的投稿归属。

<details>
<summary>编辑快捷搜索（可直接复制）</summary>

| 用途 | GitHub Issues 搜索语句 |
| --- | --- |
| 本期待审核 | `is:issue milestone:"第48期" label:待审核` |
| 本期已收录（含已关闭） | `is:issue milestone:"第48期" label:已收录` |
| 本期弃用（含已关闭） | `is:issue milestone:"第48期" label:弃用` |
| 待归期投稿 | `is:issue is:open no:milestone "[投稿]" in:title` |
| 全部未归期 Issue（含改过标题的投稿） | `is:issue is:open no:milestone` |

搜索范围选本仓库；跨仓库搜索时加 `repo:kingdream-cn/embodied-ai-weekly`。查看已收录或弃用时保留上述语句，避免额外加 `is:open` 漏掉已关闭稿件。

换期时创建新 Milestone，并更新本节期号、日期和搜索链接；发刊后关闭对应 Milestone。新投稿目前由编辑手动归期。

> **完成度口径**：GitHub 原生进度条按“已关闭 ÷ 总数”计算，不能改公式。仓库工作流会将编辑使用的“完成度”同步到 Milestone 描述首行，公式为 `（1 - 已关闭投稿数 ÷ 总投稿数）× 100%`；因此第 47 期 20 条投稿中关闭 1 条时显示 **95%**。

</details>

## 近期周刊

| 期次 | 日期 | 本期看点 |
| --- | --- | --- |
| [第 51 期](issues/issue-51.md) | 2026-12-14 | 本期介绍机器人技能如何以可执行文档交付、Robot-Use Agent 的仿真训练与真机表现，以及真实场景推理数据集的任务状态标注。 |
| [第 50 期](issues/issue-50.md) | 2026-12-07 | 本期关注稀疏指令下的人形全身控制、模型与制造评测边界，以及机械臂视觉抓取中的手眼标定。 |
| [第 49 期](issues/issue-49.md) | 2026-11-30 | 本期关注具身模型的仿真评测、真机操作与后训练，并收录八界 Demo 挑战赛的机器人项目展示。 |
| [第 48 期](issues/issue-48.md) | 2026-11-23 | 本期关注世界模型用于场景生成与仿真的边界、力觉在接触式操作中的作用，以及人形机器人量产与自主能力声明仍需怎样验证。 |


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
- 📅 **更新节奏稳定**：以周为单位持续更新（当前已更新至第 51 期）；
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

**第 4 步：本地预览确认无误后**，提交并推送到 `main` 分支，等待 GitHub Actions 自动发布。

---

## 📂 项目结构

```text
embodied-ai-weekly/
├── .github/workflows/deploy.yml   # GitHub Actions 自动部署工作流
├── .github/workflows/update-milestone-completion.yml  # 同步期次自定义完成度
├── .github/workflows/manage-submission-status-labels.yml  # 初始化审核标签并保证每篇投稿仅有一个状态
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
├── index.md                       # 首页（Hero + 往期周刊网格）
└── package.json
```

---

## 🤝 贡献指南

欢迎任何形式的贡献，感谢你帮助这份周刊变得更好！

### 团队每周投稿

- 当前收集区间、期号及截稿时间见上方「本期投稿」，从本期入口直接筛选稿件。
- 通过 [周刊投稿表单](https://github.com/kingdream-cn/embodied-ai-weekly/issues/new?template=submission.yml) 提交原文链接、推荐理由与可核对要点。提交后由编辑审核，提交不等于入刊。
- 投稿 Issue 在公开仓库可见，请只填写可公开内容，不包含内部资料、个人隐私或密钥。

### 推荐选题 / 内容勘误

- 发现值得收录的文章、视频、开源项目，或发现正文链接失效、描述有误，请直接提交 [Issue](https://github.com/kingdream-cn/embodied-ai-weekly/issues)；
- 推荐内容时，请附上**原文链接**与**一句话推荐理由**，便于快速评估。

### 代码与样式改进

1. **Fork** 本仓库并新建分支，如 `feat/card-hover`、`fix/sidebar-link`；
2. 提交时使用语义化前缀（与仓库历史风格保持一致）：`feat:` / `fix:` / `style:` / `docs:` / `chore:`；
3. 建议一次 PR 只做一件事，并在 PR 描述中说明**变更内容**与**验证方式**；
4. 发起 **Pull Request**，等待 Review 合入。

> 注意：周刊选题与文案保持统一的编辑口径，**新增/修改周刊内容**建议先通过 Issue 沟通，避免直接改动正文。

---

## 📬 联系方式

- **GitHub**：[@kingdream-cn](https://github.com/kingdream-cn)
- **问题反馈**：[提交 Issue](https://github.com/kingdream-cn/embodied-ai-weekly/issues)
- **在线阅读**：[https://kingdream-cn.github.io/embodied-ai-weekly/](https://kingdream-cn.github.io/embodied-ai-weekly/)

---

<div align="center">

**如果这份周刊对你有帮助，欢迎 ⭐ Star 支持一下！**

<sub>Made with ❤️ by kingdream-cn · Powered by VitePress</sub>

</div>
