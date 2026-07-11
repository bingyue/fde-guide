---
title: RAG 工具选型
icon: search
category:
  - 工具
tag:
  - RAG
  - 向量库
---

# RAG 工具选型

## 适用阶段

- **原型**：验证检索能否回答业务问题。
- **PoC**：接入样例知识库、权限过滤和引用溯源。
- **生产**：解析质量、增量更新、评估回归与审计。

## 代表工具

| 类别 | 工具 | 特点 |
| --- | --- | --- |
| 框架 | LlamaIndex、LangChain | 编排灵活，适合工程化 PoC |
| 低代码 | FastGPT、MaxKB、Dify 知识库 | 上手快，适合 L1 平台 Demo |
| 向量库 | Milvus、pgvector、Elasticsearch | 规模、混合检索、运维成本各异 |
| 解析 | Unstructured、自建 OCR/表格解析 | 决定 RAG 上限 |

## 选型标准

| 维度 | 问题 |
| --- | --- |
| 解析质量 | PDF/表格/扫描件还原率 |
| 切分策略 | 是否支持业务语义切分 |
| 检索 | 向量、关键词、混合、Rerank |
| 权限 | 能否按部门/角色/密级过滤 |
| 引用 | 页码、条款、版本可追溯 |
| 运维 | 增量更新、重建索引、监控 |

## 企业风险

- 只做向量检索不做权限 → 数据泄漏。
- 忽略解析与切分 → 引用准确率虚高。
- 无版本管理 → 旧制度与新制度混答。
- 无 Golden Dataset → 无法证明上线效果。

## 推荐组合

| 场景 | 组合 |
| --- | --- |
| 内网制度问答 | pgvector + 自研解析 + 国产模型 + AI Gateway |
| 大规模文档库 | Milvus + 混合检索 + Langfuse 评估 |
| 快速验证 | Dify/FastGPT + 样例 CSV + 20 条评估样本 |

## 不适用情况

- 规则 100% 明确、无需语义检索 → 优先 SQL/规则引擎。
- 无样例数据且客户不愿提供 → 先补 discovery，不上 RAG。
- 强实时数仓分析 → 应用 BI + 指标工具，而非文档 RAG。

## 对应专栏

- [10 RAG 工程](../guide/10-rag-engineering.md)
- [13 知识库 ETL](../guide/13-etl-knowledge-base.md)
- [15 评估与可观测](../guide/15-evaluation-observability.md)
