# Milestone 1: Shell

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Design system tokens (colors, typography)
- Sample data showing the shape of data components expect
- Test specs focused on user-facing behavior

**Your job:**
- Integrate these components into your application
- Wire up callback props to your routing and business logic
- Replace sample data with real data from your backend
- Implement loading, error, and empty states

The components are props-based — they accept data and fire callbacks. How you architect the backend, data layer, and business logic is up to you.

---

## Goal

Set up the Dibs design tokens and the mobile-first bottom tab navigation shell that wraps all sections.

## What to Implement

### 1. Design Tokens

Configure your styling system:

- `product-plan/design-system/tokens.css` — CSS custom properties
- `product-plan/design-system/tailwind-colors.md` — Tailwind v4 usage guide (rose / amber / zinc)
- `product-plan/design-system/fonts.md` — Google Fonts setup for Space Grotesk, Inter, JetBrains Mono

Add the Google Fonts link tag to `index.html` (see `fonts.md`).

> Tailwind CSS v4: there is no `tailwind.config.js`. The palette names (`rose`, `amber`, `zinc`) work out of the box.

### 2. Application Shell

Copy the shell components from `product-plan/shell/components/` to your project:

- `AppShell.tsx` — Main layout wrapper
- `MainNav.tsx` — Bottom tab bar (mobile) / sidebar (desktop)
- `MobileHeader.tsx` — Slim top header
- `UserMenu.tsx` — User avatar + dropdown
- `index.ts` — Barrel

**Wire Up Navigation:**

Three tabs — Groups is the center/home tab:

| Label | Route | Icon |
|---|---|---|
| Calendar | `/calendar` | `Calendar` |
| Groups (home) | `/groups` | `Users` |
| Courtroom | `/courtroom` | `Scale` |

Pass `navigationItems` with `isActive` derived from your router.

**User Menu:**

Pass `{ name, avatarUrl }` and an `onLogout` callback.

## Files to Reference

- `product-plan/design-system/` — Tokens, colors, fonts
- `product-plan/shell/README.md` — Shell design intent
- `product-plan/shell/components/` — React components

## Done When

- [ ] Google Fonts loaded, tokens file included
- [ ] Shell renders with bottom tab bar on mobile, sidebar on desktop (lg+)
- [ ] Active tab highlighted in rose
- [ ] Navigation wired to your router
- [ ] User menu shows avatar + logout
- [ ] Light and dark mode both work
