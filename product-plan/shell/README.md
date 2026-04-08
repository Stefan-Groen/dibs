# Application Shell

Dibs uses a **mobile-first bottom tab navigation** pattern with a floating pill-shaped tab bar (Airbnb-inspired). On larger screens, the bottom tabs become a left sidebar.

## Navigation

Three tabs, with Groups as the center/home tab:

- **Calendar** (left) — `/calendar`
- **Groups** (center, default) — `/groups`
- **Courtroom** (right) — `/courtroom`

## Components

- `AppShell.tsx` — Main layout wrapper. Accepts `children`, `navigationItems`, `user`, `onNavigate`, `onLogout`.
- `MainNav.tsx` — Bottom tab bar (mobile/tablet) or sidebar (desktop).
- `MobileHeader.tsx` — Slim top header with Dibs wordmark and user avatar.
- `UserMenu.tsx` — Avatar + dropdown with logout.
- `index.ts` — Barrel export.

## Responsive Behavior

- **Mobile / Tablet:** Floating rounded bottom tab bar + slim top header
- **Desktop (lg+):** 240px left sidebar, content fills remaining width

## Design Notes

- Active tab uses `rose-500`, inactive uses `zinc-400`
- Tab bar is pill-shaped with blur backdrop
- Logo uses Space Grotesk, body uses Inter
- Full light/dark mode support

## Integration

Wrap your routed content in `AppShell`:

```tsx
<AppShell
  navigationItems={[
    { label: 'Calendar', href: '/calendar', icon: 'calendar', isActive: path === '/calendar' },
    { label: 'Groups',   href: '/groups',   icon: 'users',    isActive: path === '/groups' },
    { label: 'Courtroom',href: '/courtroom',icon: 'scale',    isActive: path === '/courtroom' },
  ]}
  user={{ name: currentUser.name, avatarUrl: currentUser.avatarUrl }}
  onNavigate={(href) => router.push(href)}
  onLogout={handleLogout}
>
  <Routes />
</AppShell>
```
