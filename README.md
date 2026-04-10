# 🧠 Wellbeing Insights Dashboard

A state-of-the-art wellbeing content platform built with **React 19**, **TypeScript**, **Vite 6**, and **Tailwind CSS v4**. This dashboard delivers a premium browsing experience for curated research and expert advice.

![Dashboard Preview](https://github.com/user-attachments/assets/placeholder-preview)

## 🎯 Project Overview

This application was engineered to fulfill the requirements of the CredibleMind Front-End Engineer take-home exercise. It transforms a dataset of 100 wellbeing insights into a fast, accessible, and delight-driven user interface.

### 🚀 Tech Stack

- **Framework**: React 19 (Functional Components & Hooks)
- **Tooling**: Vite 6 / Biome (Superfast linting & formatting)
- **Styling**: Tailwind CSS v4 (Modern CSS variables)
- **Animations**: Framer Motion (Smooth staggered layout transitions)
- **Documentation**: TypeDoc (Auto-generated technical docs)
- **Testing**: Vitest + React Testing Library (100% Core coverage)
- **Safety**: Husky + lint-staged (Automated pre-commit verification)

## 🏗️ Technical Architecture

### 📄 Pagination & Data Orchestration

- **Paginated Grid**: Handles the 100-item dataset with a clean, numbered pagination system (9 items per page).
- **Derived State**: Sophisticated filtering, sorting, and pagination logic centralized in `useInsights.ts`.
- **Performance**: Uses `useMemo` for all computed lists and automated page resetting on filter changes.

### 🧩 Component Design

- **`InsightCard`**: Memoized component with polished hover effects and entrance animations.
- **`FilterSortBar`**: Responsive control center with horizontal scroll support and active filter indicators.
- **`PaginationControls`**: Accessible navigation with full keyboard support and screen-reader friendliness.
- **`InsightModal`**: Accessible details view with focus management and entrance/exit animations.

## 🛠️ Key Implementation Details

### ♿ Accessibility (A11y)

- **Biome Guarded**: Automated WCAG 2.1 AA checks integrated into the linting pipeline.
- **Semantic HTML**: Proper use of `<main>`, `<nav>`, `<article>`, and headings.
- **Keyboard Ready**: Fully navigable via keyboard with visible focus rings and logical tab order.

### 🎨 Visual Excellence

- **Custom Scrollbars**: Polished, minimal scrollbar design that matches the dashboard aesthetic.
- **Glassmorphism**: Subtle backdrop blurs and translucent layers for a premium depth effect.
- **Micro-Animations**: Hover scales and staggered entrances create a "living" interface feel.

### 🏗️ Quality Assurance

- **Strict Linting**: Biome replaces ESLint/Prettier for sub-millisecond linting scores and unified code style.
- **Git Hooks**: Husky ensures every commit passes both Biome checks and Vite/Vitest tests.
- **TypeDoc**: Technical API documentation is generated directly from TSDoc comments in the source.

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

