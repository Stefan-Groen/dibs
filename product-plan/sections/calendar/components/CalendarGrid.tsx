import { ChevronLeft, ChevronRight } from 'lucide-react'

interface DayInfo {
  date: number
  fullDate: string // "YYYY-MM-DD"
  isCurrentMonth: boolean
  isToday: boolean
  hasBookings: boolean
  hasConflict: boolean
}

interface CalendarGridProps {
  year: number
  month: number // 0-indexed
  days: DayInfo[]
  selectedDate: string | null
  onSelectDate: (fullDate: string) => void
  onPrevMonth: () => void
  onNextMonth: () => void
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function CalendarGrid({
  year,
  month,
  days,
  selectedDate,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
}: CalendarGridProps) {
  const monthName = new Date(year, month).toLocaleDateString('en-US', { month: 'long' })

  return (
    <div className="px-4 pt-4 pb-2">
      {/* Month header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onPrevMonth}
          className="p-2 -ml-2 rounded-xl text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
        </button>
        <h2
          className="text-lg font-bold text-zinc-900 dark:text-zinc-50"
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
        >
          {monthName} {year}
        </h2>
        <button
          onClick={onNextMonth}
          className="p-2 -mr-2 rounded-xl text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAYS.map((d) => (
          <div key={d} className="text-center py-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              {d}
            </span>
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7">
        {days.map((day, i) => {
          const isSelected = day.fullDate === selectedDate
          const isActive = day.isCurrentMonth

          return (
            <button
              key={i}
              onClick={() => isActive && onSelectDate(day.fullDate)}
              disabled={!isActive}
              className="relative flex flex-col items-center justify-center py-1.5 group"
            >
              {/* Day number */}
              <div
                className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-rose-500 text-white shadow-sm'
                    : day.isToday
                      ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold'
                      : isActive
                        ? 'text-zinc-800 dark:text-zinc-200 group-hover:bg-zinc-100 dark:group-hover:bg-zinc-800'
                        : 'text-zinc-300 dark:text-zinc-700'
                }`}
              >
                {day.date}
              </div>

              {/* Dot indicators */}
              <div className="flex items-center gap-0.5 h-2 mt-0.5">
                {day.hasConflict && isActive && (
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    isSelected ? 'bg-white/70' : 'bg-amber-500'
                  }`} />
                )}
                {day.hasBookings && !day.hasConflict && isActive && (
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    isSelected ? 'bg-white/70' : 'bg-zinc-300 dark:bg-zinc-600'
                  }`} />
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export type { DayInfo }
