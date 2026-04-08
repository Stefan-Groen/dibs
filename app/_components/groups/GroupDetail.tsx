'use client'

import { ArrowLeft, Settings, Plus, CalendarOff } from 'lucide-react'
import type { GroupDetailProps } from '@/app/_lib/groups/types'
import { GroupAvatar } from './GroupAvatar'
import { BookingCard } from './BookingCard'

export function GroupDetail({
  group,
  currentUser,
  onBack,
  onCreateBooking,
  onOpenSettings,
  onSelectBooking,
}: GroupDetailProps) {
  const sortedBookings = [...group.bookings].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.startTime}`)
    const dateB = new Date(`${b.date}T${b.startTime}`)
    return dateA.getTime() - dateB.getTime()
  })

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-200/60 dark:border-zinc-800/60">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors -ml-1"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back
          </button>
          <button
            onClick={onOpenSettings}
            aria-label="Group settings"
            className="p-2 -mr-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <Settings className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Group info */}
      <div className="px-4 pt-4 pb-5">
        <div className="flex items-center gap-3.5">
          <GroupAvatar color={group.color} emoji={group.emoji} imageUrl={group.imageUrl} size="lg" />
          <div>
            <h1
              className="text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              {group.name}
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
              {group.memberCount} {group.memberCount === 1 ? 'member' : 'members'}
            </p>
          </div>
        </div>
      </div>

      {/* Bookings */}
      <div className="px-4 pb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
            Upcoming bookings
          </h2>
        </div>

        {sortedBookings.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-center">
            <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-3">
              <CalendarOff className="w-5 h-5 text-zinc-400 dark:text-zinc-500" strokeWidth={1.5} />
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-1 font-medium">No upcoming bookings</p>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 max-w-[220px] mb-4">
              Be the first to reserve the {group.name}.
            </p>
            <button
              onClick={onCreateBooking}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" strokeWidth={2} />
              New booking
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {sortedBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                isCurrentUser={booking.userId === currentUser.id}
                onSelect={() => onSelectBooking?.(booking.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create booking FAB */}
      {sortedBookings.length > 0 && (
        <div className="fixed bottom-28 right-5 lg:bottom-6 lg:right-8 z-40">
          <button
            onClick={onCreateBooking}
            className="flex items-center gap-2 px-5 py-3 rounded-full bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white text-sm font-semibold shadow-lg shadow-rose-500/25 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" strokeWidth={2} />
            New booking
          </button>
        </div>
      )}
    </div>
  )
}
