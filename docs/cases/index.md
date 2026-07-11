---
title: FDE 行业 PoC 案例库
icon: lightbulb
category:
  - 案例
tag:
  - PoC
  - 行业案例
---

# FDE 行业 PoC 案例库

案例库用于训练 FDE 的迁移能力：同一套方法要能应用到制造、供应链、政企、财务、客服等不同现场。

完整案例讲解见 [17 五类高频行业 PoC 案例](../guide/17-industry-poc-cases.md)。

## 案例拆解框架

每个案例都按统一结构整理：

- 业务目标。
- 当前人工流程。
- 输入数据和知识资料。
- AI 介入点。
- 技术路径。
- 工具清单。
- 权限和风险。
- 评估指标。
- Demo 脚本。
- 上线门禁。
- 30 天落地计划。

## 首批五个案例

| 案例 | 行业 | 架构 | 数据类型 | 风险等级 | 适合读者 | 详情 |
| --- | --- | --- | --- | --- | --- | --- |
| [工厂运营日报智能体](factory-operation-report-agent.md) | 制造 | Workflow + RAG | 表格 + 文档 | 中 | 方案 / 工程 | [阅读](factory-operation-report-agent.md) |
| [跨境供应链风险 Agent](cross-border-supply-risk-agent.md) | 贸易 / 制造 | Agent + Tool | 订单 + 库存 + 物流 | 高 | 工程 / 交付 | [阅读](cross-border-supply-risk-agent.md) |
| [政企公文抽取 PoC](gov-document-extraction.md) | 政企 | OCR + 抽取 + RAG | PDF / Word | 高 | 政企 / 咨询 | [阅读](gov-document-extraction.md) |
| [财务报表智能分析 PoC](finance-report-analysis.md) | 财务 | 表格计算 + Workflow | Excel | 高 | 财务 / 数据 | [阅读](finance-report-analysis.md) |
| [客服工单智能分流 PoC](customer-ticket-routing.md) | 客服 | 分类 + RAG | 工单 + FAQ | 中 | 产品 / 运营 | [阅读](customer-ticket-routing.md) |

### 速览表（原索引）

| 案例 | 适合行业 | 推荐架构 | 核心价值 |
| --- | --- | --- | --- |
| 工厂运营日报智能体 | 制造、工厂管理、运营分析 | Workflow + RAG + 表格工具 | 缩短日报生成时间，提升异常识别和待办跟进 |
| 跨境供应链风险 Agent | 贸易、物流、采购、制造 | Agent + 工具调用 + 风险规则 | 提前识别交付风险，生成处理建议 |
| 政企公文抽取 PoC | 政企、园区、集团行政 | 文档解析 + 抽取 + RAG 溯源 | 自动生成事项台账和责任分解表 |
| 财务报表智能分析 PoC | 财务、经营分析、投后管理 | 表格解析 + 指标计算 + Workflow | 发现异常、趋势和经营风险 |
| 客服工单智能分流 PoC | 客服、售后、电商、SaaS | 分类 + RAG + Workflow | 提升分流、知识推荐和转人工效率 |

## 新增案例时必须补齐

| 维度 | 必填内容 |
| --- | --- |
| 场景 | 一句话任务、目标用户、当前流程 |
| 数据 | 文档、表格、系统、日志、样例 |
| 架构 | RAG、Workflow、Agent、MCP、AI Gateway |
| 工具 | 查询型、建议型、执行型工具 |
| 治理 | 权限、脱敏、人审、审计、回滚 |
| 评估 | Golden Dataset、Trace、业务指标 |
| 商业 | ROI、验收、上线范围、复购机会 |

## 案例写作模板

```md
## 案例名称

### 一句话场景

### 当前流程

### 输入数据

### AI 介入点

### 技术架构

### 工具清单

### 权限与风险

### 评估指标

### Demo 脚本

### 上线门禁

### 30 天计划
```

## 选题优先级

优先收录：

- 有明确业务价值的场景。
- 能获取样例数据的场景。
- 可在小范围验证的场景。
- 能训练工具调用和评估治理的场景。
- 能沉淀成作品集或客户提案的场景。
