"use client";

import { ResumeSection } from "@/types/resume";
import { FileText } from "lucide-react";

interface DefaultSectionProps {
  section: ResumeSection;
}

/**
 * DefaultSection component for displaying generic content
 * Fallback for sections that don't match specific types
 * Template system for unknown sections
 */
export default function DefaultSection({ section }: DefaultSectionProps) {
  const content = section.content;

  return (
    <div className="container-section">
      {/* Section Header */}
      <div className="section-header">
        <div className="flex items-center justify-center gap-3 mb-4">
          <FileText className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          <h2 className="section-title">{section.title}</h2>
        </div>
      </div>

      {/* Content */}
      <div className="prose prose-lg dark:prose-invert max-w-none">
        {Array.isArray(content) ? (
          <div className="space-y-6">
            {content.map((item, idx) => {
              if (typeof item === "string") {
                return (
                  <div key={idx} className="card">
                    <p className="text-gray-700 dark:text-gray-300">{item}</p>
                  </div>
                );
              }
              if (typeof item === "object" && item !== null) {
                return (
                  <div key={idx} className="card">
                    <div className="space-y-3">
                      {item.title && (
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          {String(item.title)}
                        </h3>
                      )}
                      {item.description && (
                        <p className="text-gray-700 dark:text-gray-300">
                          {String(item.description)}
                        </p>
                      )}
                      {item.subtitle && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {String(item.subtitle)}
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
                );
              }
              return null;
            })}
          </div>
        ) : typeof content === "string" ? (
          <div className="card">
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">{content}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
