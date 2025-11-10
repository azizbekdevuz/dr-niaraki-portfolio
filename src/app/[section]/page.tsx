import { loadResume } from "@/lib/resume-loader";
import SectionRenderer from "@/components/sections/SectionRenderer";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface SectionPageProps {
  params: Promise<{ section: string }>;
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { section: sectionSlug } = await params;

  let resume;
  try {
    resume = await loadResume();
  } catch (error) {
    console.error("Failed to load resume:", error);
    notFound();
  }

  const section = resume.sections.find((s) => s.id === sectionSlug);

  if (!section) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
        <SectionRenderer section={section} />
      </div>
    </div>
  );
}

