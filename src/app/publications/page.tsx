import { loadResume } from "@/lib/resume-loader";
import Navbar from "@/components/global/Navbar";
import SectionRenderer from "@/components/sections/SectionRenderer";
import { notFound } from "next/navigation";

export default async function PublicationsPage() {
  let resume;
  try {
    resume = await loadResume();
  } catch (error) {
    console.error("Failed to load resume:", error);
    notFound();
  }

  const publicationsSection = resume.sections.find(
    (s) =>
      s.title.toLowerCase().includes("publication") ||
      s.type === "publications"
  );

  if (!publicationsSection) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="container-section pt-20">
        <SectionRenderer section={publicationsSection} />
      </div>
    </div>
  );
}

