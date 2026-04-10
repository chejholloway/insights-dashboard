import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Category, SortOption, FilterState } from "../types/insight";
import { cn } from "../lib/utils";

interface FilterSortBarProps {
  filters: FilterState;
  onToggleCategory: (category: Category) => void;
  onSearchChange: (search: string) => void;
  onSortChange: (sort: SortOption) => void;
  onClearFilters: () => void;
}

const CATEGORIES: Category[] = [
  "Mental Health",
  "Physical Wellness",
  "Productivity",
  "Relationships",
  "Nutrition",
];

/**
 * Control bar for searching, filtering by categories, and sorting.
 */
export function FilterSortBar({
  filters,
  onToggleCategory,
  onSearchChange,
  onSortChange,
  onClearFilters,
}: FilterSortBarProps) {
  const activeFiltersCount = filters.categories.length + (filters.search ? 1 : 0);

  return (
    <div className="mb-10 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search insights..."
            className="h-11 w-full rounded-full border border-border bg-card pl-10 pr-4 text-sm transition-focus focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            value={filters.search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {filters.search && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <label htmlFor="sort-by" className="text-sm font-medium text-muted-foreground whitespace-nowrap">
            Sort by:
          </label>
          <select
            id="sort-by"
            className="h-11 rounded-full border border-border bg-card px-4 py-2 text-sm transition-focus focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            value={filters.sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="score-desc">Highest Score</option>
            <option value="score-asc">Lowest Score</option>
          </select>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <SlidersHorizontal size={16} />
            Categories
            {activeFiltersCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                {activeFiltersCount}
              </span>
            )}
          </div>
          {activeFiltersCount > 0 && (
            <button
              onClick={onClearFilters}
              className="text-xs font-medium text-primary hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isSelected = filters.categories.includes(category);
            return (
              <button
                key={category}
                onClick={() => onToggleCategory(category)}
                className={cn(
                  "inline-flex h-9 items-center rounded-full border px-4 text-sm font-medium transition-all duration-200",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                    : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:bg-primary/5"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
