# 🧠 Wellbeing Insights Dashboard

A state-of-the-art wellbeing content platform built with **React 19**, **TypeScript**, **Vite 6**, and **Tailwind CSS v4**. This dashboard delivers a premium browsing experience for curated research and expert advice.

![Dashboard Preview](screenshot.png)

**[🚀 Live Example](http://cmi-dashboard.surge.sh/)**

## 🎯 Project Overview

This application was engineered to fulfill the requirements of the CredibleMind Front-End Engineer take-home exercise. It transforms a dataset of 100 wellbeing insights into a fast, accessible, and delight-driven user interface.

### 🚀 Tech Stack

- **Framework**: React 19 (Functional Components & Hooks)
- **Tooling**: Vite 6 / Biome (Unified linting & formatting)
- **Styling**: Tailwind CSS v4 (Modern CSS variables & @theme)
- **Animations**: Framer Motion (Smooth staggered item transitions)
- **Documentation**: TypeDoc (Auto-generated technical API docs)
- **Testing**: Vitest + React Testing Library + **axe-core** (Automated A11y audits)
- **Safety**: Husky + lint-staged (Automated pre-commit quality gates)
- **Persistence**: `URLSearchParams` (State synchronized with browser history)
- **AI-Assisted**: Developed with Gemini Flash & Antigravity AI tools.

## 🏗️ Technical Architecture

### 📄 Advanced Pagination & Data Loading

- **Hybrid Loading Strategy**: Support for both traditional **Pagination** and modern **Infinite Scroll** via a loading mode toggle.
- **Intersection Observer**: Infinite scroll utilizes the native Intersecton Observer API for high-performance, automatic data loading.
- **URL Synchronization**: All dashboard states (filters, search, sort, view mode, page, loading mode) are persisted in the URL. This enables:
  - Deep-linking to specific search results or filter sets.
  - Full support for browser back/forward navigation.
  - Persistent user experience across page refreshes.

### 🧩 Component Design

- **`InsightCard`**: Memoized component with polished hover effects and entrance animations. Now fully audited for WCAG 2.1 compliance.
- **`FilterSortBar`**: Responsive control center with horizontal scroll support, active filter indicators, and loading mode controls.
- **`PaginationControls`**: Accessible navigation with full keyboard support, conditionally rendered based on loading mode.
- **`InsightModal`**: Accessible details view with focus management and entrance/exit animations.

## 🛠️ Key Implementation Details

### ♿ Accessibility (A11y)

- **Automated Auditing**: Integrated `axe-core` into the Vitest suite to catch runtime accessibility issues that static analysis misses.
- **Biome Guarded**: Automated WCAG 2.1 AA checks integrated into the linting pipeline.
- **Semantic HTML**: Proper use of `<main>`, `<nav>`, `<article>`, and headings.
- **Keyboard Ready**: Fully navigable via keyboard with visible focus rings and logical tab order.

### 🎨 Visual Excellence

- **Custom Scrollbars**: Polished, minimal scrollbar design that matches the dashboard aesthetic.
- **Glassmorphism**: Subtle backdrop blurs and translucent layers for a premium depth effect.
- **Layout Transitions**: Uses Framer Motion's `layout` prop for ultra-smooth transitions when switching between Grid and List views.

### 🏗️ Quality Assurance

- **Zero-Persistence Test Design**: Tests are engineered to reset state (like the URL query string) between runs to ensure total isolation and reliability.
- **Strict Linting**: Biome replaces the traditional ESLint/Prettier combo for sub-millisecond linting scores.
- **Git Hooks**: Husky ensures every commit passes the test suite and a11y audits.

## 🧠 Approach & Key Decisions

### ⚡ State Synchronization & History

I implemented full URL state persistence using `URLSearchParams`. This transforms the dashboard from a static single-page view into a fully navigable application state. By synchronizing the hook's internal state with the browser history, I ensured that users never lose their place, and specific insights can be shared simply by copying the link.

### 🛡️ Lean State Management Strategy

I intentionally avoided external state management libraries (Redux, Zustand) or the Context API. For a dataset of this scale, React's native `useState` combined with a custom hook for URL persistence provides the best balance of performance and developer experience without adding massive bundle weight.

### 🧩 Hybrid Loading Pattern

I decided to offer a toggle between Infinite Scroll and Pagination. While Infinite Scroll is often preferred for mobile/content-browsing, Pagination offers superior control for power users who want to jump to specific datasets. Implementing both demonstrates a user-centric design approach.

## 🤖 AI Tools & Methodology

This project was developed using a sophisticated AI-human pair-programming workflow:

- **Antigravity AI**: Used for the implementation, leveraging its ability to run commands, manage the file system, and validate code in real-time.
- **Scribe Skill**: I utilized a specialized `scribe` skill to document every breakthrough and implementation decision in real-time.

## 🔮 Future Improvements

With more time, I would implement the following:

1. **Server-Side Filtering**: Migrate the `useInsights` logic to a backend service (or mock API) to demonstrate handling even larger datasets (10,000+ items).
2. **Visual Snapshot Testing**: Implement Playwright or Cypress for visual regression testing across different viewport sizes.
3. **Advanced Micro-interactions**: Add drag-and-drop categorization or complex multi-step filter logic.

## 🏃 Quick Start

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Run Development Server**

   ```bash
   npm run dev
   ```

3. **Lint & Format (Biome)**

   ```bash
   npm run lint:fix
   ```

4. **Run Test Suite**

   ```bash
   npm run test
   ```

5. **Generate Documentation**

   ```bash
   npm run docs
   ```

6. **Serve & View Documentation**

   ```bash
   npm run docs:serve
   ```

---
