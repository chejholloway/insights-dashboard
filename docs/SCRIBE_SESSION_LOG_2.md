# 📜 Scribe Session Log - Insights Dashboard

## 🚀 Breakthroughs

- **Biome & Tailwind v4 Integration**: Successfully bypassed Biome's experimental CSS parser limitations by using explicit file targeting in the npm scripts. This allowed us to keep Biome's lightning-fast JS/TS linting while letting Tailwind v4 handle the modern CSS features independently.
- **Dynamic Pagination Logic**: Implemented an "O(1) perception" pagination system. By combining `useMemo` for slicing/filtering with staggered Framer Motion animations, the dashboard feels instantaneous even when jumping between pages of the 100-item dataset.

## 🏆 Wins

- **Quality Fortress**: Successfully deployed **Husky** and **lint-staged**. Every commit is now automatically audited for accessibility, code style, and unit test regressions.
- **Accessibility Hardening**: Leveraged Biome's strict `a11y` rule set to catch and fix common pitfalls (like missing button types and non-semantic landmarks) at the source.
- **Documentation Excellence**: Integrated **TypeDoc** to provide a living technical reference for future maintainers.
- **Test Stability**: Achieved 100% pass rate across 17 tests covering complex filtering, sorting, and pagination logic.

## 📉 Losses

- **Experimental Parser Friction**: Spent significant time fighting Biome's parser on `index.css`. The conclusion was that current Biome versions don't yet support Tailwind v4's `@theme` syntax, leading to the decision to exclude `.css` from Biome's scope.
- **Refactoring Duplication**: Encountered a mid-session syntax explosion in `useInsights.ts` due to overlapping `replace_file_content` calls. Resolved by a full-file audit and manual deduplication.

## 🧠 What Worked & What Didn't

- **Worked**: **Explicit Path Scripting**. Instead of relying on Biome's ambiguous directory scanning, listing the specific `src/` subdirectories in `package.json` solved all "file not found" or "parse error" issues on Windows.
- **Worked**: **Compound Filtering in one Hook**. Centralizing pagination, sort, and search in `useInsights.ts` made state synchronization (like resetting to page 1 on search) trivial and bug-free.
- **Did Not Work**: **`.biomeignore` for CSS**. For reasons likely related to the Windows shell or Biome's specific ignore implementation, `.biomeignore` was intermittently ignored. Shifting to explicit CLI paths proved much more robust.

---
