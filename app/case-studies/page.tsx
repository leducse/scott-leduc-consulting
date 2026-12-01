import type { Metadata } from "next";
import WorkExplorer from "@/components/portfolio/WorkExplorer";
export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Professional case studies, independent engineering projects, and research by Scott LeDuc.",
  alternates: { canonical: "/case-studies" },
};
export default function CaseStudiesPage() {
  return (
    <div className="personal-page">
      <header className="page-container interior-header">
        <p className="eyebrow">Case study archive</p>
        <h1>
          The methods.
          <br />
          <em>The decisions behind them.</em>
        </h1>
        <p>
          Browse the full collection, or choose a focus. Each case study keeps
          its professional, independent, or experimental context visible.
        </p>
      </header>
      <section
        className="page-container portfolio-explorer"
        aria-label="Case studies"
      >
        <WorkExplorer defaultTrack="all" />
      </section>
    </div>
  );
}
