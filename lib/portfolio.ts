import { CASE_STUDIES } from "./constants";

export const WORK_TRACKS = [
  {
    id: "leadership",
    label: "Leadership",
    title: "Set direction. Build trust. Deliver.",
    description:
      "Product ownership, analytical judgment, and systems that help teams make better decisions.",
  },
  {
    id: "data-science",
    label: "Data science",
    title: "Understand what changed, and why.",
    description:
      "Causal inference, predictive modeling, experimentation, and evaluation with clear limits.",
  },
  {
    id: "ai-products",
    label: "AI products",
    title: "Make AI useful, inspectable, and accountable.",
    description:
      "Agent workflows, retrieval, model adaptation, and usable products built around evidence.",
  },
  {
    id: "platforms",
    label: "Cloud & data",
    title: "Build the foundation the product depends on.",
    description:
      "Secure query services, cloud architecture, data quality, and reproducible delivery.",
  },
  {
    id: "all",
    label: "All work",
    title: "The broader body of work.",
    description:
      "Professional case studies, independent projects, and research. Each entry keeps its context visible.",
  },
] as const;
export type WorkTrack = (typeof WORK_TRACKS)[number]["id"];
export type Project = {
  id: string;
  title: string;
  description: string;
  context: string;
  tracks: WorkTrack[];
  skills: string[];
  href: string;
};

const editorial: Record<string, Omit<Project, "id" | "href">> = {
  "g3-analysis": {
    title: "Measuring program impact",
    description:
      "A causal-inference framework using matching, difference-in-differences, bootstrap intervals, and robustness checks to inform investment decisions.",
    context: "Professional case study",
    tracks: ["leadership", "data-science"],
    skills: ["Causal inference", "Decision support", "Python"],
  },
  "ml-recommender": {
    title: "Customer engagement recommendations",
    description:
      "Predictive models and engineered features that help field teams prioritize accounts and choose engagement strategies.",
    context: "Professional case study",
    tracks: ["leadership", "data-science"],
    skills: ["XGBoost", "Segmentation", "Model evaluation"],
  },
  "aws-dashboard": {
    title: "A shared view of field performance",
    description:
      "A serverless analytics product that brings common metrics, data pipelines, and self-service reporting into one workflow.",
    context: "Professional case study",
    tracks: ["leadership", "platforms"],
    skills: ["Product delivery", "AWS", "Business intelligence"],
  },
  "activity-analysis": {
    title: "Finding patterns in field activity",
    description:
      "NLP and behavioral analysis connecting qualitative engagement records to practical field recommendations.",
    context: "Professional case study",
    tracks: ["data-science", "ai-products"],
    skills: ["NLP", "Behavioral analysis", "Recommendations"],
  },
  "data-audit-platform": {
    title: "Making analytics data trustworthy",
    description:
      "Dashboard-first documentation and data-quality workflows for shared metric definitions and more useful AI context.",
    context: "Professional case study",
    tracks: ["leadership", "platforms", "ai-products"],
    skills: ["Data quality", "Governance", "Documentation"],
  },
  "bi-regression-guardrails": {
    title: "Guardrails for BI changes",
    description:
      "Change-impact analysis and regression checks for dashboards and the data contracts they depend on.",
    context: "Professional case study",
    tracks: ["platforms", "leadership"],
    skills: ["CI/CD", "Data contracts", "Regression checks"],
  },
  "consulting-platform": {
    title: "Decision Layer",
    description:
      "This portfolio: a Next.js application with AWS integrations, interactive project demos, and a contextual assistant.",
    context: "Independent portfolio project",
    tracks: ["platforms", "ai-products"],
    skills: ["Next.js", "AWS", "Product design"],
  },
  "ai-coding-spillover": {
    title: "AI coding tools and cloud revenue",
    description:
      "A reproducible portfolio study of revenue associations using difference-in-differences, matching, and placebo checks.",
    context: "Independent analytical study",
    tracks: ["data-science"],
    skills: ["Difference-in-differences", "Bootstrap", "Robustness checks"],
  },
  "mcp-query-governance": {
    title: "Governed data access for agents",
    description:
      "A portfolio MVP for cataloged query access, row-level security, audit records, and notify-only anomaly detection on synthetic cases.",
    context: "Independent prototype / Synthetic evaluation",
    tracks: ["platforms", "ai-products"],
    skills: ["MCP", "Query governance", "Access control"],
  },
  "tradingview-webhook-aws-poc": {
    title: "Event-driven paper trading",
    description:
      "A serverless webhook-to-broker proof of concept with validation and a paper-only execution boundary.",
    context: "Independent paper-trading proof of concept",
    tracks: ["platforms"],
    skills: ["Serverless", "Event-driven design", "Validation"],
  },
  "recallgraph-ai": {
    title: "RecallGraph AI",
    description:
      "A product-safety analyst workbench with cited risk briefs, hybrid retrieval, visible agent traces, and offline evaluation gates.",
    context: "Independent project / Fixture-backed demo",
    tracks: ["ai-products", "data-science"],
    skills: ["RAG", "Citation evaluation", "Agent workflows"],
  },
  "tableau-knowledge-platform": {
    title: "Turning BI workbooks into knowledge",
    description:
      "Structured metadata extraction and validated AI-assisted documentation that preserve the meaning behind a workbook.",
    context: "Independent portfolio project",
    tracks: ["platforms", "ai-products"],
    skills: ["Metadata", "Retrieval", "Output validation"],
  },
  "tableau-quicksight-migration": {
    title: "BI migration with validation gates",
    description:
      "A migration assistant that checks schema and analytical parity before allowing a deployment handoff; dry-run by default.",
    context: "Independent portfolio project",
    tracks: ["platforms", "ai-products"],
    skills: ["Data migration", "Parity checks", "AWS"],
  },
  "constrained-transformer-adaptation": {
    title: "Adapting a small transformer",
    description:
      "Local MLX QLoRA experiments with scenario-isolated synthetic data, held-out evaluation, and latency and memory profiling.",
    context: "Independent research / Synthetic benchmark",
    tracks: ["data-science", "ai-products"],
    skills: ["QLoRA", "MLX", "Generalization"],
  },
  "governed-model-lifecycle": {
    title: "From model evaluation to approved scoring",
    description:
      "A versioned model registry with point-in-time features, chronological holdouts, leakage controls, and approval-gated scoring.",
    context: "Independent analytical workbench",
    tracks: ["data-science", "platforms", "ai-products"],
    skills: ["Model governance", "Evaluation", "Lineage"],
  },
};
export const RECENT_PROJECTS: Project[] = [
  {
    id: "virtual-data-scientist",
    title: "Virtual Data Scientist",
    description:
      "Ask a question of a dataset. Get an analysis with checked numbers, visible agent activity, and Python or notebook exports you can rerun.",
    context: "Independent project / Hosted development preview",
    tracks: ["leadership", "ai-products", "data-science", "platforms"],
    skills: ["AgentCore", "DuckDB", "Analytical review"],
    href: "/case-studies/virtual-data-scientist",
  },
  {
    id: "local-model-research",
    title: "Local-model Research Observatory",
    description:
      "A configurable research workflow that makes public-data coverage, local-model execution, and saved evidence visible in one dashboard.",
    context: "Independent research / Local execution",
    tracks: ["data-science", "ai-products"],
    skills: ["LangGraph", "Local inference", "Observability"],
    href: "/case-studies/local-model-research",
  },
  {
    id: "genai-systems-lab",
    title: "GenAI Systems Lab",
    description:
      "Eight runnable teaching systems exploring evaluation, routing, retrieval, guarded SQL, document review, and durable workflows.",
    context: "Independent teaching lab / Local demos",
    tracks: ["leadership", "ai-products", "platforms"],
    skills: ["Technical enablement", "Evaluation", "System design"],
    href: "/case-studies/genai-systems-lab",
  },
];
export const PROJECTS: Project[] = [
  RECENT_PROJECTS[0],
  ...["g3-analysis", "ml-recommender", "recallgraph-ai"].map((id) => ({
    id,
    href: `/case-studies/${id}`,
    ...editorial[id],
  })),
  ...RECENT_PROJECTS.slice(1),
  ...CASE_STUDIES.filter(
    (study) =>
      !["g3-analysis", "ml-recommender", "recallgraph-ai"].includes(study.id),
  ).map((study) => ({
    id: study.id,
    href: `/case-studies/${study.slug}`,
    ...editorial[study.id],
  })),
];
export const RECENT_DETAILS: Record<
  string,
  {
    lead: string;
    problem: string;
    decisions: string[];
    evidence: string;
    boundary: string;
    destination?: string;
  }
> = {
  "virtual-data-scientist": {
    lead: "An analytics product built around a business question, a dataset, and evidence you can inspect.",
    problem:
      "A chart alone does not explain whether the data was prepared correctly, whether a model is appropriate, or whether the result can be reproduced. This workbench brings those decisions into the same experience as the analysis.",
    decisions: [
      "Prepare CSV and Excel inputs into typed Parquet with saved profiles and immutable upload identity.",
      "Route simple aggregations to trusted DuckDB queries; route forecasting and supported ML tasks through reviewed execution in AgentCore Code Interpreter.",
      "Check calculated results against source data and run an independent model review before presenting deeper analyses.",
      "Preserve owner-scoped results, reproducible Python and notebook artifacts, and actual stage events for a compact agent activity view.",
    ],
    evidence:
      "Repository deployment records document CSV and Excel workflows, six analysis methods, reviewed teaching-data imports, artifact downloads, and browser checks in an AWS development environment. The November 2 activity-view verification records frontend behavior separately from analytical quality.",
    boundary:
      "Hosted development preview. Recorded acceptance checks are scoped to their tested datasets and workflows; they are not a claim of general analytical correctness.",
    destination: "https://mlworkbench.decision-layer.com/",
  },
  "local-model-research": {
    lead: "A research system that makes the evidence and the execution visible.",
    problem:
      "A model recommendation is hard to assess without knowing what sources were available, when they were observed, and what the workflow actually ran. This project makes those details part of the research record.",
    decisions: [
      "Use configurable specialist workflows with local inference and explicit model, prompt, and source settings.",
      "Keep real public-data research, frozen-input replay, and canned-response smoke tests distinguishable.",
      "Persist evidence and execution events for a dashboard showing source coverage, stage timing, warnings, and completion state.",
      "Keep the research entry point separate from broker execution and deterministic trading policy gates.",
    ],
    evidence:
      "The current repository provides a public-data research command, saved-input replay, offline smoke tests, and a local research dashboard. Its README documents the source and execution-mode distinctions.",
    boundary:
      "Local research and software engineering project. No live-return, strategy profitability, or unattended cloud-deployment claim.",
  },
  "genai-systems-lab": {
    lead: "Small, inspectable systems for learning how reliable AI applications work.",
    problem:
      "Architecture diagrams are easier to discuss when their tradeoffs can be demonstrated. This lab connects system-design concepts to runnable local implementations and preserved experiment results.",
    decisions: [
      "Use a shared typed gateway for fixture and local-model providers, bounded retries, deadlines, and attempt records.",
      "Evaluate frozen cases, critical regressions, and paired bootstrap comparisons before interpreting quality changes.",
      "Demonstrate scope-aware retrieval, guarded SQL, OCR review, and durable specialist workflows with digest-bound approvals.",
      "Keep teaching fixtures, actual local-model experiments, and future cloud integrations explicit.",
    ],
    evidence:
      "The repository contains eight AI-DLC specifications, 48 concept checks, eight local demos, a FastAPI study app, automated checks, and recorded local-model experiments.",
    boundary:
      "Local teaching lab. AWS is a design target; the documented lab work did not deploy cloud resources or use paid inference.",
  },
};
