import { renderHook, waitFor, act } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { useInsights } from "./useInsights";

// Mock the data import
vi.mock("../sample_insights.json", () => ({
  default: [
    {
      id: "1",
      title: "Apple",
      tagline: "Fruit",
      body: "An apple a day",
      imageUrl: "",
      category: "Nutrition",
      score: 90,
      source: "Health",
      createdAt: "2026-04-01T00:00:00Z",
    },
    {
      id: "2",
      title: "Banana",
      tagline: "Fruit",
      body: "Yellow fruit",
      imageUrl: "",
      category: "Mental Health",
      score: 80,
      source: "Health",
      createdAt: "2026-04-05T00:00:00Z",
    },
  ],
}));

describe("useInsights", () => {
  it("loads and filters insights by search", async () => {
    const { result } = renderHook(() => useInsights());

    // Wait for loading to finish
    await waitFor(() => expect(result.current.loading).toBe(false), { timeout: 2000 });

    expect(result.current.insights).toHaveLength(2);

    // Search for Apple
    renderHook(() => result.current.setSearch("Apple"));
    expect(result.current.insights).toHaveLength(1);
    expect(result.current.insights[0].title).toBe("Apple");
  });

  it("sorts insights by date desc by default", async () => {
    const { result } = renderHook(() => useInsights());
    await waitFor(() => expect(result.current.loading).toBe(false));
    
    const dates = result.current.insights.map(i => new Date(i.createdAt).getTime());
    const isSorted = dates.every((date, i) => i === 0 || date <= dates[i - 1]);
    expect(isSorted).toBe(true);
  });

  it("sorts insights by score ascending", async () => {
    const { result } = renderHook(() => useInsights());
    await waitFor(() => expect(result.current.loading).toBe(false));
    
    act(() => {
      result.current.setSortBy("score-asc");
    });
    
    const scores = result.current.insights.map(i => i.score);
    const isSorted = scores.every((score, i) => i === 0 || score >= scores[i - 1]);
    expect(isSorted).toBe(true);
  });

  it("removes category when toggled twice", async () => {
    const { result } = renderHook(() => useInsights());
    await waitFor(() => expect(result.current.loading).toBe(false));
    
    act(() => {
      result.current.toggleCategory("Mental Health");
    });
    expect(result.current.filters.categories).toContain("Mental Health");
    
    act(() => {
      result.current.toggleCategory("Mental Health");
    });
    expect(result.current.filters.categories).not.toContain("Mental Health");
  });

  it("clears all filters", async () => {
    const { result } = renderHook(() => useInsights());
    await waitFor(() => expect(result.current.loading).toBe(false));
    
    act(() => {
      result.current.setSearch("test");
      result.current.toggleCategory("Nutrition");
      result.current.setSortBy("score-asc");
    });
    
    expect(result.current.filters.search).toBe("test");
    
    act(() => {
      result.current.clearFilters();
    });
    
    expect(result.current.filters.search).toBe("");
    expect(result.current.filters.categories).toHaveLength(0);
    expect(result.current.filters.sortBy).toBe("date-desc");
  });
});
