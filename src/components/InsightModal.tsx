import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn, formatDate } from '../lib/utils';
import type { Insight } from '../types/insight';

/**
 * Props for the {@link InsightModal} component.
 */
interface ModalProps {
  /** Whether the modal is currently visible */
  isOpen: boolean;
  /** Callback to close the modal */
  onClose: () => void;
  /** The insight data to display, or null if closing/idle */
  insight: Insight | null;
}

/**
 * Modal component for displaying full insight details.
 * Implements body scroll locking and proper ARIA dialog attributes.
 * Uses Framer Motion for smooth transitions.
 *
 * @param {ModalProps} props - Component props
 * @returns {JSX.Element | null} The rendered modal portal or null
 */
export function InsightModal({ isOpen, onClose, insight }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!insight) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm cursor-pointer"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl max-h-[90vh] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 rounded-full border border-border bg-background/50 p-2 text-muted-foreground backdrop-blur-md transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="overflow-y-auto">
              <div className="aspect-[21/9] w-full overflow-hidden">
                <img src={insight.imageUrl} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="p-6 sm:p-10">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary uppercase tracking-wide">
                    {insight.category}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Published on {formatDate(insight.createdAt)}
                  </span>
                </div>

                <h2
                  id="modal-title"
                  className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl text-foreground"
                >
                  {insight.title}
                </h2>

                <p className="mb-8 text-xl text-secondary leading-relaxed italic border-l-4 border-primary/30 pl-4">
                  {insight.tagline}
                </p>

                <div className="prose prose-neutral dark:prose-invert max-w-none">
                  <p className="text-lg leading-relaxed text-foreground/90 whitespace-pre-wrap">
                    {insight.body}
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-border pt-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      Authoritative Source
                    </span>
                    <p className="mt-1 text-lg font-bold text-foreground">{insight.source}</p>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      Credibility Score
                    </span>
                    <div className="mt-2 flex items-center gap-3">
                      <span
                        className={cn(
                          'text-2xl font-black',
                          insight.score >= 80 ? 'text-emerald-600' : 'text-amber-600',
                        )}
                      >
                        {insight.score}
                        <span className="text-sm text-muted-foreground font-medium">/100</span>
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${insight.score}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className={cn(
                            'h-full rounded-full',
                            insight.score >= 80 ? 'bg-emerald-600' : 'bg-amber-600',
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
