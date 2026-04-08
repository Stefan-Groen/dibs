'use client'

import { AlertTriangle, Clock } from 'lucide-react'
import type { Booking } from '@/app/_lib/groups/types'

interface BookingCardProps {
  booking: Booking
  isCurrentUser: boolean
  onSelect?: () => void
}

export function BookingCard({ booking, isCurrentUser, onSelect }: BookingCardProps) {
  const dateObj = new Date(booking.date + 'T00:00:00')
  const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' })
  const dayNum = dateObj.getDate()
  const month = dateObj.toLocaleDateString('en-US', { month: 'short' })

  return (
    <button
      onClick={onSelect}
      className="w-full text-left bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3.5 active:scale-[0.99] transition-all duration-150 hover:border-zinc-300 dark:hover:border-zinc-700"
    >
      <div className="flex gap-3.5">
        {/* Date block */}
        <div className="flex flex-col items-center justify-center w-12 shrink-0">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">{dayName}</span>
          <span
            className="text-xl font-bold text-zinc-900 dark:text-zinc-50 leading-tight"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            {dayNum}
          </span>
          <span className="text-[10px] text-zinc-400 dark:text-zinc-500">{month}</span>
        </div>

        {/* Divider */}
        <div className="w-px bg-zinc-100 dark:bg-zinc-800 self-stretch" />

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-sm font-medium ${isCurrentUser ? 'text-rose-600 dark:text-rose-400' : 'text-zinc-700 dark:text-zinc-300'}`}>
              {isCurrentUser ? 'You' : booking.userName}
            </span>
            {booking.hasConflict && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400 text-[10px] font-semibold">
                <AlertTriangle className="w-2.5 h-2.5" strokeWidth={2} />
                Conflict
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mb-1.5">
            <Clock className="w-3 h-3" strokeWidth={1.5} />
            {booking.startTime} – {booking.endTime}
          </div>

          <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
            {booking.reason}
          </p>
        </div>
      </div>
    </button>
  )
}
