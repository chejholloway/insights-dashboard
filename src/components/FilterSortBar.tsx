import { motion } from 'framer-motion';
import { LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { cn } from '../lib/utils';
import type { Category, FilterState, SortOption } from '../types/insight';

/**
 * Props for the {@link FilterSortBar} component.
 */
interface FilterSortBarProps {
  /** Current filter and sort state */
  filters: FilterState;
  /** Callback to toggle a specific category in the filter list */
  onToggleCategory: (category: Category) => void;
  /** Callback to update the search query */
  onSearchChange: (search: string) => void;
  /** Callback to change the sorting criteria */
  onSortChange: (sort: SortOption) => void;
  /** Callback to reset all filters to their initial state */
  onClearFilters: () => void;
  /** Callback to change the layout mode */
  onViewModeChange: (viewMode: FilterState['viewMode']) => void;
  /** Callback to change the loading mode (paginated/infinite) */
  onLoadingModeChange: (loadingMode: FilterState['loadingMode']) => void;
}

const CATEGORIES: Category[] = [
  'Mental Health',
  'Physical Wellness',
  'Productivity',
  'Relationships',
  'Nutrition',
];

/**
 * Control bar for searching, filtering by categories, and sorting insights.
 * Features a multi-select chip interface for categories and toggles for view/loading modes.
 *
 * @param {FilterSortBarProps} props - Component props
 * @returns {JSX.Element} The rendered control bar
 */
export function FilterSortBar({
  filters,
  onToggleCategory,
  onSearchChange,
  onSortChange,
  onClearFilters,
  onViewModeChange,
  onLoadingModeChange,
}: FilterSortBarProps) {
  const activeFiltersCount = filters.categories.length + (filters.search ? 1 : 0);

  return (
    <div className="mb-10 space-y-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-xl">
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
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Controls Group */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Loading Mode Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Mode:
            </span>
            <div className="flex items-center rounded-full border border-border bg-card p-1">
              <button
                type="button"
                onClick={() => onLoadingModeChange('paginated')}
                className={cn(
                  'px-3 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-full transition-all',
                  filters.loadingMode === 'paginated'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                Page
              </button>
              <button
                type="button"
                onClick={() => onLoadingModeChange('infinite')}
                className={cn(
                  'px-3 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-full transition-all',
                  filters.loadingMode === 'infinite'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                Scroll
              </button>
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <select
              id="sort-by"
              className="h-11 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-focus focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer"
              value={filters.sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="score-desc">Highest Score</option>
              <option value="score-asc">Lowest Score</option>
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center rounded-full border border-border bg-card p-1">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full transition-all',
                filters.viewMode === 'grid'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
              title="Grid View"
            >
              <LayoutGrid size={18} />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full transition-all',
                filters.viewMode === 'list'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
              title="List View"
            >
              <List size={18} />
            </button>
          </div>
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
              type="button"
              onClick={onClearFilters}
              className="text-xs font-medium text-primary hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>
        <div className="relative">
          <div className="flex flex-wrap gap-2 pb-2 sm:pb-0 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map((category) => {
              const isSelected = filters.categories.includes(category);
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onToggleCategory(category)}
                  className={cn(
                    'inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 whitespace-nowrap',
                    isSelected
                      ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground active:scale-95',
                  )}
                >
                  {category}
                  {isSelected && (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="ml-1.5">
                      <X size={14} />
                    </motion.span>
                  )}
                </button>
              );
            })}
            {filters.categories.length > 0 && (
              <button
                type="button"
                onClick={onClearFilters}
                className="px-3 py-1.5 text-sm font-bold text-primary hover:underline underline-offset-4 decoration-2 focus:outline-none flex items-center gap-1 active:scale-95 transition-transform"
              >
                Clear
              </button>
            )}
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background to-transparent pointer-events-none sm:hidden" />
        </div>
      </div>
    </div>
  );
}
