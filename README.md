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
- **Testing**: Vitest + React Testing Library (Core logic verification)
- **Safety**: Husky + lint-staged (Automated pre-commit quality gates)
- **AI-Assisted**: Developed with Claude 3.5 Sonnet & Antigravity AI tools.

## 🏗️ Technical Architecture

### 📄 Pagination & Data Orchestration

- **Paginated Grid & List**: Handles the 100-item dataset with a clean pagination system. Users can switch between a compact grid and a detailed vertical list view.
- **Dynamic Layout State**: Layout orientation is synchronized with the centralized `useInsights.ts` hook, ensuring consistency across page transitions.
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
- **Layout Transitions**: Uses Framer Motion's `layout` prop for ultra-smooth transitions when switching between Grid and List views.
- **Micro-Animations**: Hover scales and staggered entrances create a "living" interface feel.

### 🏗️ Quality Assurance

- **Strict Linting**: Biome replaces the traditional ESLint/Prettier combo for sub-millisecond linting scores and unified code style.
- **Git Hooks**: Husky ensures every commit passes both Biome checks and the test suite.
- **TypeDoc**: Technical API documentation is generated directly from TSDoc comments in the source.

## 🧠 Approach & Key Decisions

### ⚡ Unified Data Orchestration

I chose to centralize all filtering, sorting, and pagination logic within a single custom hook (`useInsights.ts`). This ensures that the state remains synchronized—for example, searching or changing a category automatically resets the view to Page 1, preventing "empty page" states.

### 🛡️ Lean State Management Strategy

I intentionally avoided external state management libraries (Redux, Zustand, Jotai) or the Context API for this implementation. My rationale was:

- **Zero Overhead**: For a dataset of this scale (100 items), React's native `useState` and `useMemo` provide optimal performance with zero added bundle weight.
- **Localized State**: The dashboard's state is inherently local to the view. Using global state would introduce unnecessary architectural complexity and make the components harder to test in isolation.
- **Pro-React Approach**: By leveraging the "Composition Pattern" and custom hooks, I avoided "Prop Drilling" without needing the boilerplate of the Context API, keeping the code highly readable and "library-agnostic."

### 🧩 Performance Optimization

Large lists (100+ items) can impact frame rates during transitions. I implemented `useMemo` for all derived data calculations and combined it with Framer Motion's `layout` prop to ensure that card re-ordering and pagination feel fluid and instantaneous.

### ⚖️ Tradeoffs: Biome vs. Tailwind v4

A key technical tradeoff involved Biome's experimental CSS parser. While Biome is lightning-fast, it currently struggles with Tailwind v4's modern `@theme` syntax. I decided to use **Explicit Path Scripting** in `package.json`, allowing Biome to handle JS/TS/JSON with maximum speed while excluding the CSS files that require the specialized Tailwind engine.

## 🤖 AI Tools & Methodology

This project was developed using a sophisticated AI-human pair-programming workflow:

- **Claude & Prompt Engineering**: I used Claude to help structure the initial project prompt and refine the UI/UX requirements.
- **Antigravity AI**: Used for the bulk of the implementation, leveraging its ability to run commands, manage the file system, and validate code in real-time.
- **Scribe Skill**: I utilized a specialized `scribe` skill to document every breakthrough, "win," and "loss" in real-time. This captured institutional knowledge that is often lost in traditional development, such as the specific friction points between Biome and Tailwind v4.

## 🔮 Future Improvements

With more time, I would implement the following:

1. **Infinite Scroll Option**: Provide a toggle for users to switch between paginated and infinite scroll views.
2. **Server-Side Filtering**: Migrate the `useInsights` logic to a backend service (or mock API) to demonstrate handling even larger datasets (10,000+ items).
3. **Advanced A11y Auditing**: While Biome catches common errors, I would add `axe-core` to the Vitest suite for runtime accessibility testing.
4. **Persisted State**: Use `URLSearchParams` to sync the current page, filter, search query, and **view mode** with the browser URL, allowing users to share specific views.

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
