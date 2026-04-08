'use client'

import { use, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  GroupDetail,
  CreateBookingSheet,
  useGroupsStore,
} from '@/app/_components/groups'

export default function GroupDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const { getGroup, currentUser, createBooking } = useGroupsStore()
  const group = getGroup(id)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [banner, setBanner] = useState<string | null>(null)

  if (!group) {
    return (
      <div className="p-6">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          This group doesn&apos;t exist or was deleted.
        </p>
        <button
          onClick={() => router.push('/groups')}
          className="mt-4 text-sm font-semibold text-rose-600 dark:text-rose-400"
        >
          Back to groups
        </button>
      </div>
    )
  }

  return (
    <>
      {banner && (
        <div
          role="status"
          className="fixed top-4 inset-x-4 lg:inset-x-auto lg:right-6 lg:top-6 lg:max-w-sm z-[70] rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-300 text-sm px-4 py-3 shadow-lg"
        >
          {banner}
          <button
            onClick={() => setBanner(null)}
            className="ml-2 font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}
      <GroupDetail
        group={group}
        currentUser={currentUser}
        onBack={() => router.push('/groups')}
        onCreateBooking={() => setSheetOpen(true)}
        onOpenSettings={() => router.push(`/groups/${group.id}/settings`)}
      />
      <CreateBookingSheet
        key={sheetOpen ? 'open' : 'closed'}
        groupId={group.id}
        isOpen={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onSubmit={(data) => {
          const result = createBooking(group.id, data)
          setSheetOpen(false)
          if (result?.hasConflict) {
            setBanner(
              'Conflict detected — a case has been filed in the Courtroom.',
            )
          } else {
            setBanner(null)
          }
        }}
      />
    </>
  )
}
