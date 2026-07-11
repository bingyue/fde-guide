---
title: FDE 面试准备
icon: comment
category:
  - 职业
---

# FDE 面试准备

## 面试结构（常见）

| 环节 | 考察点 | 准备方法 |
| --- | --- | --- |
| Discovery | 模糊需求拆解 | 练场景卡 + 访谈提纲 |
| 系统设计 | RAG/Agent/权限 | 画架构 + _trade-off_ 叙述 |
| Coding / Prototype | 快速集成 | Python/TS API、简单 RAG |
| Eval & Safety | Golden Dataset、脱敏 | 准备样本表与门禁故事 |
| Behavioral | 客户冲突、差旅、失败 | STAR-FDE 故事库 |
| Production rollout | 上线、回滚、adoption | 引用真实或脱敏 PoC |

## 高频题与答题框架

### 1. 给客户一个模糊需求，你怎么开始？

→ 访谈对象列表 → JTBD → 场景卡 → PoC 范围与不做什么 → 周度 Demo 节奏。

### 2. RAG vs Agent vs Workflow？

→ 规则明确用自动化；知识问答用 RAG；多步工具用人审 Agent；用 [08 架构矩阵](/guide/08-architecture-selection.md)。

### 3. 工具调用失败怎么办？

→ 重试、降级、转人工、熔断；Trace 定位；幂等与审批。

### 4. 如何评估 Agent？

→ 五类 Golden Dataset、组件/任务/业务三层（或五层）指标、回归门禁。

### 5. 如何向非技术客户解释幻觉？

→ 概率性、引用溯源、人审点、停用条件；预期管理话术。

### 6. 敏感数据怎么处理？

→ 分级、脱敏在进模型前、网关、审计 hash、私有化路由。

### 7. 现场经验如何反哺产品？

→ 失败样本库、模板、Skill、组件需求单、变更池统计。

## 系统设计题 checklist

- [ ] 用户角色与权限。
- [ ] 数据源与更新频率。
- [ ] 模型路由与成本。
- [ ] 评估与发布阈值。
- [ ] 高风险动作人审。
- [ ] 可观测与回滚。

## 差旅与客户沟通

准备 2 个故事：

- **建立信任**：Kickoff、周度 Demo、透明失败样本。
- **艰难对话**：范围裁剪、变更池、延期与风险书面化。

## 30 天冲刺计划

| 周 | 任务 |
| --- | --- |
| 1 | 复习 01–04 章 + 岗位对比 |
| 2 | 做 1 个迷你 PoC + 20 条样本 |
| 3 | 系统设计 mock + 工具审计表 |
| 4 | 作品集定稿 + mock interview |

## 延伸阅读

- [19 职业章节](/guide/19-career-portfolio.md)
- [海外岗位样本](/career/overseas-fde-roles.md)
