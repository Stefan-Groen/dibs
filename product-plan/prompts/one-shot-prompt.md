# One-Shot Implementation Prompt

Copy everything below and paste it into your coding agent (Claude Code, Cursor, etc.) at the start of a fresh session. Provide the entire `product-plan/` directory as context.

---

You are helping me implement **Dibs**, a shared resource booking app with an AI Judge that resolves conflicts.

I'm providing a complete UI design handoff package in `product-plan/`. It contains:

- `product-overview.md` — Product summary, sections, and design system
- `instructions/one-shot-instructions.md` — All implementation milestones combined
- `design-system/` — Design tokens (rose / amber / zinc, Space Grotesk / Inter / JetBrains Mono)
- `shell/` — Application shell (mobile-first bottom tab bar, sidebar on desktop)
- `sections/groups/`, `sections/calendar/`, `sections/the-courtroom/` — Pre-built React components, TypeScript types, sample data, READMEs, and test specs

**Before writing any code, please:**

1. Read `product-overview.md` and `instructions/one-shot-instructions.md` in full.
2. Skim each section's `README.md` and `types.ts`.
3. Ask me about my tech stack, routing, data layer, auth, and LLM provider for the AI Judge.
4. Confirm the order in which you'll tackle the milestones (Shell → Groups → Calendar → Courtroom).
5. Then start implementing, one milestone at a time.

**Ground rules:**

- The components are props-based and portable. Drop them in; wire them up.
- Use Tailwind CSS v4 (no `tailwind.config.js` file). Use built-in `rose`, `amber`, `zinc` palettes.
- Support light AND dark mode throughout (`dark:` variants are already in the components).
- Mobile-first responsive design.
- The AI Judge (Courtroom section) generates case names, summaries, per-party questions, and rulings via an LLM. Confirm which provider I want to use before implementing.
- Write tests following each section's `tests.md`.
- Make small, reviewable commits.

Let's begin. What do you need to know about my setup?
