import { loadResume } from "@/lib/resume-loader";
import Navbar from "@/components/global/Navbar";
import Hero from "@/components/home/Hero";
import SectionSummary from "@/components/home/SectionSummary";
import { BookOpen, Award, Brain, User, Mail } from "lucide-react";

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
      metadata: {},
    };
  }

  // Extract sections for summaries
  const aboutSection = resume.sections.find((s) =>
    s.title.toLowerCase().includes("about")
  );
  const publicationsSection = resume.sections.find((s) =>
    s.title.toLowerCase().includes("publication")
  );
  const patentsSection = resume.sections.find((s) =>
    s.title.toLowerCase().includes("patent")
  );
  const researchSection = resume.sections.find((s) =>
    s.title.toLowerCase().includes("research")
  );

  // Extract items for summaries
  const getSectionItems = (section: typeof resume.sections[0] | undefined) => {
    if (!section || !Array.isArray(section.content)) return [];
    return section.content
      .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
      .slice(0, 3)
      .map((item) => ({
        title: String(item.title || ""),
        subtitle: item.date ? String(item.date) : undefined,
      }));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      
      {/* Hero Section */}
      <Hero resume={resume} />

      {/* Section Summaries */}
      <div className="container-section">
        <div className="section-header mb-12">
          <h2 className="section-title">Explore My Work</h2>
          <p className="section-subtitle">
            Navigate through different sections of my portfolio
          </p>
        </div>

        <div className="grid-responsive mb-16">
          {aboutSection && (
            <SectionSummary
              title={aboutSection.title}
              description="Learn more about my background, expertise, and academic journey"
              href="/about"
              icon={<User className="h-6 w-6 text-blue-400 flex-shrink-0" />}
              items={getSectionItems(aboutSection)}
            />
          )}

          {researchSection && (
            <SectionSummary
              title={researchSection.title}
              description="Explore ongoing and completed research initiatives and projects"
              href="/research"
              icon={<Brain className="h-6 w-6 text-purple-400 flex-shrink-0" />}
              items={getSectionItems(researchSection)}
            />
          )}

          {publicationsSection && (
            <SectionSummary
              title={publicationsSection.title}
              description="Browse academic publications, papers, and scholarly articles"
              href="/publications"
              icon={<BookOpen className="h-6 w-6 text-green-400 flex-shrink-0" />}
              items={getSectionItems(publicationsSection)}
            />
          )}

          {patentsSection && (
            <SectionSummary
              title={patentsSection.title}
              description="View patents and intellectual property achievements"
              href="/patents"
              icon={<Award className="h-6 w-6 text-orange-400 flex-shrink-0" />}
              items={getSectionItems(patentsSection)}
            />
          )}

          <SectionSummary
            title="Contact"
            description="Get in touch for collaborations, inquiries, or opportunities"
            href="/contact"
            icon={<Mail className="h-6 w-6 text-pink-400 flex-shrink-0" />}
          />
        </div>
      </div>
    </div>
  );
}
