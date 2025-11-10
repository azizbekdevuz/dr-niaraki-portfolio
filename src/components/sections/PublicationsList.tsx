import { ResumeSection } from "@/types/resume";
import { BookOpen } from "lucide-react";

interface PublicationsListProps {
  section: ResumeSection;
}

/**
 * PublicationsList component for displaying academic publications
 * Specialized formatting for citations
 */
export default function PublicationsList({ section }: PublicationsListProps) {
  const items = Array.isArray(section.content)
    ? section.content.filter(
        (item): item is Record<string, unknown> =>
          typeof item === "object" && item !== null
      )
    : [];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <BookOpen className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          {section.title}
        </h2>
      </div>
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-md transition-shadow"
          >
            {item.title && (
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {String(item.title)}
              </h3>
            )}
            {item.description && (
              <p className="text-gray-700 dark:text-gray-300 italic">
                {String(item.description)}
              </p>
            )}
            {item.metadata &&
              typeof item.metadata === "object" &&
              ("journal" in item.metadata ||
                "year" in item.metadata ||
                "authors" in item.metadata) && (
                <div className="mt-3 text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  {"authors" in item.metadata && (
                    <p>Authors: {String(item.metadata.authors)}</p>
                  )}
                  {"journal" in item.metadata && (
                    <p>Journal: {String(item.metadata.journal)}</p>
                  )}
                  {"year" in item.metadata && (
                    <p>Year: {String(item.metadata.year)}</p>
                  )}
                </div>
              )}
          </div>
        ))}
      </div>
    </div>
  );
}

