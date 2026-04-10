/**
 * Category of the insight.
 */
export type Category =
  | "Mental Health"
  | "Physical Wellness"
  | "Productivity"
  | "Relationships"
  | "Nutrition";

/**
 * Shape of a single insight object.
 */
export interface Insight {
  /** Unique identifier for the insight */
  id: string;
  /** Primary headline for the insight */
  title: string;
  /** Short punchy tagline or sub-headline */
  tagline: string;
  /** Full content of the insight */
  body: string;
  /** URL to the representative image */
  imageUrl: string;
  /** Thematic category */
  category: Category;
  /** Credibility/relevance score from 0 to 100 */
  score: number;
  /** Original authoritative source of the information */
  source: string;
  /** ISO 8601 creation timestamp */
  createdAt: string;
}

/**
 * Valid sort options for the insights dashboard.
 */
export type SortOption = "score-desc" | "score-asc" | "date-desc" | "date-asc";

/**
 * Interface for filter state.
 */
export interface FilterState {
  categories: Category[];
  search: string;
  sortBy: SortOption;
}
