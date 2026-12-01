import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import profile from "@/content/profile.json";
export const metadata: Metadata = {
  title: "About",
  description:
    "Scott LeDuc's background in data science, AI product leadership, enterprise analytics, and consulting.",
  alternates: { canonical: "/about" },
};
export default function AboutPage() {
  return (
    <div className="personal-page">
      <header className="page-container interior-header about-intro">
        <div>
          <p className="eyebrow">About Scott</p>
          <h1>
            Data science.
            <br />
            <em>AI leadership.</em>
          </h1>
          <p className="hero-description">
            {profile.roles[0].title} at Amazon Web Services. Building governed
            AI products, applying statistical rigor, and leading technical delivery.
          </p>
        </div>
        <Image
          src="/scott-profile.png"
          alt="Scott LeDuc"
          width={320}
          height={340}
        />
      </header>
      <div className="page-container">
        <section className="about-copy" aria-label="Background">
          <p>{profile.summary}</p>
          <p>
            My path started in digital analytics and consulting, where
            understanding a customer&apos;s question mattered as much as implementing
            the measurement. At T-Mobile and Sprint, that work expanded into
            customer modeling, shared metrics, and self-service reporting.
          </p>
          <p>
            At AWS, I lead product and technical work across AI and analytics:
            translating stakeholder needs, choosing methods, coordinating
            engineering and security, and helping colleagues build with
            confidence. I stay close to the implementation because the details
            determine whether a decision product deserves trust.
          </p>
          <p>
            Decision Layer is my personal portfolio and applied research lab.
            Independent projects give me room to test new ideas, document
            limitations, and build examples others can inspect.
          </p>
          <div className="hero-actions">
            <Link className="primary-link" href="/resume">
              Read my resume
            </Link>
            <Link className="text-link" href="/portfolio">
              Explore the work
            </Link>
          </div>
        </section>
        <section className="career-section" aria-labelledby="career-heading">
          <p className="eyebrow">The path so far</p>
          <h2 id="career-heading">From digital analytics to AI product leadership.</h2>
          {profile.roles.map((role) => (
            <article className="career-row" key={role.company}>
              <p>
                {role.start.slice(0, 4)} -{" "}
                {role.end === "Present" ? role.end : role.end.slice(0, 4)}
              </p>
              <div>
                <h3>{role.title}</h3>
                <span>{role.company}</span>
                <p className="career-summary">{role.bullets[0]}</p>
              </div>
            </article>
          ))}
        </section>
        <section className="about-expertise" aria-labelledby="focus-heading">
          <h2 id="focus-heading">Where I focus</h2>
          <dl>{profile.skills.map(skill => <div key={skill.name}><dt>{skill.name}</dt><dd>{skill.items}</dd></div>)}</dl>
        </section>
        <section className="about-details" aria-label="Education and certifications">
          <div>
            <h2>Education</h2>
            {profile.education.map(entry => <p className="education-entry" key={entry.institution}><strong>{entry.studyType}{"area" in entry ? `, ${entry.area}` : ""}</strong><span>{entry.institution} / {entry.endDate}</span></p>)}
          </div>
          <div><h2>Certifications</h2><ul>{profile.certifications.map(certification => <li key={certification}>{certification}</li>)}</ul></div>
        </section>
      </div>
    </div>
  );
}
