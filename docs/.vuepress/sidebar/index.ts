import { sidebar } from "vuepress-theme-hope";

export default sidebar({
  "/guide/": [
    { text: "学习路线", icon: "map", link: "/guide/00-overview.md" },
    {
      text: "角色与机会",
      icon: "people",
      prefix: "/guide/",
      collapsible: true,
      expanded: true,
      children: [
        { text: "01 从模型红利到落地红利", link: "01-why-fde.md" },
        { text: "02 FDE 与传统岗位边界", link: "02-role-boundary.md" },
        { text: "03 岗位、DeployCo 与服务化", link: "03-job-market-deployco.md" },
        { text: "04 交付闭环与作品集", link: "04-delivery-mindset.md" },
      ],
    },
    {
      text: "业务共创",
      icon: "edit",
      prefix: "/guide/",
      collapsible: true,
      expanded: true,
      children: [
        { text: "05 业务访谈与客户发现", link: "05-customer-discovery.md" },
        { text: "06 流程拆解与 AI 介入点", link: "06-process-mapping.md" },
        { text: "07 场景卡与 PoC 范围", link: "07-scenario-card.md" },
        { text: "08 架构选择", link: "08-architecture-selection.md" },
        { text: "09 简化 Ontology", link: "09-lightweight-ontology.md" },
      ],
    },
    {
      text: "工程交付",
      icon: "code",
      prefix: "/guide/",
      collapsible: true,
      expanded: true,
      children: [
        { text: "10 RAG 工程", link: "10-rag-engineering.md" },
        { text: "11 Agent / Workflow", link: "11-agent-workflow.md" },
        { text: "12 MCP 与工具治理", link: "12-mcp-tool-calling.md" },
        { text: "13 知识库 ETL", link: "13-etl-knowledge-base.md" },
        { text: "14 私有化部署与 AI Gateway", link: "14-private-deployment-gateway.md" },
      ],
    },
    {
      text: "生产治理",
      icon: "lock",
      prefix: "/guide/",
      collapsible: true,
      expanded: true,
      children: [
        { text: "15 评估与可观测", link: "15-evaluation-observability.md" },
        { text: "16 治理、合规与上线门禁", link: "16-governance-compliance.md" },
      ],
    },
    {
      text: "案例与商业化",
      icon: "rocket",
      prefix: "/guide/",
      collapsible: true,
      expanded: true,
      children: [
        { text: "17 行业 PoC 案例", link: "17-industry-poc-cases.md" },
        { text: "18 商业化交付与 ROI", link: "18-commercial-delivery.md" },
        { text: "19 职业转型与作品集", link: "19-career-portfolio.md" },
      ],
    },
  ],

  "/cases/": [
    {
      text: "案例库",
      icon: "lightbulb",
      prefix: "/cases/",
      children: [
        "index.md",
        "factory-operation-report-agent.md",
        "cross-border-supply-risk-agent.md",
        "gov-document-extraction.md",
        "finance-report-analysis.md",
        "customer-ticket-routing.md",
      ],
    },
  ],

  "/tools/": [
    {
      text: "工具指南",
      icon: "tool",
      prefix: "/tools/",
      children: [
        "index.md",
        "rag-tools.md",
        "agent-workflow-tools.md",
        "mcp-tool-calling.md",
        "eval-observability.md",
        "ai-gateway-deployment.md",
        "domestic-models.md",
      ],
    },
  ],

  "/skills/": [
    {
      text: "Skill 能力包",
      icon: "magic",
      prefix: "/skills/",
      children: [
        "index.md",
        "scenario-card-skill.md",
        "rag-eval-skill.md",
        "tool-audit-skill.md",
        "launch-gate-skill.md",
        "portfolio-skill.md",
      ],
    },
  ],

  "/career/": [
    {
      text: "职业转型",
      icon: "rocket",
      prefix: "/career/",
      children: [
        "index.md",
        "overseas-fde-roles.md",
        "fde-vs-applied-ai-engineer.md",
        "ai-consulting-to-fde.md",
        "portfolio-guide.md",
        "interview-prep.md",
      ],
    },
  ],

  "/templates/": [
    {
      text: "模板库",
      icon: "file",
      prefix: "/templates/",
      children: ["index.md"],
    },
  ],

  "/radar/": [
    {
      text: "资讯雷达",
      icon: "time",
      prefix: "/radar/",
      children: ["index.md"],
    },
  ],

  "/reference/": [
    {
      text: "资料索引",
      icon: "link",
      prefix: "/reference/",
      children: ["index.md"],
    },
  ],

  "/community/": [
    {
      text: "社区共建",
      icon: "people",
      prefix: "/community/",
      children: ["index.md"],
    },
  ],

  "/": [
    {
      text: "FDE Guide",
      icon: "home",
      children: [
        "/guide/00-overview.md",
        "/guide/01-why-fde.md",
        "/guide/05-customer-discovery.md",
        "/guide/10-rag-engineering.md",
        "/guide/15-evaluation-observability.md",
        "/guide/17-industry-poc-cases.md",
        "/tools/",
        "/skills/",
        "/career/",
        "/templates/",
        "/radar/",
        "/reference/",
        "/community/",
      ],
    },
  ],
});
