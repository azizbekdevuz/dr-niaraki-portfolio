"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface SectionSummaryProps {
  title: string;
  description: string;
  href: string;
  icon?: React.ReactNode;
  items?: Array<{ title: string; subtitle?: string }>;
  maxItems?: number;
}

export default function SectionSummary({
  title,
  description,
  href,
  icon,
  items = [],
  maxItems = 3,
}: SectionSummaryProps) {
  const displayItems = items.slice(0, maxItems);

  return (
    <div className="card card-interactive">
      <div className="flex items-start gap-4 mb-4">
        {icon || <Sparkles className="h-6 w-6 text-blue-400 flex-shrink-0" />}
        <div className="flex-1">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
            {title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
        </div>
      </div>

      {displayItems.length > 0 && (
        <div className="space-y-2 mb-4">
          {displayItems.map((item, idx) => (
            <div key={idx} className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-medium">{item.title}</span>
              {item.subtitle && (
                <span className="text-gray-500 dark:text-gray-500 ml-2">
                  {item.subtitle}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      <Link
        href={href}
        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
      >
        View All
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

