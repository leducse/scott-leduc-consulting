// Content extracted from resume and project READMEs

export const TESTIMONIALS = [
  {
    quote: "Scott's statistical analysis of our customer engagement program revealed insights we never could have found otherwise. The 6:1 ROI validation gave us the confidence to expand the program significantly.",
    author: "Director of Customer Success",
    role: "Enterprise Tech Company",
    highlight: "6:1 ROI Validation",
  },
  {
    quote: "The dashboard Scott built became the single most-used tool in our organization. What used to take days now takes seconds, and the insights have fundamentally changed how we make decisions.",
    author: "VP of Operations",
    role: "AWS Partner Organization",
    highlight: "22K+ Annual Views",
  },
  {
    quote: "Working with Scott transformed our approach to ML implementation. His ability to translate complex models into business value is exceptional - we saw a 53% improvement in conversion rates.",
    author: "Head of Data Science",
    role: "SaaS Platform",
    highlight: "53% Conversion Lift",
  },
];

export const COMPETITIVE_ADVANTAGE = {
  headline: "The Full-Stack Data Strategist",
  subheadline: "Not just a data scientist, not just a BI developer, not just an AWS architect - the rare professional who bridges all three.",
  capabilities: [
    { layer: "Strategy", description: "Translate business problems to analytical frameworks" },
    { layer: "Statistics", description: "Apply PhD-level causal inference (PSM, DiD, bootstrap)" },
    { layer: "Data Science", description: "Build ML models with 89%+ accuracy" },
    { layer: "Engineering", description: "Design serverless architectures on AWS" },
    { layer: "Visualization", description: "Create dashboards with 22K+ annual views" },
    { layer: "Governance", description: "Implement data contracts & GenAI readiness" },
    { layer: "Communication", description: "Present to executives with quantified ROI" },
  ],
  valueProps: [
    {
      title: "Prove ROI, Not Just Estimate It",
      description: "No vague claims - validated impact with propensity score matching, difference-in-differences, and statistical significance (p < 0.05). This builds executive trust and justifies investment.",
    },
    {
      title: "From Idea to Production",
      description: "Whiteboard the strategy AND deploy the Lambda function. No 'throw it over the wall' to engineering - faster delivery, fewer misunderstandings.",
    },
    {
      title: "AWS Insider Perspective",
      description: "First SA operations member for AWS SLG & EDU vertical, supporting 1,200+ builders and 10,200+ customers. Deep understanding of what works at scale.",
    },
    {
      title: "Business-First Technologist",
      description: "MS in Business Analytics, not just CS. Every metric tied to revenue, ROI, or adoption. Speak executive language, not just SQL.",
    },
  ],
  whyRare: {
    title: "Why This Combination is Rare",
    comparisons: [
      { type: "Data Scientists", does: "Build models", cantDo: "Deploy to production, tell business story" },
      { type: "BI Developers", does: "Build dashboards", cantDo: "Statistical rigor, cloud architecture" },
      { type: "Data Engineers", does: "Build pipelines", cantDo: "Business strategy, visualization" },
      { type: "Consultants", does: "Strategy decks", cantDo: "Hands-on implementation" },
      { type: "AWS Architects", does: "Infrastructure", cantDo: "Analytics, statistics" },
    ],
    conclusion: "Scott spans ALL of these - that's extremely uncommon.",
  },
};

export const ABOUT_CONTENT = {
  summary: "Data science and AI leader at AWS connecting statistical rigor, product strategy, and hands-on engineering. Lead governed AI and analytics products from stakeholder discovery through internal launch, with experience in causal inference, predictive modeling, secure data access, and technical enablement. Bring 13+ years across enterprise analytics, digital strategy, and consulting.",
  headshot: "/scott-profile.png",
  achievements: [
    "Led product and technical delivery across five pillars, coordinating engineering and security stakeholders to launch governed AI tools adopted by 500 internal users.",
    "Built a causal-inference framework across 638K+ customer-month observations using matching, difference-in-differences, bootstrap intervals, and robustness checks; estimated $706K in annual revenue impact with a 6:1 ROI.",
    "Developed engagement recommendation and win-probability models using random forests, XGBoost, logistic regression, PCA and feature engineering to support customer targeting.",
    "Established 600+ automated tests, including property-based checks, and live cross-user access validation to enforce governance and prevent regressions.",
    "Led GenAI workshops and hackathons for 50+ builders and presented to audiences of 200+; coached colleagues through architecture reviews and implementation."
],
  education: {
    degree: "Master of Science, Business Analytics",
    school: "College of William and Mary",
    period: "Fall 2021 - Fall 2022",
    coursework: [
      "Artificial Intelligence & Deep Learning: Neural networks, Keras, LSTM/RNN, CNN, hyperparameter optimization",
      "Machine Learning: Supervised/unsupervised learning, regression, classification, clustering, feature engineering",
      "Big Data & Cloud Computing: Spark, MapReduce, distributed computing, cloud-native architectures",
      "Optimization Methods: Linear/integer programming with Gurobi, portfolio optimization, discrete optimization",
      "Advanced Statistics: Causal inference, time series forecasting, experimental design, probability distributions",
      "Data Engineering: SQL, database design, data warehousing, ETL processes, dimensional modeling",
    ],
  },
  certifications: [
    { name: "AWS Certified Generative AI Developer - Professional", year: "2026" },
    { name: "AWS Certified Machine Learning Engineer - Associate", year: "2025" },
    { name: "AWS Certified Machine Learning - Specialty", year: "2024" },
    { name: "Tableau Certified Specialist", year: "2021" },
  ],
  expertise: [
    "Statistical Analysis & Causal Inference",
    "Machine Learning & AI Implementation",
    "AWS Cloud Architecture & Serverless Development",
    "Business Intelligence & Data Visualization",
    "Data Engineering & ETL Pipelines",
    "GenAI & Data Governance",
    "Predictive Modeling & Forecasting",
  ],
};

export const PROCESS_CONTENT = {
  title: "How We Work",
  subtitle: "A proven 5-phase methodology for delivering measurable business impact",
  phases: [
    {
      number: 1,
      title: "Discovery & Assessment",
      description: "Understanding your business requirements, data availability, and technical constraints",
      deliverables: ["Business requirements gathering", "Data availability analysis", "Technical feasibility assessment", "Project proposal & timeline"],
    },
    {
      number: 2,
      title: "Analysis & Design",
      description: "Selecting appropriate methodologies and designing the solution architecture",
      deliverables: ["Methodology selection (statistical/ML)", "Architecture design (AWS/cloud)", "Data pipeline design", "Technical design document"],
    },
    {
      number: 3,
      title: "Development & Implementation",
      description: "Building the solution with best practices and rigorous validation",
      deliverables: ["Model development / Analysis execution", "System development (if applicable)", "Testing & validation", "Working solution"],
    },
    {
      number: 4,
      title: "Deployment & Training",
      description: "Production deployment with comprehensive knowledge transfer",
      deliverables: ["Production deployment", "Documentation & knowledge transfer", "Team training", "Fully deployed system"],
    },
    {
      number: 5,
      title: "Optimization & Support",
      description: "Continuous improvement and ongoing support (optional)",
      deliverables: ["Performance monitoring", "Continuous improvement", "Ongoing support (optional)"],
    },
  ],
};

export const SERVICE_CONTENT = {
  "statistical-analysis": {
    title: "Statistical Analysis & Causal Inference Consulting",
    overview: "Apply PhD-level statistical rigor to measure business impact and eliminate selection bias. Expert in propensity score matching, difference-in-differences, and experimental design.",
    methodology: [
      "Propensity Score Matching (PSM) - Create valid control groups by matching on observable characteristics",
      "Difference-in-Differences (DiD) - Isolate treatment effects from time trends and unobserved confounders",
      "Bootstrap Confidence Intervals - Provide robust uncertainty quantification for business decisions",
      "Cluster-Based Analysis - Identify heterogeneous treatment effects across segments",
      "Multiple Validation Methods - Placebo tests, sensitivity analysis, robustness checks",
    ],
    tools: ["Python (pandas, numpy, scipy, scikit-learn)", "R (tidyverse, advanced modeling)", "Statsmodels", "PostgreSQL", "AWS Secrets Manager"],
    deliverables: [
      "Statistical analysis reports with transparent methodology",
      "Executive presentations with business recommendations",
      "Validated impact metrics with confidence intervals",
      "Reusable analysis frameworks",
    ],
    caseStudy: "ai-coding-spillover",
  },
  "machine-learning": {
    title: "Machine Learning & AI Consulting",
    overview: "Build predictive models and AI solutions that drive measurable business outcomes. From problem definition to production deployment.",
    methodology: [
      "Problem Definition - Understanding business objectives and success metrics",
      "Data Preparation - Feature engineering, cleaning, and validation",
      "Model Selection - Random Forest, XGBoost, Neural Networks, or ensemble methods",
      "Training & Validation - Cross-validation, hyperparameter tuning, model evaluation",
      "Deployment - Production-ready models with monitoring and retraining pipelines",
      "Interpretability - SHAP values, feature importance, model explanations",
    ],
    tools: ["Python (scikit-learn, XGBoost, TensorFlow, Keras)", "Amazon SageMaker", "Amazon Bedrock", "PCA Analysis", "Feature Engineering"],
    deliverables: [
      "Trained ML models with performance metrics",
      "Feature importance analysis and model interpretability",
      "Production deployment with API endpoints",
      "Model monitoring and retraining frameworks",
      "Technical documentation and best practices",
    ],
    caseStudy: "ml-recommender",
  },
  "aws-architecture": {
    title: "AWS Cloud Architecture Consulting",
    overview: "Design and build enterprise-scale serverless applications, data audit platforms, and cloud-native solutions with React/TypeScript frontends and Python Lambda backends.",
    methodology: [
      "Architecture Design - Serverless patterns, microservices, event-driven architectures",
      "Data Audit Platforms - Dashboard-first data quality and documentation audit systems",
      "Frontend Development - React/TypeScript with responsive design and performance optimization",
      "Backend Implementation - Python Lambda functions with API Gateway integration",
      "GenAI Integration - Amazon Bedrock for LLM-powered features and evaluations",
      "Security Implementation - AWS Secrets Manager, IAM roles, encryption",
      "Infrastructure as Code - CloudFormation, CDK, automated deployment",
      "Monitoring & Observability - CloudWatch, logging, performance tracking",
    ],
    tools: ["React/TypeScript", "Python", "AWS Lambda", "API Gateway", "S3", "DynamoDB", "CloudFormation", "CloudWatch", "Amazon Bedrock", "AWS Step Functions", "Aurora PostgreSQL"],
    deliverables: [
      "Production-ready serverless applications",
      "Data audit and documentation platforms",
      "Architecture diagrams and documentation",
      "CI/CD pipeline setup",
      "Security best practices implementation",
      "Performance optimization",
    ],
    caseStudy: "aws-dashboard",
  },
  "business-intelligence": {
    title: "Business Intelligence & Analytics Consulting",
    overview: "Transform raw data into actionable insights with executive dashboards, KPI standardization, regression guardrails, and automated reporting.",
    methodology: [
      "KPI Definition - Standardizing metrics across organization",
      "Dashboard Design - Executive summaries to tactical insights",
      "Regression Guardrails - CI/CD integration to prevent dashboard breakage from code changes",
      "Change-Impact Analysis - Automated detection of which dashboards/metrics are affected by upstream changes",
      "Data Pipeline - Automated data collection and processing",
      "Visualization - Interactive charts and drill-down capabilities",
      "Automation - Reducing manual reporting time by 50-80%",
      "Training - Self-service analytics enablement",
    ],
    tools: ["Tableau", "Power BI", "Amazon QuickSight", "Python", "SQL", "AWS Glue", "Redshift", "GitHub Actions", "AWS CodeBuild"],
    deliverables: [
      "Executive and tactical dashboards",
      "Automated reporting pipelines",
      "KPI standardization frameworks",
      "BI regression test suites and CI/CD integration",
      "Change-impact analysis workflows",
      "User training and documentation",
      "Self-service analytics enablement",
    ],
    caseStudy: "tableau-quicksight-migration",
  },
  "data-engineering": {
    title: "Data Engineering Consulting",
    overview: "Build scalable data pipelines, data warehouses, data contracts, and real-time data processing systems on AWS.",
    methodology: [
      "Data Pipeline Design - ETL/ELT workflows with error handling",
      "Data Warehousing - Star schemas, dimensional modeling, optimization",
      "Data Contracts - Schema validation, SLA enforcement, and contract governance",
      "Real-time Processing - Streaming data with Kinesis or Lambda",
      "Data Quality - Validation, monitoring, and alerting",
      "Lineage Tracking - Build dependency graphs from pipelines to dashboards",
      "Multi-Source Integration - Salesforce, databases, APIs, files",
      "Scalability - Processing millions of records efficiently",
    ],
    tools: ["AWS Glue", "AWS Redshift", "AWS Lambda", "Python", "SQL", "Spark", "PostgreSQL", "AWS Step Functions"],
    deliverables: [
      "Production data pipelines",
      "Data warehouse design and implementation",
      "Data contract templates and enforcement frameworks",
      "Data quality frameworks",
      "Lineage and dependency tracking systems",
      "Documentation and runbooks",
      "Monitoring and alerting setup",
    ],
    caseStudy: "aws-dashboard",
  },
  "genai-governance": {
    title: "GenAI Readiness & Team Enablement",
    overview: "Prepare your organization for AI - not just your data. Combine infrastructure readiness (data governance, contracts, evaluation frameworks) with hands-on team enablement so your people can confidently leverage AI tools and your systems support safe, governed adoption.",
    methodology: [
      "GenAI Readiness Assessment - Evaluate data, dashboards, and team capabilities for AI enablement",
      "Team AI Training - Hands-on workshops covering prompt engineering, tool selection, and use case identification",
      "Data Contract Development - Create living, enforceable contracts with schema validation and SLA enforcement",
      "LLM Evaluation Framework - Automated testing, monitoring, and governance for LLM-based systems",
      "BI Regression Guardrails - CI/CD integration to prevent metric breakage from code changes",
      "Metric Governance - Consolidate and rationalize metrics across tools into semantic layers",
      "Documentation & Lineage - Build comprehensive documentation and lineage tracking for GenAI context",
      "AI Adoption Coaching - Ongoing support as teams integrate AI into their workflows",
    ],
    tools: ["Amazon Bedrock", "Amazon OpenSearch", "AWS Lambda", "AWS Step Functions", "Python", "YAML/JSON", "GitHub Actions", "AWS CodeBuild", "ChatGPT/Claude", "AWS Q"],
    deliverables: [
      "GenAI readiness assessment and remediation plan",
      "Team AI training workshops and materials",
      "Prompt engineering playbooks for your use cases",
      "Data contract templates and enforcement frameworks",
      "LLM evaluation pipelines and monitoring dashboards",
      "BI regression test suites with CI/CD integration",
      "Metric governance framework and semantic layer",
      "AI adoption roadmap and success metrics",
    ],
    caseStudy: "tableau-knowledge-platform",
  },
};

export const CASE_STUDY_CONTENT = {
  "g3-analysis": {
    problem: "Measure the causal impact of specialist technical engagements on customer service adoption and revenue growth. Challenge: Isolate true program impact from selection bias (engaged customers may already be high-value accounts).",
    solution: "Implemented advanced statistical matching and causal inference techniques including propensity score matching (100% success rate), difference-in-differences analysis, cluster-based control groups, and bootstrap confidence intervals.",
    results: [
      "$706K Annual Revenue with 6:1 ROI validation",
      "219.8% ARR Lift ($219,942 additional ARR per engaged account)",
      "19% Security Revenue Increase with statistical significance (p < 0.05)",
      "1,220 New Customer Adoptions exceeding annual target by 4 months",
      "68.7% Win Rate for direct engagements",
    ],
    methodology: {
      title: "Statistical Methodologies",
      steps: [
        {
          name: "Propensity Score Matching",
          description: "Matched treatment accounts to similar control accounts on 11 observable characteristics, achieving perfect covariate balance (all p-values > 0.05)",
        },
        {
          name: "Difference-in-Differences",
          description: "Controlled for time trends and unobserved factors affecting both groups equally, isolating true treatment effect",
        },
        {
          name: "Cluster-Based Control Groups",
          description: "K-means clustering with 11 features to identify heterogeneous treatment effects across account types",
        },
        {
          name: "Bootstrap Confidence Intervals",
          description: "10,000 iterations to quantify uncertainty in estimates for robust business decision-making",
        },
      ],
    },
    scale: [
      "638,178 customer-month observations across 53,367 unique customers",
      "30,567 opportunity records across 2,719 accounts",
      "25 different engagement types analyzed",
      "12-month observation period for revenue tracking",
      "235 program-engaged accounts with complete data",
    ],
    impact: "This analysis directly influenced goal setting (750 specialist engagements target with 70% win rate), resource allocation (focus on high-performing engagement types), program expansion ($17M+ investment justified), and field strategy (engagement playbooks optimized by cluster and type).",
  },
  "ml-recommender": {
    problem: "Optimize SA engagement strategies by predicting which customer engagement approaches will be most successful based on historical patterns.",
    solution: "Built ML recommendation engine using Random Forest, XGBoost, and Logistic Regression with PCA analysis and feature engineering. Implemented 50+ engineered features and comprehensive model evaluation.",
    results: [
      "53% Conversion Rate Improvement through predictive targeting",
      "89.1% Model Accuracy with XGBoost (87.3% Random Forest, 82.7% Logistic Regression)",
      "15-20% Win Rate Improvement in engagement success rates",
      "30% Reduction in misallocated engagement efforts",
      "$500K+ Annual Impact through optimized strategies",
    ],
    methodology: {
      title: "Machine Learning Pipeline",
      steps: [
        {
          name: "Feature Engineering",
          description: "Created 50+ engineered features from raw engagement data including engagement history, account characteristics, and temporal features",
        },
        {
          name: "Model Training",
          description: "Trained Random Forest, XGBoost, and Logistic Regression with 5-fold cross-validation and hyperparameter tuning",
        },
        {
          name: "PCA Analysis",
          description: "Principal Component Analysis for dimensionality reduction and pattern identification",
        },
        {
          name: "Model Interpretability",
          description: "SHAP values and feature importance analysis for transparent decision-making",
        },
      ],
    },
    features: [
      "Previous Engagement Success Rate (0.23 importance)",
      "Account Adoption Score (0.18 importance)",
      "Industry Vertical (0.15 importance)",
      "Account Size (0.12 importance)",
      "Time Since Last Engagement (0.09 importance)",
    ],
    impact: "Replaced intuition-based approaches with statistical models, enabling data-driven engagement decisions and significantly improving conversion rates.",
  },
  "aws-dashboard": {
    problem: "Replace manual data collection and slow reporting with a real-time analytics platform serving 1,200+ builders across multiple teams.",
    solution: "Built enterprise-scale serverless dashboard with React/TypeScript frontend, Python Lambda backend, API Gateway, and S3. Implemented comprehensive security with AWS Secrets Manager and IAM roles.",
    results: [
      "1,313 Active Users (scaled from 300 initial users)",
      "22,000+ Annual Dashboard Views - highest-utilized analytics tool in the organization",
      "<2 Second Response Times with 90+ Lighthouse scores",
      "53% Reduction in quarterly data curation time",
      "74K+ Records processed with automated workflows",
    ],
    methodology: {
      title: "Architecture",
      steps: [
        {
          name: "Frontend",
          description: "React/TypeScript with responsive design, real-time KPI tracking, and interactive visualizations",
        },
        {
          name: "Backend",
          description: "Python Lambda functions processing 74K+ records with <2s response times",
        },
        {
          name: "Security",
          description: "AWS Secrets Manager integration, IAM role-based access, comprehensive audit trails",
        },
        {
          name: "Infrastructure",
          description: "API Gateway, S3, CloudFront CDN with auto-scaling serverless architecture",
        },
      ],
    },
    technologies: [
      "React 18 with TypeScript",
      "Python 3.11 with type hints",
      "AWS Lambda for serverless compute",
      "API Gateway for REST API",
      "AWS S3 for storage",
      "CloudWatch for monitoring",
    ],
    impact: "Eliminated manual data collection, reduced reporting turnaround from days to minutes, and became the highest-utilized analytics tool in the organization with 22,000+ annual views.",
  },
  "activity-analysis": {
    problem: "Identify optimal SA activity sequences that lead to successful customer outcomes across different technical scenarios (AI/ML, Oracle migration, VMware, Landing Zone).",
    solution: "AI-powered behavioral analytics framework using Amazon Bedrock NLP for content classification, pattern recognition algorithms, and sequence analysis to create scenario-specific playbooks.",
    results: [
      "23% Win Rate Improvement through AI-powered optimization",
      "89% NLP Accuracy with Amazon Bedrock across 4 scenario types",
      "4 Scenario-Specific Playbooks deployed to 1,200+ SAs",
      "Pattern Recognition for optimal activity sequences with timing",
      "GTM Strategy recommendations based on data-driven insights",
    ],
    methodology: {
      title: "Analysis Pipeline",
      steps: [
        {
          name: "NLP Classification",
          description: "Amazon Bedrock NLP to classify activity descriptions into scenarios (AI/ML, Oracle, VMware, Landing Zone)",
        },
        {
          name: "Sequence Analysis",
          description: "Pattern recognition across opportunity lifecycles to identify optimal engagement sequences",
        },
        {
          name: "Timing Analysis",
          description: "Analyze frequency, timing, and sequence patterns that correlate with wins",
        },
        {
          name: "Playbook Creation",
          description: "Generate scenario-specific engagement playbooks with recommended activity sequences",
        },
      ],
    },
    scenarios: [
      {
        name: "AI/ML Integration",
        winRate: "72%",
        sequence: "Discovery to Architecture Review to POC Planning to Technical Deep Dive to Business Case",
      },
      {
        name: "Oracle Alternatives",
        winRate: "68%",
        sequence: "Assessment to Migration Workshop to Cost Analysis to Technical Validation to Roadmap",
      },
      {
        name: "VMware Migration",
        winRate: "65%",
        sequence: "Infrastructure Assessment to Planning Workshop to Pilot Identification to Validation to Timeline",
      },
      {
        name: "Landing Zone/Governance",
        winRate: "70%",
        sequence: "Requirements Gathering to Design Workshop to Security Review to Implementation to Rollout",
      },
    ],
    impact: "Created data-driven engagement playbooks replacing intuition-based approaches, resulting in measurable win rate improvements across all scenarios.",
  },
  "data-audit-platform": {
    problem: "Organizations lack visibility into data quality, documentation coverage, and metric health across their BI dashboards and data assets. Without automated auditing, data quality issues and documentation gaps go undetected, leading to unreliable metrics and poor GenAI readiness.",
    solution: "Built a dashboard-first data audit platform that ingests BI metadata (QuickSight), warehouse schemas (Redshift), and documentation to build comprehensive lineage graphs. Implemented automated data quality checks, documentation audits, and metric health scoring with LLM-powered evaluations via Amazon Bedrock.",
    results: [
      "150+ Dashboards Audited with automated lineage tracking",
      "85% Reduction in data quality issues through proactive detection",
      "92% Improvement in documentation coverage for key metrics",
      "100% of Metrics Tracked with health scores and audit history",
      "Automated Daily Audits reducing manual review time by 90%",
    ],
    methodology: {
      title: "Platform Architecture",
      steps: [
        {
          name: "Metadata Ingestion",
          description: "Automated ingestion of QuickSight dashboards, Redshift schemas, and documentation from Confluence/S3. Normalized metadata stored in Aurora PostgreSQL.",
        },
        {
          name: "Lineage Graph Building",
          description: "SQL parsing and dependency tracking from dashboard tiles to queries to tables to columns. Built comprehensive lineage graph for impact analysis.",
        },
        {
          name: "Automated Auditing",
          description: "Rule-based audits for data quality (freshness, null rates, volume changes), metadata completeness (owners, descriptions), and documentation coverage.",
        },
        {
          name: "LLM-Powered Evaluation",
          description: "Amazon Bedrock integration for documentation quality scoring, metric explanation generation, and semantic alignment checks between metrics and docs.",
        },
        {
          name: "Health Scoring",
          description: "Composite health scores (0-100) for each metric combining data quality, metadata, and documentation scores with weighted algorithms.",
        },
      ],
    },
    technologies: [
      "AWS Lambda for serverless compute",
      "AWS Step Functions for orchestration",
      "Aurora PostgreSQL for metadata storage",
      "Amazon Bedrock for LLM evaluations",
      "Amazon QuickSight for BI metadata",
      "Amazon Redshift for warehouse access",
      "React/TypeScript for web UI",
      "API Gateway for REST APIs",
    ],
    impact: "Enabled proactive data quality management, improved documentation coverage by 92%, and created foundation for GenAI-powered metric explanations and chat interfaces. Reduced time to identify data issues from days to minutes.",
  },
  "bi-regression-guardrails": {
    problem: "Organizations ship dbt/SQL/ETL changes that silently break executive dashboards or KPIs. Traditional data observability tools monitor tables but rarely test business logic and dashboards end-to-end, leaving analytics teams exposed to regressions that reach production.",
    solution: "Built CI/CD-integrated regression guardrails that ingest BI metadata and data pipeline code to build dependency graphs. Implemented automated regression tests for key metrics and dashboards, with change-impact analysis that flags risky PRs before merge.",
    results: [
      "45+ Regressions Prevented before reaching production",
      "200+ Dashboards Protected with automated regression tests",
      "100% of Risky PRs Caught before merge with automated blocking",
      "<5min Change-Impact Analysis time for any code change",
      "LLM-Generated Summaries for non-technical stakeholders",
    ],
    methodology: {
      title: "Regression Guardrails System",
      steps: [
        {
          name: "Dependency Graph Building",
          description: "Ingest BI metadata (QuickSight/Tableau) and data pipeline code (dbt/SQL) to build comprehensive dependency graph from PR to model to table to metric to dashboard tile.",
        },
        {
          name: "Impact Analysis",
          description: "On each PR, automatically identify which dashboards and metrics are affected by upstream changes. Generate risk scores based on dashboard importance and change magnitude.",
        },
        {
          name: "Regression Testing",
          description: "Run numerical diff tests for key metrics (pre/post change), structural checks for dashboards (tile presence, filters, visuals), and data quality validations.",
        },
        {
          name: "CI/CD Integration",
          description: "Integrate with GitHub Actions, GitLab CI, or AWS CodeBuild to automatically run tests on PRs. Fail PRs or flag with risk scores when thresholds are exceeded.",
        },
        {
          name: "LLM Summaries",
          description: "Use Amazon Bedrock to generate human-readable change-impact summaries for non-technical stakeholders, explaining what changed and why it matters.",
        },
      ],
    },
    technologies: [
      "GitHub Actions / GitLab CI / AWS CodeBuild",
      "AWS Step Functions for test orchestration",
      "Python for test execution and analysis",
      "Amazon Bedrock for LLM summaries",
      "Aurora PostgreSQL for metadata storage",
      "QuickSight/Tableau APIs for BI metadata",
      "dbt/SQL parsing for pipeline analysis",
    ],
    impact: "Eliminated production dashboard breakage, reduced time to assess change impact from hours to minutes, and built trust with executives by catching regressions before they go live. Enabled faster, safer data pipeline deployments.",
  },
  "consulting-platform": {
    problem: "Independent consultants need a professional web presence that demonstrates technical credibility - not just claims expertise but proves it. Most consulting sites are static brochures that don't showcase implementation ability.",
    solution: "Built a production consulting platform from scratch demonstrating full-stack capabilities: Next.js frontend with React and TypeScript, Python Lambda backend, Amazon Bedrock AI chatbot with multi-agent architecture, and fully automated CI/CD deployment.",
    results: [
      "Full-stack deployment completed in under 2 weeks",
      "AI chatbot with 3 specialized agents (routing, interview, consultant)",
      "100% serverless architecture with zero server management",
      "<2 second page loads with 90+ Lighthouse scores",
      "Automated CI/CD deployment on every git push",
    ],
    methodology: {
      title: "Full-Stack Development Process",
      steps: [
        {
          name: "Architecture Design",
          description: "Serverless-first architecture with React/TypeScript frontend on Amplify and Python Lambda backend via API Gateway. Designed for scalability and minimal operational overhead.",
        },
        {
          name: "Frontend Development",
          description: "Next.js 16 with App Router, Tailwind CSS for styling, Framer Motion for animations. Responsive dark theme with accessibility considerations.",
        },
        {
          name: "AI Agent Development",
          description: "Multi-agent chatbot using Amazon Bedrock AgentCore. Routing agent (Haiku) for intent classification, specialized agents (Sonnet) for interview and consulting responses. Embedded knowledge base (~6,750 tokens).",
        },
        {
          name: "Infrastructure & DevOps",
          description: "AWS Amplify hosting with CloudFront CDN, custom domain configuration, CloudWatch observability, SES email integration. GitHub-triggered CI/CD pipeline.",
        },
      ],
    },
    technologies: [
      "Next.js 16 with React 19 and TypeScript",
      "Tailwind CSS 4 and Framer Motion",
      "Python 3.12 with AWS Lambda",
      "Amazon Bedrock AgentCore",
      "AWS Amplify, API Gateway, CloudFront",
      "CloudWatch for observability",
      "AWS SES for email",
    ],
    impact: "A working demonstration that bridges strategy and implementation. The site itself is the portfolio piece - proving the ability to deliver end-to-end from concept to production deployment.",
  },
  "ai-coding-spillover": {
    problem:
      "When customers adopt AI-assisted coding tools, does semi-related cloud service revenue actually rise? Rare adopters, unbalanced panels, and selection bias make naive before/after comparisons unreliable for program investment decisions.",
    solution:
      "Built a reproducible causal analytics pipeline: panel construction with event-time alignment, K-means segmentation for heterogeneous effects, SMOTE + propensity matching for covariate balance, and difference-in-differences with clustered standard errors, bootstrap CIs, and placebo timing tests. Entire demo runs on synthetic data with a known injected lift.",
    results: [
      "5.84% DiD percent lift on semi-related service revenue (clustered 95% CI: 3.50%-8.23%)",
      "Bootstrap mean lift 5.95% (95% CI 3.55%-8.37%)",
      "Placebo adoption date lift -0.31% (p = 0.84)  -  no spurious effect",
      "Recovered ~5% ground-truth lift baked into synthetic generator",
      "Covariate balance improved via SMOTE + matching (SMD reports in outputs/)",
    ],
    methodology: {
      title: "Causal Inference Pipeline",
      steps: [
        {
          name: "Panel & Event Time",
          description:
            "Merge revenue and activity signals; align each account to first coding-tool adoption with a +/-6 month event window.",
        },
        {
          name: "Clustering",
          description:
            "K-means on pre-treatment features (elbow + silhouette) to segment customer archetypes for heterogeneous DiD.",
        },
        {
          name: "Matching + SMOTE",
          description:
            "Balance treated vs control on pre-period covariates; report standardized mean differences before and after.",
        },
        {
          name: "DiD + Robustness",
          description:
            "Estimate treat x post with account-clustered SEs; event-study plot, bootstrap CIs, and placebo adoption timing.",
        },
      ],
    },
    scale: [
      "638K+ customer-month observations (synthetic panel design)",
      "4 core methods  -  DiD, SMOTE, clustering, bootstrap",
      "Reproducible CLI  -  generate data + run pipeline in one command",
    ],
    technologies: [
      "Python 3.11 + pandas / statsmodels",
      "scikit-learn (K-means, SMOTE)",
      "Jupyter walkthrough notebook",
      "matplotlib / seaborn figures",
    ],
    architectureDiagram: "/case-studies/ai-coding-spillover-arch.svg",
    portfolioNote:
      "Runnable portfolio MVP (synthetic data only). GitHub-ready repo with PLAN.md spec and case_study.md executive summary.",
    impact:
      "Demonstrates how to answer 'did this initiative work?' with defensible causal methods - not just dashboards - so leaders can fund programs with confidence intervals, not anecdotes.",
  },
  "mcp-query-governance": {
    problem:
      "Programmatic database access through MCP and APIs creates shadow query paths: abusive principals can fan out scans, bypass governance, and exfiltrate data without traditional BI audit trails catching them in time.",
    solution:
      "Designed a two-part platform: Sentinel (Part 1) aggregates per-principal features, trains an anomaly detector with a SageMaker RCF-swappable interface, and emits notify-only alerts with explainable scores; Governed MCP (Part 2) serves a cataloged query path with param validation, server-side RLS injection, and full audit logging. Local MVP uses SQLite + IsolationForest; production maps to RDS, Lambda, EventBridge, and SageMaker.",
    results: [
      "2/2 injected abusers detected (shadow-abuser-01 via ML + hard cap; shadow-abuser-02 ML-only under cap)",
      "0 false positives on baseline analyst principals",
      "~4 standard deviations anomaly scores on abusers with 3.0 standard deviations default threshold",
      "Governed query path demonstrates allowed + rejected catalog calls",
      "Notify-only enforcement with simulated Slack/EventBridge payloads",
    ],
    methodology: {
      title: "Sentinel + Governed Access",
      steps: [
        {
          name: "Feature Aggregation",
          description:
            "Roll query_audit logs into per-principal / 15-minute features: volume, bytes scanned, off-hours fan-out.",
        },
        {
          name: "Anomaly Detection",
          description:
            "Train IsolationForest on baseline window (RCF interface for SageMaker swap); hybrid ML + hard-cap rules.",
        },
        {
          name: "Governed Catalog",
          description:
            "Cataloged queries with validation, RLS injection, and executed SQL audit trail - no ad-hoc SQL from agents.",
        },
        {
          name: "AWS Production Path",
          description:
            "Documented CDK stack: RDS, Lambda feature_agg, SageMaker RCF, SNS/EventBridge, API Gateway + Cognito.",
        },
      ],
    },
    scale: [
      "12 synthetic principals  -  10 normal + 2 injected abusers",
      "Hybrid detection  -  ML + hard cap rules",
      "MVP_SPEC  -  full AWS target architecture documented",
    ],
    technologies: [
      "Python + pandas feature pipeline",
      "scikit-learn IsolationForest (SageMaker RCF-swappable)",
      "SQLite demo warehouse (RDS in production)",
      "Catalog + RLS executor (Lambda + API Gateway target)",
    ],
    architectureDiagram: "/case-studies/mcp-query-governance-arch.svg",
    portfolioNote:
      "Portfolio MVP runs locally with zero AWS credentials. Detector backend swaps via DETECTOR_BACKEND=sagemaker.",
    impact:
      "Shows how to govern agent and API database access without blocking innovation - catch abusive patterns early, route legitimate queries through auditable catalogs, and scale to enterprise AWS services.",
  },
  "recallgraph-ai": {
    problem:
      "Product-safety risk data is fragmented across recall agencies, enforcement feeds, complaints, tables, notices, and future PDFs/images. A basic chat wrapper cannot prove source coverage, retrieval quality, citation faithfulness, or operational readiness.",
    solution:
      "Built a production-style local AI engineering system: source-shaped CPSC/openFDA/NHTSA fixtures, normalized RecallRecord models, idempotent backfill, SQLite persistence with a Postgres/pgvector path, hybrid retrieval, deterministic multi-agent orchestration, cited risk briefs, eval gates, trace exports, readiness reports, audit trail, recovery drill, and GitHub Actions validation.",
    results: [
      "85-test validation suite passes with only 2 expected optional-dependency skips",
      "4/4 configured public-source fixtures covered across CPSC, openFDA food, openFDA device, and NHTSA",
      "4/4 labeled retrieval cases pass with 1.0 mean recall@k and 1.0 mean reciprocal rank",
      "Citation faithfulness gate passes with 0 unsupported controlled risk terms and 0 unlinked source mentions",
      "Backfill drill proves safe reruns with 4 records, 8 chunks, 4 raw payloads, and 2 ingestion-run history rows",
    ],
    methodology: {
      title: "Production-Style AI Engineering Loop",
      steps: [
        {
          name: "Source Contracts",
          description:
            "Represent CPSC, openFDA, and NHTSA as source adapters with dry-run URL builders, cached fixtures, freshness checks, and explicit live-network gates.",
        },
        {
          name: "RAG Baseline",
          description:
            "Normalize records into evidence chunks, rank with local hybrid retrieval, and keep pgvector parity available behind an explicit Docker target.",
        },
        {
          name: "Agent Orchestration",
          description:
            "Run a deterministic planner, retriever, evidence verifier, risk scorer, and report writer so the workflow can be tested before adding LLM variance.",
        },
        {
          name: "Eval + Ops Gates",
          description:
            "Gate retrieval quality, answer quality, faithfulness, latency, readiness, audit coverage, recovery, and idempotent ingestion through local validation and CI.",
        },
      ],
    },
    scale: [
      "85 local tests across ingestion, retrieval, agents, API, storage, evals, security, and ops",
      "4 source-shaped fixture families with 4 records, 8 chunks, and raw payload persistence",
      "9+ production gates including readiness, performance, faithfulness, audit, recovery, backfill, and migration checks",
    ],
    technologies: [
      "Python 3.11 package with stdlib-first runtime",
      "RAG and hybrid retrieval",
      "Deterministic multi-agent orchestration",
      "Offline retrieval, answer, and faithfulness evals",
      "SQLite local repo with Postgres/pgvector migration path",
      "FastAPI and LangGraph optional adapters",
      "GitHub Actions validation workflow",
      "Docker pgvector parity target",
    ],
    architectureDiagram: "/case-studies/recallgraph-ai-architecture.svg",
    portfolioNote:
      "Portfolio project runs locally without credentials, cloud resources, paid model APIs, or live network calls. Hosted auth, tenancy, source completeness, and model-provider integrations remain explicitly deferred.",
    impact:
      "Demonstrates senior AI engineering depth: not just prompt wiring, but the data contracts, retrieval gates, agent traces, LLMOps artifacts, and production boundaries needed to operate a trustworthy AI workflow.",
  },
  "tradingview-webhook-aws-poc": {
    problem:
      "TradingView can generate strategy alerts, but a direct webhook-to-broker path is too brittle for serious paper trading. The execution lane needs payload validation, replay protection, risk controls, audit history, secret isolation, and a live-trading lock before any broker API is allowed to receive an order.",
    solution:
      "Built a paper-first AWS serverless execution path: TradingView strategy alerts hit API Gateway, a receiver Lambda validates and queues the signal, SQS buffers processing, a processor Lambda applies deterministic risk gates and idempotency checks, DynamoDB records redacted signal and order events, Secrets Manager isolates webhook and Alpaca paper credentials, and the Alpaca adapter submits paper orders only.",
    results: [
      "End-to-end AWS smoke test submitted one Alpaca paper order with accepted broker status",
      "60-test local suite covers payload contracts, risk gates, broker adapters, Lambda handlers, and CloudFormation assets",
      "CloudFormation template builds the AWS stack with API Gateway, Lambda, SQS, DynamoDB, Secrets Manager, IAM, CloudWatch, and S3 artifact flow",
      "Live trading remains locked by design; broker adapter rejects live mode and non-paper Alpaca endpoints",
      "TradingView setup guide and Pine strategy starter make the paper alert path reproducible",
    ],
    methodology: {
      title: "Paper-First Execution Lane",
      steps: [
        {
          name: "Webhook Contract",
          description:
            "TradingView Pine emits a structured JSON payload with symbol, action, quantity, mode, nonce, timestamp, and shared webhook secret.",
        },
        {
          name: "AWS Ingestion",
          description:
            "API Gateway and receiver Lambda validate request shape, redact sensitive values, and enqueue valid signals into SQS for asynchronous processing.",
        },
        {
          name: "Risk + Idempotency",
          description:
            "Processor Lambda checks kill switch, allowed symbols, max notional, stale timestamps, duplicate nonces, and explicit paper/live boundaries before broker submission.",
        },
        {
          name: "Broker + Audit",
          description:
            "Alpaca paper adapter submits paper orders only, then records broker outcomes in DynamoDB with CloudWatch visibility for operational review.",
        },
      ],
    },
    scale: [
      "60 local tests - build, template, payload, risk, broker, and Lambda coverage",
      "AWS serverless stack - API Gateway, Lambda, SQS, DynamoDB, Secrets Manager",
      "PAPER broker path - one accepted Alpaca paper smoke order",
    ],
    technologies: [
      "TradingView Pine Script strategy alerts",
      "AWS API Gateway HTTP API",
      "AWS Lambda with Python",
      "Amazon SQS and dead-letter queue",
      "Amazon DynamoDB audit and idempotency tables",
      "AWS Secrets Manager and IAM",
      "AWS CloudFormation and S3 artifacts",
      "Alpaca Paper Trading API",
    ],
    architectureDiagram: "/case-studies/tradingview-webhook-aws-poc-architecture.png",
    screenshots: [
      {
        src: "/case-studies/tradingview-webhook-aws-poc-architecture.png",
        alt: "TradingView webhook AWS paper trading architecture diagram",
        caption: "Full AWS paper-trading architecture exported from the project README.",
      },
      {
        src: "/case-studies/tradingview-webhook-aws-poc-validation.svg",
        alt: "Sanitized build and test validation screenshot",
        caption: "Sanitized validation evidence showing the local build, test, and paper smoke results.",
      },
    ],
    portfolioNote:
      "Portfolio POC uses paper trading only. The live path is intentionally unavailable until a separate live-readiness review, explicit approvals, stronger observability, and broker account controls are added.",
    impact:
      "Demonstrates production-minded automation for a high-risk domain: event-driven AWS infrastructure, deterministic safety controls, broker abstraction, and paper trading proof without enabling real-money execution.",
  },
  "tableau-knowledge-platform": {
    problem:
      "Tableau workbooks accumulate calculated fields, parameters, and dashboards that only original authors understand - blocking self-service analytics, safe GenAI answers, and consistent metric definitions across teams.",
    solution:
      "Built an end-to-end documentation platform: parse TWB/TWBX into condensed metadata, two-pass Amazon Bedrock generation (draft + metadata-grounded refine), rule-based validator for calc/param/datasource coverage, versioned doc store (S3 pattern), and MCP-style retrieval tools. Local demo uses template mock; real Bedrock via shared portfolio_aws library + CDK-deployed Lambda and Secrets Manager.",
    results: [
      "4/4 validation checks passed on demo workbook",
      "Two-pass doc generation with grounding against metadata.json",
      "MCP-style tools: list_workbooks, get_workbook_doc, search_docs",
      "CDK stack: API Gateway to Lambda to Bedrock Converse to S3",
      "No AWS credentials required for default local mock path",
    ],
    methodology: {
      title: "Metadata to Trusted Docs",
      steps: [
        {
          name: "Parse & Condense",
          description:
            "Extract data sources, calculated fields, parameters, sheets, and dashboards into minimal metadata.json.",
        },
        {
          name: "Two-Pass Generation",
          description:
            "Bedrock Converse draft, then refine pass constrained to metadata - reduces hallucinated field names.",
        },
        {
          name: "Rule Validator",
          description:
            "Non-LLM checks: calc coverage, param names, datasource references, required markdown sections.",
        },
        {
          name: "Publish & Retrieve",
          description:
            "Versioned S3-style layout; keyword search and MCP read tools for agents and analysts.",
        },
      ],
    },
    scale: [
      "Demo workbook  -  full pipeline under 2 minutes locally",
      "4 validation dimensions  -  calc, param, datasource, sections",
      "CDK PortfolioDemosStack  -  real Bedrock when deployed",
    ],
    technologies: [
      "Python TWB XML parser",
      "Amazon Bedrock Converse API",
      "AWS CDK (Lambda, API Gateway, S3, Secrets Manager)",
      "portfolio_aws shared library",
      "MCP-style read server",
    ],
    architectureDiagram: "/case-studies/tableau-knowledge-arch.svg",
    portfolioNote:
      "Sibling to Tableau to QuickSight Migration Assistant; shares metadata ingest layer.",
    impact:
      "Turns tribal Tableau knowledge into field-trusted documentation that humans and agents can query - foundation for governed GenAI over BI assets.",
  },
  "tableau-quicksight-migration": {
    problem:
      "Tableau to Amazon QuickSight migrations stall on manual remapping of calculations, visuals, and Amazon Q topics - teams ship incomplete assets or break executive metrics without parity checks before production.",
    solution:
      "Built a migration assistant that maps condensed Tableau metadata to QuickSight datasets, calculations, and visuals; generates reviewable deployment packages and ordered API plans; runs five validation dimensions including metric parity fixtures; gates deploy on confidence and structural checks. GenAI behind a swappable interface (rule-based mock default; guarded Bedrock path). deploy.py defaults to dry-run.",
    results: [
      "migration_report.json deploy_allowed: true on demo package",
      "5 validation types  -  structural, datasource, calculation, parity, visual",
      "1% tolerance metric parity on high-confidence, non-LOD calcs",
      "Ordered Create* API dry-run plan without AWS mutations",
      "Documented gaps for LOD, table calcs, and pixel-perfect layouts",
    ],
    methodology: {
      title: "Map to Generate to Validate to Deploy",
      steps: [
        {
          name: "Metadata Mapping",
          description:
            "Datasource, calculation, and visual mappers from Tableau metadata to QuickSight asset YAML.",
        },
        {
          name: "Package Builder",
          description:
            "Assemble manifest, layout gap report, and Amazon Q topic definitions for human review.",
        },
        {
          name: "Validation Engine",
          description:
            "Structural references, datasource class checks, calc confidence gating, parity CSV fixtures, visual filters.",
        },
        {
          name: "Deploy Planner",
          description:
            "Ordered QuickSight API plan; --dry-run default; --deploy-dev guarded for real AWS.",
        },
      ],
    },
    scale: [
      "Demo metadata  -  end-to-end run_migration.py loop",
      "5 validation dimensions  -  FAIL blocks deploy",
      "Explicit non-goals  -  LOD, table calcs, ATTR() documented",
    ],
    technologies: [
      "Python mapping + validation engine",
      "YAML migration artifacts",
      "Amazon QuickSight API planner",
      "Guarded Amazon Bedrock generator path",
      "Parity fixture CSVs",
    ],
    architectureDiagram: "/case-studies/tableau-quicksight-migration-arch.svg",
    portfolioNote:
      "Pairs with Tableau Workbook Knowledge Platform for documentation + migration.",
    impact:
      "Accelerates QuickSight adoption with reviewable artifacts and hard deploy gates - so teams migrate with eyes open, not surprise broken KPIs.",
  },
  "constrained-transformer-adaptation": {
    problem:
      "A structured-generation workflow needed to run locally without depending on a network connection or a large inference service. The model had to fit a constrained compute budget, emit machine-readable output, and remain subordinate to deterministic safety and schema validation.",
    solution:
      "Fine-tuned a 4-bit Qwen2.5-1.5B model with MLX QLoRA on synthetic structured-task examples. The base weights remained frozen while low-rank adapters updated 0.171% of parameters. A fixed benchmark, unchanged external smoke set, resource profiler, deterministic validator, and request-level trace made both gains and failure modes visible.",
    results: [
      "Improved the fixed held-out benchmark from 0/8 to 7/8 passing scenarios",
      "Maintained 100% valid JSON on the held-out benchmark",
      "Measured 1.18-second mean local inference and 1.78 GB peak memory",
      "Preserved the weaker 1/6 unchanged external-template result as a documented generalization limitation",
      "Added 12 smoke scenarios, 25 automated tests, and terminal plus JSONL request tracing",
    ],
    methodology: {
      title: "Adapt, Measure, and Constrain",
      steps: [
        {
          name: "Define the Contract",
          description:
            "Fix the structured output schema, scenario set, validator rules, and resource measurements before judging the tuned model.",
        },
        {
          name: "Adapt Efficiently",
          description:
            "Use 4-bit QLoRA so the frozen base model remains compact while a small set of low-rank adapter weights learns the task format.",
        },
        {
          name: "Benchmark Behavior",
          description:
            "Compare the base and tuned checkpoints on held-out scenarios, JSON validity, unchanged external templates, latency, memory, and artifact size.",
        },
        {
          name: "Keep Rules Authoritative",
          description:
            "Treat generated output as a proposal. Deterministic parsing and policy validation decide whether the system may accept it.",
        },
      ],
    },
    scale: [
      "12 smoke cases - fixed structured-task coverage",
      "25 automated tests - validation and observability checks",
      "Offline local path - no cloud inference dependency",
    ],
    technologies: [
      "Qwen2.5-1.5B",
      "MLX and MLX-LM",
      "4-bit QLoRA / LoRA adapters",
      "Python evaluation harness",
      "Deterministic JSON and policy validation",
      "JSONL observability",
      "Local browser workbench",
    ],
    portfolioNote:
      "Portfolio research project using synthetic scenarios and local compute. It is not a production edge deployment, and the unchanged external-template result is included to make the remaining generalization gap explicit.",
    impact:
      "Demonstrates the full constrained-model loop: choose a small base model, adapt it with parameter-efficient training, measure latency and memory, evaluate task behavior, expose failure modes, and keep deterministic controls outside the model.",
  },
  "governed-model-lifecycle": {
    problem:
      "A model catalog is not useful if users can apply opaque artifacts to arbitrary warehouse tables. Reusable analytical models need a fixed prediction question, point-in-time feature meanings, leakage controls, comparable benchmarks, approval state, and traceable batch outputs.",
    solution:
      "Extended a Virtual Data Scientist workbench with a local deal-risk lifecycle: deterministic weekly opportunity snapshots, a versioned feature contract, chronological evaluation, fixed registration gates, explicit human approval, and approval-gated batch scoring with reason codes and model lineage.",
    results: [
      "Evaluated 360 deterministic weekly snapshots with 270 training and 90 later held-out records",
      "Improved average precision from 0.312 to 0.716 and Brier score from 0.201 to 0.137",
      "Raised recall within the top 10% review capacity from 12% to 28%",
      "Rejected forbidden post-outcome fields before training or scoring",
      "Caught and fixed a label-based tie-breaking defect in the average-precision implementation",
      "Verified evaluate, review, approve, and batch-score behavior through 15 automated tests and browser checks",
    ],
    methodology: {
      title: "Evaluate Before You Operationalize",
      steps: [
        {
          name: "Fix the Use Case",
          description:
            "Define the weekly observation time, 30-day outcome horizon, intended user, prohibited use, and feature contract before selecting a model.",
        },
        {
          name: "Protect the Holdout",
          description:
            "Split records chronologically and fail the audit when a feature contains information created after the prediction timestamp.",
        },
        {
          name: "Beat a Transparent Baseline",
          description:
            "Compare constant-risk and logistic-regression candidates using calibration, average precision, and recall at human review capacity.",
        },
        {
          name: "Register, Approve, Score",
          description:
            "Store evidence as a version, require explicit human approval, then emit batch predictions with reason codes and lineage.",
        },
      ],
    },
    scale: [
      "360 synthetic snapshots - point-in-time weekly records",
      "90 held-out records - strictly later evaluation window",
      "4 lifecycle stages - evaluate, review, approve, batch score",
    ],
    technologies: [
      "Python standard library",
      "Logistic regression from first principles",
      "Chronological evaluation",
      "Versioned model cards",
      "Human approval gates",
      "Batch reason codes and lineage",
      "AWS AgentCore runtime",
      "SageMaker target architecture",
    ],
    portfolioNote:
      "The benchmark uses deterministic synthetic sales data and validates the lifecycle, not expected production deal-risk accuracy. SageMaker Pipelines, Model Registry, Batch Transform, S3, Step Functions, and CloudWatch are documented target services rather than resources created for this local slice.",
    impact:
      "Shows how a Virtual Data Scientist can move beyond one-off analysis into governed model reuse while preserving point-in-time validity, human review, reproducibility, and an AWS-native path to managed training and batch inference.",
  },
};

// Problem to Solution cards for homepage
export const SOLUTION_CARDS = [
  {
    id: "causal-analytics",
    title: "Causal Analytics",
    problem: "We spent $2M on this initiative but can't prove it worked. Leadership wants evidence, not opinions.",
    solution: "Statistical validation that separates correlation from causation. Defensible ROI with confidence intervals.",
    proof: "$706K annual revenue validated with 6:1 ROI (p < 0.05)",
    caseStudySlug: "g3-analysis",
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "genai-readiness",
    title: "GenAI Readiness & Enablement",
    problem: "Leadership wants us to 'use AI' but our data is messy and our team doesn't know where to start.",
    solution: "Data audit, governance, and team enablement that makes your organization AI-ready - infrastructure to adoption.",
    proof: "92% documentation coverage, 150+ dashboards audited, hands-on team training",
    caseStudySlug: "data-audit-platform",
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "predictive-ml",
    title: "Predictive ML",
    problem: "We're targeting everyone the same way. Sales wastes time on accounts that won't convert.",
    solution: "ML models that predict which customers to prioritize and which approaches actually work.",
    proof: "53% conversion improvement, 89% model accuracy",
    caseStudySlug: "ml-recommender",
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "cloud-architecture",
    title: "Cloud Architecture",
    problem: "We have great analysis but no way to deploy it. Everything is manual, slow, or stuck in spreadsheets.",
    solution: "Production-ready serverless systems on AWS - from concept to deployed application with real users.",
    proof: "Full-stack consulting platform with AI chatbot, CI/CD pipeline, custom domain",
    caseStudySlug: "consulting-platform",
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "bi-dashboards",
    title: "BI & Dashboards",
    problem: "Everyone has different numbers. Reports take days. Executives don't trust what they're seeing.",
    solution: "Single source of truth with standardized KPIs, automated pipelines, and self-service access.",
    proof: "22,000+ annual views - highest-utilized analytics tool in the organization",
    caseStudySlug: "aws-dashboard",
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "data-quality",
    title: "Data Quality & Pipelines",
    problem: "Data keeps breaking. We ship changes and dashboards go down. Nobody knows what depends on what.",
    solution: "Automated quality checks, lineage tracking, and CI/CD guardrails that catch issues before production.",
    proof: "85% reduction in data issues, 45+ regressions prevented",
    caseStudySlug: "bi-regression-guardrails",
    gradient: "from-brand-700 to-brand-600",
  },
  {
    id: "agent-governance",
    title: "Agent & MCP Data Governance",
    problem: "AI agents can query your warehouse through MCP without the same controls as your BI stack.",
    solution: "Anomaly detection on query patterns plus cataloged, RLS-enforced access paths with full audit trails.",
    proof: "2/2 abusive patterns detected, 0 false positives in synthetic demo",
    caseStudySlug: "mcp-query-governance",
    gradient: "from-brand-700 to-brand-600",
  },
];
