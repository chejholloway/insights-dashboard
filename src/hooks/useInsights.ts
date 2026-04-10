/**
 * @module hooks/useInsights
 * @description State management hook for fetching and filtering wellbeing insights.
 */
import { useEffect, useMemo, useState } from 'react';
import insightsData from '../sample_insights.json';
import type { Category, FilterState, Insight, SortOption } from '../types/insight';

/**
 * Custom hook to manage insight data fetching (simulated), filtering, and sorting.
 *
 * @returns {Object} {
 *   insights: Filtered and sorted insights array,
 *   loading: Boolean indicating if data is being "fetched",
 *   error: Error message string or null,
 *   filters: Current filter state,
 *   toggleCategory: Function to toggle a category filter,
 *   setSearch: Function to set the search query,
 *   setSortBy: Function to change the sort option,
 *   setViewMode: Function to change the layout mode,
 *   clearFilters: Function to reset all filters to default
 * }
 *
 * @example
 * const { insights, loading, toggleCategory } = useInsights();
 */
export function useInsights() {
  const [data, setData] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    search: '',
    sortBy: 'date-desc',
    viewMode: 'grid',
  });
  const [page, setPage] = useState(1);
  const pageSize = 9;

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        // In a real app, this might be a fetch call
        // The import itself handles the JSON parsing
        setData(insightsData as Insight[]);
        setLoading(false);
      } catch {
        setError('Failed to load insights. Please try again later.');
        setLoading(false);
      }
    }, 800); // Slight delay to show loading state

    return () => clearTimeout(timer);
  }, []);

  const filteredInsights = useMemo(() => {
    let result = [...data];

    // Filter by categories (multi-select)
    if (filters.categories.length > 0) {
      result = result.filter((insight) => filters.categories.includes(insight.category));
    }

    // Filter by search query
    if (filters.search.trim()) {
      const query = filters.search.toLowerCase();
      result = result.filter(
        (insight) =>
          insight.title.toLowerCase().includes(query) ||
          insight.tagline.toLowerCase().includes(query),
      );
    }

    // Sort result
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'score-desc':
          return b.score - a.score;
        case 'score-asc':
          return a.score - b.score;
        case 'date-desc':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'date-asc':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        default:
          return 0;
      }
    });

    return result;
  }, [data, filters]);

  const toggleCategory = (category: Category) => {
    setFilters((prev) => {
      const isSelected = prev.categories.includes(category);
      return {
        ...prev,
        categories: isSelected
          ? prev.categories.filter((c) => c !== category)
          : [...prev.categories, category],
      };
    });
    setPage(1);
  };

  const setSearch = (search: string) => {
    setFilters((prev) => ({ ...prev, search }));
    setPage(1);
  };

  const setSortBy = (sortBy: SortOption) => {
    setFilters((prev) => ({ ...prev, sortBy }));
    setPage(1);
  };

  const setViewMode = (viewMode: FilterState['viewMode']) => {
    setFilters((prev) => ({ ...prev, viewMode }));
  };

  const clearFilters = () => {
    setFilters((prev) => ({
      ...prev,
      categories: [],
      search: '',
      sortBy: 'date-desc',
    }));
    setPage(1);
  };

  const totalPages = Math.ceil(filteredInsights.length / pageSize);
  const paginatedInsights = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredInsights.slice(start, start + pageSize);
  }, [filteredInsights, page]);

  return {
    insights: paginatedInsights,
    totalCount: filteredInsights.length,
    loading,
    error,
    filters,
    pagination: {
      page,
      totalPages,
      setPage,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
    toggleCategory,
    setSearch,
    setSortBy,
    setViewMode,
    clearFilters,
  };
}
