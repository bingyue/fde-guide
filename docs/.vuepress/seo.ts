export const siteUrl = "https://fde-guide.vercel.app";

export const siteDescription =
  "FDE Guide 是面向前沿部署工程师的 20 章中文系列教学专栏，系统整理企业 AI 落地、业务共创、RAG、Agent、MCP、评估治理、DeployCo、国产化合规和商业化交付方法。";

export const siteOgImage = `${siteUrl}/og.svg`;

export const toCleanPath = (path: string): string => {
  const [pathname, suffix = ""] = path.split(/(?=[?#])/u);
  let cleanPath = pathname || "/";

  if (cleanPath === "/index.html") return `/${suffix}`;

  if (cleanPath.endsWith("/index.html")) {
    cleanPath = cleanPath.slice(0, -"index.html".length);
  } else if (cleanPath.endsWith(".html")) {
    cleanPath = cleanPath.slice(0, -".html".length);
  }

  if (cleanPath.length > 1 && cleanPath.endsWith("/")) {
    cleanPath = cleanPath.slice(0, -1);
  }

  return `${cleanPath}${suffix}`;
};

export const pageDescriptions: Record<string, string> = {
  "/": siteDescription,
  "/guide/": "FDE Guide 学习路线总览，按角色机会、业务共创、工程交付、生产治理、案例商业化组织 20 章系列专栏。",
  "/guide/00-overview.html": "FDE 前沿部署工程师 20 章学习路线，覆盖角色定位、业务共创、RAG、Agent、MCP、评估治理和商业化交付。",
  "/guide/01-why-fde.html": "从模型红利到落地红利，理解 FDE 为什么成为企业 AI 从 Demo 走向生产的关键角色。",
  "/guide/02-role-boundary.html": "FDE 与开发、算法、售前、实施、咨询、客户成功和运营顾问的边界说明。",
  "/guide/03-job-market-deployco.html": "海外 FDE 岗位、OpenAI DeployCo、Applied AI Engineer 和企业 AI 服务化机会解析。",
  "/guide/04-delivery-mindset.html": "FDE 交付闭环、客户现场反馈、产品反哺和作品集标准。",
  "/guide/05-customer-discovery.html": "FDE 业务访谈与客户发现方法，覆盖管理层、一线用户、数据负责人和合规负责人访谈。",
  "/guide/06-process-mapping.html": "流程拆解、痛点定位和 AI 介入点设计方法，帮助把模糊需求拆成可交付流程。",
  "/guide/07-scenario-card.html": "FDE 场景卡、PoC 范围锁定、输入输出、权限边界和验收指标模板。",
  "/guide/08-architecture-selection.html": "RAG、Workflow、Agent、MCP、Tool Calling 与传统自动化的架构选择方法。",
  "/guide/09-lightweight-ontology.html": "简化 Ontology 业务建模，识别业务对象、属性、关系、动作和权限边界。",
  "/guide/10-rag-engineering.html": "RAG 最小工程链路与 Secure RAG 权限检索，覆盖解析、切分、入库、检索、引用和评估。",
  "/guide/11-agent-workflow.html": "Agent / Workflow 状态机、任务编排、节点设计、人审和异常恢复方法。",
  "/guide/12-mcp-tool-calling.html": "MCP、Tool Calling、MCP Gateway 和企业工具治理方法，覆盖查询型、建议型和执行型工具。",
  "/guide/13-etl-knowledge-base.html": "批量知识库 ETL、元数据字段、增量更新、解析质量检查和知识库版本治理。",
  "/guide/14-private-deployment-gateway.html": "私有化部署、AI Gateway、API 权限、模型路由、成本计量和审计日志设计。",
  "/guide/15-evaluation-observability.html": "Golden Dataset、Trace、可观测、回归测试、漂移监控和 evaluation as infrastructure。",
  "/guide/16-governance-compliance.html": "国产模型适配、数据分级、隐私拦截、AIGC 审计、上线门禁和回滚机制。",
  "/guide/17-industry-poc-cases.html": "FDE 五类行业 PoC 案例，覆盖工厂运营日报、供应链风险、公文抽取、财务分析和客服工单。",
  "/guide/18-commercial-delivery.html": "FDE 商业化交付、范围锁定、工时评估、ROI、验收指标和需求变更管控。",
  "/guide/19-career-portfolio.html": "FDE 职业转型、作品集、面试准备和 30 天行动计划。",
  "/cases/": "FDE 行业 PoC 案例库，按业务目标、数据、工具、架构、评估和风险控制拆解高频企业 AI 场景。",
  "/templates/": "FDE 交付模板库，提供场景卡、访谈提纲、PoC 工程方案、工具清单、评估集、上线门禁和作品集模板。",
  "/radar/": "FDE 资讯雷达，跟踪岗位机会、DeployCo、企业 AI 服务化、Agent 治理工具栈和行业动态。",
  "/reference/": "FDE 资料索引，整理术语表、工具地图、DeployCo、MCP、Secure RAG、评估基础设施和事实来源。",
  "/community/": "FDE Guide 共建路线图，记录内容规划、贡献方向和后续可认领任务。",
  "/tools/": "FDE 落地工具指南，按交付阶段选型 RAG、Agent、MCP、评估、AI Gateway 与国产模型。",
  "/tools/rag-tools.html": "RAG 工具选型：LlamaIndex、LangChain、FastGPT、Milvus、pgvector 等企业落地对比。",
  "/tools/agent-workflow-tools.html": "Agent 与 Workflow 工具选型：LangGraph、Dify、Coze、n8n 等编排方案。",
  "/tools/mcp-tool-calling.html": "MCP 与 Tool Calling 治理：Server、Registry、Gateway 与执行风险。",
  "/tools/eval-observability.html": "评估与可观测工具：LangSmith、Langfuse、Braintrust、Phoenix、OpenTelemetry。",
  "/tools/ai-gateway-deployment.html": "AI Gateway 与部署：Docker Compose、Kubernetes、Postgres、Redis、MinIO。",
  "/tools/domestic-models.html": "国产模型选型：DeepSeek、Qwen、GLM、Kimi、豆包、混元、文心私有化维度。",
  "/skills/": "FDE Skill Registry：场景卡、RAG 评估、工具审计、上线门禁、作品集等可复用交付能力包。",
  "/skills/scenario-card-skill.html": "场景卡 Skill：从流程、痛点和数据生成 FDE 场景卡与 PoC 范围。",
  "/skills/rag-eval-skill.html": "RAG 评估 Skill：生成 Golden Dataset 与回归阈值。",
  "/skills/tool-audit-skill.html": "工具审计 Skill：检查 Schema、权限、审批、幂等与回滚。",
  "/skills/launch-gate-skill.html": "上线门禁 Skill：根据 PoC 方案生成上线评审清单。",
  "/skills/portfolio-skill.html": "作品集 Skill：把项目材料整理为 FDE 作品集页面。",
  "/career/": "FDE 职业转型：海外岗位、Applied AI 对比、咨询转型、作品集与面试准备。",
  "/career/overseas-fde-roles.html": "海外 FDE 岗位样本：OpenAI、Anthropic、Palantir、Databricks、Salesforce、Google Cloud。",
  "/career/fde-vs-applied-ai-engineer.html": "FDE 与 Applied AI Engineer、Deployment Strategist 职责对比。",
  "/career/ai-consulting-to-fde.html": "AI 咨询、售前、Professional Services 向 FDE 型交付转型路径。",
  "/career/portfolio-guide.html": "FDE 作品集指南：三类作品集结构与案例写法。",
  "/career/interview-prep.html": "FDE 面试准备：discovery、系统设计、eval、安全、成本与 rollout。",
  "/cases/factory-operation-report-agent.html": "工厂运营日报智能体案例：Workflow、RAG、表格工具与 30 天计划。",
  "/cases/cross-border-supply-risk-agent.html": "跨境供应链风险 Agent 案例：工具调用、审批与 Golden Dataset。",
  "/cases/gov-document-extraction.html": "政企公文抽取 PoC：OCR、结构化抽取、溯源与合规。",
  "/cases/finance-report-analysis.html": "财务报表智能分析 PoC：表格解析、指标计算与 Workflow。",
  "/cases/customer-ticket-routing.html": "客服工单智能分流 PoC：分类、RAG 与转人工策略。",
};

export const getPageDescription = (path: string): string => {
  const cleanPath = toCleanPath(path);
  const htmlPath =
    cleanPath === "/"
      ? "/"
      : cleanPath.endsWith("/")
        ? `${cleanPath.slice(0, -1)}.html`
        : `${cleanPath}.html`;
  const directoryPath = cleanPath === "/" ? "/" : `${cleanPath}/`;

  return (
    pageDescriptions[path] ??
    pageDescriptions[cleanPath] ??
    pageDescriptions[directoryPath] ??
    pageDescriptions[htmlPath] ??
    siteDescription
  );
};

export const toSiteUrl = (path: string): string => {
  const cleanPath = toCleanPath(path.startsWith("/") ? path : `/${path}`);

  return `${siteUrl}${cleanPath}`;
};
