'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type {
  Booking,
  Group,
  GroupColor,
  NewBookingData,
  NewGroupData,
  User,
} from '@/app/_lib/groups/types'
import { recomputeConflicts } from '@/app/_lib/groups/conflicts'
import { SEED_CURRENT_USER, SEED_GROUPS } from '@/app/_lib/groups/seed'

interface CreateBookingResult {
  booking: Booking
  hasConflict: boolean
}

interface GroupsStore {
  currentUser: User
  groups: Group[]
  getGroup: (id: string) => Group | undefined
  createGroup: (data: NewGroupData) => Group
  createBooking: (groupId: string, data: NewBookingData) => CreateBookingResult | null
  updateGroupName: (groupId: string, name: string) => void
  updateGroupEmoji: (groupId: string, emoji: string) => void
  updateGroupColor: (groupId: string, color: GroupColor) => void
  updateGroupImage: (groupId: string, file: File) => void
  removeGroupImage: (groupId: string) => void
  removeMember: (groupId: string, memberId: string) => void
  leaveGroup: (groupId: string) => void
  deleteGroup: (groupId: string) => void
}

const Ctx = createContext<GroupsStore | null>(null)

let idCounter = 1000
const nextId = (prefix: string) => `${prefix}-${++idCounter}`

function applyBookingsUpdate(group: Group, bookings: Booking[]): Group {
  const withConflicts = recomputeConflicts(bookings)
  return {
    ...group,
    bookings: withConflicts,
    hasActiveConflict: withConflicts.some((b) => b.hasConflict),
  }
}

export function GroupsProvider({ children }: { children: React.ReactNode }) {
  const [groups, setGroups] = useState<Group[]>(SEED_GROUPS)
  const currentUser = SEED_CURRENT_USER

  const getGroup = useCallback(
    (id: string) => groups.find((g) => g.id === id),
    [groups],
  )

  const createGroup = useCallback(
    (data: NewGroupData): Group => {
      const newGroup: Group = {
        id: nextId('group'),
        name: data.name.trim(),
        emoji: data.emoji,
        imageUrl: data.imageUrl,
        color: data.color,
        hasActiveConflict: false,
        memberCount: 1,
        members: [
          {
            id: nextId('member'),
            userId: currentUser.id,
            name: currentUser.name,
            email: currentUser.email,
            role: 'admin',
            status: 'accepted',
            avatarUrl: currentUser.avatarUrl,
          },
        ],
        bookings: [],
      }
      setGroups((prev) => [newGroup, ...prev])
      return newGroup
    },
    [currentUser],
  )

  const createBooking = useCallback(
    (groupId: string, data: NewBookingData): CreateBookingResult | null => {
      let result: CreateBookingResult | null = null
      setGroups((prev) => {
        return prev.map((g) => {
          if (g.id !== groupId) return g
          const newBooking: Booking = {
            id: nextId('booking'),
            userId: currentUser.id,
            userName: currentUser.name,
            date: data.date,
            startTime: data.startTime,
            endTime: data.endTime,
            reason: data.reason.trim(),
            hasConflict: false,
          }
          const nextGroup = applyBookingsUpdate(g, [...g.bookings, newBooking])
          const savedBooking = nextGroup.bookings.find((b) => b.id === newBooking.id)!
          result = {
            booking: savedBooking,
            hasConflict: savedBooking.hasConflict,
          }
          return nextGroup
        })
      })
      return result
    },
    [currentUser],
  )

  const mutateGroup = useCallback((groupId: string, fn: (g: Group) => Group) => {
    setGroups((prev) => prev.map((g) => (g.id === groupId ? fn(g) : g)))
  }, [])

  const updateGroupName = useCallback(
    (groupId: string, name: string) => {
      const trimmed = name.trim()
      if (!trimmed) return
      mutateGroup(groupId, (g) => ({ ...g, name: trimmed }))
    },
    [mutateGroup],
  )

  const updateGroupEmoji = useCallback(
    (groupId: string, emoji: string) => {
      mutateGroup(groupId, (g) => ({ ...g, emoji, imageUrl: null }))
    },
    [mutateGroup],
  )

  const updateGroupColor = useCallback(
    (groupId: string, color: GroupColor) => {
      mutateGroup(groupId, (g) => ({ ...g, color }))
    },
    [mutateGroup],
  )

  const updateGroupImage = useCallback(
    (groupId: string, file: File) => {
      const url = URL.createObjectURL(file)
      mutateGroup(groupId, (g) => ({ ...g, imageUrl: url }))
    },
    [mutateGroup],
  )

  const removeGroupImage = useCallback(
    (groupId: string) => {
      mutateGroup(groupId, (g) => ({ ...g, imageUrl: null }))
    },
    [mutateGroup],
  )

  const removeMember = useCallback(
    (groupId: string, memberId: string) => {
      mutateGroup(groupId, (g) => {
        const members = g.members.filter((m) => m.id !== memberId)
        return { ...g, members, memberCount: members.length }
      })
    },
    [mutateGroup],
  )

  const leaveGroup = useCallback(
    (groupId: string) => {
      setGroups((prev) => prev.filter((g) => g.id !== groupId))
    },
    [],
  )

  const deleteGroup = useCallback(
    (groupId: string) => {
      setGroups((prev) => prev.filter((g) => g.id !== groupId))
    },
    [],
  )

  const value = useMemo<GroupsStore>(
    () => ({
      currentUser,
      groups,
      getGroup,
      createGroup,
      createBooking,
      updateGroupName,
      updateGroupEmoji,
      updateGroupColor,
      updateGroupImage,
      removeGroupImage,
      removeMember,
      leaveGroup,
      deleteGroup,
    }),
    [
      currentUser,
      groups,
      getGroup,
      createGroup,
      createBooking,
      updateGroupName,
      updateGroupEmoji,
      updateGroupColor,
      updateGroupImage,
      removeGroupImage,
      removeMember,
      leaveGroup,
      deleteGroup,
    ],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useGroupsStore(): GroupsStore {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useGroupsStore must be used inside <GroupsProvider>')
  return ctx
}
