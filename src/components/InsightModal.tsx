import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { Insight } from "../types/insight";
import { cn, formatDate } from "../lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  insight: Insight | null;
}

/**
 * Modal component for displaying full insight details.
 */
export function InsightModal({ isOpen, onClose, insight }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !insight) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />
      <div 
        className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full border border-border bg-background p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="overflow-y-auto">
          <div className="aspect-video w-full overflow-hidden">
            <img
              src={insight.imageUrl}
              alt={insight.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-10">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {insight.category}
              </span>
              <span className="text-sm text-muted-foreground">
                Published on {formatDate(insight.createdAt)}
              </span>
            </div>
            
            <h2 id="modal-title" className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              {insight.title}
            </h2>
            
            <p className="mb-8 text-xl text-muted-foreground leading-relaxed italic">
              "{insight.tagline}"
            </p>

            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <p className="text-lg leading-relaxed text-foreground/90 whitespace-pre-wrap">
                {insight.body}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Authoritative Source</span>
                <p className="mt-1 text-lg font-bold text-foreground">{insight.source}</p>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Credibility Score</span>
                <div className="mt-1 flex items-center gap-2">
                  <span className={cn(
                    "text-lg font-bold",
                    insight.score >= 80 ? "text-green-600" : "text-amber-600"
                  )}>
                    {insight.score}/100
                  </span>
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-muted">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        insight.score >= 80 ? "bg-green-600" : "bg-amber-600"
                      )} 
                      style={{ width: `${insight.score}%` }} 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
