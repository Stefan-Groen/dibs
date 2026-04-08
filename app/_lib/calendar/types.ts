import type { GroupColor } from '@/app/_lib/groups/types'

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
  date: string
  startTime: string
  endTime: string
  reason: string
  hasConflict: boolean
}

export interface CalendarViewProps {
  currentUser: CalendarUser
  groups: CalendarGroup[]
  bookings: CalendarBooking[]
  currentMonth: string
  onMonthChange?: (month: string) => void
}
