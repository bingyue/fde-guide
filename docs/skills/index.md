---
title: FDE Skill Registry
icon: magic
category:
  - Skill
tag:
  - 交付能力包
---

# FDE Skill Registry

Skill 是**可复用交付能力包**：明确输入、步骤、Prompt、工具、权限、输出与失败处理。可在 Cursor、Claude、内部 Agent 或人工 playbook 中调用。

## 使用说明

1. 按项目阶段选择 Skill（发现 → 评估 → 治理 → 作品集）。
2. 复制 Prompt 模板，填入客户上下文。
3. 输出对齐 [模板库](/templates/) 中的标准表格。
4. 高风险结论必须经人审，Skill 不替代合规审批。

## Skill 目录

| Skill | 输入 | 输出 | 对应章节 |
| --- | --- | --- | --- |
| [场景卡 Skill](/skills/scenario-card-skill.md) | 流程、痛点、数据 | FDE 场景卡 | [07](../guide/07-scenario-card.md) |
| [RAG 评估 Skill](/skills/rag-eval-skill.md) | 问题、答案、引用 | Golden Dataset | [15](../guide/15-evaluation-observability.md) |
| [工具审计 Skill](/skills/tool-audit-skill.md) | 工具清单、Schema | 权限审计表 | [12](../guide/12-mcp-tool-calling.md) |
| [上线门禁 Skill](/skills/launch-gate-skill.md) | PoC 方案 | 上线评审清单 | [16](../guide/16-governance-compliance.md) |
| [作品集 Skill](/skills/portfolio-skill.md) | 项目材料 | 作品集页面 | [19](../guide/19-career-portfolio.md) |

## 与模板库的关系

- **模板库**：空白表格与检查清单，供人工填写。
- **Skill**：带 Prompt 与步骤的“如何填写”指南，可半自动生成为草稿。

模板库入口：[FDE 交付模板库](/templates/)。
