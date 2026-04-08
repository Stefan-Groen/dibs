# Milestone 3: Calendar

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell), Milestone 2 (Groups) complete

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
