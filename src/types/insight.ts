/**
 * @module types/insight
 * @description Core type definitions for the Insights Dashboard.
 */

/**
 * Valid thematic categories for wellbeing insights.
 */
export type Category =
  | 'Mental Health'
  | 'Physical Wellness'
  | 'Productivity'
  | 'Relationships'
  | 'Nutrition';

/**
 * Represents a curated piece of wellbeing content.
 * All fields are derived from the official CredibleMind insight shape.
 */
export interface Insight {
  /** Unique identifier for the insight */
  id: string;
  /** Primary headline for the insight */
  title: string;
  /** Short punchy tagline or sub-headline */
  tagline: string;
  /** Full content body of the insight (2-4 sentences) */
  body: string;
  /** URL to the representative image thumbnail or banner */
  imageUrl: string;
  /** Thematic category classification */
  category: Category;
  /** Credibility/relevance score from 0 to 100 */
  score: number;
  /** Original authoritative source of the information (e.g. "Mayo Clinic") */
  source: string;
  /** ISO 8601 creation timestamp indicating when it was published */
  createdAt: string;
}

/**
 * Valid sort directions and keys for the dashboard grid.
 */
export type SortOption = 'score-desc' | 'score-asc' | 'date-desc' | 'date-asc';

/**
 * Available data loading strategies for the dashboard.
 */
export type LoadingMode = 'paginated' | 'infinite';

/**
 * Available layout modes for the dashboard view.
 */
export type ViewMode = 'grid' | 'list';

/**
 * Internal state for managing active dashboard filters.
 */
export interface FilterState {
  /** List of selected categories for multi-select filtering */
  categories: Category[];
  /** Current search query string targeting title and tagline */
  search: string;
  /** Currently active sort selection */
  sortBy: SortOption;
  /** Current layout orientation */
  viewMode: ViewMode;
  /** Current data loading strategy */
  loadingMode: LoadingMode;
}
