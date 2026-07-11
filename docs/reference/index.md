---
title: FDE 资料索引
icon: link
category:
  - 资料
tag:
  - 术语表
  - 工具
  - 参考来源
---

# FDE 资料索引

资料索引用于沉淀 FDE 学习和交付中的术语、工具、岗位画像和事实来源。涉及岗位、产品、价格、政策和模型能力时，应回到官方资料或企业实际要求核对。

## 核心术语

| 术语 | 简要解释 |
| --- | --- |
| FDE | Forward Deployed Engineer，嵌入客户现场并交付生产系统的工程角色 |
| Applied AI Engineer | 应用 AI 工程师，常与 FDE 能力重叠 |
| DeployCo | 面向企业客户提供深度 AI 部署和工程交付的组织形态 |
| Technical Scoping | 技术定界，确定做什么、不做什么、怎么验收 |
| PoC | Proof of Concept，验证某个业务场景是否可行的最小闭环 |
| Secure RAG | 遵守源系统权限、可审计、可溯源的企业级 RAG |
| MCP | Model Context Protocol，用于连接模型与工具/资源的开放协议 |
| MCP Gateway | 统一管理 MCP 工具注册、调用、权限、审计和版本的网关 |
| Tool Calling | 模型调用外部函数、API 或工具的能力 |
| AI Gateway | 统一管理模型调用、权限、限流、审计和成本的网关层 |
| Golden Dataset | 用于评估系统效果的标准样本集 |
| Evaluation as Infrastructure | 把评估、回归和监控作为生产基础设施 |
| Trace | 记录一次 AI 任务从输入到输出的完整链路 |
| Cost per Task | 单次业务任务的综合 AI 成本 |
| Human-in-the-loop | 人在关键节点确认、审批或接管 |

## 工具地图

| 类别 | 典型工具或组件 | FDE 关注点 |
| --- | --- | --- |
| 模型 | DeepSeek、通义千问、智谱 GLM、Kimi、豆包、混元、文心、OpenAI、Anthropic | 成本、延迟、上下文、结构化输出、私有化 |
| RAG | LlamaIndex、LangChain、pgvector、Milvus、Weaviate、Elasticsearch | 解析、切分、检索、权限、引用、评估 |
| Agent 编排 | LangGraph、AutoGen、CrewAI、Dify、Coze | 状态、循环、人审、异常恢复、可观测 |
| MCP / 工具 | MCP Server、MCP Gateway、API Gateway | 工具 Schema、权限、审计、版本和执行风险 |
| 评估可观测 | LangSmith、Langfuse、Braintrust、Phoenix、HoneyHive、OpenTelemetry | Golden Dataset、Trace、回归测试、漂移监控 |
| 部署 | Docker Compose、Kubernetes、Nginx、API Gateway | 私有化、网关、日志、回滚、成本 |
| 企业入口 | 飞书、钉钉、企业微信、Web 表单、邮件 | 权限、通知、人审和业务采用 |

## 资料分类

后续资料会按以下分类持续补充：

- FDE 岗位和招聘画像。
- DeployCo 与模型公司部署层。
- Applied AI Engineer 面试和作品集。
- RAG 工程最佳实践。
- Agent 与 Workflow 编排。
- MCP 和工具调用治理。
- AI Gateway 与企业权限治理。
- 国产模型和私有化部署。
- 数据合规、隐私保护和 AIGC 审计。
- 企业 AI 项目管理、ROI、验收和变更控制。

## 官方来源清单

> **最后核对：2026-07-11**。下列为撰写专栏时的优先引用来源；产品能力、招聘要求与并购状态会变化，商业决策前请回到官网核对。

### 岗位与组织（官方）

| 主题 | 建议来源 | 事实状态 |
| --- | --- | --- |
| OpenAI Deployment Company | OpenAI 官网新闻与招聘页 | 已公开运营信号 |
| OpenAI 收购 Tomoro | OpenAI 官方公告、Tomoro 公开声明 | **已宣布，待交割**（截至 2026-07-11） |
| Anthropic Applied AI | Anthropic careers / 工程博客 | 团队在招，职责以 JD 为准 |
| Databricks Forward Deployed | Databricks careers、Professional Services 页面 | billable 现场交付模式 |
| Salesforce AI Deployment Pod | Salesforce careers | Strategist + Engineer 双角色 |
| Google Cloud Agent Launchpad | Google Cloud 官方发布 | 企业 Agent 部署计划 |
| Adobe × WPP × Accenture FDE Practice | 三方联合新闻稿 | 联合交付模式 |
| Palantir FDE | Palantir careers、公开方法论 | 长期 FDE 样板 |

### 协议与工程（官方文档）

| 主题 | 建议来源 |
| --- | --- |
| MCP | modelcontextprotocol.io 规范与变更日志 |
| OpenTelemetry | opentelemetry.io 文档 |
| 各模型 API | 对应厂商官方文档与定价页 |

### 二手趋势（非官方，需标注）

| 来源类型 | 使用方式 |
| --- | --- |
| 招聘聚合站（如 LinkedIn、Levels、第三方爬虫） | 仅作关键词热度参考，不作精确增长率 |
| 行业媒体转述 | 与官方来源交叉验证 |
| 社区帖与访谈 | 标注“观点/个案”，不作行业定论 |

## 事实核对原则

- 岗位趋势优先引用公司官网、招聘页面和公开访谈。
- 产品能力优先引用官方文档和版本说明。
- 合规政策优先引用法律法规、监管机构和企业内控要求。
- 工具对比应标注测试环境、数据集和时间。
- 对不确定信息使用“可能、通常、建议”而不是绝对判断。

## 待补充资料

- ~~海外 FDE 岗位样本~~ → 见 [职业转型 / 海外岗位](/career/overseas-fde-roles.md)
- 国内企业 AI 落地岗位样本
- DeployCo 公司和组织模式观察
- ~~FDE 作品集示例~~ → 见 [作品集指南](/career/portfolio-guide.md)
- 企业 AI PoC 验收指标库
- 行业场景数据字段样例
