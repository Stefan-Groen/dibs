/**
 * Dibs — UI Data Shape Overview
 *
 * This file summarizes the entities the UI components expect.
 * For full type definitions, see each section's types.ts file.
 */

// ── Shared ──────────────────────────────────────────────────

export type GroupColor = 'rose' | 'amber' | 'sky' | 'emerald' | 'violet' | 'zinc'

export interface User {
  id: string
  name: string
  avatarUrl?: string | null
}

// ── Groups (see sections/groups/types.ts) ───────────────────

export interface Group {
  id: string
  name: string          // The resource name (e.g., "Volkswagen Golf")
  emoji: string | null
  color: GroupColor
  memberCount: number
  hasConflict: boolean
}

export interface Booking {
  id: string
  groupId: string
  userId: string
  userName: string
  date: string          // YYYY-MM-DD
  startTime: string     // HH:mm
  endTime: string       // HH:mm
  reason: string
}

// ── Calendar (see sections/calendar/types.ts) ───────────────

export interface CalendarBooking extends Booking {
  groupName: string
  groupEmoji: string | null
  groupColor: GroupColor
  hasConflict: boolean
}

// ── The Courtroom (see sections/the-courtroom/types.ts) ─────

export type CaseStatus =
  | 'awaiting_plea'
  | 'in_session'
  | 'deliberating'
  | 'verdict_delivered'
  | 'appeal_in_progress'

export interface Case {
  id: string
  groupId: string
  groupName: string
  caseName: string      // AI-generated short title
  caseSummary: string   // AI-generated 1-2 sentence summary
  caseEmoji: string     // AI-generated fallback emoji
  status: CaseStatus
  createdAt: string
  deadlineAt: string
  // ... see sections/the-courtroom/types.ts for partyA/partyB/ruling/appeal/judge
}

// ── Relationships ───────────────────────────────────────────
//
// User has many Membership
// Group has many Membership, Booking
// Booking belongs to User + Group
// Conflict belongs to Group, involves multiple Bookings
// Case belongs to Conflict, has one Ruling, may have one Appeal
// Each Case has two Parties, each with their own questions/answers
