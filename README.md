# 具身智能周刊

每周精选人形机器人、灵巧操作、世界模型和自主导航相关的论文、开源项目与工程实践，提供“核心亮点”和“团队参考”。

**[在线阅读](https://kingdream-cn.github.io/embodied-ai-weekly/) · [提交投稿](https://github.com/kingdream-cn/embodied-ai-weekly/issues/new?template=submission.yml) · [投稿期次](https://github.com/kingdream-cn/embodied-ai-weekly/milestones?direction=desc&sort=title&state=open) · [AI 协作说明](AGENTS.md)**

## 近期周刊

| 期次 | 日期 | 本期看点 |
| --- | --- | --- |
| [第 51 期](issues/issue-51.md) | 2026-12-14 | 本期介绍机器人技能如何以可执行文档交付、Robot-Use Agent 的仿真训练与真机表现，以及真实场景推理数据集的任务状态标注。 |
| [第 50 期](issues/issue-50.md) | 2026-12-07 | 本期关注稀疏指令下的人形全身控制、模型与制造评测边界，以及机械臂视觉抓取中的手眼标定。 |
| [第 49 期](issues/issue-49.md) | 2026-11-30 | 本期关注具身模型的仿真评测、真机操作与后训练，并收录八界 Demo 挑战赛的机器人项目展示。 |
| [第 48 期](issues/issue-48.md) | 2026-11-23 | 本期关注世界模型用于场景生成与仿真的边界、力觉在接触式操作中的作用，以及人形机器人量产与自主能力声明仍需怎样验证。 |

## 如何投稿

1. 用本人 GitHub 账号打开投稿表单，每篇内容创建一个 Issue。
2. 填写公开 HTTPS 原文链接、推荐理由、可核对要点和团队参考建议。补充同一篇内容时编辑原 Issue。
3. 提交后确认标签为 **待审核**，并检查 Milestone 期次。

每周六 **15:00（北京时间）**切换期次，15:00 前归本期，15:00 起归下一期。维护者按 Issue 创建时间分配或调整 Milestone。投稿成功后由编辑筛选、核实并决定是否入刊。

| 标签 | 含义 | 审核后的 Issue 状态 |
| --- | --- | --- |
| 🟡 待审核 | 已收到，等待审核 | Open |
| 🟢 已收录 | 已选入成稿 | Completed |
| 🔴 暂不收录 | 本期暂未选入 | Not planned |

各期 Milestone 长期保持 **Open**。发布后在描述中注明“已发布”，通过 **Closed** 页签查看已审核投稿。收稿时间写在描述里，避免 GitHub 截止日期产生逾期红字。

投稿完成率显示在 Milestone 描述首行，按应交成员去重统计，例如 **10/16 人 = 62.5%**。有核对结果时，维护者可在描述中填写匿名汇总人数。GitHub 原生进度条按 Issue 关闭比例计算。

Issue 和周刊公开可见。成员名单、身份映射、私有台账和凭据保留在私有侧。

<details>
<summary>编辑常用搜索</summary>

将 N 换成期号。查看已审核稿件时保留以下条件，不附加 `is:open`。

| 用途 | 搜索语句 |
| --- | --- |
| 本期全部 | `is:issue milestone:"第N期"` |
| 待审核 | `is:issue milestone:"第N期" label:待审核` |
| 已收录 | `is:issue milestone:"第N期" label:已收录` |
| 暂不收录 | `is:issue milestone:"第N期" label:暂不收录` |
| 未归期 | `is:issue is:open no:milestone` |

</details>

## 开发与编刊

使用 Node.js 20 及以上版本。

```bash
npm ci
npm run docs:dev
npm run docs:build
npm run docs:preview
```

| 位置 | 维护内容 |
| --- | --- |
| `issues/issue-XX.md` | 周刊正文、日期和摘要 |
| `.vitepress/config.mjs` | 导航、侧边栏、Markdown 容器和部署路径 |
| `.vitepress/theme/` | 归档加载器、页面组件和样式 |
| `.github/ISSUE_TEMPLATE/submission.yml` | 投稿表单，字段与私有解析器兼容 |
| `.github/workflows/deploy.yml` | 网站部署 |
| `public/` | 图片、Logo 等静态资源 |
| `AGENTS.md` | AI 维护顺序、验证和权限边界 |

只长期保留 **main**。每项任务从最新 main 建短期分支，提交 PR，审核合入后自动删除分支。常用命名为 `docs/主题`、`fix/主题`、`publish/issue-N`。每次 PR 的目标分支固定为 main。

合入 main 会触发 GitHub Pages 部署。编刊需更新正文、配置里的侧边栏和本页近期周刊，运行构建并预览后由负责人审核发布。

<details>
<summary>正文格式与卡片容器</summary>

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

</details>

网站基于 [VitePress](https://vitepress.dev/) 和 GitHub Pages。内容反馈与勘误请[提交 Issue](https://github.com/kingdream-cn/embodied-ai-weekly/issues)。
