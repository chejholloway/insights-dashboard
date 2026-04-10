import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { InsightModal } from "./InsightModal";
import type { Insight } from "../types/insight";

const mockInsight: Insight = {
  id: "1",
  title: "Test Insight",
  tagline: "Test Tagline",
  body: "Test Body",
  imageUrl: "https://example.com/image.jpg",
  category: "Mental Health",
  score: 95,
  source: "Test Source",
  createdAt: "2024-01-01T00:00:00Z",
};

describe("InsightModal", () => {
  it("renders nothing when closed", () => {
    const { container } = render(
      <InsightModal isOpen={false} onClose={vi.fn()} insight={null} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("renders insight details when open", () => {
    render(<InsightModal isOpen={true} onClose={vi.fn()} insight={mockInsight} />);
    
    expect(screen.getByText(mockInsight.title)).toBeDefined();
    expect(screen.getByText(mockInsight.tagline)).toBeDefined();
    expect(screen.getByText(mockInsight.body)).toBeDefined();
    expect(screen.getByText(mockInsight.source)).toBeDefined();
  });

  it("calls onClose when close button is clicked", () => {
    const onClose = vi.fn();
    render(<InsightModal isOpen={true} onClose={onClose} insight={mockInsight} />);
    
    const closeButton = screen.getByLabelText(/close/i);
    fireEvent.click(closeButton);
    
    expect(onClose).toHaveBeenCalled();
  });

  it("locks body scroll when open", () => {
    render(<InsightModal isOpen={true} onClose={vi.fn()} insight={mockInsight} />);
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("unlocks body scroll when closed", () => {
    const { rerender } = render(
      <InsightModal isOpen={true} onClose={vi.fn()} insight={mockInsight} />
    );
    rerender(<InsightModal isOpen={false} onClose={vi.fn()} insight={null} />);
    expect(document.body.style.overflow).toBe("unset");
  });
});
