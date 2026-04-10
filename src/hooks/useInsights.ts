/**
 * @module hooks/useInsights
 * @description State management hook for fetching and filtering wellbeing insights.
 */
import { useState, useMemo, useEffect } from "react";
import type { Insight, Category, SortOption, FilterState } from "../types/insight";
import insightsData from "../sample_insights.json";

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
    search: "",
    sortBy: "date-desc",
  });

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        // In a real app, this might be a fetch call
        // The import itself handles the JSON parsing
        setData(insightsData as Insight[]);
        setLoading(false);
      } catch {
        setError("Failed to load insights. Please try again later.");
        setLoading(false);
      }
    }, 800); // Slight delay to show loading state

    return () => clearTimeout(timer);
  }, []);

  const filteredInsights = useMemo(() => {
    let result = [...data];

    // Filter by categories (multi-select)
    if (filters.categories.length > 0) {
      result = result.filter((insight) =>
        filters.categories.includes(insight.category)
      );
    }

    // Filter by search query
    if (filters.search.trim()) {
      const query = filters.search.toLowerCase();
      result = result.filter(
        (insight) =>
          insight.title.toLowerCase().includes(query) ||
          insight.tagline.toLowerCase().includes(query)
      );
    }

    // Sort result
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case "score-desc":
          return b.score - a.score;
        case "score-asc":
          return a.score - b.score;
        case "date-desc":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "date-asc":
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
  };

  const setSearch = (search: string) => {
    setFilters((prev) => ({ ...prev, search }));
  };

  const setSortBy = (sortBy: SortOption) => {
    setFilters((prev) => ({ ...prev, sortBy }));
  };

  const clearFilters = () => {
    setFilters({
      categories: [],
      search: "",
      sortBy: "date-desc",
    });
  };

  return {
    insights: filteredInsights,
    loading,
    error,
    filters,
    toggleCategory,
    setSearch,
    setSortBy,
    clearFilters,
  };
}
