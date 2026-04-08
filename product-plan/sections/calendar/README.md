# Calendar

## Overview

A unified monthly calendar showing bookings across all of the user's groups. Users browse months, tap a day to see its bookings below, and spot conflicts at a glance via distinct amber indicators.

## User Flows

- View current month as a grid with dot indicators on days that have bookings
- Conflict days show a distinct amber dot
- Tap a day to select it; that day's bookings appear below the grid
- Navigate between months with arrow buttons
- Booking cards are display-only — no creation from Calendar (users go to a group for that)

## Design Decisions

- Monday-start week grid
- Today is highlighted with a rose-50 background
- Selected day fills with rose-500
- Booking cards accent with the group's color
- No tap action on booking cards

## Data Shapes

See `types.ts`. Entities: `CalendarBooking`, `CalendarGroup`, `CalendarUser`.

## Components

- `CalendarView` — Main orchestrator, handles month navigation + selection
- `CalendarGrid` — Month grid with day cells and indicators
- `CalendarBookingCard` — Booking line with group emoji, time, person, reason

## Callback Props

| Callback | Triggered When |
|---|---|
| `onMonthChange` | User navigates to a different month (optional — can be fully client-side) |
