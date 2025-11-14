"use client";

import { ResumeSection } from "@/types/resume";
import { CheckCircle2 } from "lucide-react";

interface ListProps {
  section: ResumeSection;
}

/**
 * List component for displaying simple lists
 * Used for Skills, Awards, Honors, etc.
 */
export default function List({ section }: ListProps) {
  const items = Array.isArray(section.content)
    ? section.content.filter((item): item is string => typeof item === "string")
    : [];

  return (
    <div className="container-section">
      {/* Section Header */}
      <div className="section-header">
        <h2 className="section-title">{section.title}</h2>
      </div>

      {/* List Grid */}
      <div className="grid-responsive-2">
        {items.map((item, idx) => (
          <div key={idx} className="card">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700 dark:text-gray-300">{item}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
