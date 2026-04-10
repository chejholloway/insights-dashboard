import { ChevronLeft, ChevronRight } from 'lucide-react';
import { memo } from 'react';
import { cn } from '../lib/utils';

/**
 * Props for the {@link PaginationControls} component.
 */
interface PaginationProps {
  /** Current active page (1-indexed) */
  currentPage: number;
  /** Total number of pages available */
  totalPages: number;
  /** Callback to change the current page */
  onPageChange: (page: number) => void;
  /** Whether there is a next page available */
  hasNextPage: boolean;
  /** Whether there is a previous page available */
  hasPrevPage: boolean;
}

/**
 * Navigation controls for paginated lists.
 * Provides "Previous", "Next", and numbered page buttons.
 *
 * @param {PaginationProps} props - Component props
 * @returns {JSX.Element | null} The rendered pagination bar or null if only 1 page
 */
export const PaginationControls = memo(
  ({ currentPage, totalPages, onPageChange, hasNextPage, hasPrevPage }: PaginationProps) => {
    if (totalPages <= 1) return null;

    // Generate page numbers to show (simple version: show all if few, or dynamic range)
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
      <nav
        className="mt-12 flex items-center justify-center gap-2"
        aria-label="Pagination Navigation"
      >
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevPage}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition-all hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
          )}
          aria-label="Previous Page"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex items-center gap-1 mx-2">
          {pages.map((p) => {
            // Responsive: hide most pages on small screens, show dots or just current+neighbors
            // For now, simplicity: show all if totalPages is small, or truncate
            const isCurrent = p === currentPage;
            return (
              <button
                key={p}
                type="button"
                onClick={() => onPageChange(p)}
                className={cn(
                  'h-10 w-10 rounded-full text-sm font-bold transition-all',
                  isCurrent
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-110 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground hover:scale-110 hover:shadow-sm active:scale-95',
                )}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={`Page ${p}`}
              >
                {p}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition-all hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
          )}
          aria-label="Next Page"
        >
          <ChevronRight size={20} />
        </button>
      </nav>
    );
  },
);
