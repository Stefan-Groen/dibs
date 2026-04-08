// ── Data types ──────────────────────────────────────────────

import type { GroupColor } from '../groups/types'

export interface CalendarUser {
  id: string
  name: string
  email: string
}

export interface CalendarGroup {
  id: string
  name: string
  emoji: string
  color: GroupColor
}

export interface CalendarBooking {
  id: string
  groupId: string
  groupName: string
  groupEmoji: string
  groupColor: GroupColor
  userId: string
  userName: string
  date: string        // ISO date, e.g. "2026-04-07"
  startTime: string   // "HH:mm"
  endTime: string     // "HH:mm"
  reason: string
  hasConflict: boolean
}

// ── Props interfaces ────────────────────────────────────────

export interface CalendarViewProps {
  currentUser: CalendarUser
  groups: CalendarGroup[]
  bookings: CalendarBooking[]
  /** Initially selected month in "YYYY-MM" format */
  currentMonth: string
  /** Called when the user navigates to a different month */
  onMonthChange?: (month: string) => void
}
