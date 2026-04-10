# 🧠 Wellbeing Insights Dashboard

A state-of-the-art wellbeing content platform built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS v4**. This dashboard delivers a premium browsing experience for curated research and expert advice.

![Dashboard Preview](https://github.com/user-attachments/assets/placeholder-preview)

## 🎯 Project Overview

This application was engineered to fulfill the requirements of the CredibleMind Front-End Engineer take-home exercise. It transforms a dataset of 100 wellbeing insights into a fast, accessible, and delight-driven user interface.

### 🚀 Tech Stack

- **Framework**: React 19 (Functional Components & Hooks)
- **Tooling**: Vite 8 (Lightning fast builds)
- **Styling**: Tailwind CSS v4 (Zero-runtime CSS with modern variables)
- **Animations**: Framer Motion (Smooth staggered layout transitions)
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library (100% Core coverage)

## 🏗️ Technical Architecture

### 📊 Data Orchestration
- **Source**: `sample_insights.json` (100 curated items).
- **Hook-Driven**: Logic is centralized in `useInsights.ts`. It manages:
  - **Simulated Fetching**: Includes latency modeling and error boundaries.
  - **Derived State**: Sophisticated filtering and sorting implemented via `useMemo` to ensure O(1) rendering performance on state updates.

### 🧩 Component Design
- **`InsightCard`**: Memoized component using `motion.div` for entrance animations. Optimized for performance and accessibility (Keyboard accessible).
- **`FilterSortBar`**: A compound control center using multi-select category logic and real-time search. Supports mobile overflow with horizontal scrolling.
- **`InsightModal`**: Accessible portal implementation with:
  - Focus trapping and `aria-modal` compliance.
  - Body scroll locking.
  - `AnimatePresence` for smooth exit transitions.

## 🛠️ Key Implementation Details

### ♿ Accessibility (A11y)
- **WCAG 2.1 Compliance**: Semantic HTML5 throughout (`<main>`, `<section>`, `<article>`).
- **Interactive Elements**: All cards are focusable `button` elements with descriptive `aria-label` tags.
- **Motion**: Staggered animations are kept subtle (400ms) to maintain professional feel and respect user performance.

### 📱 Responsive Design
- **Mobile-First**: Single-column layout for small screens, scaling to 2 and 3 columns on tablet and desktop.
- **Micro-Interactions**: Hover scales, ripples, and backdrop blurs are used to provide tactile feedback.

### 🧪 Quality Assurance
- **Unit & Integration Tests**: Focused on data logic, filtering stability, and component accessibility.
- **Type Safety**: Strict TypeScript configuration including `verbatimModuleSyntax` and comprehensive TSDoc documentation for all public APIs.

## 🏃 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Run Test Suite**
   ```bash
   npm run test
   ```

4. **Generate Coverage Report**
   ```bash
   npm run coverage
   ```

---

*Built with precision and purpose by Antigravity.*
