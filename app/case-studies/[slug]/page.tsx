import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RECENT_PROJECTS, RECENT_DETAILS } from "@/lib/portfolio";
export function generateStaticParams() {
  return RECENT_PROJECTS.map((project) => ({ slug: project.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = RECENT_PROJECTS.find((item) => item.id === slug);
  return {
    title: project?.title ?? "Project",
    description: project?.description,
    alternates: { canonical: `/case-studies/${slug}` },
  };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = RECENT_PROJECTS.find((item) => item.id === slug);
  const detail = RECENT_DETAILS[slug];
  if (!project || !detail) notFound();
  return (
    <div className="personal-page">
      <header className="page-container interior-header">
        <Link className="text-link" href="/portfolio">
          Back to the work
        </Link>
        <p className="eyebrow" style={{ marginTop: "2rem" }}>
          {project.context}
        </p>
        <h1>{project.title}</h1>
        <p>{detail.lead}</p>
        <ul className="project-skills">
          {project.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        {detail.destination && (
          <a
            className="primary-link"
            href={detail.destination}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open the development preview
          </a>
        )}
      </header>
      <div className="page-container">
        <article className="case-copy">
          <section>
            <h2>The question</h2>
            <p>{detail.problem}</p>
          </section>
          <section>
            <h2>Design decisions</h2>
            <ul>
              {detail.decisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Implementation evidence</h2>
            <p>{detail.evidence}</p>
          </section>
          <aside className="case-boundary">
            <strong>Current scope</strong>
            <p>{detail.boundary}</p>
          </aside>
        </article>
      </div>
    </div>
  );
}
