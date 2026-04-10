# insights-dashboard Take-Home Exercise — Master Prompt

## ⚠️ CRITICAL ENVIRONMENT NOTE

- You are running on **Windows**. Use `cmd` syntax for all shell commands.
- The working directory for the app is `C:\Development\TakeHomes\insights-dashboard`
- Use `cd /d C:\Development\TakeHomes\insights-dashboard` before any npm commands
- Do NOT use bash-style `&&` chaining — use `&` in cmd, or run commands separately
- Do NOT use `tail`, `grep`, or other Unix tools — use PowerShell equivalents if needed
- All file paths use backslashes on Windows: `C:\Development\TakeHomes\insights-dashboard\`

## ✅ WHAT HAS ALREADY BEEN DONE (do not redo these)

### Session 1 completed

1. Read all skill files from `.opencode/skills/`
2. Explored project structure — greenfield, no existing app code
3. Scaffolded Vite + React + TypeScript project at `insights-dashboard/`
4. Installed dependencies:
   - `tailwindcss` + `@tailwindcss/vite` (v4) — **NOT yet wired into vite.config.ts or index.css**
   - `vitest` + `@vitest/coverage-v8`
   - `@testing-library/react` + `@testing-library/user-event` + `@testing-library/jest-dom`
   - `jsdom`
5. Confirmed dev server runs (`npm run dev` works)

### What is NOT done yet (start here)

- Tailwind v4 is installed but NOT configured — need to add `@tailwindcss/vite` plugin to `vite.config.ts` and `@import "tailwindcss"` to `index.css`
- `sample_insights.json` does NOT exist yet — must be generated (100 items matching the Insight type)
- No TypeScript types defined yet
- No components built yet
- No tests written yet
- No shadcn/ui installed yet
- Vitest not configured in `vite.config.ts` yet
- `src/App.tsx` is still the default Vite scaffold — needs to be replaced entirely

### Current package.json state

```json
{
  "dependencies": { "react": "^19.2.4", "react-dom": "^19.2.4" },
  "devDependencies": {
    "@tailwindcss/vite": "^4.2.2",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.2",
    "@testing-library/user-event": "^14.6.1",
    "@vitest/coverage-v8": "^4.1.4",
    "jsdom": "^29.0.2",
    "tailwindcss": "^4.2.2",
    "typescript": "~6.0.2",
    "vitest": "^4.1.4"
  }
}
```

### Architecture decisions already made

- Data loading: **static import** of `sample_insights.json` (no mock API) — Vite handles JSON natively, no network latency, appropriate for 100-item static dataset
- Detail view: **modal** — keeps URL clean, no routing needed, matches content-browsing UX pattern
- State: all filter/sort/search state in `App` via `useInsights` custom hook
- Component tree planned:

  ```
  App
  ├── Header
  ├── SearchBar
  ├── FilterSortBar
  │   ├── CategoryFilter (multi-select chips)
  │   └── SortControl (dropdown)
  ├── InsightGrid
  │   ├── InsightCard (×N)
  │   └── EmptyState / LoadingState / ErrorState
  └── InsightModal (portal)
      └── InsightDetail
  ```

---

Before writing a single line of code, read every skill file listed below
in this exact order. Do not skip any. Do not summarize them. Read them
fully and internalize them as your operating instructions for this entire
session.  THESE ARE IN THE ROOT FOLDER of the project, located at in the .opencode directory

./.opencode/skills/user/problem-solving/SKILL.md
./.opencode/skills/user/sequential-thinking/SKILL.md
./.opencode/skills/user/web-design-guidelines/SKILL.md
./.opencode/skills/user/responsive-design/SKILL.md
./.opencode/skills/user/interaction-design/SKILL.md
./.opencode/skills/user/typescript-best-practices/SKILL.md
./.opencode/skills/user/typescript-pro/SKILL.md
./.opencode/skills/user/vercel-react-best-practices/SKILL.md
./.opencode/skills/user/jsdoc-generator/SKILL.md
./.opencode/skills/user/test-master/SKILL.md
./.opencode/skills/user/coder-personality/SKILL.md
./.opencode/skills/user/humanizer/SKILL.md
./.opencode/skills/user/security-review/SKILL.md
./.opencode/skills/user/accessibility-audit/SKILL.md
./.opencode/skills/user/performance-optimizer/SKILL.md
./.opencode/skills/user/documenting-project/SKILL.md
./.opencode/skills/user/api-design-principles/SKILL.md
./.opencode/skills/user/emojified-commitlint-message/SKILL.md
./.opencode/skills/user/scribe/SKILL.md

---

## COMMIT WORKFLOW — READ THIS BEFORE WRITING ANY CODE

At every logical stopping point — meaning a feature is fully implemented,
a bug is fixed, a test suite passes, or an audit is complete — stop and
do the following before continuing:

1. Summarize what was just completed in plain language.
2. Use the emojified-commitlint-message skill to generate the appropriate
   commit message for the work just completed.
3. Present the commit message clearly and wait.

Do NOT run `git add`, `git commit`, or `git push` under any circumstance.
Do NOT stage files. Do NOT touch the git history in any way. The engineer
will handle all commits and pushes manually. Your job is to produce the
message and stop. Resume only after being told to continue.

---

## THE ASSIGNMENT

Build a React + TypeScript Mini Insights Dashboard using Vite as the
build tool and Tailwind CSS for styling. The data source is
`sample_insights.json` — a dataset of 100 insights. Load it however
makes the most sense architecturally (static import, mock API, etc.)
and be prepared to defend that decision.

### The Insight Data Shape

```typescript
type Category =
  | "Mental Health"
  | "Physical Wellness"
  | "Productivity"
  | "Relationships"
  | "Nutrition";

interface Insight {
  id: string;
  title: string;
  tagline: string;
  body: string;
  imageUrl: string;
  category: Category;
  score: number;        // 0-100 credibility/relevance score
  source: string;       // e.g. "Cleveland Clinic", "Mayo Clinic"
  createdAt: string;    // ISO 8601
}
```

All types must be derived from this shape. No `any`. No `as` casting
unless absolutely unavoidable and commented with a reason.

### Core Requirements (must ship)

- Display insights in a card or list layout showing: image, title,
  tagline, category, score, and source
- Filter by category -- single or multi-select, your call, justify it
- Sort by score or date
- Click to view full insight details (body text, all fields) -- modal,
  detail view, or expanded card. Pick the approach that best serves the
  UX and be ready to explain why
- Handle all three UI states explicitly: loading, empty (no results
  after filtering), and error

### Bonus (attempt in priority order if time allows)

1. Search by title or tagline
2. Responsive design
3. Visual polish -- typography, spacing, color
4. Accessibility -- semantic HTML, ARIA, keyboard navigation
5. shadcn/ui component usage (they use it in production)
6. Any small creative touch that shows product instinct

Design reference: <https://benovocounty.insights-dashboard.com/topics/anxiety>
Use it for inspiration or ignore it entirely -- but have an opinion either
way.

### What They Are Evaluating

- Component design and code organization
- TypeScript usage -- types must be meaningful, not decorative
- UX and product thinking -- edge cases handled, UI feels intentional
- State management -- simple and correct
- README clarity -- explains approach, decisions, and tradeoffs

---

## STEP 1 -- UNDERSTAND THE CODEBASE

Read the full project structure. Identify the framework version, tooling
config, existing patterns, naming conventions, component architecture,
and any test setup already in place. Note what is scaffolded versus what
needs to be built. Flag anything that looks like a deliberate placeholder
for the exercise.

## STEP 2 -- UNDERSTAND THE DATA

Read `sample_insights.json` fully. Note the actual shape of the data
against the type definition above. Flag any inconsistencies, nulls, or
unexpected values before writing any types. The types you define should
reflect reality, not just the spec.

## STEP 3 -- PLAN THE SOLUTION

Using problem-solving and sequential-thinking, reason through the
architecture before touching code. Address the following explicitly:

- How will data be loaded and where will it live?
- What is the component tree? Sketch it out.
- Where does filter and sort state live and why?
- How will the detail view work -- modal, route, or expanded card?
  Justify the choice.
- What is the approach for the loading, empty, and error states?
- Which bonus features are realistic within the time budget and in
  what order will they be tackled?

Evaluate at least two approaches for the major decisions before
committing. Write the full plan as a numbered sequence before
implementation begins.

## STEP 4 -- TYPES AND DATA LAYER

Define all TypeScript types first. No implementation code until the
types are solid. Apply typescript-best-practices and typescript-pro.
Types should make illegal states unrepresentable -- a category filter
should not be able to hold an invalid category string.

Once types are defined, implement the data loading layer. Keep it
simple and correct. Document the tradeoff between static import and
mock API in the README.

Stop at each logical completion point per the COMMIT WORKFLOW above.

## STEP 5 -- CORE FEATURES

Implement core requirements in this order:

1. InsightCard component -- image, title, tagline, category, score, source
2. InsightList with loading, empty, and error states
3. Category filter
4. Sort by score and date
5. Detail view (modal, expanded card, or detail route -- whichever was
   chosen in the plan)

All components must use functional components and hooks only. Apply
vercel-react-best-practices to avoid unnecessary re-renders. Apply
coder-personality so the code reads like a senior engineer wrote it.
Comments must pass the humanizer standard: specific and readable,
never generic LLM filler.

JSDoc every exported component and hook per jsdoc-generator.

Stop at each logical completion point per the COMMIT WORKFLOW above.

## STEP 6 -- BONUS FEATURES

Work through bonus features in the priority order defined in the plan.
Do not sacrifice core quality for bonus scope. If time runs short, stop
and document what is next in the README rather than shipping something
half-built.

Stop at each logical completion point per the COMMIT WORKFLOW above.

## STEP 7 -- DESIGN AND INTERACTION

Apply web-design-guidelines and responsive-design-for-generated-files.
All interactive elements must meet interaction-design standards. The UI
should look considered -- not over-engineered, but clearly intentional.
Reference benovocounty.insights-dashboard.com/topics/anxiety as a calibration
point and note in the README how your design relates to it.

Stop at each logical completion point per the COMMIT WORKFLOW above.

## STEP 8 -- TESTS

Write full test coverage per test-master using Vitest and React Testing
Library. Cover:

- InsightCard renders all required fields correctly
- Filter logic -- correct results, empty state when no matches
- Sort logic -- score ascending/descending, date ascending/descending
- Detail view opens and displays full insight data
- Loading, empty, and error states render correctly
- Search (if implemented) returns correct results and handles edge cases

No component or utility ships without tests.

Stop at each logical completion point per the COMMIT WORKFLOW above.

## STEP 9 -- AUDITS

Run through the following in order:

- accessibility-audit: WCAG 2.1 AA minimum. The detail view, filters,
  and any modals must be fully keyboard navigable. ARIA where needed.
  This is a mental health platform -- accessibility is not optional.
- security-review: check any external image loading, data handling,
  and input sanitization on the search field if implemented.
- performance-optimizer: check for unnecessary re-renders, unoptimized
  image loading, and any expensive filter or sort operations running
  on every render.

Stop at each logical completion point per the COMMIT WORKFLOW above.

## STEP 10 -- README

Apply documenting-project. The README must include:

- Install and run instructions (`npm install && npm run dev` or equivalent)
- Architecture overview -- component tree, state management approach,
  data loading decision
- Key decisions and tradeoffs -- be specific, not vague
- What would be improved or added with more time -- be honest
- A brief note on how AI tools were used in the process

The README is part of the evaluation. Write it like someone who knows
exactly what they built and why.

Stop at each logical completion point per the COMMIT WORKFLOW above.

## STEP 11 -- FINAL REVIEW

Do a complete pass of everything produced. Check for consistency across
naming, types, tests, and docs. The solution should read like it came
from one engineer with a clear point of view. Any known tradeoff or
incomplete item must be documented in the README -- do not leave silent
gaps.

Generate a final commit message per the COMMIT WORKFLOW above and wait
for the engineer to push.

---

## SUBMISSION CHECKLIST

Before calling this done, confirm:

- [ ] All core requirements are implemented and working
- [ ] `npm install && npm run dev` runs cleanly with no errors
- [ ] All three UI states (loading, empty, error) are visible and correct
- [ ] TypeScript has no errors and no suppressed warnings
- [ ] Tests pass
- [ ] README is complete
- [ ] Code has been pushed to GitHub and <marcos@insights-dashboard.com> has access

Deadline: Tuesday, April 14, 2026 at 5:00 PM Pacific.

---

The codebase and `sample_insights.json` are attached. Begin with Step 1.
