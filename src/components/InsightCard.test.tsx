import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { InsightCard } from "./InsightCard";
import type { Insight } from "../types/insight";

const mockInsight: Insight = {
  id: "1",
  title: "Test Insight",
  tagline: "Test Tagline",
  body: "Test Body",
  imageUrl: "https://example.com/image.jpg",
  category: "Mental Health",
  score: 95,
  source: "Mayo Clinic",
  createdAt: "2026-04-09T18:40:29Z",
};

describe("InsightCard", () => {
  it("renders insight details correctly", () => {
    render(<InsightCard insight={mockInsight} onClick={() => {}} />);
    
    expect(screen.getByText("Test Insight")).toBeInTheDocument();
    expect(screen.getByText("Test Tagline")).toBeInTheDocument();
    expect(screen.getByText("Mental Health")).toBeInTheDocument();
    expect(screen.getByText("Mayo Clinic")).toBeInTheDocument();
    expect(screen.getByText("95/100")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = vi.fn();
    render(<InsightCard insight={mockInsight} onClick={handleClick} />);
    
    fireEvent.click(screen.getByTestId("insight-card"));
    expect(handleClick).toHaveBeenCalledWith(mockInsight);
  });
});
