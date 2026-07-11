---
title: FDE 落地工具指南
icon: tool
category:
  - 工具
tag:
  - 选型
  - 交付阶段
---

# FDE 落地工具指南

按交付阶段组织工具入口，帮助 FDE 在 PoC → Beta → 生产路径中做轻量选型。**不替代企业采购评审**，具体版本与许可以官方文档为准。

## 按交付阶段选型

| 阶段 | 优先关注 | 代表栏目 |
| --- | --- | --- |
| 发现与原型 | 低代码平台、快速 Demo | [Agent / Workflow 工具](/tools/agent-workflow-tools.md) |
| 知识检索 | 解析、向量库、混合检索 | [RAG 工具](/tools/rag-tools.md) |
| 工具连接 | MCP、API 网关、权限 | [MCP 与 Tool Calling](/tools/mcp-tool-calling.md) |
| 评估上线 | Trace、回归、Judge | [评估与可观测](/tools/eval-observability.md) |
| 私有化 | 容器、网关、存储 | [AI Gateway 与部署](/tools/ai-gateway-deployment.md) |
| 国产化 | 国产模型与私有化 | [国产模型选型](/tools/domestic-models.md) |

## 选型矩阵（速查）

| 需求 | 常见组合 | 对应专栏 |
| --- | --- | --- |
| 制度问答 PoC | Dify/FastGPT + pgvector + 国产模型 | [10 RAG](../guide/10-rag-engineering.md) |
| 多步业务 Agent | LangGraph + MCP Gateway + Langfuse | [11 Agent](../guide/11-agent-workflow.md)、[12 MCP](../guide/12-mcp-tool-calling.md) |
| 企业上线 | K8s + AI Gateway + OTel + 回归门禁 | [14 部署](../guide/14-private-deployment-gateway.md)、[15 评估](../guide/15-evaluation-observability.md) |
| 政企私有化 | 国产模型 + Milvus + 内网 Compose | [14](../guide/14-private-deployment-gateway.md)、[16 治理](../guide/16-governance-compliance.md) |

## 选型原则

1. **先场景后工具**：用场景卡锁定范围，再选工具。
2. **先可验证后平台化**：L1 平台 Demo 验证价值，再升 L3 工程化。
3. **评估与权限同步建设**：不要等上线再补 Trace 和网关。
4. **记录版本与环境**：工具对比应标注测试时间、数据集和部署环境。

## 子指南目录

- [RAG 工具选型](/tools/rag-tools.md)
- [Agent / Workflow 工具](/tools/agent-workflow-tools.md)
- [MCP 与 Tool Calling](/tools/mcp-tool-calling.md)
- [评估与可观测](/tools/eval-observability.md)
- [AI Gateway 与部署](/tools/ai-gateway-deployment.md)
- [国产模型选型](/tools/domestic-models.md)
