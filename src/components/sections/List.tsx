import { ResumeSection } from "@/types/resume";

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
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        {section.title}
      </h2>
      <ul className="space-y-3">
        {items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
          >
            <span className="text-indigo-600 dark:text-indigo-400 mt-1.5">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

