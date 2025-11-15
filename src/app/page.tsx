"use client";

import { loadResume } from "@/lib/resume-loader";
import Navbar from "@/components/global/Navbar";
import AdvancedBackground from "@/components/global/AdvancedBackground";
import Hero from "@/components/home/Hero";
import InteractiveCard from "@/components/home/InteractiveCard";
import { BookOpen, Award, Brain, User, Mail } from "lucide-react";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [resume, setResume] = useState<any>({
    version: "1.0.0",
    lastUpdated: new Date().toISOString(),
    sections: [],
    metadata: {},
  });

  useEffect(() => {
    loadResume()
      .then(setResume)
      .catch((error) => {
        console.error("Failed to load resume:", error);
      });
  }, []);

  const cards = [
    {
      icon: Brain,
      title: "Research Projects",
      description: "Explore ongoing and completed research initiatives.",
      href: "/research",
    },
    {
      icon: BookOpen,
      title: "Publications",
      description: "Access scholarly articles and academic publications.",
      href: "/publications",
    },
    {
      icon: Award,
      title: "Patents",
      description: "View patents and intellectual property achievements.",
      href: "/patents",
    },
    {
      icon: User,
      title: "About",
      description: "Learn more about my background and expertise.",
      href: "/about",
    },
    {
      icon: Mail,
      title: "Contact",
      description: "Get in touch for collaborations and opportunities.",
      href: "/contact",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gray-900 text-white">
      <AdvancedBackground theme="dark" />
      <Navbar />
      
      {/* Hero Section */}
      <Hero resume={resume} />

      {/* Research Highlights Section */}
      <section className="relative z-10 container-section">
        <div className="section-header mb-12">
          <h2 className="section-title">Research Highlights</h2>
          <p className="section-subtitle">
            Navigate through different sections of my portfolio
          </p>
        </div>

        <div className="grid-responsive">
          {cards.map((card, index) => (
            <InteractiveCard
              key={card.href}
              icon={card.icon}
              title={card.title}
              description={card.description}
              href={card.href}
              delay={0.2 * (index + 1)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
