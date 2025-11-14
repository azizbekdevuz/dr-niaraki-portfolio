"use client";

import { ResumeSection } from "@/types/resume";
import { Calendar, MapPin, Award } from "lucide-react";

interface TimelineProps {
  section: ResumeSection;
}

/**
 * Timeline component for displaying chronological data
 * Used for Education, Experience, Work History, etc.
 */
export default function Timeline({ section }: TimelineProps) {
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

      {/* Timeline */}
      <div className="timeline">
        <div className="timeline-line" />
        <div className="space-y-8">
          {items.map((item, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot" />
              <div className="card">
                {item.title && (
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {String(item.title)}
                  </h3>
                )}
                {item.subtitle && (
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-3">
                    {String(item.subtitle)}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {item.date && (
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{String(item.date)}</span>
                    </div>
                  )}
                  {item.metadata &&
                    typeof item.metadata === "object" &&
                    "location" in item.metadata && (
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{String(item.metadata.location)}</span>
                      </div>
                    )}
                </div>
                {item.description && (
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    {String(item.description)}
                  </p>
                )}
                {Array.isArray(item.items) && item.items.length > 0 && (
                  <ul className="space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                    {item.items.map((listItem, listIdx) => (
                      <li key={listIdx}>{String(listItem)}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
