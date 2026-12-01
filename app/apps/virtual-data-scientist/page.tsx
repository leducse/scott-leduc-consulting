import Link from "next/link";
import type { Metadata } from "next";
import { RECENT_DETAILS } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Virtual Data Scientist",
  description:
    "Open the hosted analytics workbench to profile a dataset, explore supported analyses, and inspect reproducible artifacts.",
  alternates: { canonical: "/apps/virtual-data-scientist" },
};

export default function VirtualDataScientistPage() {
  const project = RECENT_DETAILS["virtual-data-scientist"];
  return (
    <div className="personal-page">
      <header className="page-container interior-header">
        <Link className="text-link" href="/apps">Back to interactive apps</Link>
        <p className="eyebrow">Hosted development preview</p>
        <h1>Virtual Data Scientist</h1>
        <p>
          Upload a dataset, ask a business question, and inspect the calculations,
          agent activity, and reusable code behind the answer.
        </p>
        <div className="hero-actions">
          <a className="primary-link" href={project.destination} target="_blank" rel="noopener noreferrer">
            Open the workbench
          </a>
          <Link className="text-link" href="/case-studies/virtual-data-scientist">Read the case study</Link>
        </div>
        <p className="project-context">Sign-in required. {project.boundary}</p>
      </header>
      <section className="page-container workbench-capabilities" aria-labelledby="workbench-capabilities">
        <h2 id="workbench-capabilities">From data to inspectable analysis.</h2>
        <div className="workbench-capability-grid">
          <article><h3>Profile before analysis</h3><p>CSV and Excel uploads become typed datasets with saved profiles, so the workbench can suggest an appropriate starting point.</p></article>
          <article><h3>Use the right execution path</h3><p>Trusted DuckDB queries handle aggregations. Supported forecasting and ML tasks use reviewed execution in AgentCore Code Interpreter.</p></article>
          <article><h3>Keep the evidence</h3><p>Inspect the result, actual stage events, and downloadable Python or notebook artifacts. Review assumptions and validation before using a finding.</p></article>
        </div>
      </section>
    </div>
  );
}
