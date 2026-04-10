import { AlertCircle, Loader2, SearchX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FilterSortBar } from './components/FilterSortBar';
import { InsightCard } from './components/InsightCard';
import { InsightModal } from './components/InsightModal';
import { PaginationControls } from './components/PaginationControls';
import { useInsights } from './hooks/useInsights';
import { cn } from './lib/utils';
import type { Insight } from './types/insight';

/**
 * Main application entry point for the Insights Dashboard.
 */
export default function App() {
  const {
    insights,
    totalCount,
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
  } = useInsights();

  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null);
  const observerTarget = useRef<HTMLDivElement>(null);

  // Infinite Scroll Trigger
  useEffect(() => {
    if (filters.loadingMode !== 'infinite' || !pagination.hasNextPage || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          pagination.setPage((prev) => prev + 1);
        }
      },
      { threshold: 1.0 },
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [filters.loadingMode, pagination, loading]);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-30">
        <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <div className="h-4 w-4 bg-primary-foreground transform rotate-45" />
              </div>
              <h1 className="text-2xl font-black tracking-tighter">
                INSIGHTS<span className="text-primary">.</span>
              </h1>
            </div>
            <div className="hidden sm:block text-sm font-medium text-muted-foreground">
              {loading ? '' : `${totalCount} Insights Available`}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl mb-4">
            Evidence-based <span className="text-primary italic">insights</span> for your life.
          </h2>
          <p className="text-xl text-muted-foreground">
            Curated research and expert advice across mental health, productivity, and physical
            wellness.
          </p>
        </div>

        <FilterSortBar
          filters={filters}
          onToggleCategory={toggleCategory}
          onSearchChange={setSearch}
          onSortChange={setSortBy}
          onClearFilters={clearFilters}
          onViewModeChange={setViewMode}
          onLoadingModeChange={setLoadingMode}
        />

        {/* Content States */}
        {loading && insights.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-lg font-medium text-muted-foreground">
              Analyzing the latest data...
            </p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4 text-center">
            <div className="rounded-full bg-destructive/10 p-4">
              <AlertCircle className="h-10 w-10 text-destructive" />
            </div>
            <h3 className="text-2xl font-bold">Something went wrong</h3>
            <p className="max-w-md text-muted-foreground">{error}</p>
          </div>
        ) : insights.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-6 text-center">
            <div className="rounded-full bg-muted p-8">
              <SearchX className="h-16 w-16 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">No insights found</h3>
              <p className="max-w-md text-muted-foreground mt-2">
                We couldn't find any results matching your current filters. Try adjusting your
                search or category selection.
              </p>
            </div>
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-full bg-primary px-8 py-3 font-bold text-primary-foreground transition-transform hover:scale-105"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <>
            <div
              className={cn(
                'grid gap-8',
                filters.viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1',
              )}
            >
              {insights.map((insight, index) => (
                <InsightCard
                  key={insight.id}
                  insight={insight}
                  index={index}
                  onClick={setSelectedInsight}
                  viewMode={filters.viewMode}
                />
              ))}
            </div>

            {filters.loadingMode === 'paginated' ? (
              <PaginationControls
                currentPage={pagination.page}
                totalPages={pagination.totalPages}
                onPageChange={pagination.setPage}
                hasNextPage={pagination.hasNextPage}
                hasPrevPage={pagination.hasPrevPage}
              />
            ) : (
              <div ref={observerTarget} className="h-20 flex items-center justify-center mt-12">
                {pagination.hasNextPage && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span className="text-sm font-medium">Loading more insights...</span>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20 bg-muted/30">
        <div className="container mx-auto px-4 py-12 text-center text-sm text-muted-foreground">
          <p>© 2026 Insights Dashboard. Evidence-based wellness at your fingertips.</p>
        </div>
      </footer>

      {/* Details Modal */}
      <InsightModal
        isOpen={!!selectedInsight}
        onClose={() => setSelectedInsight(null)}
        insight={selectedInsight}
      />
    </div>
  );
}
