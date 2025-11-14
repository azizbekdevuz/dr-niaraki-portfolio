"use client";

import { ResumeSection } from "@/types/resume";
import { BookOpen, ExternalLink, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Filter, Search } from "lucide-react";
import { useState, useMemo } from "react";

interface PublicationsListProps {
  section: ResumeSection;
}

/**
 * PublicationsList component for displaying academic publications
 * Modern card-based layout with pagination and filtering
 */
export default function PublicationsList({ section }: PublicationsListProps) {
  const items = Array.isArray(section.content)
    ? section.content.filter(
        (item): item is Record<string, unknown> =>
          typeof item === "object" && item !== null
      )
    : [];

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const itemsPerPage = 12;

  // Extract unique years from items
  const years = useMemo(() => {
    const yearSet = new Set<string>();
    items.forEach((item) => {
      if (item.metadata && typeof item.metadata === "object" && "year" in item.metadata) {
        yearSet.add(String(item.metadata.year));
      } else if (item.date) {
        const year = String(item.date).substring(0, 4);
        if (year.match(/^\d{4}$/)) {
          yearSet.add(year);
        }
      }
    });
    return Array.from(yearSet).sort((a, b) => Number(b) - Number(a));
  }, [items]);

  // Filter items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        searchQuery === "" ||
        (item.title && String(item.title).toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.description && String(item.description).toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesYear =
        selectedYear === "all" ||
        (item.metadata && typeof item.metadata === "object" && "year" in item.metadata && String(item.metadata.year) === selectedYear) ||
        (item.date && String(item.date).substring(0, 4) === selectedYear);

      return matchesSearch && matchesYear;
    });
  }, [items, searchQuery, selectedYear]);

  // Pagination
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredItems.slice(start, start + itemsPerPage);
  }, [filteredItems, currentPage]);

  // Reset to page 1 when filters change
  const handleFilterChange = (year: string) => {
    setSelectedYear(year);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return (
    <div className="container-section">
      {/* Section Header */}
      <div className="section-header">
        <div className="flex items-center justify-center gap-3 mb-4">
          <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          <h2 className="section-title">{section.title}</h2>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid-responsive mb-8">
        <div className="stat-card">
          <div className="flex items-center gap-4">
            <BookOpen className="h-10 w-10 text-blue-500" />
            <div>
              <div className="stat-value text-blue-600 dark:text-blue-400">{items.length}</div>
              <div className="stat-label">Total Publications</div>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-4">
            <BookOpen className="h-10 w-10 text-purple-500" />
            <div>
              <div className="stat-value text-purple-600 dark:text-purple-400">{filteredItems.length}</div>
              <div className="stat-label">Filtered Results</div>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-4">
            <BookOpen className="h-10 w-10 text-green-500" />
            <div>
              <div className="stat-value text-green-600 dark:text-green-400">{years.length}</div>
              <div className="stat-label">Years Active</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search publications by title or description..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="search-input pl-10"
          />
        </div>

        {/* Year Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Year:</span>
          <button
            onClick={() => handleFilterChange("all")}
            className={selectedYear === "all" ? "filter-btn filter-btn-active" : "filter-btn filter-btn-inactive"}
          >
            All
          </button>
          {years.map((year) => (
            <button
              key={year}
              onClick={() => handleFilterChange(year)}
              className={selectedYear === year ? "filter-btn filter-btn-active" : "filter-btn filter-btn-inactive"}
            >
              {year}
            </button>
          ))}
        </div>
      </div>

      {/* Publications Grid */}
      {paginatedItems.length > 0 ? (
        <>
          <div className="grid-responsive mb-8">
            {paginatedItems.map((item, idx) => (
              <div key={idx} className="card card-interactive">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                    <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    {item.title && (
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                        {String(item.title)}
                      </h3>
                    )}
                    <div className="flex items-center gap-2 mb-2">
                      {item.metadata && typeof item.metadata === "object" && "type" in item.metadata && (
                        <span className="badge badge-primary">{String(item.metadata.type)}</span>
                      )}
                      {item.metadata && typeof item.metadata === "object" && "year" in item.metadata && (
                        <span className="text-xs text-gray-500 dark:text-gray-400">{String(item.metadata.year)}</span>
                      )}
                    </div>
                  </div>
                </div>

                {item.description && (
                  <p className="text-gray-700 dark:text-gray-300 italic mb-4 line-clamp-3">
                    {String(item.description)}
                  </p>
                )}

                {item.metadata && typeof item.metadata === "object" && (
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    {"authors" in item.metadata && (
                      <p><span className="font-medium">Authors:</span> {String(item.metadata.authors)}</p>
                    )}
                    {"journal" in item.metadata && (
                      <p><span className="font-medium">Journal:</span> {String(item.metadata.journal)}</p>
                    )}
                    {"doi" in item.metadata && (
                      <a
                        href={`https://doi.org/${item.metadata.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        View Paper <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className="pagination-btn pagination-btn-default pagination-btn-disabled"
                aria-label="First page"
              >
                <ChevronsLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="pagination-btn pagination-btn-default pagination-btn-disabled"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="pagination-info">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="pagination-btn pagination-btn-default pagination-btn-disabled"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className="pagination-btn pagination-btn-default pagination-btn-disabled"
                aria-label="Last page"
              >
                <ChevronsRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="empty-state">
          <p className="empty-state-text">No publications found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
