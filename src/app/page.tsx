import { loadResume } from "@/lib/resume-loader";
import SectionRenderer from "@/components/sections/SectionRenderer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function HomePage() {
  let resume;
  try {
    resume = await loadResume();
  } catch (error) {
    console.error("Failed to load resume:", error);
    resume = {
      version: "1.0.0",
      lastUpdated: new Date().toISOString(),
      sections: [],
    };
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        {resume.metadata && (
          <div className="mb-12 text-center">
            {resume.metadata.name && (
              <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
                {resume.metadata.name}
              </h1>
            )}
            {resume.metadata.title && (
              <p className="text-2xl text-gray-600 dark:text-gray-400 mb-4">
                {resume.metadata.title}
              </p>
            )}
            <div className="flex items-center justify-center gap-4 text-gray-600 dark:text-gray-400">
              {resume.metadata.email && (
                <a
                  href={`mailto:${resume.metadata.email}`}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {resume.metadata.email}
                </a>
              )}
              {resume.metadata.website && (
                <a
                  href={resume.metadata.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Website
                </a>
              )}
            </div>
          </div>
        )}

        {/* Sections Grid */}
        {resume.sections.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {resume.sections.map((section) => (
              <Link
                key={section.id}
                href={`/${section.id}`}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-all group"
              >
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {section.title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {section.type}
                </p>
                <div className="flex items-center text-indigo-600 dark:text-indigo-400 text-sm font-medium">
                  View section
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Full Sections */}
        <div className="space-y-16">
          {resume.sections.map((section) => (
            <div key={section.id} id={section.id}>
              <SectionRenderer section={section} />
            </div>
          ))}
        </div>

        {resume.sections.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">
              No resume content available. Please upload a resume in the admin
              panel.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
