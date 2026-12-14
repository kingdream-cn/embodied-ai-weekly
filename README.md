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

🌐 **在线阅读：[kingdream-cn.github.io/embodied-ai-weekly](https://kingdream-cn.github.io/embodied-ai-weekly/)** · 📮 **[周刊投稿](https://github.com/kingdream-cn/embodied-ai-weekly/issues/new?template=submission.yml)** · 🤖 **[Agent 协作指引](AGENTS.md)**

</div>

## 周刊投稿

[打开投稿表单](https://github.com/kingdream-cn/embodied-ai-weekly/issues/new?template=submission.yml) · [查看全部期次（新期在前）](https://github.com/kingdream-cn/embodied-ai-weekly/milestones?direction=desc&sort=title&state=open)

### 收稿时间和期次

每周六 **15:00（北京时间，Asia/Shanghai）** 切换期次。15:00 前的投稿归本期，15:00 起归下一期。期次以 Issue 创建时间为准；当前由维护者手动绑定 Milestone，并可处理特殊情况。每期一个 Milestone，历史期次保持 Open，发刊后在描述中注明“已发布”，方便在同一列表查找。

收稿时间写在 Milestone 描述中，不设置 GitHub 截止日期，避免已发布期次出现误导性的逾期提醒。已审核的投稿 Issue 关闭后仍可在 Milestone 的 **Closed** 页签查看。

### 投稿步骤

1. 登录已登记的本人 GitHub 账号，打开上方投稿表单；也可从 `Issues → New issue → 周刊投稿` 进入。不要选择 `Blank issue`。
2. 标题填写 `[投稿] 具体内容名称`，表单版本保留 `v1`，按原文填写内容标题、公开 HTTPS 链接、推荐板块和载体类型。
3. 补齐一句话推荐理由、原始要点或可核对摘录、团队参考建议。确认来源真实、声明属实后提交；每篇材料单独创建一个 Issue。
4. 提交后检查 Issue 作者为本人、正文完整、状态为 `Open`，并确认带有 `待审核` 标签且归入正确期次。如需更正同一篇内容，编辑原 Issue。

| 表单字段 | 填写要求 |
| --- | --- |
| 内容标题 | 5–160 字符，写清文章、论文或项目名称 |
| 原文链接 | 单个公开 HTTPS 链接，不得包含密码或访问令牌 |
| 推荐板块 | 从表单现有六类中选择 |
| 载体类型 | 论文、文章、视频、开源项目、硬件资料或其他 |
| 一句话推荐理由 | 20–500 字符，说明为什么值得团队阅读 |
| 原始要点或可核对摘录 | 50–6000 字符；实验数据注明出处，不编造结论，也不要粘贴保密或大段受版权保护内容 |
| 对团队的参考建议 | 20–1000 字符；无法判断时可写“暂不确定” |
| 补充链接 | 选填，每行一个 HTTPS 链接，最多 5 个 |

站点目前支持七类内容板块，但投稿表单提供其中六类，暂不包括“极客茶水间 & 脑暴碰撞”。请按表单实际选项提交。

### 审核状态与完成率

| 标签 | 含义 | 审核后关闭方式 |
| --- | --- | --- |
| 🟡 **待审核** | 投稿已收到，等待编辑审核 | 保持 Open |
| 🟢 **已收录** | 已选入成稿 | `Completed` |
| 🔴 **暂不收录** | 本期成稿未采用 | `Not planned` |

编辑依据最终发布的周刊正文更新标签。投稿不等于入刊，标签可在 Issue 右侧的 **Labels** 手动调整；发布周刊时关闭已审核的投稿 Issue，Milestone 继续保持 Open。

维护者核实后可在 Milestone 描述中填写投稿完成率，按应交成员去重统计。例如 16 人中有 10 人至少提交一篇，为 **62.5%（10/16 人）**。只填写匿名汇总人数，不公开成员名单。GitHub 自带的进度条按关联 Issue 的关闭比例计算，与成员投稿完成率含义不同。

### 编辑常用搜索

将 `N` 换成期号。查看已审核稿件时不要添加 `is:open`，以免漏掉已关闭的投稿。

| 用途 | GitHub Issues 搜索语句 |
| --- | --- |
| 本期全部投稿 | `is:issue milestone:"第N期"` |
| 本期待审核 | `is:issue milestone:"第N期" label:待审核` |
| 本期已收录 | `is:issue milestone:"第N期" label:已收录` |
| 本期暂不收录 | `is:issue milestone:"第N期" label:暂不收录` |
| 未归期投稿 | `is:issue is:open no:milestone` |

投稿 Issue 公开可见。不要填写成员真实姓名、内部资料、个人隐私、完成台账或密钥；这些信息保留在私有侧。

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

**第 4 步：运行 `npm run docs:build` 并预览确认无误后**，从最新 `main` 创建短期分支并发起 PR。审核合入 `main` 后，现有 GitHub Actions 自动发布。

---

## 📂 项目结构

```text
embodied-ai-weekly/
├── .github/
│   ├── ISSUE_TEMPLATE/submission.yml # 周刊投稿表单
│   └── workflows/
│       ├── deploy.yml              # 活跃：构建并发布 GitHub Pages
│       ├── manage-submission-status-labels.yml # 已停用：历史标签同步
│       └── update-milestone-completion.yml     # 已停用：历史 Issue 完成率
├── AGENTS.md                      # AI 编程助手的协作指引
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

请按上方[投稿流程](#周刊投稿)提交，并在创建后确认作者、正文、标签和 Milestone。问题可在原投稿 Issue 中补充说明；公开 Issue 不得包含成员名单、私有统计、内部资料、个人隐私或密钥。

### 推荐选题 / 内容勘误

- 发现值得收录的文章、视频、开源项目，或发现正文链接失效、描述有误，请直接提交 [Issue](https://github.com/kingdream-cn/embodied-ai-weekly/issues)；
- 推荐内容时，请附上**原文链接**与**一句话推荐理由**，便于快速评估。

### 代码与样式改进

1. 从最新 `main` 创建一个短期分支，如 `feat/card-hover`、`fix/sidebar-link` 或 `docs/readme`；
2. 使用语义化提交前缀：`feat:` / `fix:` / `style:` / `docs:` / `chore:`；
3. 一个 PR 聚焦一件事，在说明中写明**改动内容**和**验证方式**；
4. 运行 `npm run docs:build`，发起目标为 `main` 的 **Pull Request**，等待 Review；
5. 合入后由 GitHub Actions 自动部署，合入分支可以删除。仓库以 `main` 为唯一长期分支，不使用长期 `develop`。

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
