# 🐾 Pet Name Finder

An interactive web application for browsing and selecting pet names based on gender, categories, and alphabetical filters.

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ 
- **npm** 9+

### Installation

```bash
git clone <repository-url>
cd pet-name-finder
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Testing

```bash
npm test          # Run all tests (unit + Storybook)
npm run test:watch # Watch mode
```

### Storybook

```bash
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006) to browse and interact with components in isolation.

---

## 🏗️ Architecture

### Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** | React framework with App Router |
| **React 19** | UI library with Hooks |
| **TypeScript** | Type safety |
| **Tailwind CSS 4** | Utility-first styling |
| **Framer Motion** | Animations (page transitions, micro-interactions) |
| **react-window** | Virtualized list rendering |
| **Storybook 9** | Component documentation & visual testing |
| **Vitest** | Testing framework |

### Project Structure

```
app/
├── page.tsx                    # Server Component — loads JSON data
├── layout.tsx                  # Root layout — fonts, metadata
├── globals.css                 # Design tokens, global styles
├── types/
│   └── index.ts                # TypeScript interfaces
├── hooks/
│   └── useFilteredNames.ts     # Custom hook — filtering logic
├── components/
│   ├── PetNameFinder.tsx       # Main orchestrator (state management)
│   ├── GenderSelector.tsx      # Male / Female / Both toggle
│   ├── FilterBar.tsx           # Category filter with inline expansion
│   ├── AlphabetBar.tsx         # A–Z letter selector with layoutId animation
│   ├── HeroSection.tsx         # Hero with "I NEED A NAME" text
│   ├── NameList.tsx            # Virtualized scrollable name list (react-window)
│   ├── NameDetail.tsx          # Name detail panel with related names
│   └── ErrorBoundary.tsx       # Error boundary with friendly fallback
└── __tests__/
    └── useFilteredNames.test.ts # Unit tests (10 tests)

stories/
├── GenderSelector.stories.tsx  # 4 stories
├── AlphabetBar.stories.tsx     # 3 stories
└── FilterBar.stories.tsx       # 2 stories (+ auto visual tests)
```

### Architecture Decisions

#### State Management
Used React `useState` hooks within the `PetNameFinder` orchestrator component. The filtering logic is extracted into a custom `useFilteredNames` hook for:
- **Testability** — pure filtering logic is independently testable
- **Reusability** — hook can be reused in different UI layouts
- **Memoization** — `useMemo` prevents recalculation on unrelated re-renders

No external state library (Redux, Zustand) was needed as the state is contained within a single page and has no complex async flows.

#### Data Loading
JSON data files are imported directly as Server Components in `page.tsx`. This means:
- Data is loaded at build time (static generation)
- Zero client-side data fetching overhead
- If these were API endpoints, the architecture supports swapping to `fetch()` with minimal changes

#### Filtering Pipeline
Filters are applied in this order:
1. **Gender** (M / F / both)
2. **Category** (checkbox selections across filter groups)
3. **Letter** (A–Z alphabet bar)
4. **Sort** (alphabetical)

#### Related Names
The API data doesn't include a `related_names` field. Related names are derived by finding other names that share at least one category with the selected name.

#### Performance Optimizations
- **Virtualized list** — `react-window` renders only visible rows in the DOM, enabling smooth scrolling for 679+ names
- **`memo()`** — all child components are wrapped with `React.memo` to prevent unnecessary re-renders
- **`useMemo`** — filtering computations are memoized
- **Viewport-fit layout** — `h-screen` + flexbox ensures no page scroll (iPad Air 13 / MacBook optimized)

### Responsive Layout
- **Desktop** (≥1024px): Side-by-side layout with dog image, name list, and detail panel
- **Tablet** (768px–1023px): Stacked layout with smaller images
- **Mobile** (<768px): Single-column layout, dog images hidden for space

---

## ✨ Features

### Core Requirements
- ✅ Pet gender selection (Male / Female / Both)
- ✅ Category filtering with inline checkbox expansion
- ✅ Alphabetical letter filtering (A–Z + Ñ)
- ✅ Name list with detail view (description, categories, related names)
- ✅ Responsive layout (desktop + tablet)

### Nice to Have (All Completed)
- ✅ **Animations (Framer Motion)** — page transitions, staggered list entry, `layoutId` sliding active letter, `whileHover`/`whileTap` micro-interactions, spring animations
- ✅ **Storybook** — 3 story files with 9 stories, auto-tested via Vitest
- ✅ **Error boundaries** — `ErrorBoundary.tsx` with friendly fallback UI
- ✅ **Virtualized lists** — `react-window` for performant name list rendering
- ✅ **Accessibility** — ARIA roles, labels, keyboard navigation, semantic HTML
- ✅ **Linting / formatting** — ESLint (Next.js + TypeScript + Storybook rules) + Prettier

---

## 🧪 Tests

**19 total tests** (10 unit + 9 Storybook visual tests)

### Unit Tests (`useFilteredNames`)

| Test | Description |
|------|-------------|
| No filters | Returns all names sorted alphabetically |
| Gender: Male | Includes M and M+F names, excludes F-only |
| Gender: Female | Includes F and M+F names, excludes M-only |
| Letter filter | Only returns names starting with selected letter |
| Category filter | Only returns names matching selected categories |
| Combined filters | Gender + Letter + Category applied together |
| Empty result | Returns empty array when no matches |
| Related names | Finds names sharing categories |
| Related limit | Respects the `limit` parameter |
| No categories | Returns empty for names with no categories |

### Storybook Tests
| Component | Stories |
|-----------|---------|
| GenderSelector | Default (interactive), Male, Female, Both |
| AlphabetBar | Default (interactive), NoSelection, LetterM |
| FilterBar | Default (interactive), WithActiveFilters |

---

## 📝 Assumptions

1. **Static data** — JSON files are treated as static data loaded at build time. If these were API endpoints, they would be fetched in Server Components with the same architecture.
2. **Related names** — Derived algorithmically from shared categories since the API doesn't provide this field explicitly.
3. **Ñ letter** — Added to the alphabet bar to match the Figma design, even though `letters.json` only contains A–Z.
4. **Dog images** — `Dog1.png` and `Dog2.png` are used as provided in the design reference.
5. **Viewport-fit** — The app is designed to fit within the viewport height without page scrolling, optimized for iPad Air 13 and MacBook Air screens.
