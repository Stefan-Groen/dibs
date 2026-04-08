import { useState, useMemo } from 'react'
import { CalendarOff } from 'lucide-react'
import type { CalendarViewProps } from '../types'
import { CalendarGrid } from './CalendarGrid'
import type { DayInfo } from './CalendarGrid'
import { CalendarBookingCard } from './CalendarBookingCard'

function buildDays(year: number, month: number, bookingsByDate: Map<string, boolean>, conflictsByDate: Map<string, boolean>, todayStr: string): DayInfo[] {
  const firstDay = new Date(year, month, 1)
  // Monday = 0, Sunday = 6
  let startDay = firstDay.getDay() - 1
  if (startDay < 0) startDay = 6

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrev = new Date(year, month, 0).getDate()

  const days: DayInfo[] = []

  // Previous month fill
  for (let i = startDay - 1; i >= 0; i--) {
    const d = daysInPrev - i
    const m = month === 0 ? 11 : month - 1
    const y = month === 0 ? year - 1 : year
    const full = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    days.push({ date: d, fullDate: full, isCurrentMonth: false, isToday: false, hasBookings: false, hasConflict: false })
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    const full = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    days.push({
      date: d,
      fullDate: full,
      isCurrentMonth: true,
      isToday: full === todayStr,
      hasBookings: bookingsByDate.has(full),
      hasConflict: conflictsByDate.has(full),
    })
  }

  // Next month fill (complete last row)
  const remaining = 7 - (days.length % 7)
  if (remaining < 7) {
    for (let d = 1; d <= remaining; d++) {
      const m = month === 11 ? 0 : month + 1
      const y = month === 11 ? year + 1 : year
      const full = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
      days.push({ date: d, fullDate: full, isCurrentMonth: false, isToday: false, hasBookings: false, hasConflict: false })
    }
  }

  return days
}

export function CalendarView({
  currentUser,
  bookings,
  currentMonth,
  onMonthChange,
}: CalendarViewProps) {
  const [month, year] = useMemo(() => {
    const [y, m] = currentMonth.split('-').map(Number)
    return [m - 1, y] // month is 0-indexed internally
  }, [currentMonth])

  const [viewMonth, setViewMonth] = useState(month)
  const [viewYear, setViewYear] = useState(year)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const todayStr = useMemo(() => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  }, [])

  // Index bookings by date
  const { bookingsByDate, conflictsByDate } = useMemo(() => {
    const byDate = new Map<string, boolean>()
    const conflicts = new Map<string, boolean>()
    for (const b of bookings) {
      byDate.set(b.date, true)
      if (b.hasConflict) conflicts.set(b.date, true)
    }
    return { bookingsByDate: byDate, conflictsByDate: conflicts }
  }, [bookings])

  const days = useMemo(
    () => buildDays(viewYear, viewMonth, bookingsByDate, conflictsByDate, todayStr),
    [viewYear, viewMonth, bookingsByDate, conflictsByDate, todayStr],
  )

  const selectedBookings = useMemo(() => {
    if (!selectedDate) return []
    return bookings
      .filter((b) => b.date === selectedDate)
      .sort((a, b) => a.startTime.localeCompare(b.startTime))
  }, [bookings, selectedDate])

  const navigateMonth = (delta: number) => {
    let m = viewMonth + delta
    let y = viewYear
    if (m < 0) { m = 11; y-- }
    if (m > 11) { m = 0; y++ }
    setViewMonth(m)
    setViewYear(y)
    setSelectedDate(null)
    onMonthChange?.(`${y}-${String(m + 1).padStart(2, '0')}`)
  }

  // Format selected date for the header
  const selectedLabel = useMemo(() => {
    if (!selectedDate) return null
    const d = new Date(selectedDate + 'T00:00:00')
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  }, [selectedDate])

  return (
    <div className="min-h-full">
      {/* Calendar grid */}
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200/60 dark:border-zinc-800/60">
        <CalendarGrid
          year={viewYear}
          month={viewMonth}
          days={days}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onPrevMonth={() => navigateMonth(-1)}
          onNextMonth={() => navigateMonth(1)}
        />
      </div>

      {/* Day bookings list */}
      <div className="px-4 py-4">
        {selectedDate ? (
          <>
            <h3
              className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 mb-3"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              {selectedLabel}
            </h3>

            {selectedBookings.length > 0 ? (
              <div className="space-y-2.5">
                {selectedBookings.map((booking) => (
                  <CalendarBookingCard
                    key={booking.id}
                    booking={booking}
                    currentUser={currentUser}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-zinc-400 dark:text-zinc-500">
                <CalendarOff className="w-8 h-8 mb-2" strokeWidth={1.5} />
                <p className="text-sm font-medium">No bookings on this day</p>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-zinc-400 dark:text-zinc-500">
            <p className="text-sm font-medium">Tap a day to see bookings</p>
          </div>
        )}
      </div>
    </div>
  )
}
