'use client'

import { useState } from 'react'
import { X, CalendarDays, Clock, MessageSquare } from 'lucide-react'
import type { CreateBookingProps, NewBookingData } from '@/app/_lib/groups/types'

export function CreateBookingSheet({ isOpen, onClose, onSubmit }: CreateBookingProps) {
  const [formData, setFormData] = useState<NewBookingData>({
    date: '',
    startTime: '',
    endTime: '',
    reason: '',
  })
  const [error, setError] = useState<string | null>(null)

  if (!isOpen) return null

  const hasRequired =
    formData.date && formData.startTime && formData.endTime && formData.reason.trim()

  const handleSubmit = () => {
    if (!hasRequired) {
      setError('Fill in every field to book.')
      return
    }
    if (formData.endTime <= formData.startTime) {
      setError('End time must be after start time.')
      return
    }
    setError(null)
    onSubmit?.({ ...formData, reason: formData.reason.trim() })
  }

  return (
    <>
      <div
        className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed inset-x-0 bottom-0 z-[60] lg:inset-auto lg:bottom-auto lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-md">
        <div className="bg-white dark:bg-zinc-900 rounded-t-3xl lg:rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 max-h-[85vh] overflow-y-auto">
          <div className="flex justify-center pt-3 pb-1 lg:hidden">
            <div className="w-10 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>

          <div className="flex items-center justify-between px-5 py-4">
            <h2
              className="text-lg font-bold text-zinc-900 dark:text-zinc-50"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              New booking
            </h2>
            <button
              onClick={onClose}
              aria-label="Close"
              className="p-1.5 -mr-1.5 rounded-lg text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="px-5 pb-6 space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                <CalendarDays className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  <Clock className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                  Start
                </label>
                <input
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400 transition-all"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  <Clock className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                  End
                </label>
                <input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                <MessageSquare className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                Why do you need it?
              </label>
              <textarea
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="Hockey training, need to drive to Arnhem..."
                rows={3}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400 transition-all resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">{error}</p>
            )}

            <button
              onClick={handleSubmit}
              disabled={!hasRequired}
              className="w-full py-3 rounded-xl bg-rose-500 hover:bg-rose-600 active:bg-rose-700 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 text-white disabled:text-zinc-400 dark:disabled:text-zinc-600 text-sm font-semibold transition-colors shadow-sm disabled:shadow-none"
            >
              Book it
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
