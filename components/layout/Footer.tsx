import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div>
            <Link className="footer-name" href="/">
              Scott LeDuc<span> / Decision Layer</span>
            </Link>
            <p>
              Data science, AI products, and decisions grounded in evidence.
            </p>
          </div>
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
            <a href={`mailto:${SITE_CONFIG.email}`}>Email</a>
            <Link href="/resume">Resume</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            Copyright {new Date().getFullYear()} Scott LeDuc / Fairfax, Virginia
          </span>
          <div>
            <Link href="/case-studies">Case study archive</Link>
            <Link href="/services">Capabilities</Link>
            <Link href="/process">Process</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
