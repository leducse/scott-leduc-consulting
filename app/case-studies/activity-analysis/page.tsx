import CaseStudyPageContent from "@/components/case-studies/CaseStudyPageContent";

export const metadata = {
  title: "Activity Scenario Analysis Case Study | Decision Layer Analytics",
  description:
    "Learn how AI-powered behavioral analytics boosted win rates by 23% with scenario-specific playbooks.",
};

export default function ActivityAnalysisCaseStudyPage() {
  return (
    <div className="bg-surface-100">
      <CaseStudyPageContent caseStudyKey="activity-analysis" />
    </div>
  );
}


