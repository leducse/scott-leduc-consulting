import type { Metadata } from "next";
import ContactForm from "@/components/shared/ContactForm";
import { SITE_CONFIG } from "@/lib/constants";
export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Scott LeDuc about data science and AI leadership, collaboration, and portfolio work.",
  alternates: { canonical: "/contact" },
};
export default function ContactPage() {
  return (
    <div className="personal-page">
      <header className="page-container interior-header">
        <p className="eyebrow">Get in touch</p>
        <h1>
          A good conversation
          <br />
          <em>starts with a question.</em>
        </h1>
        <p>
          Reach out about data science and AI leadership opportunities,
          technical collaboration, or something in the portfolio.
        </p>
      </header>
      <div className="page-container contact-layout">
        <aside className="contact-details">
          <h2>Let&apos;s connect.</h2>
          <a className="text-link" href={`mailto:${SITE_CONFIG.email}`}>
            {SITE_CONFIG.email}
          </a>
          <p>{SITE_CONFIG.location}</p>
          <div className="footer-links">
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
          <p>
            Decision Layer is my personal portfolio and research lab. I&apos;m not
            currently operating it as an active consulting practice.
          </p>
        </aside>
        <section
          className="contact-form-panel"
          aria-labelledby="message-heading"
        >
          <h2 id="message-heading">Send a message</h2>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
