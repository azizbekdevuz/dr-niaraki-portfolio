"use client";

import Link from "next/link";
import { GraduationCap, Linkedin, Briefcase, ArrowRight } from "lucide-react";

interface HeroProps {
  resume: {
    metadata?: {
      name?: string;
      title?: string;
      email?: string;
      website?: string;
    };
  };
}

export default function Hero({ resume }: HeroProps) {
  const socialLinks = [
    {
      Icon: GraduationCap,
      url: "https://scholar.google.com/citations?user=-V8_A5YAAAAJ&hl=en",
      ariaLabel: "Google Scholar",
    },
    {
      Icon: Linkedin,
      url: "https://kr.linkedin.com/in/abolghasem-sadeghi-niaraki-62669b14",
      ariaLabel: "LinkedIn",
    },
    {
      Icon: Briefcase,
      url: "https://sejong.elsevierpure.com/en/persons/sadeghi-niaraki-abolghasem",
      ariaLabel: "Current School",
    },
  ];

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center gap-8 sm:gap-12 lg:gap-16 py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="w-full lg:w-5/12 z-10">
        <div className="relative aspect-square w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto">
          <div className="relative w-full h-full rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/40 to-purple-500/40 rounded-full animate-pulse" />
            <div className="relative w-full h-full bg-gray-800 rounded-full flex items-center justify-center">
              <span className="text-6xl text-white">DN</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-7/12 space-y-6 lg:space-y-8 text-center lg:text-left">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gradient-primary">
          {resume.metadata?.name || "Pioneering the Future of XR & AI"}
        </h1>

        <p className="text-xl md:text-2xl lg:text-3xl text-gray-300">
          {resume.metadata?.title || "Shaping the Next Frontier in Human-Computer Interaction"}
        </p>

        <div className="space-y-6">
          <p className="text-base md:text-lg lg:text-xl text-gray-400">
            Leading researcher in Extended Reality and Artificial Intelligence, dedicated to transforming education
            and human-computer interaction through innovative technologies.
          </p>
          
          <Link
            href="/research"
            className="inline-flex items-center gap-2 btn btn-gradient animate-float"
          >
            Explore Research
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        <div className="flex justify-center lg:justify-start space-x-6">
          {socialLinks.map(({ Icon, url, ariaLabel }, index) => (
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel}
              className="text-gray-400 hover:text-blue-300 transition-colors hover:scale-125 transform duration-300"
            >
              <Icon className="w-8 h-8" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

