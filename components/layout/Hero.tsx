import Image from "next/image";
import Link from "next/link";
export default function Hero() {
  return (
    <section
      className="personal-hero page-container"
      aria-labelledby="intro-heading"
    >
      <div className="hero-copy">
        <p className="eyebrow">Scott LeDuc / Data science & AI leadership</p>
        <h1 id="intro-heading">
          Better decisions.
          <br />
          <em>Built on evidence.</em>
        </h1>
        <p className="hero-description">
          I turn complex data and AI into products people can trust. From causal
          inference to governed agent systems, I connect analytical rigor with
          the work of building and leading.
        </p>
        <div className="hero-actions">
          <Link className="primary-link" href="#selected-work">
            Explore my work
          </Link>
          <Link className="text-link" href="/resume">
            Read my resume
          </Link>
        </div>
      </div>
      <aside className="hero-aside" aria-label="About Scott">
        <div className="portrait-frame">
          <Image
            src="/scott-profile.png"
            alt="Scott LeDuc"
            width={360}
            height={400}
            priority
          />
        </div>
        <div className="portrait-caption">
          <p>
            Analytical depth.
            <br />
            Product perspective.
          </p>
          <span>
            Currently at Amazon Web Services
            <br />
            Fairfax, Virginia
          </span>
        </div>
      </aside>
      <div className="hero-footnote">
        <span>Data science. AI products. The teams behind them.</span>
        <span>Decision Layer / Personal portfolio</span>
      </div>
    </section>
  );
}
