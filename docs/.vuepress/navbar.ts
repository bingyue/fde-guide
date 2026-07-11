import { navbar } from "vuepress-theme-hope";

const guideItems = [
  { text: "00 学习路线", icon: "map", link: "/guide/00-overview.md" },
  { text: "01 从模型红利到落地红利", icon: "lightbulb", link: "/guide/01-why-fde.md" },
  { text: "02 岗位边界", icon: "people", link: "/guide/02-role-boundary.md" },
  { text: "03 DeployCo 与岗位机会", icon: "rocket", link: "/guide/03-job-market-deployco.md" },
  { text: "04 交付闭环", icon: "map", link: "/guide/04-delivery-mindset.md" },
  { text: "05 业务访谈", icon: "edit", link: "/guide/05-customer-discovery.md" },
  { text: "06 流程拆解", icon: "diagram", link: "/guide/06-process-mapping.md" },
  { text: "07 场景卡", icon: "file", link: "/guide/07-scenario-card.md" },
  { text: "08 架构选择", icon: "code", link: "/guide/08-architecture-selection.md" },
  { text: "09 业务对象建模", icon: "layout", link: "/guide/09-lightweight-ontology.md" },
  { text: "10 RAG 工程", icon: "search", link: "/guide/10-rag-engineering.md" },
  { text: "11 Agent / Workflow", icon: "tool", link: "/guide/11-agent-workflow.md" },
  { text: "12 MCP 与工具治理", icon: "plugin", link: "/guide/12-mcp-tool-calling.md" },
  { text: "13 知识库 ETL", icon: "database", link: "/guide/13-etl-knowledge-base.md" },
  { text: "14 AI Gateway", icon: "server", link: "/guide/14-private-deployment-gateway.md" },
  { text: "15 评估与可观测", icon: "chart", link: "/guide/15-evaluation-observability.md" },
  { text: "16 治理与合规", icon: "lock", link: "/guide/16-governance-compliance.md" },
  { text: "17 行业案例", icon: "lightbulb", link: "/guide/17-industry-poc-cases.md" },
  { text: "18 商业化交付", icon: "money", link: "/guide/18-commercial-delivery.md" },
  { text: "19 职业与作品集", icon: "star", link: "/guide/19-career-portfolio.md" },
];

const resourceItems = [
  { text: "案例库", icon: "layout", link: "/cases/" },
  { text: "模板库", icon: "file", link: "/templates/" },
  { text: "Skill 能力包", icon: "magic", link: "/skills/" },
  { text: "资讯雷达", icon: "time", link: "/radar/" },
  { text: "资料索引", icon: "link", link: "/reference/" },
  { text: "共建路线图", icon: "people", link: "/community/" },
];

export default navbar([
  { text: "首页", icon: "home", link: "/" },
  { text: "学习路线", icon: "map", link: "/guide/00-overview.md" },
  {
    text: "系列专栏",
    icon: "book",
    ariaLabel: "系列专栏导航",
    children: guideItems,
  },
  { text: "工具指南", icon: "tool", link: "/tools/" },
  { text: "案例库", icon: "lightbulb", link: "/cases/" },
  { text: "职业转型", icon: "rocket", link: "/career/" },
  {
    text: "更多",
    icon: "more",
    ariaLabel: "更多资源导航",
    children: resourceItems,
  },
]);
