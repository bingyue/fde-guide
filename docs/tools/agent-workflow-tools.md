---
title: Agent / Workflow 工具选型
icon: diagram
category:
  - 工具
tag:
  - Agent
  - Workflow
---

# Agent / Workflow 工具选型

## 适用阶段

- **原型**：单 Agent 或线性 Workflow 演示。
- **PoC**：多节点、人审、工具调用与状态持久化。
- **生产**：可观测、异常恢复、版本化与回归门禁。

## 代表工具

| 工具 | 定位 | FDE 关注点 |
| --- | --- | --- |
| LangGraph | 代码级状态图编排 | 复杂分支、循环、人审节点 |
| Dify | 可视化 Workflow + Agent | 快速 PoC、运营配置 |
| Coze | 低代码 Bot / Workflow | 国内外部署差异、插件生态 |
| n8n / Make | 自动化编排 | 系统集成、定时任务、非 LLM 节点 |
| AutoGen | 多 Agent 对话 | 研究型 PoC，生产需额外治理 |

## 选型标准

| 维度 | 问题 |
| --- | --- |
| 状态 | 任务中断能否恢复 |
| 人审 | 是否支持暂停等待审批 |
| 工具 | MCP / Function Calling 集成方式 |
| 可观测 | Trace、日志、成本是否开箱 |
| 部署 | 私有化、多租户、版本发布 |
| 运营 | 业务方能否调 Prompt/规则 |

## 企业风险

- 无状态机设计 → 长任务失败不可恢复。
- 执行型工具无审批 → 资金/对外动作风险。
- 低代码平台锁定 → 难升 L3 工程化。
- 多 Agent 无治理 → 成本与幻觉放大。

## 推荐组合

| 场景 | 组合 |
| --- | --- |
| 供应链风险 Agent | LangGraph + 工具 API + 审批节点 |
| 运营日报 Workflow | Dify Workflow + 表格工具 + RAG |
| 系统集成自动化 | n8n 触发 + LLM 节点 + 企业 IM |

## 不适用情况

- 单轮问答、无工具 → 普通 RAG 或聊天即可。
- 强确定性批处理 → 传统 ETL + 规则。
- 客户禁止外网 SaaS → 避免纯云端 Coze/Dify 公有实例。

## 对应专栏

- [11 Agent / Workflow](../guide/11-agent-workflow.md)
- [08 架构选择](../guide/08-architecture-selection.md)
- [16 治理与合规](../guide/16-governance-compliance.md)
