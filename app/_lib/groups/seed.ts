import type { Group, User } from './types'

/**
 * In-memory seed data for milestone 2. Mirrors
 * product-plan/sections/groups/sample-data.json. Replace when Neon is wired up.
 */

export const SEED_CURRENT_USER: User = {
  id: 'user-1',
  name: 'Stefan',
  email: 'stefan@example.com',
  avatarUrl: null,
}

export const SEED_GROUPS: Group[] = [
  {
    id: 'group-1',
    name: 'Volkswagen Golf',
    emoji: '🚗',
    imageUrl: null,
    color: 'rose',
    hasActiveConflict: true,
    memberCount: 3,
    members: [
      { id: 'member-1', userId: 'user-1', name: 'Stefan', email: 'stefan@example.com', role: 'admin', status: 'accepted', avatarUrl: null },
      { id: 'member-2', userId: 'user-2', name: 'Lucas', email: 'lucas@example.com', role: 'member', status: 'accepted', avatarUrl: null },
      { id: 'member-3', userId: 'user-3', name: 'Mom', email: 'mom@example.com', role: 'member', status: 'pending', avatarUrl: null },
    ],
    bookings: [
      {
        id: 'booking-1',
        userId: 'user-1',
        userName: 'Stefan',
        date: '2026-04-07',
        startTime: '20:00',
        endTime: '23:00',
        reason: 'Hockey training in Arnhem, need to drive there and back',
        hasConflict: true,
      },
      {
        id: 'booking-2',
        userId: 'user-2',
        userName: 'Lucas',
        date: '2026-04-07',
        startTime: '18:00',
        endTime: '23:00',
        reason: 'Evening shift at work, no bus available after 22:00',
        hasConflict: true,
      },
      {
        id: 'booking-3',
        userId: 'user-2',
        userName: 'Lucas',
        date: '2026-04-06',
        startTime: '20:00',
        endTime: '22:00',
        reason: 'Picking up groceries for the week',
        hasConflict: false,
      },
      {
        id: 'booking-4',
        userId: 'user-1',
        userName: 'Stefan',
        date: '2026-04-08',
        startTime: '09:00',
        endTime: '12:00',
        reason: 'Drive to the dentist appointment',
        hasConflict: false,
      },
    ],
  },
  {
    id: 'group-2',
    name: 'Parking Spot #12',
    emoji: '🅿️',
    imageUrl: null,
    color: 'sky',
    hasActiveConflict: false,
    memberCount: 2,
    members: [
      { id: 'member-4', userId: 'user-1', name: 'Stefan', email: 'stefan@example.com', role: 'admin', status: 'accepted', avatarUrl: null },
      { id: 'member-5', userId: 'user-4', name: 'Emma', email: 'emma@example.com', role: 'member', status: 'accepted', avatarUrl: null },
    ],
    bookings: [
      {
        id: 'booking-5',
        userId: 'user-4',
        userName: 'Emma',
        date: '2026-04-07',
        startTime: '08:00',
        endTime: '18:00',
        reason: 'Working from the office, need to park all day',
        hasConflict: false,
      },
    ],
  },
  {
    id: 'group-3',
    name: 'Equipment Bag',
    emoji: '🏑',
    imageUrl: null,
    color: 'emerald',
    hasActiveConflict: false,
    memberCount: 5,
    members: [
      { id: 'member-6', userId: 'user-1', name: 'Stefan', email: 'stefan@example.com', role: 'admin', status: 'accepted', avatarUrl: null },
      { id: 'member-7', userId: 'user-5', name: 'Daan', email: 'daan@example.com', role: 'member', status: 'accepted', avatarUrl: null },
      { id: 'member-8', userId: 'user-6', name: 'Jasper', email: 'jasper@example.com', role: 'member', status: 'accepted', avatarUrl: null },
      { id: 'member-9', userId: 'user-7', name: 'Thijs', email: 'thijs@example.com', role: 'member', status: 'accepted', avatarUrl: null },
      { id: 'member-10', userId: 'user-8', name: 'Bram', email: 'bram@example.com', role: 'member', status: 'pending', avatarUrl: null },
    ],
    bookings: [],
  },
]
