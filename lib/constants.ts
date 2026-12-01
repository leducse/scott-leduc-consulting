// Site-wide constants and configuration

export const SITE_CONFIG = {
  name: "Decision Layer Analytics",
  tagline: "Data science & AI leadership",
  subtitle: "Scott LeDuc: data science and AI leadership grounded in evidence, governed products, and hands-on engineering.",
  domain: "decision-layer.com",
  url: "https://decision-layer.com",
  email: "leducse@gmail.com",
  location: "Fairfax, VA",
  linkedin: "scott-leduc",
  linkedinUrl: "https://www.linkedin.com/in/scott-leduc/",
  github: "leducse",
  githubUrl: "https://github.com/leducse",
};

export const KEY_METRICS = [
  {
    "value": "500",
    "label": "Internal AI-tool users",
    "description": "Adopted governed AI tools at internal launch"
  },
  {
    "value": "638K+",
    "label": "Customer-month observations",
    "description": "Causal-inference study of security engagements"
  },
  {
    "value": "600+",
    "label": "Automated software tests",
    "description": "Platform governance and regression checks"
  },
  {
    "value": "13+",
    "label": "Years across analytics and consulting",
    "description": "Professional chronology begins in September 2013"
  }
];

export const SERVICES = [
  {
    id: "statistical-analysis",
    title: "Prove It Worked",
    slug: "statistical-analysis",
    description: "Validate program ROI with statistical rigor. Move from correlation claims to causal proof that builds executive confidence.",
    icon: "BarChart3",
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "machine-learning",
    title: "Predict What's Next",
    slug: "machine-learning",
    description: "Stop guessing which customers to prioritize. ML models that tell you who will convert and why.",
    icon: "Brain",
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "aws-architecture",
    title: "Build It for Real",
    slug: "aws-architecture",
    description: "From whiteboard to production. Scalable cloud applications that your team can actually use.",
    icon: "Cloud",
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "business-intelligence",
    title: "One Source of Truth",
    slug: "business-intelligence",
    description: "End the spreadsheet chaos. Dashboards everyone trusts, automated pipelines, standardized KPIs.",
    icon: "LineChart",
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "data-engineering",
    title: "Data That Flows",
    slug: "data-engineering",
    description: "Reliable pipelines that don't break. Quality data where you need it, when you need it.",
    icon: "Database",
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "genai-governance",
    title: "AI-Ready Organization",
    slug: "genai-governance",
    description: "Prepare your people and data for AI adoption. Training, governance, and a clear path forward.",
    icon: "Sparkles",
    gradient: "from-brand-700 to-brand-600",
  },
];

export const CASE_STUDIES = [
  {
    id: "g3-analysis",
    slug: "g3-analysis",
    title: "Enterprise Program Impact Analysis",
    tagline: "Advanced Statistical Analysis & Causal Inference",
    metrics: [
      { label: "Annual Revenue", value: "$706K", suffix: " (6:1 ROI)" },
      { label: "ARR Lift", value: "219.8%", suffix: " ($219,942 per account)" },
      { label: "PSM Success", value: "100%", suffix: " Perfect matching" },
      { label: "Revenue Increase", value: "19%", suffix: " (p < 0.05)" },
    ],
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "ml-recommender",
    slug: "ml-recommender",
    title: "ML Engagement Recommender",
    tagline: "Machine Learning & Predictive Analytics",
    metrics: [
      { label: "Conversion Improvement", value: "53%", suffix: "" },
      { label: "Model Accuracy", value: "89.1%", suffix: " (XGBoost)" },
      { label: "Feature Engineering", value: "50+", suffix: " features" },
    ],
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "aws-dashboard",
    slug: "aws-dashboard",
    title: "AWS Serverless Dashboard",
    tagline: "Enterprise Real-time Analytics Platform",
    metrics: [
      { label: "Active Users", value: "1,313", suffix: "" },
      { label: "Annual Views", value: "22,000+", suffix: "" },
      { label: "Response Time", value: "<2s", suffix: "" },
      { label: "Data Processing", value: "74K+", suffix: " records" },
    ],
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "activity-analysis",
    slug: "activity-analysis",
    title: "Activity Scenario Analysis",
    tagline: "AI-Powered Behavioral Analytics",
    metrics: [
      { label: "Win Rate Improvement", value: "23%", suffix: "" },
      { label: "NLP Accuracy", value: "89%", suffix: " (Bedrock)" },
      { label: "Scenarios Analyzed", value: "4", suffix: " playbooks" },
    ],
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "data-audit-platform",
    slug: "data-audit-platform",
    title: "Data Audit & Documentation Platform",
    tagline: "Dashboard-First Data Quality & GenAI Assistant",
    metrics: [
      { label: "Dashboards Audited", value: "150+", suffix: "" },
      { label: "Data Quality Issues", value: "85%", suffix: " reduction" },
      { label: "Documentation Coverage", value: "92%", suffix: " improvement" },
      { label: "Metric Health Scores", value: "100%", suffix: " tracked" },
    ],
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "bi-regression-guardrails",
    slug: "bi-regression-guardrails",
    title: "BI Regression Guardrails",
    tagline: "CI/CD Integration & Change-Impact Analysis",
    metrics: [
      { label: "Regressions Prevented", value: "45+", suffix: "" },
      { label: "Dashboards Protected", value: "200+", suffix: "" },
      { label: "PR Failures", value: "100%", suffix: " caught before merge" },
      { label: "Change-Impact Time", value: "<5min", suffix: "" },
    ],
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "consulting-platform",
    slug: "consulting-platform",
    title: "Decision Layer Consulting Platform",
    tagline: "Full-Stack Serverless Application with AI Integration",
    metrics: [
      { label: "Deployment Time", value: "<2", suffix: " weeks" },
      { label: "Architecture", value: "100%", suffix: " serverless" },
      { label: "AI Agents", value: "3", suffix: " specialized" },
      { label: "Page Load", value: "<2s", suffix: "" },
    ],
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "ai-coding-spillover",
    slug: "ai-coding-spillover",
    category: "portfolio" as const,
    title: "AI Coding Tool Spillover Analysis",
    tagline: "Causal Inference on Cloud Revenue Lift",
    metrics: [
      { label: "DiD Lift", value: "5.84%", suffix: "" },
      { label: "95% CI", value: "3.5-8.2%", suffix: "" },
      { label: "Placebo Test", value: "-0.31%", suffix: " (n.s.)" },
      { label: "Methods", value: "4", suffix: " (DiD, SMOTE, clusters, bootstrap)" },
    ],
    gradient: "from-brand-700 to-brand-600",
    githubRepo: "https://github.com/leducse/ai-coding-spillover-analysis",
  },
  {
    id: "mcp-query-governance",
    slug: "mcp-query-governance",
    category: "portfolio" as const,
    title: "MCP Query Governance Platform",
    tagline: "Anomaly Detection + Governed Data Access",
    metrics: [
      { label: "Abusers Detected", value: "2/2", suffix: "" },
      { label: "False Positives", value: "0", suffix: "" },
      { label: "ML Threshold", value: "3 standard deviations", suffix: " (RCF-ready)" },
      { label: "Enforcement", value: "Notify", suffix: "-only (MVP)" },
    ],
    gradient: "from-brand-700 to-brand-600",
    githubRepo: "https://github.com/leducse/mcp-query-governance",
  },
  {
    id: "tradingview-webhook-aws-poc",
    slug: "tradingview-webhook-aws-poc",
    category: "portfolio" as const,
    title: "TradingView Paper Trading Automation",
    tagline: "Serverless Webhook-to-Broker Execution",
    metrics: [
      { label: "Test Suite", value: "60", suffix: " tests" },
      { label: "Execution Mode", value: "PAPER", suffix: " only" },
      { label: "Broker Smoke", value: "1", suffix: " accepted order" },
      { label: "AWS Pattern", value: "100%", suffix: " serverless" },
    ],
    gradient: "from-brand-700 to-brand-600",
    githubRepo: "https://github.com/leducse/tradingview-webhook-aws-poc",
  },
  {
    id: "recallgraph-ai",
    slug: "recallgraph-ai",
    category: "portfolio" as const,
    title: "RecallGraph AI",
    tagline: "RAG, Agents, Evals, and LLMOps for Product Safety",
    metrics: [
      { label: "Validation", value: "85", suffix: " tests" },
      { label: "Sources", value: "4/4", suffix: " fixture coverage" },
      { label: "Retrieval", value: "4/4", suffix: " labeled cases" },
      { label: "Backfill", value: "2", suffix: " idempotent runs" },
    ],
    gradient: "from-brand-700 to-brand-600",
    githubRepo: "https://github.com/leducse/recallgraph-ai",
  },
  {
    id: "tableau-knowledge-platform",
    slug: "tableau-knowledge-platform",
    category: "portfolio" as const,
    title: "Tableau Workbook Knowledge Platform",
    tagline: "Field-Trusted GenAI Documentation",
    metrics: [
      { label: "Validation Checks", value: "4/4", suffix: " passed" },
      { label: "Doc Passes", value: "2", suffix: " (draft + refine)" },
      { label: "Retrieval", value: "MCP", suffix: "-style tools" },
      { label: "Bedrock Path", value: "CDK", suffix: " + Secrets Manager" },
    ],
    gradient: "from-brand-700 to-brand-600",
    githubRepo: "https://github.com/leducse/tableau-workbook-knowledge-platform",
  },
  {
    id: "tableau-quicksight-migration",
    slug: "tableau-quicksight-migration",
    category: "portfolio" as const,
    title: "Tableau to QuickSight Migration Assistant",
    tagline: "GenAI-Assisted BI Migration with Guardrails",
    metrics: [
      { label: "Deploy Gate", value: "PASS", suffix: "" },
      { label: "Validation", value: "5", suffix: " check types" },
      { label: "Parity Tolerance", value: "1%", suffix: "" },
      { label: "Default Mode", value: "Dry-run", suffix: "" },
    ],
    gradient: "from-brand-700 to-brand-600",
    githubRepo: "https://github.com/leducse/tableau-quicksight-migration-assistant",
  },
  {
    id: "constrained-transformer-adaptation",
    slug: "constrained-transformer-adaptation",
    category: "portfolio" as const,
    title: "Constrained Transformer Adaptation",
    tagline: "QLoRA Fine-Tuning for Offline Structured Generation",
    metrics: [
      { label: "Held-Out Tasks", value: "7/8", suffix: " passed" },
      { label: "JSON Validity", value: "100%", suffix: " held-out" },
      { label: "Trainable Weights", value: "0.171%", suffix: " of model" },
      { label: "Model Footprint", value: "849.5", suffix: " MiB" },
    ],
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "governed-model-lifecycle",
    slug: "governed-model-lifecycle",
    category: "portfolio" as const,
    title: "Governed Model Lifecycle for Sales Analytics",
    tagline: "Point-in-Time Evaluation, Approval, and Batch Scoring",
    metrics: [
      { label: "Average Precision", value: "0.716", suffix: " from 0.312" },
      { label: "Brier Score", value: "0.137", suffix: " from 0.201" },
      { label: "Top-Decile Recall", value: "28%", suffix: " from 12%" },
      { label: "Workflow Tests", value: "15", suffix: " passing" },
    ],
    gradient: "from-brand-700 to-brand-600",
  },
];

// Icon mapping for dynamic icon rendering
export const ICON_MAP = {
  BarChart3: "BarChart3",
  Brain: "Brain",
  Cloud: "Cloud",
  LineChart: "LineChart",
  Database: "Database",
  Sparkles: "Sparkles",
} as const;

// Organizations worked with
export const ORGANIZATIONS = [
  {
    name: "Amazon",
    shortName: "Amazon",
    role: "Solutions Architect Operations",
    description: "Analytics & ML for 1,200+ builders across 18 global regions",
  },
  {
    name: "T-Mobile",
    shortName: "T-Mobile",
    role: "Analytics & BI",
    description: "Enterprise analytics and business intelligence",
  },
  {
    name: "Charter Communications",
    shortName: "Charter",
    role: "Data Analytics",
    description: "Customer analytics and reporting solutions",
  },
  {
    name: "National Geographic Society",
    shortName: "Nat Geo",
    role: "Analytics",
    description: "Data-driven insights for global initiatives",
  },
  {
    name: "Virginia DMAS",
    shortName: "VA DMAS",
    role: "Healthcare Analytics",
    description: "Virginia Department of Medical Assistance Services",
  },
  {
    name: "Feeding America",
    shortName: "Feeding America",
    role: "Nonprofit Analytics",
    description: "Impact measurement and program analytics",
  },
  {
    name: "American Diabetes Association",
    shortName: "ADA",
    role: "Healthcare Analytics",
    description: "Data strategy and analytics solutions",
  },
];

// Career timeline for About page
export const CAREER_TIMELINE = [
  {
    "period": "2022 - Present",
    "title": "Senior AI Engineer, Business Intelligence",
    "company": "Amazon Web Services (AWS)",
    "highlights": [
      "Led product and technical delivery across five pillars, coordinating engineering and security stakeholders to launch governed AI tools adopted by 500 internal users.",
      "Built a GenAI performance-review tool for 1,100 WWPS solutions architects and customer success managers, translating VP and director requirements into quantitative data pipelines and a chat interface for reviews tailored to role and level. Handed off the tool to another team for expansion across business segments and job families while maintaining the WWPS implementation.",
      "Built a causal-inference framework across 638K+ customer-month observations using matching, difference-in-differences, bootstrap intervals, and robustness checks; estimated $706K in annual revenue impact with a 6:1 ROI.",
      "Developed engagement recommendation and win-probability models using random forests, XGBoost, logistic regression, PCA and feature engineering to support customer targeting.",
      "Owned MCP architecture and built original feature prototypes connecting structured warehouse data and unstructured business knowledge through RAG, S3 retrieval, and OpenSearch vector search.",
      "Established 600+ automated tests, including property-based checks, and live cross-user access validation to enforce governance and prevent regressions.",
      "Led GenAI workshops and hackathons for 50+ builders and presented to audiences of 200+; coached colleagues through architecture reviews and implementation."
    ]
  },
  {
    "period": "2018 - 2021",
    "title": "Manager, Digital Analytics and Strategy",
    "company": "T-Mobile and Sprint",
    "highlights": [
      "Built churn, segmentation, propensity, and conversion models in Python and SQL to guide customer engagement and investment decisions.",
      "Standardized measurement and built self-service Power BI reporting used by one-third of the digital organization, reducing reporting turnaround from days to minutes.",
      "Standardized more than 200 metrics across 25 categories to align digital performance measurement across teams."
    ]
  },
  {
    "period": "2015 - 2018",
    "title": "Digital Analytics Lead",
    "company": "Celerity (Randstad Digital)",
    "highlights": [
      "Led customer requirements discovery and technical implementation for enterprise analytics consulting engagements across telecom, media, and membership organizations.",
      "Integrated web, CRM, and media data for governed reporting; established shared KPI frameworks and trained customer teams on analytics tools."
    ]
  },
  {
    "period": "2013 - 2015",
    "title": "Web Analyst",
    "company": "BeaconfireRED",
    "highlights": [
      "Ran A/B and multivariate tests for nonprofit and consumer-facing clients; used behavioral and conversion data to recommend campaign and user-experience improvements."
    ]
  }
];
