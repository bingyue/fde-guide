# FDE Guide 网站轻量升级改造点

## 核心判断

FDE Guide 现在已经有一个不错的基础：20 章系列专栏、案例库、模板库、资讯雷达、资料索引和 VuePress 文档站骨架。

下一步不建议把网站做得太复杂。更合理的方向是：

> 不急着做复杂产品功能，先把内容做厚，把入口做清楚，把工具、案例、Skill、海外动态和求职转型内容组织好。

网站可以继续保持“轻量文档站”的技术形态，但在内容上从“教程站”升级为：

- FDE 学习专栏。
- FDE 落地工具指南。
- FDE 行业案例库。
- FDE Skill 和交付模板库。
- FDE 海外岗位、咨询交付和转型资讯雷达。

## 最新海外动态补充

### 1. FDE 正在从小众岗位变成企业 AI 标准交付角色

海外公开信息显示，FDE 已经不只是 Palantir 风格岗位，而是企业 AI 部署的主流组织方式。OpenAI、Anthropic、Databricks、Salesforce、Adobe、Google Cloud、Cohere、Palantir 等公司都在用不同名称招聘类似角色。

常见岗位名称包括：

- Forward Deployed Engineer。
- Forward Deployed AI Engineer。
- Applied AI Engineer。
- AI Deployment Engineer。
- AI Deployment Strategist。
- Solutions / Deployment Engineer。

这些岗位名称不同，但核心工作趋同：把 AI 能力部署进客户真实业务流程。

### 2. OpenAI DeployCo 代表“部署层”价值上升

OpenAI Deployment Company / DeployCo 的出现说明，模型公司不再只卖 API，而是开始直接参与企业 AI 部署。

其核心逻辑是：

- 模型能力已经足够强。
- 企业真正卡在部署、流程、数据、权限、评估和组织采用。
- FDE 嵌入客户组织，帮助从 prototype 走向 production adoption。
- 部署经验会反哺模型、产品和行业模板。

这对 FDE Guide 的启发是：网站内容不能只讲工具使用，还要讲“如何把 AI 项目交付成业务结果”。

### 3. AI 咨询和系统集成正在 FDE 化

传统咨询和系统集成公司也在重组 AI 交付模式。海外趋势是把过去“大团队咨询 + 长周期实施”拆成更小、更工程化的部署小队。

新的交付小队通常包含：

- 业务诊断 / AI Deployment Strategist。
- FDE / Applied AI Engineer。
- 数据工程师。
- 安全合规 / GRC 角色。
- 客户侧流程负责人。

这意味着 FDE Guide 可以加入“AI 咨询交付转型”内容，帮助售前、实施、咨询顾问理解如何转向 FDE 型交付。

### 4. 求职转型更看重“真实部署作品集”

海外 FDE 岗位普遍强调：

- discovery。
- technical scoping。
- system design。
- build。
- production rollout。
- production adoption。
- measurable workflow impact。
- eval-driven feedback。

求职作品集不能只展示“调用大模型 API”，而要展示：

- 真实业务流程。
- 数据和工具接入。
- 权限边界。
- 评估样本。
- Demo 脚本。
- 上线风险。
- 业务指标。

FDE Guide 应该强化“作品集路线”和“求职转型路线”。

## 升级原则

### 原则一：少做功能，多做高质量内容

不要一开始做复杂后台、交互组件、数据库或账号体系。当前 VuePress + Markdown 已经足够。

优先做：

- 更好的导航。
- 更厚的文章。
- 更清晰的工具索引。
- 更完整的案例详情。
- 更可复制的模板。

### 原则二：新增栏目不宜过多

建议只新增 3 个轻量栏目：

```text
docs/tools/      # FDE 落地工具指南
docs/skills/     # FDE Skill 和交付能力包
docs/career/     # 海外岗位、咨询交付和转型路线
```

不建议短期新增太多栏目，例如 `playbooks`、`slides`、`apps`、`builders` 等。PPT 大纲可以先作为内容素材吸收到现有文章，不必单独做复杂栏目。

### 原则三：PPT 大纲先转成文章增强块

`PPT大纲/` 目录已有大量材料，但不必全部上线成独立页面。

建议先提炼为：

- 章节开头的“讲解提示”。
- 文章中的“课堂版框架图”。
- 每章末尾的“PPT 可视化建议”。
- 案例页中的“讲师讲解脚本”。

这样能丰富内容，又不会增加过多页面。

## 建议保留的网站结构

短期结构建议保持简单：

```text
docs/
├─ guide/          # 20 章系列专栏
├─ cases/          # 案例库
├─ tools/          # FDE 落地工具指南，建议新增
├─ skills/         # Skill 和交付能力包，建议新增
├─ career/         # 海外岗位、咨询交付和求职转型，建议新增
├─ templates/      # 模板库
├─ radar/          # 资讯雷达
├─ reference/      # 资料索引
└─ community/      # 共建路线图
```

## 一、FDE 落地工具指南

### 栏目定位

工具指南不是工具大全，不追求收录所有工具，而是帮助读者回答：

- 做这个阶段应该用什么工具？
- 什么时候不该用这个工具？
- 企业落地时有什么权限、数据和合规风险？
- 有没有更轻量的替代方案？

### 推荐只做 6 个页面

```text
docs/tools/
├─ index.md
├─ rag-tools.md
├─ agent-workflow-tools.md
├─ mcp-tool-calling.md
├─ eval-observability.md
├─ ai-gateway-deployment.md
└─ domestic-models.md
```

### 工具分类表

| 类别 | 代表工具 | 重点说明 |
| --- | --- | --- |
| RAG 工具 | LlamaIndex、LangChain、FastGPT、MaxKB、Dify、Milvus、pgvector | 文档解析、权限检索、引用溯源 |
| Agent / Workflow | LangGraph、Dify、Coze、n8n、Make、AutoGen | 状态机、人审、异常恢复 |
| MCP / Tool Calling | MCP Server、API Gateway、自研 Tool Registry | 工具权限、审计、执行风险 |
| 评估可观测 | LangSmith、Langfuse、Braintrust、Phoenix、OpenTelemetry | Golden Dataset、Trace、回归测试 |
| 部署网关 | Docker Compose、Kubernetes、Nginx、Postgres、Redis、MinIO | 私有化、日志、回滚、成本 |
| 国产模型 | DeepSeek、Qwen、GLM、Kimi、豆包、混元、文心 | 成本、上下文、工具调用、私有化 |

### 页面写法

每个工具页都用统一结构：

```md
# 工具类别

## 适合什么 FDE 阶段

## 常见工具

## 选型标准

## 企业落地风险

## 推荐组合

## 不推荐使用的情况

## 章节对应关系
```

## 二、案例库轻量增强

### 当前方向

案例库不需要一下子做几十个案例。先把 5 个主案例做深即可。

建议优先拆出 5 个详情页：

```text
docs/cases/
├─ factory-operation-report-agent.md
├─ cross-border-supply-risk-agent.md
├─ gov-document-extraction.md
├─ finance-report-analysis.md
└─ customer-ticket-routing.md
```

### 每个案例详情页应包含

- 一句话场景。
- 目标用户。
- 当前人工流程。
- 痛点。
- 输入数据。
- 输出结果。
- AI 介入点。
- 推荐架构。
- 工具清单。
- 权限边界。
- Golden Dataset 示例。
- Demo 脚本。
- 验收指标。
- 上线风险。
- 30 天落地计划。

### 案例库首页只做轻量筛选

用 Markdown 表格即可，不需要复杂筛选组件。

| 案例 | 行业 | 架构 | 数据类型 | 风险等级 | 适合读者 |
| --- | --- | --- | --- | --- | --- |
| 工厂运营日报 | 制造 | Workflow + RAG | 表格 + 文档 | 中 | 方案 / 工程 |
| 供应链风险 Agent | 贸易 / 制造 | Agent + Tool | 订单 + 库存 + 物流 | 高 | 工程 / 交付 |
| 公文抽取 | 政企 | OCR + 抽取 + RAG | PDF / Word | 高 | 政企 / 咨询 |
| 财务报表分析 | 财务 | 表格计算 + Workflow | Excel | 高 | 财务 / 数据 |
| 客服工单分流 | 客服 | 分类 + RAG | 工单 + FAQ | 中 | 产品 / 运营 |

## 三、Skill 管理轻量版

### 栏目定位

Skill 不必做成复杂系统。短期只需要把它定义为“可复用交付能力包”。

一个 Skill 包含：

- 输入。
- 操作步骤。
- 可调用工具。
- 输出格式。
- 权限边界。
- 失败处理。

### 推荐只做 5 个 Skill

```text
docs/skills/
├─ index.md
├─ scenario-card-skill.md
├─ rag-eval-skill.md
├─ tool-audit-skill.md
├─ launch-gate-skill.md
└─ portfolio-skill.md
```

### 首批 Skill

| Skill | 输入 | 输出 | 对应章节 |
| --- | --- | --- | --- |
| 场景卡 Skill | 流程、痛点、数据 | FDE 场景卡 | 07 |
| RAG 评估 Skill | 问题、答案、引用 | Golden Dataset | 15 |
| 工具审计 Skill | 工具清单、Schema | 权限审计表 | 12 |
| 上线门禁 Skill | PoC 方案 | 上线评审清单 | 16 |
| 作品集 Skill | 项目信息 | 作品集页面 | 19 |

### Skill 页面模板

```md
# Skill 名称

## 适用场景

## 输入

## 输出

## 执行步骤

## Prompt 模板

## 权限和风险

## 示例
```

## 四、海外岗位、咨询交付和求职转型栏目

### 栏目定位

这个栏目建议新增，因为它既能补充最新动态，也能提升网站的持续更新价值。

推荐目录：

```text
docs/career/
├─ index.md
├─ overseas-fde-roles.md
├─ fde-vs-applied-ai-engineer.md
├─ ai-consulting-to-fde.md
├─ portfolio-guide.md
└─ interview-prep.md
```

### 内容重点

#### 海外 FDE 岗位观察

跟踪：

- OpenAI FDE。
- Anthropic Applied AI Engineer。
- Databricks AI Engineer / FDE。
- Salesforce / Adobe / Google Cloud 的 Forward Deployed AI Engineer。
- DeployCo AI Deployment Strategist。

观察维度：

- 工作职责。
- 技术要求。
- 客户类型。
- 是否需要出差。
- 是否偏工程、咨询、产品还是交付管理。
- 对作品集的要求。

#### 咨询顾问转 FDE

适合售前、实施、咨询顾问的转型内容：

- 从 PPT 方案到可运行 PoC。
- 从需求访谈到技术定界。
- 从客户汇报到评估指标。
- 从项目交付到产品化模板。

#### 工程师转 FDE

适合开发、数据、算法工程师的转型内容：

- 补客户访谈能力。
- 补业务流程拆解能力。
- 补 ROI 和验收表达。
- 补部署、权限、评估和人审经验。

#### 作品集路线

建议提供 3 个作品集方向：

- RAG + Secure Retrieval 作品集。
- Agent + Tool Calling 作品集。
- 行业 PoC 方案包作品集。

## 五、PPT 大纲的轻量使用方式

### 不建议

不建议把 `PPT大纲/` 直接全部变成独立网页。页面会太多，且读者容易迷失。

### 建议

把 PPT 大纲当作内容素材库，分批吸收到现有页面。

优先吸收：

- “从 Demo 到 Delivery 的鸿沟” → 放入第 01 章。
- “API 经济到部署经济” → 放入第 03 章。
- “AI Pilot 为什么死在 Demo 之后” → 放入第 04 章。
- “国产模型统一接入思路” → 放入第 16 章。
- “Agent Registry、Circuit Breaker、Policy-as-code” → 放入第 12 / 16 章。
- “场景合规差异” → 放入案例库和第 16 章。

### 页面增强块

每章可以增加一个轻量块：

```md
## PPT 讲解提示

- 本页适合转成什么图。
- 讲解时要强调什么。
- 学员容易误解什么。
```

这样能丰富教学内容，但不会让网站结构变重。

## 六、文章内容增强方式

每章不需要大改结构，只需要逐步补 4 类内容：

### 1. 真实场景开头

每篇开头加入一个企业真实问题，例如：

> 客户说想做一个“智能日报助手”，但实际问题是日报数据分散在 5 张表、3 个负责人和 2 套口径里。

### 2. 反例

说明常见错误：

- 只做 Demo，不做评估。
- 只接模型，不接权限。
- 只写 Prompt，不管数据质量。
- 只讲工具，不讲业务流程。

### 3. 交付物样例

每章给一个小样例：

- 场景卡样例。
- 工具清单样例。
- Golden Dataset 样例。
- 上线门禁样例。
- 作品集摘要样例。

### 4. 延伸阅读

每章底部加入：

- 相关章节。
- 相关模板。
- 相关案例。
- 相关工具页。

## 七、交互体验保持轻量

短期不建议做复杂 Vue 组件。可以先用 Markdown 完成轻量交互感。

### 可以做

- 路径卡片。
- Markdown 表格。
- 复制型模板。
- Checklists。
- Mermaid 图。
- 章节互链。
- “下一步阅读”区域。

### 暂不建议做

- 登录系统。
- 用户进度保存。
- 数据库后台。
- 在线生成器。
- 复杂筛选组件。
- 付费会员系统。

这些可以等内容稳定后再做。

## 八、首页轻量改造建议

首页增加 3 个入口即可：

```text
FDE 落地工具指南
FDE Skill 和交付模板
海外岗位与求职转型
```

首页结构建议：

- Hero：FDE 系列教学专栏。
- 五条学习路径。
- 20 章专栏入口。
- 行业案例库。
- FDE 落地工具指南。
- Skill 和模板库。
- 海外岗位与转型动态。
- 资讯雷达。

## 九、实施优先级

### P0：最小升级

建议先做这些，工作量小但效果明显：

- 新增 `docs/tools/index.md`。
- 新增 `docs/skills/index.md`。
- 新增 `docs/career/index.md`。
- 首页增加 3 个入口。
- 模板库增加 Skill 模板。
- 案例库首页增加轻量筛选表。

### P1：内容变厚

- 拆出 5 个案例详情页。
- 拆出 6 个工具指南页。
- 拆出 5 个 Skill 页面。
- 拆出 3 个求职转型页面。
- 每章增加一个真实场景和一个交付物样例。

### P2：持续运营

- 每月更新一次海外岗位观察。
- 每月更新一次 DeployCo / AI 咨询交付动态。
- 每月新增一个案例或模板。
- 每月整理一次工具生态变化。

### 暂缓

这些先不做：

- 在线生成器。
- 登录和用户进度。
- 数据库驱动的筛选。
- 复杂交互组件。
- 付费系统。

## 十、推荐新增页面清单

### tools

- `docs/tools/index.md`
- `docs/tools/rag-tools.md`
- `docs/tools/agent-workflow-tools.md`
- `docs/tools/mcp-tool-calling.md`
- `docs/tools/eval-observability.md`
- `docs/tools/domestic-models.md`

### skills

- `docs/skills/index.md`
- `docs/skills/scenario-card-skill.md`
- `docs/skills/rag-eval-skill.md`
- `docs/skills/tool-audit-skill.md`
- `docs/skills/launch-gate-skill.md`

### career

- `docs/career/index.md`
- `docs/career/overseas-fde-roles.md`
- `docs/career/fde-vs-applied-ai-engineer.md`
- `docs/career/ai-consulting-to-fde.md`
- `docs/career/portfolio-guide.md`

### cases

- `docs/cases/factory-operation-report-agent.md`
- `docs/cases/cross-border-supply-risk-agent.md`
- `docs/cases/gov-document-extraction.md`
- `docs/cases/finance-report-analysis.md`
- `docs/cases/customer-ticket-routing.md`

## 十一、最终建议

FDE Guide 下一阶段最适合走“轻量增强”路线：

- 不做复杂产品。
- 不堆太多栏目。
- 不急着做登录、筛选和生成器。
- 先把工具、案例、Skill、求职转型和海外动态内容做扎实。

最推荐的升级顺序：

1. 增加 `tools`、`skills`、`career` 三个轻量栏目。
2. 把 `PPT大纲/` 中最有价值的内容吸收到现有 20 章。
3. 拆出 5 个案例详情页。
4. 给每章补真实场景、反例、交付物样例和延伸阅读。
5. 每月更新海外 FDE / AI 咨询 / DeployCo / Applied AI Engineer 动态。

这样网站会更丰富，但不会变得复杂。
