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
