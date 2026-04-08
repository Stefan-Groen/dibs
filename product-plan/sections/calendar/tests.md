# Test Specs: Calendar

## User Flow Tests

### Flow 1: Browse Months and View a Day's Bookings

1. User lands on Calendar → current month renders with today highlighted
2. User taps a day that has a dot indicator
3. **Expected:** Day becomes selected (filled rose circle); bookings for that day render below the grid with group emoji, time range, person, and reason

### Flow 2: Navigate Between Months

1. User taps the right arrow → next month renders
2. User taps the left arrow → returns to original month
3. **Expected:** Selected day resets or is cleared when month changes

### Flow 3: Spot a Conflict

1. User views a month with a conflict day
2. **Expected:** That day shows an amber dot (visually distinct from neutral booking dots)
3. Tapping the day → bookings list shows conflict badge on the overlapping bookings

## Empty State Tests

- **Day with no bookings:** Shows "No bookings on this day" message
- **Month with no bookings anywhere:** Grid renders with no dots; tapping days shows empty state

## Component Interaction Tests

### CalendarGrid
- [ ] Monday-start week headers
- [ ] Today cell has rose-50 background
- [ ] Selected cell has rose-500 fill with white text
- [ ] Days outside current month rendered muted
- [ ] Neutral dot for normal bookings, amber dot for conflict days

### CalendarBookingCard
- [ ] Shows group emoji and group name
- [ ] Shows HH:mm–HH:mm time range
- [ ] Shows booker name and reason
- [ ] Shows conflict badge when `hasConflict: true`
- [ ] Is **display-only** — clicking does nothing (no `onClick`)

## Edge Cases

- [ ] Month boundaries render correctly (Feb 29 on leap years, etc.)
- [ ] Long reasons truncate
- [ ] Bookings spanning multiple days render on each day
- [ ] Selecting the same day twice doesn't break state

## Accessibility

- [ ] Day cells are keyboard-navigable
- [ ] Selected day is announced to screen readers
- [ ] Month navigation arrows have aria-labels
