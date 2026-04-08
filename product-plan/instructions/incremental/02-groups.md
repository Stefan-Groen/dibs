# Milestone 2: Groups

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete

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

Implement the Groups section — the home of Dibs where users manage their shared resources, view bookings, and create new bookings.

## Overview

Groups is the entry point for Dibs. Each group represents one shared resource (a car, parking spot, meeting room). Users can browse their groups, drill into a group to see upcoming bookings, create new bookings, and manage group settings.

**Key Functionality:**
- Browse all groups as cards with emoji, color accent, member count, and conflict indicator
- Create a new group via a 3-step wizard (name → emoji/color → invite members)
- View a group's upcoming bookings in a chronological list
- Create a booking via a bottom sheet (date, start/end time, reason)
- Manage group settings: rename, change emoji/color, invite/remove members, leave/delete
- Automatic conflict detection when a new booking overlaps an existing one

## Components Provided

Copy from `product-plan/sections/groups/components/`:

- `GroupsList` — Home list view with floating create button
- `GroupCard` — Group card with conflict state
- `GroupAvatar` — Emoji + color circle
- `GroupDetail` — Group's bookings view
- `BookingCard` — Individual booking line
- `CreateGroupWizard` — Multi-step wizard
- `CreateBookingSheet` — Booking bottom sheet
- `GroupSettings` — Settings view
- `AvatarPicker` — Emoji + color picker

## Props Reference

See `types.ts` for full interfaces. Core:

**Data props:** `Group[]`, `Booking[]`, `GroupMember[]`

**Callback props:**

| Callback | Triggered When |
|---|---|
| `onSelectGroup(id)` | User taps a group card |
| `onCreateGroup(data)` | Wizard submits |
| `onCreateBooking(data)` | Booking sheet submits |
| `onUpdateGroup(id, data)` | Settings saved |
| `onInviteMember(groupId, email)` | Invite sent |
| `onRemoveMember(groupId, userId)` | Member removed |
| `onLeaveGroup(id)` / `onDeleteGroup(id)` | Destructive actions |

## Expected User Flows

### Flow 1: Create a Group

1. User taps floating "+" on groups list
2. Wizard step 1: enters resource name (e.g., "Kombi Van") → Next
3. Wizard step 2: picks emoji and color → Next
4. Wizard step 3: enters invite emails or skips → Create
5. **Outcome:** New group appears at top of the list

### Flow 2: Create a Booking

1. User taps group card → group detail opens
2. Taps "New Booking" → bottom sheet slides up
3. Fills date, start/end time, reason → Submit
4. **Outcome:** Booking appears in the list. If overlap with another booking, user is informed and a Case is created in the Courtroom.

### Flow 3: Manage Settings

1. User opens group → gear icon → settings view
2. Edits name or emoji/color → Save
3. Invites member by email → Send
4. Removes a member → Confirm
5. **Outcome:** Changes persist; member list updates

## Empty States

- **No groups yet:** Welcoming empty state with "Create your first group" CTA
- **No upcoming bookings in a group:** "No upcoming bookings" + "New Booking" CTA
- **No members invited:** "You're the only member" + "Invite Members" CTA

## Testing

See `product-plan/sections/groups/tests.md`.

## Files to Reference

- `product-plan/sections/groups/README.md`
- `product-plan/sections/groups/tests.md`
- `product-plan/sections/groups/components/`
- `product-plan/sections/groups/types.ts`
- `product-plan/sections/groups/sample-data.json`

## Done When

- [ ] Groups list renders with real data
- [ ] Create group wizard end-to-end works
- [ ] Group detail shows bookings and allows creating new ones
- [ ] Booking conflicts trigger case creation (wires into Courtroom section)
- [ ] Settings allow rename, emoji/color change, member management
- [ ] All empty states handled
- [ ] Responsive on mobile
