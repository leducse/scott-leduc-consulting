import CaseStudyPageContent from "@/components/case-studies/CaseStudyPageContent";

export const metadata = {
  title: "RecallGraph AI",
  description:
    "A portfolio-grade AI engineering project demonstrating RAG, multi-agent orchestration, eval gates, LLMOps, and production patterns over public product-safety data.",
};

export default function RecallGraphAiCaseStudyPage() {
  return (
    <div className="bg-surface-100">
      <CaseStudyPageContent caseStudyKey="recallgraph-ai" />
    </div>
  );
}
