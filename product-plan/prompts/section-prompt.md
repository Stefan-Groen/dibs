# Section-by-Section Implementation Prompt

Use this prompt **once per milestone**. Replace `[MILESTONE]` with the milestone file name (e.g., `01-shell.md`).

---

You are helping me implement **Dibs**, a shared resource booking app. We're working section-by-section from a pre-designed handoff package in `product-plan/`.

For this session, we're tackling: **`product-plan/instructions/incremental/[MILESTONE]`**

**Before writing any code, please:**

1. Read `product-plan/product-overview.md` for project context.
2. Read `product-plan/instructions/incremental/[MILESTONE]` for this milestone's goals, flows, and done criteria.
3. Read the relevant section's `README.md`, `types.ts`, and `tests.md`.
4. Skim the components in the section's `components/` folder.
5. Ask me about any ambiguities — routing, data source, error handling, auth, LLM provider (for the Courtroom milestone).
6. Then implement the milestone and write tests from the `tests.md` spec.

**Ground rules:**

- Components are props-based and ready to drop in. Wire callbacks to your routing and data layer.
- Tailwind CSS v4 (no config file). Use built-in `rose`, `amber`, `zinc` classes.
- Support light and dark mode.
- Mobile-first responsive.
- Stop at the milestone's "Done When" checklist. Don't start the next milestone until I say so.

Ready? Start by reading the files listed above and then ask your questions.
