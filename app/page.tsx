import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/layout/Hero";
import WorkExplorer from "@/components/portfolio/WorkExplorer";
export const metadata: Metadata = {
  title: "Scott LeDuc | Data science & AI leadership",
  description:
    "Data science and AI leadership grounded in causal inference, governed AI products, and hands-on cloud engineering. Explore Scott LeDuc's work.",
};
export default function Home() {
  return (
    <div className="personal-page">
      <Hero />
      <section
        className="evidence-strip page-container"
        aria-label="Selected professional experience"
      >
        <div>
          <strong>500</strong>
          <p>
            Internal users adopted
            <br /> governed AI tools
          </p>
        </div>
        <div>
          <strong>638K+</strong>
          <p>
            Customer-month observations
            <br /> in a causal-inference study
          </p>
        </div>
        <div>
          <strong>600+</strong>
          <p>
            Automated software tests
            <br /> for platform governance
          </p>
        </div>
      </section>
      <section
        id="selected-work"
        className="page-container work-section"
        aria-labelledby="work-heading"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-heading">
              One body of work.
              <br />
              <em>Different ways in.</em>
            </h2>
          </div>
          <p>
            Explore by the part of the work that matters to you: setting
            direction, understanding the data, building AI products, or
            engineering the foundation.
          </p>
        </div>
        <WorkExplorer compact />
      </section>
      <section
        className="page-container approach-section"
        aria-labelledby="approach-heading"
      >
        <div>
          <p className="eyebrow">How I lead</p>
          <h2 id="approach-heading">
            Keep the question clear.
            <br />
            <em>Make the evidence useful.</em>
          </h2>
          <Link className="text-link" href="/about">
            More about my approach
          </Link>
        </div>
        <div className="approach-list">
          <article>
            <h3>Start with the decision</h3>
            <p>
              Translate stakeholder needs into a precise question, a shared
              definition of success, and a product the team can actually use.
            </p>
          </article>
          <article>
            <h3>Make uncertainty visible</h3>
            <p>
              Choose methods that fit the data. Separate measured results,
              estimates, and experiments so people understand what the evidence
              supports.
            </p>
          </article>
          <article>
            <h3>Build for the handoff</h3>
            <p>
              Pair prototypes with access controls, evaluation, reproducible
              artifacts, and documentation that help the next person move the
              work forward.
            </p>
          </article>
        </div>
      </section>
      <section className="page-container connect-section">
        <div>
          <p className="eyebrow">Continue the conversation</p>
          <h2>
            Bring the data.
            <br />
            <em>Let&apos;s find the decision.</em>
          </h2>
        </div>
        <div>
          <p>
            Explore my background, inspect a project, or get in touch about data
            science and AI leadership opportunities.
          </p>
          <Link className="primary-link" href="/contact">
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
