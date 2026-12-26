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
| [第 53 期](issues/issue-53.md) | 2026-12-28 | 本期聚焦 OpenAI Voyager 与 GPT-Ada 实时机器人 API、Google Gemini Helium 五大 Antigravity 机器人插件、Lento 1.0 五原语闭环接口与大晓机器人王晓刚访谈，并收录 JEPA 与 VLA 路线对照及六足机器人离线改造实战。 |
| [第 52 期](issues/issue-52.md) | 2026-12-21 | 本期涵盖九部门人形机器人标准体系指南、NVIDIA GEAR SuperSONIC、微软 CogACT2 与 Kairos 3.2 开源具身模型、Skydive 零样本控机实验清单，以及 Nav2 定位融合静默失败排查与 DINOv3 零微调分割 INSID3。 |
| [第 51 期](issues/issue-51.md) | 2026-12-14 | 本期介绍机器人技能如何以可执行文档交付、Robot-Use Agent 的仿真训练与真机表现，以及真实场景推理数据集的任务状态标注。 |
| [第 50 期](issues/issue-50.md) | 2026-12-07 | 本期关注稀疏指令下的人形全身控制、模型与制造评测边界，以及机械臂视觉抓取中的手眼标定。 |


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

| 新版首页（机器人头像 + 最新一期焦点大卡 + 近期 6 期） | 周刊详情页（杂志头图 + 图文混排卡片 + 团队参考高亮） |
| :---: | :---: |
| ![新版首页](screenshots/home.jpg) | ![第 51 期详情页](screenshots/issue-51.jpg) |

| 往期归档页（标签筛选 + 卡片 / 紧凑目录视图切换 + 按年份分组） |
| :---: |
| ![往期归档页](screenshots/archive.jpg) |

---

## ✨ 功能特性

- 🎨 **现代科技杂志风界面**：全宽清爽留白、统一现代无衬线排版、定制人形机器人品牌头像与明暗双主题切换（浅色 `#1668DC` / 暗色深石板灰）；
- 🏠 **聚焦式首页架构**：首屏展示**最新一期焦点大卡**（16:9 封面 + 自动提取的 3 条「本期看点」），下方仅展示紧随其后的 **最近 6 期**图文网格，避免首页随期数增长无限堆积；
- 📚 **增强版往期归档**：支持按技术方向标签筛选（带 `?tag=` URL 参数联动）、**卡片视图 / 紧凑目录视图**一键切换与按年份分组；
- 🖼️ **图文混排卡片与灯箱放大**：卡片内标准 Markdown 图片自动排版为**左文右图**（移动端自动置顶），点击支持轻量全屏灯箱放大；全站图片统一本地 WebP 轻量化 + 原生懒加载，避开外链防盗链；
- 🗂️ **七大内容板块与降噪视觉**：行业洞察、精选教程 & 学习资源、开源项目 & 行业案例、工程实战 & 踩坑记录、硬件测评 & 选型雷达、极客茶水间 & 脑暴碰撞、顶会前沿 & 论文速递，以干净底色 + 左侧板块色条 + 来源微标（GitHub / arXiv / NVIDIA / B站等）清晰区分；
- 🎯 **「核心亮点 + 团队参考」双视角**：`团队参考` 独立高亮展示，底部提供明确的 `阅读原文 ↗`（及补充链接）按钮，方便快速扫读与决策；
- 📮 **顶部投稿直达入口**：导航栏常驻「我要投稿」胶囊按钮，一键跳转 GitHub Issue 投稿表单；
- 🔍 **站内全文搜索与大纲跳转**：基于 VitePress 本地索引，卡片内三级条目标题自动进入右侧本页目录；
- 📅 **持续周更与自动部署**：当前已覆盖第 37–53 期（共 17 期，全部配齐封面与重点条目图），推送 `main` 即由 GitHub Actions 自动构建并发布 GitHub Pages。

---

## 🧰 技术栈

| 类别 | 技术 | 说明 |
| --- | --- | --- |
| 静态站点框架 | [VitePress](https://vitepress.dev/) `^1.6` | 基于 Vite 与 Vue 3 的静态站点生成器 |
| 内容与卡片增强 | [markdown-it-container](https://github.com/markdown-it/markdown-it-container) `^4.0` + 自定义插件 | 实现 `::: card`、`::: key-points` 卡片、来源微标、团队参考高亮与图文分栏 |
| 主题与交互组件 | 原生 CSS（设计令牌）+ Vue 3 SFC | 现代科技杂志风明暗双模、首页焦点卡、归档筛选/视图切换、轻量图片灯箱 |
| 数据层 | VitePress Content Loader | 构建期扫描 `issues/*.md`，自动提取期号、封面、条数、阅读时长与本期看点 |
| 静态资源 | 本地 WebP + 原生懒加载 | 封面与条目图统一本地压缩存放于 `public/images/`，无第三方图床依赖 |
| 构建与部署 | Node.js ≥ 20 · GitHub Actions + GitHub Pages | `main` 分支推送触发自动构建发布 |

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

- 顶部导航快速切换 **首页 / 最新一期 / 往期归档 / 我要投稿**，支持明暗主题切换与站内全文搜索（`Ctrl / ⌘ + K`）；
- **首页**聚焦展示最新一期焦点大卡与最近 6 期图文网格，底部支持按技术方向标签一键跳转归档筛选；
- **往期归档页**支持按标签筛选、切换**卡片视图 / 紧凑目录视图**及按年份浏览全部历史期次；
- **周刊详情页**左侧为分期导航、右侧为本页目录；每条内容带来源微标、独立高亮的「团队参考」与「阅读原文 ↗」按钮，点击封面或卡片配图可全屏灯箱放大。

### 撰写新一期周刊

**第 1 步：准备本期图片（推荐 WebP）**。在 `public/images/issue-XX/` 下放入：

- `cover.webp`：本期 16:9 封面图（宽 `≤ 1200px`，建议 `≤ 150 KB`），用于期首头图与首页/归档卡片封面；
- 2–3 张重点条目配图（宽 `≤ 960px`，建议 `≤ 150 KB`），优先取自 GitHub 仓库、论文主页、官方博客或视频封面等一手公开图源，避开外链防盗链。

**第 2 步：新建内容文件**，在 `issues/` 目录下创建 `issue-XX.md`，填写 frontmatter（含 `cover`）与卡片正文：

```markdown
---
title: "2026具身周刊 - 第 52 期"
date: 2026-12-21
description: "本期一句话导读，将展示在首页焦点卡与归档卡片上。"
tags:
  - 人形机器人
  - 仿真到真机
cover: /images/issue-52/cover.webp
---

# 2026具身周刊 - 第 52 期

> 📅 **发布时间**：2026-12-21 &nbsp;|&nbsp; 🏷️ **核心议题**：xxx、yyy、zzz

---

## 💡 行业洞察

::: card insight
### 1. [端侧风向] [条目标题（指向原文的真实链接）](https://example.com)

- **核心亮点：** 提炼内容价值与关键结论。
- **团队参考：** 站在工程团队角度的行动建议（会自动高亮为独立点评框）。
- **载体：** B 站视频 · 10 分钟速览

![图源：原文或项目主页 · 一句话图片说明](/images/issue-52/example.webp)
:::
```

> 卡片内的图片为**选填**：有图时自动呈现左文右图（移动端上图下文）并支持点击放大；无图时自动保持干净单栏卡片。

**第 3 步：使用卡片容器**。每个条目用 `::: card <板块标识>` 包裹，板块标识与左侧强调色对应关系如下：

| 板块 | 容器标识 | 左侧色条与微标配色 |
| --- | --- | :---: |
| 💡 行业洞察 | `insight` | 琥珀金 |
| 📚 精选教程 & 学习资源 | `tutorial` | 天青蓝 |
| 🛠️ 开源项目 & 行业案例 | `opensource` | 玫红 |
| ⚙️ 工程实战 & 踩坑记录 | `practice` | 科技蓝 |
| 🛒 硬件测评 & 选型雷达 | `review` | 紫罗兰 |
| ☕ 极客茶水间 & 脑暴碰撞 | `lounge` | 暖陶橙 |
| 📑 顶会前沿 & 论文速递 | `paper` | 翠绿 |

> 开关容器需成对书写（`::: card insight` … `:::`）；条目标题使用三级标题 `###`，确保能被右侧大纲解析并精准跳转。

**第 4 步：更新导航与侧边栏**，在 `.vitepress/config.mjs` 中同步更新 `themeConfig.nav` 的「最新一期」链接以及 `themeConfig.sidebar['/issues/']` 的分期列表。

**第 5 步：运行 `npm run docs:build` 并预览确认无误后**，从最新 `main` 创建短期分支并发起 PR。审核合入 `main` 后，现有 GitHub Actions 自动发布。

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
│   ├── config.mjs                 # 站点配置（导航 / 侧边栏 / 搜索 / 卡片增强插件）
│   └── theme/
│       ├── index.ts               # 主题入口
│       ├── Layout.vue             # 布局扩展（期首杂志导读 + 全局图片灯箱）
│       ├── style.css              # 现代科技杂志风设计令牌与响应式样式
│       ├── issues.data.ts         # 周刊数据加载器（扫描 issues/*.md 提取元数据与看点）
│       └── components/
│           ├── WeeklyHome.vue     # 首页（机器人头像 + 最新期焦点卡 + 近期 6 期 + 方向索引）
│           ├── IssuesArchive.vue  # 往期归档（标签筛选 + 卡片/紧凑目录切换 + 年份分组）
│           ├── IssueHeader.vue    # 单期杂志头图与统计栏
│           ├── IssueCover.vue     # 16:9 封面与无图几何兜底组件
│           └── ImageLightbox.vue  # 点击查看大图全屏灯箱
├── issues/                        # 周刊正文（Markdown，每期一个文件）
│   ├── index.md                   # 往期归档页
│   ├── issue-37.md
│   └── ...                        # issue-37.md ~ issue-53.md
├── public/                        # 静态资源（构建时原样拷贝）
│   ├── logo.svg
│   └── images/
│       ├── brand-robot-avatar.webp # 首页定制机器人品牌头像
│       └── issue-37/ ... issue-53/ # 各期封面与重点条目本地 WebP 配图
├── screenshots/                   # README 展示截图
├── index.md                       # 首页入口（全宽杂志布局）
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
