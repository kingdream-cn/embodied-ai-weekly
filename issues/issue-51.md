---
title: "2026具身周刊 - 第 51 期"
date: 2026-12-14
description: "本期介绍机器人技能如何以可执行文档交付、Robot-Use Agent 的仿真训练与真机表现，以及真实场景推理数据集的任务状态标注。"
tags:
  - 技能框架
  - 仿真到真机
  - 物理推理数据
  - 动作重定向
cover: /images/issue-51/cover.webp
---

# 2026具身周刊 - 第 51 期

> 📅 **发布时间**：2026-12-14 &nbsp;|&nbsp; 🏷️ **核心议题**：机器人技能框架、仿真到真机、物理推理数据

---

## 🛠️ 开源项目 & 行业案例

::: card opensource
### 1. [Unitree RobotSkills：以 SKILL.md 和工具代码封装机器人任务](https://github.com/unitreerobotics/unitree_robotskills)

- **核心亮点：** Unitree RobotSkills 将任务说明写入 SKILL.md，并配套可调用工具，由 Agent 读取技能、获取场景信息并执行机器人任务。项目将“新增任务”作为可维护的技能包交付，而非为每个任务单独训练一套策略。
- **团队参考：** 一个技能由任务说明和代码工具构成，可交给Codex、Claude Code等Agent逐步执行；导航、绘画、下棋等技能分别列出机器人与模型配置。官方同时标出六项R1-D家务技能仍待端到端真机验证，演示视频也删减了部分推理和网络等待时间。
- **载体：** GitHub 官方仓库 · 约8分钟速览

![图源：Unitree RobotSkills 官方仓库 · 技能包与多机协同架构](/images/issue-51/unitree-robotskills.webp)
:::

::: card opensource
### 2. [AGIBOT WORLD 2026 Release 4：面向真实场景的具身物理推理数据](https://agibot.com/news/newsroom/post-129)

- **核心亮点：** AGIBOT WORLD 2026 Release 4 聚焦 Physical Reasoning：围绕物品数量、遮挡、空间占用与任务进度变化，记录机器人如何判断前置条件、选择下一步并推进真实场景任务；Task Frame、子任务区间、动作步骤与空间标注把目标和执行过程关联起来。
- **团队参考：** 这期数据的重点是把“当前状态下该做什么、先做什么”作为标注对象，并把高层目标、任务阶段和具体动作对齐。它适合用于理解物理推理数据的组织方式；官方公告发布于2026年10月，属于方法与数据集背景资料，并非本周新发布。
- **载体：** AGIBOT 官方公告 · 约8分钟速读
:::

::: card opensource
### 3. [ROTO：用全轨迹 SQP 将人体动作重定向到人形机器人](https://github.com/qiayuanl/roto)

- **核心亮点：** ROTO 将输入人体动作序列作为整体进行 SQP 优化，重定向到 MuJoCo 人形机器人；求解中把关节范围、固定肌腱约束、关节速度和地面约束作为硬约束。仓库列出 Unitree G1 与 AgiBot A3 Ultra 配置。
- **团队参考：** 它将关节、固定肌腱、速度和地面约束施加于每次SQP迭代，输出带根部位姿与关节序列的npz轨迹，供机器人动作跟踪策略训练使用。项目定位是动作数据重定向，所列约束并不等同于已经验证真机的动力学与控制性能。
- **载体：** GitHub 项目 · 约8分钟速览

![图源：ROTO 官方仓库 · Unitree G1 零穿模动作重定向对比](/images/issue-51/roto.webp)
:::

---

## 📑 顶会前沿 & 论文速递

::: card paper
### 1. [Neso：通过仿真强化学习训练 Robot-Use Agent](https://arxiv.org/abs/2612.02557)

- **核心亮点：** Neso 将任务指令、RGB 观测和机器人状态输入语言模型，由模型直接给出末端指令并读取执行反馈。官方仓库公开4B与27B模型入口；27B模型在仿真中强化学习后，未做真机微调，在OpenArm四项任务中完成12/40次试验。
- **团队参考：** 训练通过可验证的物理进度、树状课程和分阶段退火，为部分完成的轨迹提供学习信号；4B模型则先学习27B模型的成功轨迹，再继续强化学习。原文区分了机器人末端指令与底层执行接口，真机12/40是四项任务各10次的作者试验结果。
- **载体：** arXiv 论文 · 约12分钟速读

![图源：Neso 论文 · 仿真强化学习与跨本体迁移总览](/images/issue-51/neso.webp)
:::
