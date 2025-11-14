"use client";

import { ResumeSection } from "@/types/resume";
import { Sparkles } from "lucide-react";

interface CardGridProps {
  section: ResumeSection;
}

/**
 * CardGrid component for displaying items in a grid layout
 * Used for Projects, Research, etc.
 */
export default function CardGrid({ section }: CardGridProps) {
  const items = Array.isArray(section.content)
    ? section.content.filter(
        (item): item is Record<string, unknown> =>
          typeof item === "object" && item !== null
      )
    : [];

  return (
    <div className="container-section">
      {/* Section Header */}
      <div className="section-header">
        <h2 className="section-title">{section.title}</h2>
      </div>

      {/* Cards Grid */}
      <div className="grid-responsive">
        {items.map((item, idx) => (
          <div key={idx} className="card card-interactive">
            <div className="flex items-start gap-3 mb-3">
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/20">
                <Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="flex-1">
                {item.title && (
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {String(item.title)}
                  </h3>
                )}
                {item.subtitle && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {String(item.subtitle)}
                  </p>
                )}
              </div>
            </div>
            {item.description && (
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {String(item.description)}
              </p>
            )}
            {Array.isArray(item.items) && item.items.length > 0 && (
              <ul className="space-y-1 list-disc list-inside text-sm text-gray-600 dark:text-gray-400">
                {item.items.map((listItem, listIdx) => (
                  <li key={listIdx}>{String(listItem)}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
