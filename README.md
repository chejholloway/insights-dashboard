# Insights Dashboard

A modern, evidence-based wellness dashboard built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## 🚀 Getting Started

1. **Install dependencies:**

   ```cmd
   npm install
   ```

2. **Run the development server:**

   ```cmd
   npm run dev
   ```

3. **Run tests:**

   ```cmd
   npx vitest
   ```

## 🏗️ Architecture

### Data Layer

- **Source:** `sample_insights.json` (100 items).
- **Strategy:** Static JSON import. Given the dataset is small (100 items), static import allows for zero network latency and perfect type safety. The `useInsights` hook simulates an asynchronous fetch to demonstrate loading state handling.

### Component Structure

- **App**: Main layout and state coordination.
- **FilterSortBar**: Centralized search, multi-select category filtering, and sorting controls.
- **InsightCard**: Visual representation of an insight with hover effects and responsive layout.
- **InsightModal**: Accessible detail view using React Portals for background focus management and clean UI.

### State Management

- **Hook-based**: `useInsights` custom hook handles all filtering, searching, and sorting logic, keeping the UI components focused on rendering.
- **Derived State**: Filtered results are computed using `useMemo` for performance.

## 🛠️ Key Decisions & Tradeoffs

- **Tailwind CSS v4**: Used the latest Tailwind version with the `@tailwindcss/vite` plugin for a "zero-config" CSS-in-JS style performance with the simplicity of class names.
- **Multi-select Category Chips**: Chosen over a dropdown for easier visibility of active filters and faster interaction (one-click vs two-click).
- **Modal Detail View**: Keeps the user's place in the scrollable grid, providing a better "browsing" experience compared to a full-page route.
- **Simulated Loading**: Implemented an intentional delay in data "fetching" to show state transitions, which would be essential in a production app with real APIs.

## ✨ Bonus Features Implemented

- [x] **Search**: Full-text search by title and tagline.
- [x] **Responsive Design**: Mobile-first grid (1 → 2 → 3 columns).
- [x] **Visual Polish**: Smooth transitions, backdrop blurs, and premium color palettes.
- [x] **Accessibility**: Semantic HTML, ARIA roles, and body scroll locking when modals are open.

## 🤖 AI Note

This project was built with the assistance of an AI coding agent (Antigravity), following a systematic plan from initial scaffolding to finalized tests and audits.
