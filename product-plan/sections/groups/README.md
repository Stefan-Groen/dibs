# Groups

## Overview

The Groups section is the home of Dibs. Users see all their groups (each representing a shared resource like a car or parking spot), create new ones via a multi-step wizard, and drill in to view bookings, create new bookings, and manage settings.

## User Flows

- **Groups list:** Browse all groups as cards with emoji, name, member count, and conflict badge
- **Create group:** Multi-step wizard — name → emoji/color → invite members
- **Group detail:** Chronological list of upcoming bookings with a "New Booking" CTA
- **Create booking:** Bottom sheet with date, start/end time, and reason
- **Group settings:** Edit name/emoji/color, manage members, leave or delete

## Design Decisions

- Group cards show the chosen color as an accent stripe
- Active conflicts get an amber border + badge on the group card
- Bottom sheets sit above the bottom tab bar on mobile
- Groups use emojis (not icons) for visual identity

## Data Shapes

See `types.ts`. Core entities: `Group`, `Booking`, `GroupMember`, `GroupColor`.

## Components

- `GroupsList` — Main list view with create FAB
- `GroupCard` — Individual group card with conflict state
- `GroupAvatar` — Emoji + color circle
- `GroupDetail` — Group bookings view
- `BookingCard` — Individual booking line
- `CreateGroupWizard` — Multi-step creation flow
- `CreateBookingSheet` — Bottom sheet for new bookings
- `GroupSettings` — Settings view
- `AvatarPicker` — Emoji + color picker

## Callback Props

| Callback | Triggered When |
|---|---|
| `onSelectGroup` | User taps a group card |
| `onCreateGroup` | User completes the wizard |
| `onCreateBooking` | User submits the booking sheet |
| `onUpdateGroup` | User saves settings |
| `onInviteMember` / `onRemoveMember` | Membership changes |
| `onLeaveGroup` / `onDeleteGroup` | Destructive group actions |
