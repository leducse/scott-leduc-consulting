import type { Metadata } from "next";
import WorkExplorer from "@/components/portfolio/WorkExplorer";
export const metadata: Metadata = {
  title: "Work by focus",
  description:
    "Explore Scott LeDuc's leadership, data science, AI products, and cloud engineering work.",
  alternates: { canonical: "/portfolio" },
};
export default function PortfolioPage() {
  return (
    <div className="personal-page">
      <header className="page-container interior-header">
        <p className="eyebrow">The portfolio</p>
        <h1>
          Explore the work.
          <br />
          <em>Follow your focus.</em>
        </h1>
        <p>
          Professional experience and independent projects, organized around the
          decisions, products, and systems behind them. Choose a focus to see
          the relevant work.
        </p>
      </header>
      <section
        className="page-container portfolio-explorer"
        aria-label="Portfolio by focus"
      >
        <WorkExplorer />
      </section>
    </div>
  );
}
