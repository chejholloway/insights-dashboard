/**
 * @module hooks/useInsights
 * @description State management hook for fetching and filtering wellbeing insights.
 */
import { useEffect, useMemo, useState } from 'react';
import insightsData from '../sample_insights.json';
import type {
  Category,
  FilterState,
  Insight,
  LoadingMode,
  SortOption,
  ViewMode,
} from '../types/insight';

/**
 * Custom hook to manage insight data fetching (simulated), filtering, and sorting.
 * Supports URL state persistence and multiple loading modes.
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
 *   setLoadingMode: Function to change the loading mode (paginated/infinite),
 *   clearFilters: Function to reset all filters to default
 * }
 */
export function useInsights() {
  const [data, setData] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize state from URL or defaults
  const [filters, setFilters] = useState<FilterState>(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      categories: (params.get('categories')?.split(',').filter(Boolean) as Category[]) || [],
      search: params.get('search') || '',
      sortBy: (params.get('sortBy') as SortOption) || 'date-desc',
      viewMode: (params.get('viewMode') as ViewMode) || 'grid',
      loadingMode: (params.get('loadingMode') as LoadingMode) || 'paginated',
    };
  });

  const [page, setPage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return Number.parseInt(params.get('page') || '1', 10);
  });

  const pageSize = 9;

  // Sync state to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.sortBy !== 'date-desc') params.set('sortBy', filters.sortBy);
    if (filters.viewMode !== 'grid') params.set('viewMode', filters.viewMode);
    if (filters.loadingMode !== 'paginated') params.set('loadingMode', filters.loadingMode);
    if (filters.categories.length > 0) params.set('categories', filters.categories.join(','));
    if (page > 1) params.set('page', page.toString());

    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
    // Use replaceState to avoid polluting history on every change (e.g. typing)
    // but keep URL sharable
    window.history.replaceState(null, '', newUrl);
  }, [filters, page]);

  // Handle back/forward navigation (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setFilters({
        categories: (params.get('categories')?.split(',').filter(Boolean) as Category[]) || [],
        search: params.get('search') || '',
        sortBy: (params.get('sortBy') as SortOption) || 'date-desc',
        viewMode: (params.get('viewMode') as ViewMode) || 'grid',
        loadingMode: (params.get('loadingMode') as LoadingMode) || 'paginated',
      });
      setPage(Number.parseInt(params.get('page') || '1', 10));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setData(insightsData as Insight[]);
        setLoading(false);
      } catch {
        setError('Failed to load insights. Please try again later.');
        setLoading(false);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const filteredInsights = useMemo(() => {
    let result = [...data];

    if (filters.categories.length > 0) {
      result = result.filter((insight) => filters.categories.includes(insight.category));
    }

    if (filters.search.trim()) {
      const query = filters.search.toLowerCase();
      result = result.filter(
        (insight) =>
          insight.title.toLowerCase().includes(query) ||
          insight.tagline.toLowerCase().includes(query),
      );
    }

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

  const setViewMode = (viewMode: ViewMode) => {
    setFilters((prev) => ({ ...prev, viewMode }));
  };

  const setLoadingMode = (loadingMode: LoadingMode) => {
    setFilters((prev) => ({ ...prev, loadingMode }));
    setPage(1);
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

  const pagination = useMemo(
    () => ({
      page,
      totalPages,
      setPage,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    }),
    [page, totalPages],
  );

  const paginatedInsights = useMemo(() => {
    if (filters.loadingMode === 'infinite') {
      // For infinite scroll, we show all items up to the current page
      return filteredInsights.slice(0, page * pageSize);
    }
    const start = (page - 1) * pageSize;
    return filteredInsights.slice(start, start + pageSize);
  }, [filteredInsights, page, filters.loadingMode]);

  return {
    insights: paginatedInsights,
    totalCount: filteredInsights.length,
    loading,
    error,
    filters,
    pagination,
    toggleCategory,
    setSearch,
    setSortBy,
    setViewMode,
    setLoadingMode,
    clearFilters,
  };
}
