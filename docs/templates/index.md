---
title: FDE 交付模板库
icon: file
category:
  - 模板
tag:
  - 场景卡
  - PoC
  - 上线门禁
---

# FDE 交付模板库

模板库用于把 FDE 的工作变成可复制交付物。每个模板都可以直接复制到项目文档、客户提案、作品集或团队 playbook 中。

## 核心模板清单

| 模板 | 对应章节 | 用途 |
| --- | --- | --- |
| 业务访谈提纲 | [05](../guide/05-customer-discovery.md) | 客户发现和需求澄清 |
| 当前流程图模板 | [06](../guide/06-process-mapping.md) | 还原人工流程和痛点 |
| FDE 场景卡 | [07](../guide/07-scenario-card.md) | 锁定 PoC 范围和验收指标 |
| 架构选择矩阵 | [08](../guide/08-architecture-selection.md) | 判断 RAG、Workflow、Agent 或自动化 |
| 业务对象模型 | [09](../guide/09-lightweight-ontology.md) | 建模对象、属性、关系、动作和权限 |
| RAG 工程方案 | [10](../guide/10-rag-engineering.md) | 设计解析、切分、检索和权限过滤 |
| 工具治理清单 | [12](../guide/12-mcp-tool-calling.md) | 管理 MCP、Tool Calling 和执行风险 |
| 知识库 ETL 表 | [13](../guide/13-etl-knowledge-base.md) | 管理采集、解析、增量和失败样本 |
| AI Gateway 方案 | [14](../guide/14-private-deployment-gateway.md) | 统一模型、权限、成本和审计 |
| Golden Dataset | [15](../guide/15-evaluation-observability.md) | 评估和回归测试 |
| 上线门禁清单 | [16](../guide/16-governance-compliance.md) | 生产发布前评审 |
| 作品集模板 | [19](../guide/19-career-portfolio.md) | FDE 转型和面试展示 |

## Skill 能力包

可复用交付 Skill（含 Prompt 与步骤）见 [Skill Registry](/skills/)：

| Skill | 用途 |
| --- | --- |
| [场景卡 Skill](/skills/scenario-card-skill.md) | 从访谈生成场景卡 |
| [RAG 评估 Skill](/skills/rag-eval-skill.md) | 生成 Golden Dataset |
| [工具审计 Skill](/skills/tool-audit-skill.md) | 工具权限审计表 |
| [上线门禁 Skill](/skills/launch-gate-skill.md) | 上线评审清单 |
| [作品集 Skill](/skills/portfolio-skill.md) | 整理作品集页面 |

## FDE 场景卡

```md
# FDE 场景卡

## 场景名称

## 使用人群

- 一线用户：
- 管理用户：
- 审核用户：

## 当前流程

## 痛点描述

## 输入资料

## 输出结果

## 权限边界

## 验收指标

## 不做什么

## 风险假设
```

## 工具治理清单

| 工具 | 类型 | 输入 | 输出 | 权限 | 审批 | 失败处理 | 是否可回滚 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | 查询型 | | | | | | |
| | 建议型 | | | | | | |
| | 执行型 | | | | | | |

## Golden Dataset 模板

| id | 用户任务 | 标准答案 / 期望行为 | 允许引用 | 期望工具调用 | 风险标签 | 人工备注 |
| --- | --- | --- | --- | --- | --- | --- |
| 001 | | | | | | |

## AI Gateway 审计字段

```text
trace_id
user_id
role
model
prompt_hash
knowledge_base_version
tool_calls
tokens
cost_per_task
risk_flag
approval_result
timestamp
```

## 上线门禁清单

```md
- [ ] 数据来源已确认。
- [ ] 数据已完成公开 / 内部 / 敏感 / 核心分级。
- [ ] 敏感数据已在进入模型前脱敏。
- [ ] 用户身份、角色权限、知识库权限和工具权限已确认。
- [ ] Golden Dataset 已通过最低阈值。
- [ ] 失败样本已记录并分类。
- [ ] 高风险动作已设置人审、审批、幂等和回滚。
- [ ] 模型、Prompt、知识库、工具和代码版本已固定。
- [ ] 日志、Trace、成本、延迟、告警和审计已开启。
- [ ] 用户培训、使用说明、责任边界和异常反馈机制已准备。
- [ ] 业务负责人已确认试用范围、验收指标和停用条件。
```

## FDE 作品集模板

```md
# 项目名称

## 一句话场景

## 当前流程和痛点

## AI 介入点

## 技术架构

## 数据、工具和权限

## 评估样本和指标

## 上线风险和回滚

## Demo 脚本

## 复盘和下一步
```
