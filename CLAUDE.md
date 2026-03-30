# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

**SYS_ARCH_PROTOCOL** — A system design encyclopedia showcasing architectural patterns and real-world designs. The project has two parts:

- `frontend/` — React + TypeScript + Vite SPA (currently active/built)
- `backend/` — Go 1.22+ API server (spec defined, not yet implemented — see `backend/CLAUDE.md`)

The frontend is served at `/system-design-showcases/` via nginx reverse proxy.

---

## Frontend Commands

All commands run from `frontend/`:

```bash
npm run dev        # dev server on port 5174 (Vite HMR)
npm run build      # tsc type-check + Vite production build → dist/
npm run preview    # serve the production build locally
npm run lint       # ESLint — zero warnings policy (--max-warnings 0)
npx vitest         # run tests
npx vitest run     # run tests once (CI mode)
npx vitest --reporter=verbose <path>  # run a single test file
```

---

## Frontend Architecture

**Data flow:** All content (showcases, patterns) is static TypeScript data in `src/data/` — there is no backend API call yet. `src/data/types.ts` defines the core domain types (`Showcase`, `Pattern`, `Diagram`, `CodeSnippet`).

**Routing:** React Router v7 with `basename: '/system-design-showcases'` (required for sub-path hosting). All pages are lazy-loaded via `React.lazy`. Routes defined in `src/router/index.tsx`.

**Styling:** Tailwind CSS with a custom dark theme. All border-radii are `0` (sharp corners by design). Custom semantic color tokens (e.g. `primary`, `surface-container`, `on-surface`) and font families (`headline`/`body`/`mono`) are defined in `tailwind.config.ts`. Use `cn()` from `src/lib/cn.ts` (clsx + tailwind-merge) for conditional classes.

**State:** Zustand store at `src/stores/ui.store.ts` — only manages sidebar open/close and active category filter. No global async state; data is imported directly from `src/data/`.

**Code highlighting:** Shiki (`src/lib/shiki.ts`) for syntax-highlighted code blocks. Used in `ShowcaseDetail` and `PatternDetail` pages.

**Component structure:**
- `src/components/ui/` — primitive components (Button, Badge, Spinner, etc.)
- `src/components/layout/` — PageShell, TopNav, BottomNav, SideNav, Footer
- `src/components/showcase/` — DiagramViewer, BentoCard, PatternCard, ShowcaseDetail
- `src/components/code/` — CodeBlock, DiffViewer, CopyButton
- `src/components/home/` — HeroSection, TerminalFeed, SystemStatusBar

**Path alias:** `@/` maps to `src/`.

---

## Sub-path Hosting

The app is deployed under `/system-design-showcases/`. Two config values must stay in sync if the base path changes:

- `vite.config.ts` → `base: '/system-design-showcases/'`
- `src/router/index.tsx` → `createBrowserRouter([...], { basename: '/system-design-showcases' })`

The `frontend/Dockerfile` builds a 2-stage image (Node builder → nginx) with SPA fallback routing (`try_files $uri $uri/ /index.html`).

---

## Backend (Planned)

The backend spec lives in `backend/CLAUDE.md`. Stack: Go 1.22 + Chi + PostgreSQL 16 + Redis + Kafka + Anthropic Claude API. The `cmd/server/main.go` entrypoint and the layered architecture (handler → service → repository) are documented there. No backend code exists yet.

---

## Agent System

Three Claude sub-agents are defined in `.claude/agents/`:
- `frontend-developer-agent.md` — frontend work
- `backend-developer-agent.md` — backend work
- `product-owner-agent.md` — backlog and user stories

When invoked as sub-agents, these files replace `CLAUDE.md` as the operating context for that agent.
