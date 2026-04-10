import { renderHook, waitFor } from "@testing-library/react";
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

  it("filters by category", async () => {
    const { result } = renderHook(() => useInsights());
    await waitFor(() => expect(result.current.loading).toBe(false));

    renderHook(() => result.current.toggleCategory("Mental Health"));
    expect(result.current.insights).toHaveLength(1);
    expect(result.current.insights[0].category).toBe("Mental Health");
  });

  it("sorts by score", async () => {
    const { result } = renderHook(() => useInsights());
    await waitFor(() => expect(result.current.loading).toBe(false));

    renderHook(() => result.current.setSortBy("score-asc"));
    expect(result.current.insights[0].score).toBe(80);
    
    renderHook(() => result.current.setSortBy("score-desc"));
    expect(result.current.insights[0].score).toBe(90);
  });
});
