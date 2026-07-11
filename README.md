# FDE Guide

面向**前沿部署工程师（Forward Deployed Engineer / FDE）**的系列教学专栏与资讯网站。

> 关注的不是「做一个好看的 AI Demo」，而是从真实业务问题出发，完成客户发现、技术定界、系统设计、生产交付、效果评估和持续运营。

**在线阅读**：[github.com/bingyue/fde-guide](https://github.com/bingyue/fde-guide) · 配套能力库：[github.com/bingyue/fde-skills](https://github.com/bingyue/fde-skills)

---

## 这是什么

FDE Guide 是一套按**专栏方式**组织的中文实践课程，帮助开发者、解决方案人员、实施团队和企业 AI 负责人，把大模型能力真正部署到业务现场。

每章按「**真实问题 → 现场案例 → 方法框架 → 实操任务 → 交付物**」的节奏编写，读完一章就能产出场景卡、架构图、评估表、上线门禁或作品集材料——类似极客时间、得到专栏的学习体验，但聚焦企业 AI 落地。

### 解决的核心问题

企业 AI 项目经常卡在 Demo 之后：

| 卡点 | 专栏如何帮你 |
| --- | --- |
| 需求模糊，客户说「我要做智能体平台」 | 咨询式拆解、问题树、场景卡、PoC 范围界定 |
| 数据不干净、流程不显性 | 业务访谈、流程图、AI 介入点识别 |
| 权限不清晰、集成很复杂 | MCP 工具治理、AI Gateway、私有化部署 |
| 用户不信任、验收标准模糊 | Golden Dataset、EDD 评估、上线门禁 |
| PoC 成功但没人用 | 采纳增长、周度 Demo、客户成功指标 |
| 做完项目无资产沉淀 | 模板库、Skill 能力包、作品集方法论 |

---

## 适合谁

| 背景 | 你会获得什么 |
| --- | --- |
| **开发 / 全栈工程师** | 从按需求写功能，升级为能定义问题、设计系统、交付生产 AI 能力 |
| **算法 / 数据工程师** | 把模型指标转化为业务效果、系统集成和用户采纳结果 |
| **售前 / 解决方案 / 咨询顾问** | 从演示和报告走向可运行系统、评估结果和上线闭环 |
| **实施 / 运维 / 项目经理** | 掌握数据、权限、部署、验收和变更管控方法 |
| **产品 / 客户成功 / 运营** | 理解场景选择、用户采用、ROI 和长期运营 |
| **企业 AI 负责人** | 搭建内部 FDE 能力、AI 轻改造小队或可复制的行业交付资产 |

---

## 内容地图

```text
docs/
├── guide/          # 20 章 FDE 系列教学专栏（核心）
├── tools/          # 落地工具选型（RAG、Agent、MCP、评估、部署、国产模型）
├── skills/         # 可复用交付 Skill 能力包索引
├── career/         # 海外岗位、转型路径、作品集与面试
├── cases/          # 五个行业 PoC 案例详情
├── templates/      # 场景卡、PoC 方案、评估集、上线门禁模板
├── radar/          # FDE 岗位、DeployCo、企业 AI 服务化资讯
├── reference/      # 术语表、工具清单、官方资料与事实来源
└── community/      # 共建路线图与贡献方向
```

### 你会在这里看到什么

| 模块 | 说明 | 入口 |
| --- | --- | --- |
| **20 章专栏** | 角色 → 业务共创 → 工程交付 → 生产治理 → 商业化与职业 | [学习路线](./docs/guide/00-overview.md) |
| **工具指南** | RAG、Agent、MCP、评估、部署与国产模型轻量选型 | [tools/](./docs/tools/index.md) |
| **Skill 能力包** | 场景卡、评估、工具审计、上线门禁、作品集等可复用交付 Skill | [skills/](./docs/skills/index.md) |
| **职业转型** | 海外 FDE 岗位、Applied AI 对比、咨询转型、作品集与面试 | [career/](./docs/career/index.md) |
| **行业案例** | 工厂日报、供应链风险、公文抽取、财务分析、客服分流 | [cases/](./docs/cases/index.md) |
| **模板库** | 场景卡、访谈提纲、PoC 方案、评估集、上线评审模板 | [templates/](./docs/templates/index.md) |
| **资讯雷达** | FDE 岗位、DeployCo、Agent 治理工具栈与企业 AI 服务化趋势 | [radar/](./docs/radar/index.md) |
| **资料索引** | FDE 术语、官方资料、事实来源与持续更新清单 | [reference/](./docs/reference/index.md) |

---

## 推荐学习路径

### 路径一：第一次了解 FDE

先读 [学习路线](./docs/guide/00-overview.md)，再看：

- [从模型红利到落地红利](./docs/guide/01-why-fde.md)
- [FDE 与传统岗位的边界](./docs/guide/02-role-boundary.md)
- [海外岗位、DeployCo 与企业 AI 服务化](./docs/guide/03-job-market-deployco.md)

**目标**：判断自己是否适合转向 FDE / Applied AI Engineer / 企业 AI 部署岗位。

### 路径二：准备做第一个企业 AI PoC

从 [业务访谈与客户发现](./docs/guide/05-customer-discovery.md) 开始，完成流程拆解、场景卡、架构选择，再进入：

- [RAG 最小工程链路](./docs/guide/10-rag-engineering.md)
- [Agent / Workflow 状态机](./docs/guide/11-agent-workflow.md)

**目标**：把模糊 AI 需求变成可演示、可评估、可上线试用的最小闭环。

### 路径三：面向生产系统交付

重点阅读：

- [MCP、Tool Calling 与工具治理](./docs/guide/12-mcp-tool-calling.md)
- [私有化部署、AI Gateway 与 API 权限](./docs/guide/14-private-deployment-gateway.md)
- [评估基础设施与可观测](./docs/guide/15-evaluation-observability.md)
- [治理、合规与上线门禁](./docs/guide/16-governance-compliance.md)

**目标**：建立可通过企业安全、合规、运维和业务验收的生产方案。

### 路径四：商业化与职业转型

阅读：

- [五类行业 PoC 案例](./docs/guide/17-industry-poc-cases.md)
- [商业化交付与 ROI](./docs/guide/18-commercial-delivery.md)
- [FDE 职业转型与作品集](./docs/guide/19-career-portfolio.md)

**目标**：输出客户提案、企业内部立项材料、FDE 作品集或 30 天行动计划。

---

## 20 章专栏目录

| 章 | 主题 | 核心产物 |
| ---: | --- | --- |
| 00 | [学习路线](./docs/guide/00-overview.md) | 个人学习路径和最终方案包 |
| 01 | [从模型红利到落地红利](./docs/guide/01-why-fde.md) | FDE 价值判断 |
| 02 | [FDE 与传统岗位边界](./docs/guide/02-role-boundary.md) | 角色边界图（四角色模型） |
| 03 | [岗位、DeployCo 与企业 AI 服务化](./docs/guide/03-job-market-deployco.md) | 岗位画像和机会地图 |
| 04 | [交付闭环与作品集标准](./docs/guide/04-delivery-mindset.md) | Discover → Deploy → Productize 闭环 |
| 05 | [业务访谈与客户发现](./docs/guide/05-customer-discovery.md) | 访谈提纲、JTBD、影子跟随 |
| 06 | [流程拆解与 AI 介入点](./docs/guide/06-process-mapping.md) | 流程图和痛点清单 |
| 07 | [场景卡与 PoC 范围](./docs/guide/07-scenario-card.md) | FDE 场景卡（三层 PoC 分级） |
| 08 | [RAG、Workflow、Agent 架构选择](./docs/guide/08-architecture-selection.md) | 架构选择矩阵 |
| 09 | [简化 Ontology 业务建模](./docs/guide/09-lightweight-ontology.md) | 业务对象模型 |
| 10 | [RAG 最小工程链路](./docs/guide/10-rag-engineering.md) | RAG 工程方案与失败模式 |
| 11 | [Agent / Workflow 状态机](./docs/guide/11-agent-workflow.md) | 任务编排图 |
| 12 | [MCP、Tool Calling 与工具治理](./docs/guide/12-mcp-tool-calling.md) | 工具清单与 Tool Registry |
| 13 | [知识库 ETL 与增量更新](./docs/guide/13-etl-knowledge-base.md) | ETL 流程 |
| 14 | [私有化部署与 AI Gateway](./docs/guide/14-private-deployment-gateway.md) | 部署和权限方案（信创适配） |
| 15 | [评估基础设施与可观测](./docs/guide/15-evaluation-observability.md) | Golden Dataset、EDD、Trace |
| 16 | [治理、合规与上线门禁](./docs/guide/16-governance-compliance.md) | Agent Registry、L0–L4 自治 |
| 17 | [行业 PoC 案例](./docs/guide/17-industry-poc-cases.md) | 行业方案卡 |
| 18 | [商业化交付与 ROI](./docs/guide/18-commercial-delivery.md) | ROI 和验收方案 |
| 19 | [职业转型与作品集](./docs/guide/19-career-portfolio.md) | 作品集和 30 天计划 |

---

## FDE 交付闭环

```text
发现问题 → 定义场景 → 设计方案 → 实现系统 → 验证效果 → 上线运营
   ↓          ↓          ↓          ↓          ↓          ↓
 访谈      场景卡      架构选择    RAG/Agent   Golden     上线门禁
 流程图    PoC范围     API设计     MCP/ETL     Dataset    回滚/采纳
```

完整学习后，建议形成一份**可展示的 FDE PoC 方案包**：

- 业务场景和角色边界
- 当前人工流程图与问题树
- FDE 场景卡与 PoC 核心假设
- RAG / Workflow / Agent 架构选择说明
- 数据清单、知识库 ETL 流程和工具清单
- 权限、审计、AI Gateway 和私有化部署方案
- Golden Dataset、失败样本、Trace 和评估指标
- 上线门禁、回滚和人工接管方案
- ROI、验收指标、Demo 脚本和 30 天行动计划

---

## 国内 FDE 核心方法论

专栏内容已吸收国内 FDE 交付实践中的高频框架：

| 框架 | 说明 | 主要章节 |
| --- | --- | --- |
| **FDE 四角色** | 业务咨询、架构操盘、AI 驯化、交付运营 | 02、04 |
| **DIVE 模型** | Diagnose → Identify → Validate → Embed | 05、07 |
| **EDD** | Evaluation-Driven Development，评估驱动开发 | 10、15 |
| **三层 PoC** | 平台 Demo → Vibe Coding → 工程化脚手架 | 07、10 |
| **AIBP 协作** | FDE + AIBP 双负责人，Ground Truth 归属 | 05、16 |
| **周度 Demo** | 进展、失败样本、风险与下一步计划 | 04、18 |
| **预期管理** | 概率性说明、人审策略、上线边界 | 05、16 |
| **资产化复制** | 场景卡、评估集、SOP、Skill 沉淀 | 04、19 |

更细的可复用 Skill 见配套仓库 [fde-skills](https://github.com/bingyue/fde-skills)。

---

## 五个行业案例

| 案例 | 场景 | 链接 |
| --- | --- | --- |
| 工厂运营日报 | 运营数据 → 异常解释 → 待办清单 | [factory-operation-report-agent](./docs/cases/factory-operation-report-agent.md) |
| 跨境供应链风险 | 订单交付风险识别与处理建议 | [cross-border-supply-risk-agent](./docs/cases/cross-border-supply-risk-agent.md) |
| 政企公文抽取 | 事项、责任部门、截止日期抽取 | [gov-document-extraction](./docs/cases/gov-document-extraction.md) |
| 财务报表分析 | 异常、趋势变化与经营风险 | [finance-report-analysis](./docs/cases/finance-report-analysis.md) |
| 客服工单分流 | 分类、知识推荐、转人工、草稿回复 | [customer-ticket-routing](./docs/cases/customer-ticket-routing.md) |

---

## 本地预览

### 环境要求

- Node.js **22.12+**，且低于 25
- pnpm **10+**

### 开发

```bash
pnpm install
pnpm dev
```

浏览器访问 `http://localhost:8080`（默认端口以终端输出为准）。

### 构建

```bash
pnpm build
```

静态站点输出至 `docs/.vuepress/dist/`。

### 技术栈

- [VuePress 2](https://vuepress.vuejs.org/) + [vuepress-theme-hope](https://theme-hope.vuejs.org/)
- Vite 构建、SlimSearch 全文搜索、Feed/RSS

---

## 设计原则

- **业务闭环优先**：所有技术选择都要回到业务问题、用户采用和验收指标
- **最小可验证链路**：先跑通小切口 PoC，再考虑平台化、产品化和深度集成
- **评估先行**：Golden Dataset、失败样本、回归测试和 Trace 是生产交付基础设施
- **权限合规内建**：Secure RAG、工具权限、人审、审计和回滚不能上线后再补
- **交付物可复用**：学习产物要能继续用于作品集、客户提案、团队 playbook 和项目复盘
- **不迷信模型能力**：规则明确、风险高或模型价值不大的任务，优先考虑传统自动化或人机协同

---

## 关联项目

| 项目 | 说明 |
| --- | --- |
| [fde-skills](https://github.com/bingyue/fde-skills) | FDE 可复用交付能力库（25 个 Skill，按交付场景分类） |
| FDE Guide 本站 | 方法论与专栏教学（本仓库） |

社区沉淀案例，FDE-Skills 沉淀可复用能力——二者共同构成 FDE 的知识与交付体系。

---

## 贡献

欢迎贡献：

- FDE 岗位研究、招聘画像和面试经验
- 企业 AI PoC 案例、失败复盘和可公开交付模板
- RAG、Agent、Workflow、MCP、评估和生产治理实践
- 国产模型、私有化部署、合规审计和行业政策资料
- 教程内容勘误、术语补充、链接更新和案例翻译

详见 [community/](./docs/community/index.md)。

---

## 版本记录

| 版本 | 日期 | 说明 |
| --- | --- | --- |
| **v0.2** | 2026-07 | 20 章专栏内容扩充；新增工具指南、Skill 能力包、职业转型、五个案例详情；站点导航与 SEO 升级 |
| **v0.1** | 2026-07 | 初始化 FDE Guide 文档站点与 20 章骨架 |

---

## 声明

本项目是社区维护的 FDE 教学与资讯知识库，不代表任何公司官方立场。岗位要求、产品能力、模型价格、部署方案、合规政策和行业趋势会持续变化，涉及商业决策和生产上线时，请以企业实际要求、官方资料和法律合规意见为准。
