# Tailwind Colors

Dibs uses Tailwind's built-in palette — no custom colors needed.

- **Primary:** `rose` — main accent, primary buttons, active states, user highlights
- **Secondary:** `amber` — warnings, conflict badges, attention indicators
- **Neutral:** `zinc` — backgrounds, borders, body text

Usage examples:
- Primary button: `bg-rose-500 hover:bg-rose-600 text-white`
- Active tab: `text-rose-500`
- Conflict badge: `bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400`
- Card surface: `bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800`
- Body text: `text-zinc-900 dark:text-zinc-100`
- Muted text: `text-zinc-500 dark:text-zinc-400`

All components support light and dark mode via `dark:` variants.

Tailwind v4: no `tailwind.config.js` needed — these classes work out of the box.
