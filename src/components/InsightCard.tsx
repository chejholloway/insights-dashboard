import { motion } from 'framer-motion';
import { memo } from 'react';
import { cn, formatDate } from '../lib/utils';
import type { Insight, ViewMode } from '../types/insight';

/**
 * Props for the {@link InsightCard} component.
 */
interface InsightCardProps {
  /** The insight data to display */
  insight: Insight;
  /** Callback triggered when the card is clicked */
  onClick: (insight: Insight) => void;
  /** Index in the list for staggered animations */
  index?: number;
  /** Current view mode (grid or list) */
  viewMode?: ViewMode;
}

/**
 * Renders a summary card for an insight.
 * Highlights the category, title, score, and source.
 * Uses Framer Motion for entrance animations.
 *
 * @param {InsightCardProps} props - Component props
 * @returns {JSX.Element} The rendered card component
 */
export const InsightCard = memo(
  ({ insight, onClick, index = 0, viewMode = 'grid' }: InsightCardProps) => {
    const isList = viewMode === 'list';

    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.4,
          delay: index * 0.05,
          ease: [0.23, 1, 0.32, 1],
        }}
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.98 }}
      >
        <button
          type="button"
          className={cn(
            'group relative flex w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-left transition-all hover:shadow-lg hover:shadow-primary/5 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
            isList ? 'sm:flex-row h-auto' : 'h-full flex-col',
          )}
          onClick={() => onClick(insight)}
          aria-label={`View details for ${insight.title}`}
          data-testid="insight-card"
        >
          <div
            className={cn(
              'overflow-hidden',
              isList
                ? 'aspect-[16/10] sm:aspect-square sm:w-48 sm:shrink-0'
                : 'aspect-[16/10] w-full',
            )}
          >
            <img
              src={insight.imageUrl}
              alt=""
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary uppercase tracking-wider">
                {insight.category}
              </span>
              <time dateTime={insight.createdAt} className="text-xs text-muted-foreground">
                {formatDate(insight.createdAt)}
              </time>
            </div>
            <h3
              className={cn(
                'mb-2 font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2',
                isList ? 'text-2xl' : 'text-xl',
              )}
            >
              {insight.title}
            </h3>
            <p className="mb-4 line-clamp-2 text-sm text-secondary leading-relaxed">
              {insight.tagline}
            </p>
            <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/50">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Source
                </span>
                <span className="text-xs font-bold text-foreground">{insight.source}</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Score
                </span>
                <span
                  className={cn(
                    'text-xs font-black',
                    insight.score >= 80 ? 'text-emerald-600' : 'text-amber-600',
                  )}
                >
                  {insight.score}/100
                </span>
              </div>
            </div>
          </div>
        </button>
      </motion.div>
    );
  },
);
