import { ResumeSection } from "@/types/resume";

interface DefaultSectionProps {
  section: ResumeSection;
}

/**
 * DefaultSection component for displaying generic content
 * Fallback for sections that don't match specific types
 */
export default function DefaultSection({ section }: DefaultSectionProps) {
  const content = section.content;

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        {section.title}
      </h2>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        {Array.isArray(content) ? (
          <div className="space-y-4">
            {content.map((item, idx) => {
              if (typeof item === "string") {
                return (
                  <p
                    key={idx}
                    className="text-gray-700 dark:text-gray-300"
                  >
                    {item}
                  </p>
                );
              }
              if (typeof item === "object" && item !== null) {
                return (
                  <div key={idx} className="space-y-2">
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
                  </div>
                );
              }
              return null;
            })}
          </div>
        ) : typeof content === "string" ? (
          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
            {content}
          </p>
        ) : null}
      </div>
    </div>
  );
}

