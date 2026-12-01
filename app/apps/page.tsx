import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Interactive apps",
  description:
    "Try Scott LeDuc's interactive analytical workbenches and planning tools.",
  alternates: { canonical: "/apps" },
};
const apps = [
  {
    title: "Virtual Data Scientist",
    description:
      "Upload a dataset, ask a business question, and inspect the analysis and the artifacts behind it.",
    context: "Hosted development preview / Sign-in required",
    href: "https://mlworkbench.decision-layer.com/",
    label: "Open the workbench",
    detail: "/case-studies/virtual-data-scientist",
    external: true,
  },
  {
    title: "RecallGraph AI",
    description:
      "Explore a product-safety risk queue, cited evidence, agent traces, and review gates in a guided analyst workbench.",
    context: "Fixture-backed portfolio demo",
    href: "/apps/recallgraph-ai",
    label: "Try the demo",
    detail: "/case-studies/recallgraph-ai",
  },
  {
    title: "FutureWealth",
    description:
      "Change financial assumptions and see how they affect retirement and savings scenarios.",
    context: "Interactive scenario-planning prototype",
    href: "/futurewealth",
    label: "Explore the planner",
  },
];
export default function AppsPage() {
  return (
    <div className="personal-page">
      <header className="page-container interior-header">
        <p className="eyebrow">Interactive apps</p>
        <h1>
          Open it.
          <br />
          <em>See how it works.</em>
        </h1>
        <p>
          Working interfaces for exploring the ideas behind the portfolio. Each
          app explains its data, assumptions, and current scope.
        </p>
      </header>
      <section
        className="page-container portfolio-explorer"
        aria-label="Interactive projects"
      >
        <div className="project-grid">
          {apps.map((app) => (
            <article className="project-card" key={app.title}>
              <p className="project-context">{app.context}</p>
              <h2 style={{ fontSize: "1.8rem" }}>{app.title}</h2>
              <p
                style={{
                  lineHeight: 1.8,
                  color: "var(--text-muted)",
                  marginBlock: "1.2rem",
                }}
              >
                {app.description}
              </p>
              <div className="hero-actions">
                {app.external ? (
                  <a
                    className="primary-link"
                    href={app.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {app.label}
                  </a>
                ) : (
                  <Link className="primary-link" href={app.href}>
                    {app.label}
                  </Link>
                )}
                {app.detail && (
                  <Link className="text-link" href={app.detail}>
                    Case study
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
