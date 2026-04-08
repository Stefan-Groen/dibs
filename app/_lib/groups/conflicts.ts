import type { Booking } from './types'

/** Returns true if two bookings on the same date have overlapping time ranges. */
export function bookingsOverlap(a: Booking, b: Booking): boolean {
  if (a.id === b.id) return false
  if (a.date !== b.date) return false
  // Overlap iff a.start < b.end && b.start < a.end
  return a.startTime < b.endTime && b.startTime < a.endTime
}

/**
 * Recomputes `hasConflict` on every booking in the list and returns a new array.
 * A booking has a conflict if it overlaps any other booking in the same list.
 */
export function recomputeConflicts(bookings: Booking[]): Booking[] {
  return bookings.map((b) => ({
    ...b,
    hasConflict: bookings.some((other) => bookingsOverlap(b, other)),
  }))
}
