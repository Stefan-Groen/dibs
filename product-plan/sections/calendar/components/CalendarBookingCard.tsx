import { AlertTriangle, Clock } from 'lucide-react'
import type { CalendarBooking, CalendarUser } from '../types'
import type { GroupColor } from '../../groups/types'

const COLOR_DOT: Record<GroupColor, string> = {
  rose: 'bg-rose-500',
  sky: 'bg-sky-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  violet: 'bg-violet-500',
  indigo: 'bg-indigo-500',
  teal: 'bg-teal-500',
  orange: 'bg-orange-500',
}

interface CalendarBookingCardProps {
  booking: CalendarBooking
  currentUser: CalendarUser
}

export function CalendarBookingCard({ booking, currentUser }: CalendarBookingCardProps) {
  const isCurrentUser = booking.userId === currentUser.id
  const dotColor = COLOR_DOT[booking.groupColor] || COLOR_DOT.rose

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3.5">
      <div className="flex gap-3">
        {/* Group indicator */}
        <div className="flex flex-col items-center gap-1 pt-0.5 shrink-0">
          <span className="text-xl" role="img">{booking.groupEmoji}</span>
          <span className={`w-2 h-2 rounded-full ${dotColor}`} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Group name + conflict badge */}
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 truncate"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              {booking.groupName}
            </span>
            {booking.hasConflict && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400 text-[10px] font-semibold shrink-0">
                <AlertTriangle className="w-2.5 h-2.5" strokeWidth={2} />
                Conflict
              </span>
            )}
          </div>

          {/* Time + person */}
          <div className="flex items-center gap-3 mb-1.5">
            <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              <Clock className="w-3 h-3" strokeWidth={1.5} />
              {booking.startTime} – {booking.endTime}
            </div>
            <span className={`text-xs font-medium ${isCurrentUser ? 'text-rose-600 dark:text-rose-400' : 'text-zinc-500 dark:text-zinc-400'}`}>
              {isCurrentUser ? 'You' : booking.userName}
            </span>
          </div>

          {/* Reason */}
          <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
            {booking.reason}
          </p>
        </div>
      </div>
    </div>
  )
}
