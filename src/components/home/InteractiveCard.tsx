"use client";

import { motion } from "framer-motion";
import { ArrowRight, LucideIcon } from "lucide-react";
import Link from "next/link";

interface InteractiveCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  delay?: number;
}

export default function InteractiveCard({
  icon: Icon,
  title,
  description,
  href,
  delay = 0,
}: InteractiveCardProps) {
  return (
    <Link href={href}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        whileHover={{ scale: 1.05 }}
        className="card card-interactive group"
      >
        <Icon className="h-8 w-8 text-blue-400 mb-4 group-hover:text-blue-300 transition-colors" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-400 dark:group-hover:text-blue-300 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
          {description}
        </p>
        <motion.div
          className="flex items-center text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300"
          whileHover={{ x: 5 }}
        >
          <span className="text-sm">Learn more</span>
          <ArrowRight className="ml-2 h-4 w-4" />
        </motion.div>
      </motion.div>
    </Link>
  );
}

