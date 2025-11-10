import { ResumeSection } from "@/types/resume";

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
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        {section.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
          >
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
            {item.description && (
              <p className="text-gray-700 dark:text-gray-300">
                {String(item.description)}
              </p>
            )}
            {Array.isArray(item.items) && item.items.length > 0 && (
              <ul className="mt-4 space-y-1 list-disc list-inside text-sm text-gray-600 dark:text-gray-400">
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

