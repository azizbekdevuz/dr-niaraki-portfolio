"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { GraduationCap, Linkedin, Briefcase, ArrowRight } from "lucide-react";
import Image from "next/image";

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
      {/* Profile Image */}
      <motion.div
        className="w-full lg:w-5/12 z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <div className="relative aspect-square w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto">
          <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-blue-500/30 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/40 to-purple-500/40 rounded-full animate-pulse" />
            <div className="relative w-full h-full bg-gray-800 rounded-full flex items-center justify-center">
              <span className="text-6xl md:text-7xl font-bold text-gradient-primary">DN</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="w-full lg:w-7/12 space-y-6 lg:space-y-8 text-center lg:text-left">
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gradient-primary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {resume.metadata?.name || "Pioneering the Future of XR & AI"}
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl lg:text-3xl text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {resume.metadata?.title || "Shaping the Next Frontier in Human-Computer Interaction"}
        </motion.p>

        <motion.div
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <p className="text-base md:text-lg lg:text-xl text-gray-400">
            Leading researcher in Extended Reality and Artificial Intelligence, dedicated to transforming education
            and human-computer interaction through innovative technologies.
          </p>
          
          <Link href="/research">
            <motion.button
              className="inline-flex items-center gap-2 btn btn-gradient"
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(59, 130, 246, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Research
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </Link>
        </motion.div>

        <motion.div
          className="flex justify-center lg:justify-start space-x-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          {socialLinks.map(({ Icon, url, ariaLabel }, index) => (
            <motion.a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel}
              className="text-gray-400 hover:text-blue-300 transition-colors"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Icon className="w-8 h-8" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
