"use client";

import { ClipboardList, Package, Wrench } from "lucide-react";
import { SERVICE_CONTENT } from "@/lib/content";
import { CASE_STUDIES } from "@/lib/constants";
import ServiceFeatures from "./ServiceFeatures";
import ServiceCTA from "./ServiceCTA";
import CaseStudyCard from "../case-studies/CaseStudyCard";
import GradientCard from "../shared/GradientCard";

type ServiceKey = keyof typeof SERVICE_CONTENT;

interface ServicePageContentProps {
  serviceKey: ServiceKey;
}

const serviceGradients: Record<ServiceKey, string> = {
  "statistical-analysis": "from-brand-700 to-brand-600",
  "machine-learning": "from-brand-700 to-brand-600",
  "aws-architecture": "from-brand-700 to-brand-600",
  "business-intelligence": "from-brand-700 to-brand-600",
  "data-engineering": "from-brand-700 to-brand-600",
  "genai-governance": "from-brand-700 to-brand-600",
};

export default function ServicePageContent({
  serviceKey,
}: ServicePageContentProps) {
  const service = SERVICE_CONTENT[serviceKey];
  const caseStudy = CASE_STUDIES.find(
    (study) => study.id === service.caseStudy
  );

  if (!service) {
    return null;
  }

  return (
    <div className="space-y-16">
      <section className="space-y-6">
        <p className="text-sm uppercase tracking-[0.35em] text-brand-700 font-semibold">
          Capabilities
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-ink">
          {service.title}
        </h1>
        <p className="text-lg text-ink max-w-3xl">
          {service.overview}
        </p>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <ServiceFeatures
          title="Proven Methodology"
          items={service.methodology}
          icon={ClipboardList}
          gradient={serviceGradients[serviceKey]}
        />
        <ServiceFeatures
          title="Deliverables"
          items={service.deliverables}
          icon={Package}
          gradient="from-brand-700 to-brand-600"
        />
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <ServiceFeatures
          title="Tools & Platforms"
          items={service.tools}
          icon={Wrench}
          gradient="from-brand-700 to-brand-600"
        />
        <GradientCard gradient="from-brand-700 to-brand-600" className="h-full">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-ink">
              How I apply this work
            </h3>
            <p className="text-ink">
              Experience connecting technical implementation with team delivery:
            </p>
            <ul className="list-disc space-y-3 pl-5 text-ink">
              <li>Product discovery and technical direction</li>
              <li>Analytical and AI product implementation</li>
              <li>Technical enablement and architecture reviews</li>
              <li>Cross-functional delivery and handoff</li>
            </ul>
          </div>
        </GradientCard>
      </section>

      {caseStudy && (
        <section className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-ink mb-2">
              Featured Case Study
            </h2>
            <p className="text-ink">
              Explore the methods, implementation and context behind this work.
            </p>
          </div>
          <CaseStudyCard
            title={caseStudy.title}
            tagline={caseStudy.tagline}
            metrics={caseStudy.metrics}
            gradient={caseStudy.gradient}
            href={`/case-studies/${caseStudy.slug}`}
          />
        </section>
      )}

      <section>
        <ServiceCTA
            headline="Explore the work behind the capability"
            subheadline="Read a case study, try an application, or explore my professional background."
            primaryHref="/portfolio"
            primaryLabel="Explore the portfolio"
            secondaryHref="/resume"
            secondaryLabel="Read my resume"
        />
      </section>
    </div>
  );
}


