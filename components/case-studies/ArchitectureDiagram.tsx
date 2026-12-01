/** Inline diagrams share the portfolio palette, including readable SVG labels. */

export type ArchitectureDiagramKey =
  | "ai-coding-spillover"
  | "mcp-query-governance"
  | "recallgraph-ai"
  | "tradingview-webhook-aws-poc"
  | "tableau-knowledge-platform"
  | "tableau-quicksight-migration"
  | "constrained-transformer-adaptation"
  | "governed-model-lifecycle";

interface ArchitectureDiagramProps {
  diagram: ArchitectureDiagramKey;
  title: string;
}

const panel = "var(--surface-soft)";
const box = "var(--card-bg)";
const stroke = "var(--accent-primary)";
const text = "var(--foreground)";
const muted = "var(--text-muted)";

export default function ArchitectureDiagram({ diagram, title }: ArchitectureDiagramProps) {
  return (
    <figure
      className="w-full min-h-[280px] rounded-xl border border-brand-700/25 bg-surface-200 p-4 md:p-6 shadow-inner shadow-brand-700/5"
      aria-label={`${title} architecture diagram`}
    >
      <svg
        viewBox="0 0 720 280"
        width={720}
        height={280}
        className="w-full h-auto max-h-[420px] mx-auto block"
        role="img"
        aria-label={`${title} system architecture`}
      >
        {diagram === "ai-coding-spillover" && <AiCodingSpilloverDiagram />}
        {diagram === "mcp-query-governance" && <McpGovernanceDiagram />}
        {diagram === "recallgraph-ai" && <RecallGraphDiagram />}
        {diagram === "tradingview-webhook-aws-poc" && <TradingViewWebhookDiagram />}
        {diagram === "tableau-knowledge-platform" && <TableauKnowledgeDiagram />}
        {diagram === "tableau-quicksight-migration" && <TableauMigrationDiagram />}
        {diagram === "constrained-transformer-adaptation" && <ConstrainedTransformerDiagram />}
        {diagram === "governed-model-lifecycle" && <GovernedModelLifecycleDiagram />}
      </svg>
    </figure>
  );
}

function ConstrainedTransformerDiagram() {
  const steps = [
    { x: 70, label: "Synthetic", sublabel: "task examples" },
    { x: 190, label: "4-bit Base", sublabel: "Qwen 1.5B" },
    { x: 310, label: "QLoRA", sublabel: "0.171% trained" },
    { x: 430, label: "Benchmark", sublabel: "held-out + smoke" },
    { x: 550, label: "Validator", sublabel: "schema + policy" },
    { x: 670, label: "Offline", sublabel: "structured output" },
  ];

  return (
    <>
      <text x={360} y={28} textAnchor="middle" fill="var(--accent-primary)" fontSize={14} fontWeight={600}>
        Constrained Transformer Adaptation
      </text>
      {steps.map((step, index) => (
        <g key={step.label}>
          {index > 0 && <path d={`M${steps[index - 1].x + 48} 80 H${step.x - 48}`} stroke={muted} strokeWidth={2} />}
          <rect x={step.x - 48} y={54} width={96} height={56} rx={8} fill={index === 5 ? "var(--surface-strong)" : box} stroke={index === 5 ? "var(--accent-primary)" : stroke} strokeWidth={1.5} />
          <text x={step.x} y={76} textAnchor="middle" fill={text} fontSize={9.5} fontWeight={600}>{step.label}</text>
          <text x={step.x} y={94} textAnchor="middle" fill={muted} fontSize={8}>{step.sublabel}</text>
        </g>
      ))}
      <rect x={80} y={136} width={170} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={165} y={159} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>Quality</text>
      <text x={165} y={178} textAnchor="middle" fill={muted} fontSize={9}>7/8 held-out / 1/6 external</text>
      <rect x={275} y={136} width={170} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={360} y={159} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>Resources</text>
      <text x={360} y={178} textAnchor="middle" fill={muted} fontSize={9}>1.18s / 1.78 GB peak</text>
      <rect x={470} y={136} width={170} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={555} y={159} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>Control Plane</text>
      <text x={555} y={178} textAnchor="middle" fill={muted} fontSize={9}>rules remain authoritative</text>
      <text x={360} y={246} textAnchor="middle" fill={muted} fontSize={10}>
        Local MLX path / fixed evaluation / request tracing / no network dependency
      </text>
    </>
  );
}

function GovernedModelLifecycleDiagram() {
  const steps = [
    { x: 70, label: "Contract", sublabel: "point-in-time" },
    { x: 190, label: "Audit", sublabel: "leakage gate" },
    { x: 310, label: "Evaluate", sublabel: "time holdout" },
    { x: 430, label: "Register", sublabel: "model card" },
    { x: 550, label: "Approve", sublabel: "human gate" },
    { x: 670, label: "Score", sublabel: "batch + lineage" },
  ];

  return (
    <>
      <text x={360} y={28} textAnchor="middle" fill="var(--accent-primary)" fontSize={14} fontWeight={600}>
        Governed Analytical Model Lifecycle
      </text>
      {steps.map((step, index) => (
        <g key={step.label}>
          {index > 0 && <path d={`M${steps[index - 1].x + 48} 80 H${step.x - 48}`} stroke={muted} strokeWidth={2} />}
          <rect x={step.x - 48} y={54} width={96} height={56} rx={8} fill={index === 5 ? "var(--surface-strong)" : box} stroke={index === 5 ? "var(--accent-primary)" : stroke} strokeWidth={1.5} />
          <text x={step.x} y={76} textAnchor="middle" fill={text} fontSize={9.5} fontWeight={600}>{step.label}</text>
          <text x={step.x} y={94} textAnchor="middle" fill={muted} fontSize={8}>{step.sublabel}</text>
        </g>
      ))}
      <rect x={84} y={136} width={160} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={164} y={159} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>Benchmark</text>
      <text x={164} y={178} textAnchor="middle" fill={muted} fontSize={9}>AP 0.312 to 0.716</text>
      <rect x={280} y={136} width={160} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={360} y={159} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>Registry State</text>
      <text x={360} y={178} textAnchor="middle" fill={muted} fontSize={9}>Pending to Approved</text>
      <rect x={476} y={136} width={160} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={556} y={159} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>Outputs</text>
      <text x={556} y={178} textAnchor="middle" fill={muted} fontSize={9}>risk / reasons / lineage</text>
      <text x={360} y={246} textAnchor="middle" fill={muted} fontSize={10}>
        Local POC today / SageMaker Pipelines, Registry, and Batch Transform target path
      </text>
    </>
  );
}

function RecallGraphDiagram() {
  const steps = [
    { x: 68, label: "Public", sublabel: "CPSC / FDA / NHTSA" },
    { x: 188, label: "Ingest", sublabel: "fixtures + backfill" },
    { x: 308, label: "Store", sublabel: "SQLite / pgvector" },
    { x: 428, label: "Retrieve", sublabel: "hybrid ranking" },
    { x: 548, label: "Agents", sublabel: "verify + score" },
    { x: 668, label: "Brief", sublabel: "cited answer" },
  ];

  return (
    <>
      <text x={360} y={28} textAnchor="middle" fill="var(--accent-primary)" fontSize={14} fontWeight={600}>
        RecallGraph AI: RAG, Agents, Evals, and LLMOps
      </text>
      {steps.map((step, i) => (
        <g key={step.label}>
          {i > 0 && (
            <path d={`M${steps[i - 1].x + 48} 78 H${step.x - 48}`} stroke={muted} strokeWidth={2} />
          )}
          <rect
            x={step.x - 48}
            y={52}
            width={96}
            height={58}
            rx={8}
            fill={i === 5 ? "var(--surface-strong)" : box}
            stroke={i === 5 ? "var(--accent-primary)" : stroke}
            strokeWidth={1.5}
          />
          <text x={step.x} y={76} textAnchor="middle" fill={i === 5 ? "var(--accent-primary)" : text} fontSize={9} fontWeight={600}>
            {step.label}
          </text>
          <text x={step.x} y={94} textAnchor="middle" fill={muted} fontSize={8}>
            {step.sublabel}
          </text>
        </g>
      ))}
      <rect x={72} y={138} width={160} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={152} y={160} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>
        Source Health
      </text>
      <text x={152} y={178} textAnchor="middle" fill={muted} fontSize={9}>
        4/4 fixture coverage
      </text>
      <rect x={280} y={138} width={160} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={360} y={160} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>
        Quality Gates
      </text>
      <text x={360} y={178} textAnchor="middle" fill={muted} fontSize={9}>
        retrieval + faithfulness
      </text>
      <rect x={488} y={138} width={160} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={568} y={160} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>
        LLMOps Evidence
      </text>
      <text x={568} y={178} textAnchor="middle" fill={muted} fontSize={9}>
        traces, audit, recovery
      </text>
      <rect x={112} y={216} width={496} height={36} rx={8} fill="var(--surface-strong)" stroke="var(--accent-primary)" />
      <text x={360} y={239} textAnchor="middle" fill="var(--accent-primary)" fontSize={11} fontWeight={600}>
        GitHub-ready local baseline: make validate, 85 tests, no credentials by default
      </text>
      <text x={360} y={270} textAnchor="middle" fill={muted} fontSize={10}>
        Python / RAG / multi-agent workflow / eval harness / SQLite / pgvector path
      </text>
    </>
  );
}

function AiCodingSpilloverDiagram() {
  const boxes = ["Panel Data", "K-Means", "SMOTE Match", "DiD + CI"];
  const xs = [84, 228, 372, 516];
  return (
    <>
      <text x={360} y={28} textAnchor="middle" fill="var(--accent-primary)" fontSize={14} fontWeight={600}>
        Causal Analytics Pipeline (Synthetic Demo)
      </text>
      {boxes.map((label, i) => (
        <g key={label}>
          {i > 0 && (
            <path
              d={`M${xs[i - 1] + 60} 72 H${xs[i] - 60}`}
              stroke={muted}
              strokeWidth={2}
              fill="none"
            />
          )}
          <rect
            x={xs[i] - 60}
            y={48}
            width={120}
            height={48}
            rx={8}
            fill={i === 3 ? "var(--surface-strong)" : box}
            stroke={i === 3 ? "var(--accent-primary)" : stroke}
            strokeWidth={1.5}
          />
          <text x={xs[i]} y={78} textAnchor="middle" fill={i === 3 ? "var(--foreground)" : text} fontSize={11}>
            {label}
          </text>
        </g>
      ))}
      <path d="M576 72 H600" stroke={muted} strokeWidth={2} />
      <rect x={600} y={48} width={96} height={48} rx={8} fill="var(--surface-strong)" stroke="var(--accent-primary)" strokeWidth={1.5} />
      <text x={648} y={70} textAnchor="middle" fill="var(--accent-primary)" fontSize={11} fontWeight={600}>
        5.84%
      </text>
      <text x={648} y={86} textAnchor="middle" fill={muted} fontSize={9}>
        Lift
      </text>
      <rect x={120} y={128} width={480} height={88} rx={10} fill={panel} stroke="#738674" />
      <text x={360} y={152} textAnchor="middle" fill={muted} fontSize={11}>
        Robustness: Event Study / Bootstrap 10k / Placebo Date
      </text>
      <text x={360} y={248} textAnchor="middle" fill={muted} fontSize={10}>
        Python / pandas / statsmodels / scikit-learn
      </text>
    </>
  );
}

function McpGovernanceDiagram() {
  return (
    <>
      <text x={360} y={28} textAnchor="middle" fill="#7d420b" fontSize={14} fontWeight={600}>
        MCP Query Governance (MVP to AWS)
      </text>
      <text x={200} y={52} textAnchor="middle" fill={stroke} fontSize={11}>
        Part 2  -  Governed Path
      </text>
      <text x={540} y={52} textAnchor="middle" fill="#7d420b" fontSize={11}>
        Part 1  -  Sentinel
      </text>
      {[
        { x: 90, label: "MCP / API" },
        { x: 220, label: "Catalog" },
        { x: 350, label: "RLS + Audit", accent: true },
      ].map(({ x, label, accent }) => (
        <g key={label}>
          <rect
            x={x - 50}
            y={64}
            width={100}
            height={44}
            rx={8}
            fill={box}
            stroke={accent ? "var(--accent-primary)" : stroke}
          />
          <text x={x} y={92} textAnchor="middle" fill={accent ? "var(--accent-primary)" : text} fontSize={10}>
            {label}
          </text>
        </g>
      ))}
      <rect x={420} y={64} width={100} height={44} rx={8} fill={box} stroke="#7d420b" />
      <text x={470} y={92} textAnchor="middle" fill={text} fontSize={10}>
        Query Logs
      </text>
      <rect x={550} y={64} width={130} height={44} rx={8} fill="#f5e6ce" stroke="#7d420b" />
      <text x={615} y={92} textAnchor="middle" fill="#7d420b" fontSize={10}>
        Feature Agg
      </text>
      <path d="M615 108 V128" stroke={muted} strokeWidth={2} />
      <rect x={550} y={128} width={130} height={44} rx={8} fill="#f5e6ce" stroke="#7d420b" />
      <text x={615} y={156} textAnchor="middle" fill="var(--foreground)" fontSize={10} fontWeight={600}>
        IsolationForest
      </text>
      <path d="M615 172 V192" stroke={muted} strokeWidth={2} />
      <rect x={550} y={192} width={130} height={44} rx={8} fill={box} stroke="#7d420b" />
      <text x={615} y={220} textAnchor="middle" fill="#7d420b" fontSize={10}>
        Notify Only
      </text>
      <rect x={40} y={128} width={280} height={100} rx={10} fill={panel} stroke="#738674" />
      <text x={180} y={156} textAnchor="middle" fill={muted} fontSize={11}>
        Production: RDS / Lambda / API GW / EventBridge
      </text>
      <text x={180} y={200} textAnchor="middle" fill={text} fontSize={10}>
        Local MVP: SQLite + stdout alerts
      </text>
      <text x={360} y={268} textAnchor="middle" fill={muted} fontSize={10}>
        2/2 abusers detected / 0 false positives
      </text>
    </>
  );
}

function TradingViewWebhookDiagram() {
  const steps = [
    { x: 70, label: "TradingView", sublabel: "Pine alert" },
    { x: 190, label: "API Gateway", sublabel: "webhook" },
    { x: 310, label: "Receiver", sublabel: "Lambda" },
    { x: 430, label: "SQS", sublabel: "buffer + DLQ" },
    { x: 550, label: "Processor", sublabel: "risk gate" },
    { x: 670, label: "Alpaca", sublabel: "paper API" },
  ];

  return (
    <>
      <text x={360} y={28} textAnchor="middle" fill="var(--accent-primary)" fontSize={14} fontWeight={600}>
        TradingView to AWS Paper Trading Lane
      </text>
      {steps.map((step, i) => (
        <g key={step.label}>
          {i > 0 && (
            <path d={`M${steps[i - 1].x + 48} 80 H${step.x - 48}`} stroke={muted} strokeWidth={2} />
          )}
          <rect
            x={step.x - 48}
            y={54}
            width={96}
            height={56}
            rx={8}
            fill={i === 5 ? "var(--surface-strong)" : box}
            stroke={i === 5 ? "var(--accent-primary)" : stroke}
            strokeWidth={1.5}
          />
          <text x={step.x} y={78} textAnchor="middle" fill={i === 5 ? "var(--accent-primary)" : text} fontSize={9} fontWeight={600}>
            {step.label}
          </text>
          <text x={step.x} y={94} textAnchor="middle" fill={muted} fontSize={8}>
            {step.sublabel}
          </text>
        </g>
      ))}
      <rect x={86} y={138} width={168} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={170} y={160} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>
        Secrets Manager
      </text>
      <text x={170} y={178} textAnchor="middle" fill={muted} fontSize={9}>
        webhook + Alpaca paper keys
      </text>
      <rect x={276} y={138} width={168} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={360} y={160} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>
        DynamoDB
      </text>
      <text x={360} y={178} textAnchor="middle" fill={muted} fontSize={9}>
        idempotency + order audit
      </text>
      <rect x={466} y={138} width={168} height={58} rx={10} fill={panel} stroke="#738674" />
      <text x={550} y={160} textAnchor="middle" fill="var(--accent-primary)" fontSize={10} fontWeight={600}>
        CloudWatch
      </text>
      <text x={550} y={178} textAnchor="middle" fill={muted} fontSize={9}>
        logs + alarm visibility
      </text>
      <rect x={210} y={216} width={300} height={36} rx={8} fill="var(--surface-strong)" stroke="var(--accent-primary)" />
      <text x={360} y={239} textAnchor="middle" fill="var(--accent-primary)" fontSize={11} fontWeight={600}>
        Live trading locked; PAPER mode only
      </text>
      <text x={360} y={270} textAnchor="middle" fill={muted} fontSize={10}>
        CloudFormation / Python Lambda / 60 tests / accepted Alpaca paper smoke
      </text>
    </>
  );
}

function TableauKnowledgeDiagram() {
  const steps = ["TWB Parse", "metadata.json", "Bedrock", "Validator", "S3 Docs", "MCP"];
  const xs = [72, 192, 324, 456, 568, 664];
  return (
    <>
      <text x={360} y={28} textAnchor="middle" fill="var(--accent-primary)" fontSize={14} fontWeight={600}>
        Tableau Workbook Knowledge Platform
      </text>
      {steps.map((label, i) => (
        <g key={label}>
          {i > 0 && (
            <path d={`M${xs[i - 1] + 48} 76 H${xs[i] - 48}`} stroke={muted} strokeWidth={2} />
          )}
          <rect
            x={xs[i] - 48}
            y={52}
            width={96}
            height={48}
            rx={8}
            fill={i === 2 ? "var(--surface-strong)" : box}
            stroke={i === 2 ? "var(--accent-primary)" : stroke}
          />
          <text x={xs[i]} y={82} textAnchor="middle" fill={i === 2 ? "var(--accent-primary)" : text} fontSize={9}>
            {label}
          </text>
        </g>
      ))}
      <rect x={120} y={128} width={480} height={72} rx={10} fill={panel} stroke="#738674" />
      <text x={360} y={152} textAnchor="middle" fill={stroke} fontSize={11}>
        AWS CDK: API Gateway to Lambda to Bedrock to Secrets Manager
      </text>
      <text x={360} y={248} textAnchor="middle" fill={muted} fontSize={10}>
        Local mock: no AWS credentials / 4/4 validation passed
      </text>
    </>
  );
}

function TableauMigrationDiagram() {
  const steps = ["Metadata", "Mappers", "GenAI", "Package", "Validator", "PASS"];
  const xs = [82, 206, 330, 454, 578, 680];
  return (
    <>
      <text x={360} y={28} textAnchor="middle" fill="var(--accent-primary)" fontSize={14} fontWeight={600}>
        Tableau to QuickSight Migration Assistant
      </text>
      {steps.map((label, i) => (
        <g key={label}>
          {i > 0 && (
            <path d={`M${xs[i - 1] + 50} 76 H${xs[i] - 50}`} stroke={muted} strokeWidth={2} />
          )}
          <rect
            x={xs[i] - 50}
            y={52}
            width={100}
            height={48}
            rx={8}
            fill={i === 5 ? "var(--surface-strong)" : i === 2 ? panel : box}
            stroke={i === 5 ? "var(--accent-primary)" : stroke}
          />
          <text
            x={xs[i]}
            y={82}
            textAnchor="middle"
            fill={i === 5 ? "var(--accent-primary)" : text}
            fontSize={10}
          >
            {label}
          </text>
        </g>
      ))}
      <rect x={80} y={120} width={560} height={56} rx={10} fill={panel} stroke="#738674" />
      <text x={360} y={152} textAnchor="middle" fill={muted} fontSize={11}>
        5 checks: Structural / Datasource / Calculation / Parity 1% / Visual
      </text>
      <rect x={200} y={196} width={320} height={40} rx={8} fill={box} stroke="var(--accent-primary)" />
      <text x={360} y={222} textAnchor="middle" fill="var(--accent-primary)" fontSize={11}>
        deploy.py  -  dry-run API plan (default)
      </text>
    </>
  );
}
