import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useInsights } from './useInsights';

// Mock the data import
vi.mock('../sample_insights.json', () => ({
  default: Array.from({ length: 20 }, (_, i) => ({
    id: `${i + 1}`,
    title: `Insight ${i + 1}`,
    tagline: 'Tagline',
    body: 'Body',
    imageUrl: '',
    category: i < 10 ? 'Nutrition' : 'Mental Health',
    score: 90 - i,
    source: 'Health',
    createdAt: new Date(2026, 3, i + 1).toISOString(),
  })),
}));

describe('useInsights', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
  });

  it('loads and filters insights by search', async () => {
    const { result } = renderHook(() => useInsights());

    await waitFor(() => expect(result.current.loading).toBe(false), { timeout: 2000 });

    expect(result.current.totalCount).toBe(20);
    // Page size is 9, so initially 9 insights
    expect(result.current.insights).toHaveLength(9);

    act(() => {
      result.current.setSearch('Insight 1');
    });
    // Search results are also paginated
    expect(result.current.totalCount).toBe(11); // "Insight 1", "Insight 10", "Insight 11", ..., "Insight 19"
  });

  it('handles pagination correctly', async () => {
    const { result } = renderHook(() => useInsights());
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.pagination.page).toBe(1);
    expect(result.current.pagination.totalPages).toBe(3); // 20 / 9 = 2.22 -> 3 pages

    act(() => {
      result.current.pagination.setPage(2);
    });

    expect(result.current.pagination.page).toBe(2);
    expect(result.current.insights[0].id).toBe('11');
  });

  it('resets page when filters change', async () => {
    const { result } = renderHook(() => useInsights());
    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => {
      result.current.pagination.setPage(2);
    });
    expect(result.current.pagination.page).toBe(2);

    act(() => {
      result.current.setSearch('Insight');
    });
    expect(result.current.pagination.page).toBe(1);
  });

  it('sorts insights correctly', async () => {
    const { result } = renderHook(() => useInsights());
    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => {
      result.current.setSortBy('score-asc');
    });

    // Lowest score should be first (Insight 20 has score 71)
    expect(result.current.insights[0].score).toBe(71);
  });
});
