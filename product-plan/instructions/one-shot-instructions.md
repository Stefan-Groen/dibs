# Dibs — Complete Implementation Instructions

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

## Testing

Each section includes a `tests.md` file with UI behavior test specs. These are **framework-agnostic** — adapt them to your testing setup.

---

# Dibs — Product Overview

## Summary

Dibs is a shared resource booking app that lets groups of people (family, housemates, coworkers) claim time slots on shared resources like cars, meeting rooms, or equipment. When bookings overlap, an AI-powered Judge with a courtroom drama personality hears both sides, asks clarifying questions, and delivers a binding verdict — complete with dramatic flair.

## Planned Sections

1. **Groups** — A list of all your groups with the ability to create new ones. Tapping into a group shows its bookings, lets you create new bookings, and access group settings.
2. **Calendar** — A monthly calendar view across all your groups. Tap on a day to see that day's bookings and any conflicts at a glance.
3. **The Courtroom** — Where conflicts get resolved. Split into active cases and past rulings.

## Product Entities

- **User** — A person who uses Dibs
- **Group** — A shared resource (e.g., "Volkswagen Golf") with members, emoji, and color
- **Membership** — Link between User and Group, tracks admin/member status
- **Booking** — A time slot reservation with reason
- **Conflict** — Auto-created when bookings overlap in the same group
- **Case** — A courtroom proceeding reviewing a conflict
- **Ruling** — The Judge's verdict with winner and reasoning
- **Appeal** — A one-time request for reconsideration by the losing party

## Design System

**Colors:**
- Primary: rose
- Secondary: amber
- Neutral: zinc

**Typography:**
- Heading: Space Grotesk
- Body: Inter
- Mono: JetBrains Mono

## Implementation Sequence

Build Dibs in milestones:

1. **Shell** — Design tokens + mobile-first bottom tab navigation shell
2. **Groups** — Home section: groups list, create group wizard, group detail, bookings, settings
3. **Calendar** — Monthly calendar grid with per-day booking list
4. **The Courtroom** — Case list, staged case detail flow, editorial verdict page, past rulings

Each milestone has a dedicated instruction document in `product-plan/instructions/incremental/`.

---

# Milestone 1: Shell

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None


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

---

# Milestone 2: Groups

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete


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

---

# Milestone 3: Calendar

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell), Milestone 2 (Groups) complete


## Goal

Implement the Calendar section — a unified monthly view of bookings across all the user's groups, with day-level detail and conflict highlighting.

## Overview

Calendar gives users a bird's-eye view of everything they have booked across all their groups. Users browse months, tap a day to see its bookings below the grid, and spot conflicts at a glance via distinct amber dots.

**Key Functionality:**
- Month grid showing all current-month days (Monday-start)
- Dot indicators on days with bookings; amber dots on conflict days
- Tap a day to select and see that day's bookings below
- Navigate between months with arrow buttons
- Booking cards are **display-only** — no creation from Calendar (users go to a group)
- Today is visually highlighted

## Components Provided

Copy from `product-plan/sections/calendar/components/`:

- `CalendarView` — Main orchestrator (month nav + day selection state)
- `CalendarGrid` — Month grid with day cells
- `CalendarBookingCard` — Display-only booking card

## Props Reference

See `types.ts`. Core:

**Data props:** `CalendarBooking[]`, `CalendarGroup[]` (for emoji/color lookup), `CalendarUser`

**Callback props:**

| Callback | Triggered When |
|---|---|
| `onMonthChange(yearMonth)` | User navigates months (optional — fetch next month's bookings) |

## Expected User Flows

### Flow 1: Review a Day's Bookings

1. User opens Calendar → current month renders with today highlighted
2. Days with bookings show a neutral dot; conflict days show an amber dot
3. User taps a day → day is selected (rose fill)
4. **Outcome:** The day's bookings render below the grid with group emoji, time, person, and reason

### Flow 2: Navigate Between Months

1. User taps right/left arrow in the month header
2. **Outcome:** Grid updates to the new month; `onMonthChange` fires so you can fetch that month's bookings

### Flow 3: Spot a Conflict

1. User sees an amber dot on a day
2. Taps that day → bookings list shows conflict badge on overlapping bookings
3. **Outcome:** User can identify which resource has the conflict and go to the Courtroom to resolve

## Empty States

- **Day with no bookings:** "No bookings on this day"
- **Month with no bookings anywhere:** Grid still renders; tapping any day shows the empty state

## Testing

See `product-plan/sections/calendar/tests.md`.

## Files to Reference

- `product-plan/sections/calendar/README.md`
- `product-plan/sections/calendar/tests.md`
- `product-plan/sections/calendar/components/`
- `product-plan/sections/calendar/types.ts`
- `product-plan/sections/calendar/sample-data.json`

## Done When

- [ ] Month grid renders correctly (Monday-start)
- [ ] Today and selected day visually distinct
- [ ] Booking and conflict dots render correctly
- [ ] Day selection reveals bookings below
- [ ] Month navigation fetches/refreshes bookings
- [ ] Booking cards are non-interactive
- [ ] Light/dark mode both work

---

# Milestone 4: The Courtroom

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1 (Shell), 2 (Groups), 3 (Calendar) complete


## Goal

Implement The Courtroom — the AI Judge feature where booking conflicts are resolved through a staged, formal-but-playful flow.

## Overview

The Courtroom is the signature feature of Dibs. When two bookings overlap, a Case is opened and an AI Judge walks both parties through plea → questions → deliberation → verdict (with optional appeal). Each case has its own Judge, its own AI-generated title/summary/emoji, and a 24-hour deadline from conflict detection.

**Key Functionality:**
- Courtroom list showing active cases and recent verdicts (< 7 days)
- "Past Rulings" archive for cases > 7 days old
- Dramatic VS case cards with AI-generated case names, party avatars, and centered purple status line
- Staged case detail flow with wizard-style step indicator
- Per-party Judge questions (each party gets different questions; they see each other's only at verdict)
- Editorial "THE COURT HAS RULED" verdict reveal with crowned winner, pulled-quote decree, and collapsible reasoning
- One-time appeal for the losing party

## AI-Generated Content

When a conflict is detected, three fields should be generated via LLM **before** the Case reaches the UI:

1. `caseName` — Short dramatic title, e.g., "Hockey Practice vs. Late Shift"
2. `caseSummary` — 1-2 sentence summary of the conflict
3. `caseEmoji` — Fallback emoji if the group has no emoji

Per-party questions are also generated by the LLM based on each party's booking reason. Answers are submitted back to the LLM to produce the final `ruling.decree` and `ruling.reasoning`.

## Components Provided

Copy from `product-plan/sections/the-courtroom/components/`:

- `CourtroomList` — Main list view (active + recent verdicts + Past Rulings button)
- `CaseCard` — VS card with AI-generated title, parties, status, deadline
- `CaseDetail` — Staged wizard-style case flow (4 stages)
- `PastRulings` — Archive list

## Props Reference

See `types.ts`. Core:

**Data types:** `Case`, `Party`, `CaseQuestion`, `PartyAnswer`, `Ruling`, `Appeal`, `Judge`

**Callback props:**

| Callback | Triggered When |
|---|---|
| `onSelectCase(id)` | User taps a case card |
| `onPledgeIn(caseId)` | User completes plea-in |
| `onSubmitAnswers(caseId, answers)` | User submits testimony |
| `onFileAppeal(caseId, reason)` | Losing party files appeal |
| `onViewPastRulings()` | User opens archive |

## Expected User Flows

### Flow 1: Full Case Resolution (Happy Path)

1. Conflict detected → Case created with AI-generated name/summary/emoji, status `awaiting_plea`
2. Both parties see the case on the Courtroom list
3. Each party taps the card → Conflict stage shows AI summary + booking blocks
4. Each party taps "I Solemnly Swear" → status moves to `in_session`
5. LLM generates per-party questions
6. Each party answers their own questions on the Questions stage → `onSubmitAnswers` called
7. Once both submit → status becomes `deliberating` (shows pulsing Judge avatar)
8. LLM produces verdict → status becomes `verdict_delivered`
9. **Outcome:** Editorial verdict page with crowned winner, decree, and reasoning

### Flow 2: Deadline Passes

1. Deadline hits with one party unresponsive
2. Judge rules with empty answers for the non-responder
3. **Outcome:** Case moves straight to verdict; losing party is likely the non-responder

### Flow 3: File an Appeal

1. Losing party views Verdict stage → scrolls to appeal form
2. Writes reason → "File Appeal"
3. **Outcome:** `onFileAppeal` called; status becomes `appeal_in_progress`; questions phase reopens

### Flow 4: Browse Past Rulings

1. User taps "Past Rulings" on courtroom list
2. **Outcome:** Archive opens with crowned winners on each case

## Display Status Collapsing

The internal `CaseStatus` has 5 values, but `CaseCard` collapses them into 3 UI statuses:

| Internal status | Card display |
|---|---|
| `awaiting_plea`, `in_session` | "Awaiting plea" |
| `deliberating` | "Deliberating" |
| `verdict_delivered`, `appeal_in_progress` | "Verdict" |

"(action required)" is appended whenever the current user still needs to act.

## Verdict Page Design

The verdict page is intentionally editorial and quiet:

- **No** black header, **no** amber box, **no** card wrapper
- "THE COURT HAS RULED" eyebrow with gavel-and-dividers ornament
- Large crowned winner avatar, 2xl name in Space Grotesk
- "Prevails" label, "over [loser]"
- Pulled-quote decree with large serif opening quote in the margin
- Collapsible "Read the Court's Reasoning" (inline, no box)
- Appeal form at bottom only for the losing party

## Empty States

- **No active cases:** Hide the active cases section or show "No active cases"
- **No recent verdicts:** Hide the section
- **No past rulings:** "No past rulings yet" in the archive

## Testing

See `product-plan/sections/the-courtroom/tests.md`.

## Files to Reference

- `product-plan/sections/the-courtroom/README.md`
- `product-plan/sections/the-courtroom/tests.md`
- `product-plan/sections/the-courtroom/components/`
- `product-plan/sections/the-courtroom/types.ts`
- `product-plan/sections/the-courtroom/sample-data.json`

## Done When

- [ ] Courtroom list renders active cases + recent verdicts
- [ ] Past Rulings archive works
- [ ] Case cards show correct collapsed status and "(action required)" tag
- [ ] Case detail flow advances through all 4 stages with working step indicator
- [ ] Plea-in and testimony submission call correct callbacks
- [ ] LLM integration generates case name/summary/emoji, per-party questions, and final ruling
- [ ] Verdict page matches editorial design (no black header, no card wrapper, pulled quote)
- [ ] Crown appears on winning avatars in past rulings
- [ ] Appeal available only to losing party, once
- [ ] Deadline timer works and triggers auto-deliberation
- [ ] Responsive on mobile

---

