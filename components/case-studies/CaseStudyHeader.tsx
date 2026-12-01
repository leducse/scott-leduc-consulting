import Link from "next/link";
interface CaseStudyHeaderProps {
  title: string;
  tagline: string;
  summary: string;
  primaryMetric?: string;
  ctaHref?: string;
  githubRepo?: string;
}
export default function CaseStudyHeader({
  title,
  tagline,
  summary,
  primaryMetric,
  ctaHref = "/contact",
  githubRepo,
}: CaseStudyHeaderProps) {
  return (
    <header className="case-header page-container">
      <Link className="text-link" href="/portfolio">
        Back to the work
      </Link>
      <p className="eyebrow">{tagline}</p>
      <h1>{title}</h1>
      <p className="case-summary">{summary}</p>
      {primaryMetric && (
        <p className="case-primary-metric">
          {primaryMetric}
          <span>See methodology and context below</span>
        </p>
      )}
      <div className="hero-actions">
        <Link className="primary-link" href={ctaHref}>
          Discuss this work
        </Link>
        {githubRepo && (
          <a
            className="text-link"
            href={githubRepo}
            target="_blank"
            rel="noopener noreferrer"
          >
            View source on GitHub
          </a>
        )}
      </div>
    </header>
  );
}
