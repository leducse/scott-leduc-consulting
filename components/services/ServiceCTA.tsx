"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";

interface ServiceCTAProps {
  headline?: string;
  subheadline?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export default function ServiceCTA({
  headline = "Have a decision problem in mind?",
  subheadline = "Let's discuss the question, the evidence, and what a useful outcome would look like.",
  primaryHref = "/contact",
  primaryLabel = "Start a Conversation",
  secondaryHref = "/process",
  secondaryLabel = "View my approach",
}: ServiceCTAProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl"
    >
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-700/10 via-brand-700/10 to-brand-600/10" />
      <div className="absolute inset-0 glass-card" />
      
      {/* Content */}
      <div className="relative z-10 p-8 md:p-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-700 mb-6">
          <MessageSquare className="w-8 h-8 text-white" />
        </div>
        
        <h2
          className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4"
          style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
        >
          {headline}
        </h2>
        
        <p className="text-lg text-[var(--text-muted)] mb-8 max-w-2xl mx-auto">
          {subheadline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={primaryHref}
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-brand-700 text-white font-semibold text-lg transition-all hover:shadow-lg hover:shadow-brand-700/25 hover:scale-105"
          >
            {primaryLabel}
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg glass-card text-[var(--foreground)] font-semibold text-lg transition-all hover:border-brand-700/50"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
