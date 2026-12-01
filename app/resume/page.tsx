import type { Metadata } from "next";
import Link from "next/link";
import profile from "@/content/profile.json";
import { SITE_CONFIG } from "@/lib/constants";
import ResumeActions from "@/components/resume/ResumeActions";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Scott LeDuc — Resume",
  description: "Data science and AI leadership, governed AI products, causal inference, and enterprise analytics. Read Scott LeDuc’s experience and download his resume.",
  alternates: { canonical: "/resume" },
};

const sections = [
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["expertise", "Expertise"],
  ["education", "Education"],
] as const;

function date(value: string) {
  if (value === "Present") return value;
  const [year, month] = value.split("-");
  return `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][Number(month) - 1]} ${year}`;
}

export default function ResumePage() {
  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#resume-profile">Skip to resume</a>
      <div className={styles.container}>
        <div className={styles.toolbar}>
          <Link className={styles.back} href="/portfolio">← Explore the portfolio</Link>
          <span>Resume · {profile.updated}</span>
        </div>

        <header className={styles.intro}>
          <div>
            <h1>{profile.name}</h1>
            <p className={styles.headline}>{profile.headline}</p>
            <div className={styles.contact} aria-label="Contact details">
              <span>{SITE_CONFIG.location}</span>
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
              <a href={SITE_CONFIG.linkedinUrl}>LinkedIn ↗</a>
              <a href={SITE_CONFIG.githubUrl}>GitHub ↗</a>
            </div>
          </div>
          <ResumeActions />
        </header>

        <div className={styles.layout}>
          <nav className={styles.sectionNav} aria-label="Resume sections">
            <span className={styles.navLabel}>On this page</span>
            {sections.map(([id, label]) => <a key={id} href={`#resume-${id}`}>{label}</a>)}
          </nav>

          <article className={styles.document} aria-label="Scott LeDuc’s resume">
            <section id="resume-profile" className={styles.profile} aria-labelledby="resume-profile-title" tabIndex={-1}>
              <h2 id="resume-profile-title">Profile</h2>
              <p>{profile.summary}</p>
            </section>

            <section id="resume-experience" className={styles.section} aria-labelledby="resume-experience-title" tabIndex={-1}>
              <h2 id="resume-experience-title">Professional experience</h2>
              {profile.roles.map((role, index) => (
                <article className={`${styles.role} ${index === 0 ? styles.featured : ""}`} key={role.company}>
                  <div className={styles.roleHeading}>
                    <div><p className={styles.company}>{role.company}</p><h3>{role.title}</h3></div>
                    <p className={styles.dates}>{date(role.start)} — {date(role.end)}</p>
                  </div>
                  <ul>{role.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
                </article>
              ))}
            </section>

            <section id="resume-projects" className={styles.section} aria-labelledby="resume-projects-title" tabIndex={-1}>
              <h2 id="resume-projects-title">Selected independent projects</h2>
              {profile.projects.map(project => (
                <article key={project.name} className={styles.project}>
                  <div className={styles.projectHeading}>
                    <div><h3>{project.name}</h3><p className={styles.scope}>{project.scope}</p></div>
                    <a className={styles.projectLink} href={project.href}>{project.linkLabel} ↗</a>
                  </div>
                  <ul>{project.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
                </article>
              ))}
            </section>

            <section id="resume-expertise" className={styles.section} aria-labelledby="resume-expertise-title" tabIndex={-1}>
              <h2 id="resume-expertise-title">Core expertise</h2>
              <dl className={styles.skills}>
                {profile.skills.map(skill => <div key={skill.name}><dt>{skill.name}</dt><dd>{skill.items}</dd></div>)}
              </dl>
            </section>

            <section id="resume-education" className={styles.section} aria-labelledby="resume-education-title" tabIndex={-1}>
              <h2 id="resume-education-title">Education & certifications</h2>
              <div className={styles.education}>
                {profile.education.map(entry => <p key={entry.institution}><strong>{entry.studyType}{"area" in entry ? `, ${entry.area}` : ""}</strong><span>{entry.institution} · {entry.endDate}</span></p>)}
              </div>
              <h3 className={styles.certHeading}>Certifications</h3>
              <ul className={styles.certifications}>{profile.certifications.map(certification => <li key={certification}>{certification}</li>)}</ul>
            </section>
            <p className={styles.portfolioNote}>More project detail and implementation context: <Link href="/portfolio">Explore the portfolio ↗</Link></p>
          </article>
        </div>
      </div>
    </div>
  );
}
