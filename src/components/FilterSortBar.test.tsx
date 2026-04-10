import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { FilterState } from '../types/insight';
import { FilterSortBar } from './FilterSortBar';

const mockFilters: FilterState = {
  categories: ['Mental Health'],
  search: '',
  sortBy: 'score-desc',
  viewMode: 'grid',
  loadingMode: 'paginated',
};

describe('FilterSortBar', () => {
  const mockHandlers = {
    onToggleCategory: vi.fn(),
    onSearchChange: vi.fn(),
    onSortChange: vi.fn(),
    onClearFilters: vi.fn(),
    onViewModeChange: vi.fn(),
    onLoadingModeChange: vi.fn(),
  };

  it('renders search input with current value', () => {
    const filtersWithSearch = { ...mockFilters, search: 'stress' };
    render(<FilterSortBar filters={filtersWithSearch} {...mockHandlers} />);

    const searchInput = screen.getByPlaceholderText(/search/i);
    expect(searchInput).toHaveValue('stress');
  });

  it('calls onSearchChange when typing', () => {
    render(<FilterSortBar filters={mockFilters} {...mockHandlers} />);

    const searchInput = screen.getByPlaceholderText(/search/i);
    fireEvent.change(searchInput, { target: { value: 'anxiety' } });

    expect(mockHandlers.onSearchChange).toHaveBeenCalledWith('anxiety');
  });

  it('highlights active categories', () => {
    render(<FilterSortBar filters={mockFilters} {...mockHandlers} />);

    const mentalHealthButton = screen.getByRole('button', { name: /mental health/i });
    expect(mentalHealthButton).toHaveClass('bg-primary');
  });

  it('calls onToggleCategory when clicking a category', () => {
    render(<FilterSortBar filters={mockFilters} {...mockHandlers} />);

    const nutritionButton = screen.getByRole('button', { name: /nutrition/i });
    fireEvent.click(nutritionButton);

    expect(mockHandlers.onToggleCategory).toHaveBeenCalledWith('Nutrition');
  });

  it('calls onSortChange when changing sort', () => {
    render(<FilterSortBar filters={mockFilters} {...mockHandlers} />);

    const sortSelect = screen.getByRole('combobox');
    fireEvent.change(sortSelect, { target: { value: 'date-desc' } });

    expect(mockHandlers.onSortChange).toHaveBeenCalledWith('date-desc');
  });

  it('calls onClearFilters when clicking clear', () => {
    render(<FilterSortBar filters={mockFilters} {...mockHandlers} />);

    const clearButton = screen.getByText(/clear all filters/i);
    fireEvent.click(clearButton);

    expect(mockHandlers.onClearFilters).toHaveBeenCalled();
  });
});
