---
title: MCP 与 Tool Calling 选型
icon: plugin
category:
  - 工具
tag:
  - MCP
  - Tool Calling
---

# MCP 与 Tool Calling 选型

## 适用阶段

- **PoC**：连接 1–3 个查询型工具验证价值。
- **Beta**：Tool Registry、权限与审计。
- **生产**：MCP Gateway、熔断、Policy-as-code。

## 代表组件

| 组件 | 作用 |
| --- | --- |
| MCP Server | 把数据库、API、文件系统暴露为模型可调用资源 |
| Tool Registry | 登记工具 Schema、版本、负责人 |
| API / MCP Gateway | 统一鉴权、限流、审计、路由 |
| Function Calling | 模型厂商原生工具调用协议 |

## 选型标准

| 维度 | 问题 |
| --- | --- |
| Schema | 输入输出是否严格、可验证 |
| 权限 | 用户/角色/数据行级控制 |
| 审批 | 执行型工具是否可人审 |
| 幂等 | 重复调用是否安全 |
| 回滚 | 失败能否补偿或撤销 |
| 审计 | 是否记录 trace_id 与参数摘要 |

## 企业风险

| 风险 | 后果 |
| --- | --- |
| 工具过度授权 | 越权查询或修改核心数据 |
| 无幂等设计 | 重复扣款、重复下单 |
| 明文日志 | 敏感参数泄漏 |
| 无熔断 | Agent 异常循环调用 API |

## 推荐组合

- **查询型 PoC**：MCP Server（只读 SQL）+ Gateway 鉴权。
- **企业上线**：MCP Gateway + OPA 策略 + Langfuse Trace。
- **混合云**：内网 MCP + 外网模型经 AI Gateway 代理。

## 不适用情况

- 无需外部系统 → 不必上 MCP，减少攻击面。
- 工具逻辑极简单且固定 → 硬编码 API 客户端即可。
- 客户无 API 文档与测试环境 → 先补数据/系统集成 discovery。

## 对应专栏

- [12 MCP 与工具治理](../guide/12-mcp-tool-calling.md)
- [16 治理与合规](../guide/16-governance-compliance.md)
- [工具审计 Skill](/skills/tool-audit-skill.md)
