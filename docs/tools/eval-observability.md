---
title: 评估与可观测工具选型
icon: chart
category:
  - 工具
tag:
  - Evaluation
  - Observability
---

# 评估与可观测工具选型

## 适用阶段

- **PoC**：手工 + 表格管理 Golden Dataset。
- **Beta**：Trace 回放、失败样本分类。
- **生产**：回归门禁、漂移告警、cost per task 仪表盘。

## 代表工具

| 工具 | 强项 |
| --- | --- |
| LangSmith | LangChain 生态 Trace、数据集、实验 |
| Langfuse | 开源友好、自托管、成本追踪 |
| Braintrust | 评估实验、版本对比、协作评审 |
| Phoenix (Arize) | 检索可视化、嵌入漂移 |
| OpenTelemetry | 与现有 APM 统一，跨语言 |

## 选型标准

| 维度 | 问题 |
| --- | --- |
| Trace | 能否回放检索、工具、人审全链路 |
| 数据集 | 是否版本化 Golden Dataset |
| 回归 | CI/CD 能否阻断退化发布 |
| Judge | 是否支持 LLM-as-Judge + 人工校准 |
| 成本 | token / task 级计量 |
| 部署 | SaaS vs 私有化合规 |

## 企业风险

- 只看最终答案 → 无法定位检索/工具/生成哪环出错。
- 无发布阈值 → 效果退化仍上线。
- Judge 无 Rubric → 评审偏差不可控。
- Trace 存全量 Prompt → 合规风险。

## 推荐组合

| 阶段 | 组合 |
| --- | --- |
| 小团队 PoC | 表格 + Langfuse 免费层 |
| 工程化团队 | Langfuse 自托管 + CI 回归 |
| 已有 APM | OTel + 自定义 eval 服务 |

## 不适用情况

- 无稳定样本 → 先补 AIBP Ground Truth，再选平台。
- 一次性 Demo 无上线计划 → 轻量表格即可，不必上全栈。

## 对应专栏

- [15 评估与可观测](../guide/15-evaluation-observability.md)
- [RAG 评估 Skill](/skills/rag-eval-skill.md)
