"use client";

import { ResumeSection } from "@/types/resume";
import { Award, ExternalLink, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Filter, Search, Globe, Grid, Clock } from "lucide-react";
import { useState, useMemo } from "react";

interface PatentsListProps {
  section: ResumeSection;
}

/**
 * PatentsList component for displaying patents and intellectual property
 * Modern card-based layout with pagination, filtering, and grid/timeline views
 */
export default function PatentsList({ section }: PatentsListProps) {
  const items = Array.isArray(section.content)
    ? section.content.filter(
        (item): item is Record<string, unknown> =>
          typeof item === "object" && item !== null
      )
    : [];

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [view, setView] = useState<"grid" | "timeline">("grid");
  const itemsPerPage = 12;

  // Extract unique types and years
  const types = useMemo(() => {
    const typeSet = new Set<string>();
    items.forEach((item) => {
      if (item.metadata && typeof item.metadata === "object" && "type" in item.metadata) {
        typeSet.add(String(item.metadata.type));
      }
    });
    return Array.from(typeSet);
  }, [items]);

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

      const matchesType =
        selectedType === "all" ||
        (item.metadata && typeof item.metadata === "object" && "type" in item.metadata && String(item.metadata.type) === selectedType);

      const matchesYear =
        selectedYear === "all" ||
        (item.metadata && typeof item.metadata === "object" && "year" in item.metadata && String(item.metadata.year) === selectedYear) ||
        (item.date && String(item.date).substring(0, 4) === selectedYear);

      return matchesSearch && matchesType && matchesYear;
    });
  }, [items, searchQuery, selectedType, selectedYear]);

  // Pagination
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredItems.slice(start, start + itemsPerPage);
  }, [filteredItems, currentPage]);

  const handleFilterChange = (type: string, year: string) => {
    setSelectedType(type);
    setSelectedYear(year);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  // Statistics
  const stats = useMemo(() => {
    const byType: Record<string, number> = {};
    items.forEach((item) => {
      if (item.metadata && typeof item.metadata === "object" && "type" in item.metadata) {
        const type = String(item.metadata.type);
        byType[type] = (byType[type] || 0) + 1;
      }
    });
    return { total: items.length, byType };
  }, [items]);

  return (
    <div className="container-section">
      {/* Section Header */}
      <div className="section-header">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Award className="h-8 w-8 text-purple-600 dark:text-purple-400" />
          <h2 className="section-title">{section.title}</h2>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid-responsive mb-8">
        <div className="stat-card">
          <div className="flex items-center gap-4">
            <Award className="h-10 w-10 text-purple-500" />
            <div>
              <div className="stat-value text-purple-600 dark:text-purple-400">{stats.total}</div>
              <div className="stat-label">Total Patents</div>
            </div>
          </div>
        </div>
        {Object.entries(stats.byType).slice(0, 3).map(([type, count], idx) => (
          <div key={idx} className="stat-card">
            <div className="flex items-center gap-4">
              <Globe className="h-10 w-10 text-blue-500" />
              <div>
                <div className="stat-value text-blue-600 dark:text-blue-400">{Number(count)}</div>
                <div className="stat-label">{String(type)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View Toggle */}
      <div className="flex items-center justify-end gap-2 mb-6">
        <button
          onClick={() => setView("grid")}
          className={`btn-icon ${view === "grid" ? "bg-blue-500 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"}`}
          aria-label="Grid view"
        >
          <Grid className="h-5 w-5" />
        </button>
        <button
          onClick={() => setView("timeline")}
          className={`btn-icon ${view === "timeline" ? "bg-blue-500 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"}`}
          aria-label="Timeline view"
        >
          <Clock className="h-5 w-5" />
        </button>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search patents by title, number, or description..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="search-input pl-10"
          />
        </div>

        {/* Type and Year Filters */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Type:</span>
            <button
              onClick={() => handleFilterChange("all", selectedYear)}
              className={selectedType === "all" ? "filter-btn filter-btn-active" : "filter-btn filter-btn-inactive"}
            >
              All
            </button>
            {types.map((type) => (
              <button
                key={type}
                onClick={() => handleFilterChange(type, selectedYear)}
                className={selectedType === type ? "filter-btn filter-btn-active" : "filter-btn filter-btn-inactive"}
              >
                {type}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Year:</span>
            <button
              onClick={() => handleFilterChange(selectedType, "all")}
              className={selectedYear === "all" ? "filter-btn filter-btn-active" : "filter-btn filter-btn-inactive"}
            >
              All
            </button>
            {years.map((year) => (
              <button
                key={year}
                onClick={() => handleFilterChange(selectedType, year)}
                className={selectedYear === year ? "filter-btn filter-btn-active" : "filter-btn filter-btn-inactive"}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Patents Grid/Timeline */}
      {paginatedItems.length > 0 ? (
        <>
          {view === "grid" ? (
            <div className="grid-responsive mb-8">
              {paginatedItems.map((item, idx) => (
                <div key={idx} className="card card-interactive">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/20">
                      <Award className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="flex-1">
                      {item.title ? (
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                          {String(item.title)}
                        </h3>
                      ) : null}
                      <div className="flex items-center gap-2 mb-2">
                        {item.metadata && typeof item.metadata === "object" && "type" in item.metadata && item.metadata.type ? (
                          <span className="badge badge-info">{String(item.metadata.type)}</span>
                        ) : null}
                        {item.metadata && typeof item.metadata === "object" && "year" in item.metadata && item.metadata.year ? (
                          <span className="text-xs text-gray-500 dark:text-gray-400">{String(item.metadata.year)}</span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  {item.description ? (
                    <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                      {String(item.description)}
                    </p>
                  ) : null}

                  {item.metadata && typeof item.metadata === "object" ? (
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      {"number" in item.metadata && item.metadata.number ? (
                        <p><span className="font-medium">Number:</span> {String(item.metadata.number)}</p>
                      ) : null}
                      {"status" in item.metadata && item.metadata.status ? (
                        <p><span className="font-medium">Status:</span> {String(item.metadata.status)}</p>
                      ) : null}
                      {"link" in item.metadata && item.metadata.link ? (
                        <a
                          href={String(item.metadata.link)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          View Patent <ExternalLink className="h-4 w-4" />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <div className="timeline mb-8">
              <div className="timeline-line" />
              <div className="space-y-8">
                {paginatedItems.map((item, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-dot" />
                    <div className="card">
                      {item.title ? (
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {String(item.title)}
                        </h3>
                      ) : null}
                      {item.metadata && typeof item.metadata === "object" ? (
                        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-3">
                          {"type" in item.metadata && item.metadata.type ? (
                            <span className="badge badge-info">{String(item.metadata.type)}</span>
                          ) : null}
                          {"number" in item.metadata && item.metadata.number ? (
                            <p><span className="font-medium">Number:</span> {String(item.metadata.number)}</p>
                          ) : null}
                          {"year" in item.metadata && item.metadata.year ? (
                            <p><span className="font-medium">Year:</span> {String(item.metadata.year)}</p>
                          ) : null}
                        </div>
                      ) : null}
                      {item.description ? (
                        <p className="text-gray-700 dark:text-gray-300">
                          {String(item.description)}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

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
          <p className="empty-state-text">No patents found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}

