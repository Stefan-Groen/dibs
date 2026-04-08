# Dibs — Product Handoff Package

This is a UI design handoff package for **Dibs**, a shared resource booking app with an AI Judge that resolves booking conflicts through a formal-but-playful courtroom flow.

Everything in here describes the **UI design** and **product requirements**. Backend architecture, database schema, and business logic are left for the implementation agent.

## What's Inside

| Folder / File | Purpose |
|---|---|
| `product-overview.md` | Product summary, sections, design system |
| `prompts/` | Ready-to-paste prompts for coding agents |
| `instructions/` | Step-by-step implementation instructions |
| `design-system/` | Tokens, Tailwind colors, fonts |
| `data-shapes/` | High-level UI data contract overview |
| `shell/` | Application shell components (AppShell, nav) |
| `sections/groups/` | Groups section components + tests |
| `sections/calendar/` | Calendar section components + tests |
| `sections/the-courtroom/` | Courtroom section components + tests |

## How to Use

### Option A: One-shot implementation

Paste `prompts/one-shot-prompt.md` into a fresh coding-agent session. Provide the whole `product-plan/` directory as context. The agent will read the combined `instructions/one-shot-instructions.md` and work through all milestones.

### Option B: Milestone by milestone

For each milestone in order (01 → 04), start a fresh session with `prompts/section-prompt.md`, replacing `[MILESTONE]` with the file name. Review, commit, then move on.

**Milestones:**
1. `01-shell.md` — Design tokens + application shell
2. `02-groups.md` — Groups home, wizard, detail, bookings
3. `03-calendar.md` — Monthly calendar grid + day bookings
4. `04-the-courtroom.md` — AI Judge case flow + past rulings

## Tech Stack Expected

- **React + TypeScript**
- **Tailwind CSS v4** (no `tailwind.config.js` — uses built-in palettes)
- **Google Fonts:** Space Grotesk, Inter, JetBrains Mono
- **Icons:** `lucide-react`
- **Mobile-first, light + dark mode**

## Design System

- Primary: `rose`
- Secondary: `amber`
- Neutral: `zinc`
- Heading: Space Grotesk
- Body: Inter
- Mono: JetBrains Mono

## What the Implementation Agent Decides

- Backend, database, API design
- State management (Redux / Zustand / TanStack Query / etc.)
- Routing library
- Auth provider
- LLM provider for the AI Judge (used for case name/summary/emoji + per-party questions + ruling generation)
- Real-time updates strategy (polling vs. websockets)
- Error/loading/empty state handling beyond what's shown

The components are props-based and portable. Give them data, listen to callbacks, wire to your stack.
