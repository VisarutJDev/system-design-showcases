# SYS_ARCH_PROTOCOL — System Design Encyclopedia

A decentralized repository for high-scale architectural patterns, decrypted from the world's most resilient backends. Master the art of failure-tolerant distribution.

**Live:** `https://vjserver.tail389bb5.ts.net/system-design-showcases/`

---

## What Is This?

An interactive, single-page encyclopedia for engineers who want to understand how large-scale systems are actually built. Rather than abstract theory, each entry presents real architectural decisions — with annotated diagrams, annotated code snippets, and key engineering insights extracted from production-grade designs.

The UI adopts a terminal-hacker aesthetic: dark surfaces, glowing cyan/yellow accents, sharp corners, and a monospace-first typographic hierarchy — designed to feel native to the engineers it serves.

---

## Content

### Showcases

Deep-dives into real-world system designs. Each showcase includes an interactive node diagram, multiple code snippets with diff support, and distilled key insights.

| Title | Category | Highlight |
|---|---|---|
| Scaling a Global Messaging App | Architecture | 450K messages/sec, sub-100ms latency across 8 continents |
| Redis Sliding Window Rate Limiter | Infrastructure | 8.4M req/sec with sub-millisecond overhead using sorted sets |
| Zero Trust Security Architecture | Security | mTLS, SPIFFE/SPIRE, short-lived credentials |
| NoSQL Deep Dive: Cassandra | Database | 500K+ writes/sec — partition key design and compaction strategy |
| Microservices vs Modular Monolith | Architecture | Identifying the right inflection point for growth-stage teams |
| CDN Edge Caching Strategy | Infrastructure | Sub-100ms global delivery, surrogate key invalidation, origin shielding |

### Patterns

Concise pattern references linked back to the showcases that implement them.

| Pattern | Category | Description |
|---|---|---|
| CQRS | Architecture | Separate read/write models scaled independently |
| Event Sourcing | Architecture | Immutable event log as the source of truth |
| Circuit Breaker | Infrastructure | Short-circuit unhealthy downstream calls |
| Saga Pattern | Architecture | Distributed transactions with compensating rollbacks |
| Strangler Fig | Architecture | Incremental monolith migration alongside live traffic |
| Read Replica | Database | Route SELECT queries away from the primary |
| Bulkhead | Infrastructure | Isolate failure domains to prevent cascading outages |
| API Gateway | Architecture | Unified entry point for routing, auth, and rate limiting |

---

## Tech Stack

### Frontend

| Concern | Choice |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite 4 |
| Routing | React Router v7 |
| Styling | Tailwind CSS v3 (custom dark design system) |
| State | Zustand |
| Syntax Highlighting | Shiki |
| Testing | Vitest + React Testing Library |

### Backend *(planned)*

| Concern | Choice |
|---|---|
| Language | Go 1.22+ |
| HTTP | Chi |
| Database | PostgreSQL 16 + Redis |
| Queue | Kafka |
| AI | Anthropic Claude API |
| Observability | OpenTelemetry + Prometheus + slog |
| Auth | JWT (RS256) + OAuth2 |

---

## Project Structure

```
system-design-showcases/
├── frontend/                  # React SPA (active)
│   ├── src/
│   │   ├── components/        # UI primitives, layout, showcase, code blocks
│   │   ├── data/              # Static showcase & pattern data (TypeScript)
│   │   ├── pages/             # Route-level page components
│   │   ├── router/            # React Router config (basename aware)
│   │   ├── stores/            # Zustand UI store
│   │   ├── lib/               # cn() utility, Shiki singleton
│   │   └── styles/            # Tailwind globals
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   ├── Dockerfile             # 2-stage: Node builder → nginx
│   └── package.json
├── backend/                   # Go API server (spec only — not yet implemented)
│   └── CLAUDE.md              # Full backend architecture spec
├── product-owner/             # Product backlog and epics
│   └── CLAUDE.md
├── .claude/
│   └── agents/                # Sub-agent definitions for AI-assisted development
└── CLAUDE.md                  # Repo-level guidance for Claude Code
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Run the dev server

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5174/system-design-showcases/
```

### Build for production

```bash
cd frontend
npm run build
# → dist/ ready for nginx
```

### Run tests

```bash
cd frontend
npx vitest            # watch mode
npx vitest run        # single pass
npx vitest run src/components/showcase  # single directory
```

### Lint

```bash
cd frontend
npm run lint          # zero-warnings policy
```

---

## Deployment

The frontend is deployed as a Docker container served by nginx, reverse-proxied under `/system-design-showcases/`.

```bash
cd frontend
docker build -t system-design-showcases .
docker run -p 8080:80 system-design-showcases
```

The nginx config on the host proxies `/system-design-showcases/` to the container. Two config values must stay in sync if the base path ever changes:

```ts
// vite.config.ts
base: '/system-design-showcases/'

// src/router/index.tsx
createBrowserRouter([...], { basename: '/system-design-showcases' })
```

---

## Design System

The UI uses a fully custom Tailwind theme — no CSS framework components.

**Color palette** (dark, terminal-inspired):

| Token | Value | Role |
|---|---|---|
| `primary` | `#8ff5ff` | Cyan — primary actions, highlights |
| `secondary` | `#f4e700` | Yellow — secondary emphasis |
| `tertiary` | `#ff7075` | Red — alerts, destructive |
| `surface` | `#0e0e0e` | Page background |
| `on-surface` | `#ffffff` | Body text |

**Typography:**
- Headlines: Space Grotesk
- Body: Manrope
- Code: JetBrains Mono / Fira Code

All border radii are `0` — sharp corners are intentional.

---

## Adding Content

All showcase and pattern data lives in static TypeScript files — no database required for content.

**Add a showcase** → `frontend/src/data/showcases.ts`

```ts
{
  id: 'my-showcase',
  title: 'My Showcase Title',
  category: 'architecture',           // 'architecture' | 'infrastructure' | 'security' | 'scalability' | 'database'
  description: 'One-line description shown in card.',
  icon: 'material_icon_name',
  summary: 'Longer summary shown on detail page.',
  featured: true,                     // shows on homepage bento grid
  diagram: { nodes: [...], edges: [...] },
  codeSnippets: [{ label, language, code, diff? }],
  keyInsights: ['Insight one.', 'Insight two.'],
}
```

**Add a pattern** → `frontend/src/data/patterns.ts`

```ts
{
  id: 'my-pattern',
  title: 'Pattern Name',
  category: 'architecture',
  description: 'One-line description.',
  icon: 'material_icon_name',
  diagram: { nodes: [...], edges: [...] },
  relatedShowcaseIds: ['global-messaging-scale'],
}
```

---

## Development Model

This repo uses three Claude Code sub-agents for AI-assisted development:

| Agent | File | Scope |
|---|---|---|
| Frontend Developer | `.claude/agents/frontend-developer-agent.md` | React, TypeScript, Tailwind, testing |
| Backend Developer | `backend/CLAUDE.md` | Go API, PostgreSQL, Redis, Kafka |
| Product Owner | `.claude/agents/product-owner-agent.md` | Backlog, user stories, acceptance criteria |

Each agent file is the operating context when that agent is invoked. The product owner defines epics and acceptance criteria; the frontend/backend agents implement them.
