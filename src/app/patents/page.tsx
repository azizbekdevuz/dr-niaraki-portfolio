import { loadResume } from "@/lib/resume-loader";
import Navbar from "@/components/global/Navbar";
import SectionRenderer from "@/components/sections/SectionRenderer";
import { notFound } from "next/navigation";

export default async function PatentsPage() {
  let resume;
  try {
    resume = await loadResume();
  } catch (error) {
    console.error("Failed to load resume:", error);
    notFound();
  }

  const patentsSection = resume.sections.find(
    (s) =>
      s.title.toLowerCase().includes("patent") ||
      s.type === "patents"
  );

  if (!patentsSection) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="container-section pt-20">
        <SectionRenderer section={patentsSection} />
      </div>
    </div>
  );
}

