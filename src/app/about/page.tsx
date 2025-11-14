import { loadResume } from "@/lib/resume-loader";
import Navbar from "@/components/global/Navbar";
import SectionRenderer from "@/components/sections/SectionRenderer";
import { notFound } from "next/navigation";

export default async function AboutPage() {
  let resume;
  try {
    resume = await loadResume();
  } catch (error) {
    console.error("Failed to load resume:", error);
    notFound();
  }

  // Find about section or use first section as fallback
  const aboutSection = resume.sections.find((s) =>
    s.title.toLowerCase().includes("about")
  ) || resume.sections[0];

  if (!aboutSection) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="container-section pt-20">
        <SectionRenderer section={aboutSection} />
      </div>
    </div>
  );
}

