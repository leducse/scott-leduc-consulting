"use client";

import { Layers3, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import GradientCard from "../shared/GradientCard";

interface ServiceFeaturesProps {
  title: string;
  items: string[];
  icon?: LucideIcon;
  gradient?: string;
}

export default function ServiceFeatures({
  title,
  items,
  icon: Icon = Layers3,
  gradient = "from-brand-700 to-brand-600",
}: ServiceFeaturesProps) {
  return (
    <GradientCard gradient={gradient} className="h-full">
      <div className="flex items-center gap-3 mb-4">
        <Icon className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
        <h3 className="text-xl font-semibold text-ink">{title}</h3>
      </div>
      <ul className="space-y-3 text-ink">
        {items.map((item, index) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="flex items-start gap-3"
          >
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-700" aria-hidden="true" />
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>
    </GradientCard>
  );
}


