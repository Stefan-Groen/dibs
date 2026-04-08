'use client'

import { useMemo } from 'react'
import { CalendarView } from '@/app/_components/calendar'
import { useGroupsStore } from '@/app/_components/groups'
import type { CalendarBooking, CalendarGroup } from '@/app/_lib/calendar/types'

function currentYearMonth(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export default function CalendarPage() {
  const { groups, currentUser } = useGroupsStore()

  const calendarGroups: CalendarGroup[] = useMemo(
    () =>
      groups.map((g) => ({
        id: g.id,
        name: g.name,
        emoji: g.emoji,
        color: g.color,
      })),
    [groups],
  )

  const bookings: CalendarBooking[] = useMemo(
    () =>
      groups.flatMap((g) =>
        g.bookings.map((b) => ({
          id: b.id,
          groupId: g.id,
          groupName: g.name,
          groupEmoji: g.emoji,
          groupColor: g.color,
          userId: b.userId,
          userName: b.userName,
          date: b.date,
          startTime: b.startTime,
          endTime: b.endTime,
          reason: b.reason,
          hasConflict: b.hasConflict,
        })),
      ),
    [groups],
  )

  return (
    <CalendarView
      currentUser={{ id: currentUser.id, name: currentUser.name, email: currentUser.email }}
      groups={calendarGroups}
      bookings={bookings}
      currentMonth={currentYearMonth()}
    />
  )
}
