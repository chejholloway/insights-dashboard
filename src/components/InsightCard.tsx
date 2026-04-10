import type { Insight } from "../types/insight";
import { cn, formatDate } from "../lib/utils";

interface InsightCardProps {
  insight: Insight;
  onClick: (insight: Insight) => void;
}

/**
 * Renders a summary card for an insight.
 */
export function InsightCard({ insight, onClick }: InsightCardProps) {
  return (
    <div
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-lg hover:shadow-primary/5 cursor-pointer"
      onClick={() => onClick(insight)}
      data-testid="insight-card"
    >
      <div className="aspect-video w-full overflow-hidden">
        <img
          src={insight.imageUrl}
          alt={insight.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            {insight.category}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatDate(insight.createdAt)}
          </span>
        </div>
        <h3 className="mb-2 text-xl font-bold leading-tight group-hover:text-primary transition-colors">
          {insight.title}
        </h3>
        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
          {insight.tagline}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-border">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Source</span>
            <span className="text-xs font-semibold">{insight.source}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Score</span>
            <span className={cn(
              "text-xs font-bold",
              insight.score >= 80 ? "text-green-600" : "text-amber-600"
            )}>
              {insight.score}/100
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
