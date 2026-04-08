# Test Specs: Groups

Framework-agnostic UI behavior specs. Adapt to Jest/Vitest/Playwright/RTL.

## User Flow Tests

### Flow 1: Create a New Group

**Success path:**
1. User is on the groups list and taps the floating "+" button
2. Wizard step 1: enter name "Kombi Van" → Next
3. Wizard step 2: pick emoji 🚐 and color `rose` → Next
4. Wizard step 3: add an email invite OR skip → Create
5. **Expected:** `onCreateGroup` called with `{ name, emoji, color, invites }`, new group appears in list

**Failure paths:**
- [ ] Empty name on step 1 → shows validation, stays on step
- [ ] Back button on step 2 returns to step 1 with values preserved
- [ ] Invalid email on step 3 → shows inline error, cannot proceed

### Flow 2: Book a Time Slot

1. User taps a group card → group detail opens
2. User taps "New Booking"
3. Bottom sheet slides up (above tab bar on mobile)
4. User fills date, start, end, reason → Submit
5. **Expected:** `onCreateBooking` called; new booking appears at top of list; if conflict detected, user is informed and a case is created

**Failure paths:**
- [ ] End time earlier than start → validation error
- [ ] Empty reason → validation error

### Flow 3: Manage Members

1. User opens group → settings icon
2. Taps "Invite" → enters email → Send
3. **Expected:** `onInviteMember` called, pending member appears in list
4. Taps X on an existing member → confirm → `onRemoveMember` called

## Empty State Tests

- **No groups yet:** "No groups yet" heading + "Create your first group" CTA. Tapping CTA opens the wizard.
- **No bookings in a group:** "No upcoming bookings" message + "New Booking" CTA.
- **No members yet:** "You're the only member" + "Invite Members" CTA.

## Component Interaction Tests

### GroupCard
- [ ] Renders group emoji, name, member count
- [ ] Shows amber border + conflict badge when `hasConflict: true`
- [ ] `onClick` fires `onSelectGroup(group.id)`

### CreateGroupWizard
- [ ] Step indicator highlights current step
- [ ] Data persists across step navigation
- [ ] Submit disabled until required fields valid

## Edge Cases

- [ ] Very long group names truncate with ellipsis
- [ ] Group with 100+ bookings renders smoothly
- [ ] Transition from empty state to populated list after first create
- [ ] Only admins see delete button in settings

## Accessibility

- [ ] Wizard steps keyboard-navigable
- [ ] Form fields have labels
- [ ] Bottom sheet traps focus; Escape closes
