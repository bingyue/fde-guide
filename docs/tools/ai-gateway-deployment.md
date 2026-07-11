---
title: AI Gateway 与部署选型
icon: server
category:
  - 工具
tag:
  - 部署
  - AI Gateway
---

# AI Gateway 与部署选型

## 适用阶段

| 阶段 | 部署形态 |
| --- | --- |
| 原型 | 本地脚本 + CSV |
| PoC | Docker Compose + 内网服务器 |
| Beta | 后端服务 + Postgres + Redis + 向量库 + 网关 |
| 生产 | Kubernetes + 统一身份 + 日志采集 + 审计 |

## 代表组件

| 组件 | 作用 |
| --- | --- |
| Docker Compose | PoC 快速拉起全栈 |
| Kubernetes | 生产弹性、灰度、密钥管理 |
| AI Gateway / API Gateway | 模型路由、鉴权、限流、成本 |
| Postgres | 业务数据、会话、元数据 |
| Redis | 缓存、队列、限流计数 |
| MinIO | 对象存储、文档原件 |
| Nginx / Ingress | 入口 TLS、路由 |

## 选型标准

| 维度 | 问题 |
| --- | --- |
| 身份 | SSO、RBAC 是否与现有 IAM 对接 |
| 密钥 | 模型 Key 是否集中托管 |
| 观测 | 日志、指标、Trace 是否统一 |
| 回滚 | 镜像/配置版本能否快速切换 |
| 成本 | 按任务统计而非仅 token |
| 信创 | 硬件、OS、中间件合规清单 |

## 企业风险

- 各服务直连模型 API → 密钥散落、无法审计。
- PoC Compose 直接上生产 → 无高可用与密钥轮换。
- 无数据库备份 → 知识库元数据丢失。
- 忽略 Redis/队列持久化 → 长任务状态丢失。

## 推荐组合

- **内网 PoC**：Compose（API + pgvector + MinIO + 国产模型推理）。
- **部门 Beta**：单集群 K8s + AI Gateway + Langfuse。
- **集团生产**：多环境 K8s + 中心化网关 + OTel + WAF。

## 不适用情况

- 纯离线单次脚本 → 不必上 K8s。
- 客户已有成熟 MLOps 平台 → 接入其网关而非自建。

## 对应专栏

- [14 私有化部署与 AI Gateway](../guide/14-private-deployment-gateway.md)
- [国产模型选型](/tools/domestic-models.md)
