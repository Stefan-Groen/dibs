'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { GroupSettings, useGroupsStore } from '@/app/_components/groups'

export default function GroupSettingsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const {
    getGroup,
    currentUser,
    updateGroupName,
    updateGroupEmoji,
    updateGroupColor,
    updateGroupImage,
    removeGroupImage,
    removeMember,
    leaveGroup,
    deleteGroup,
  } = useGroupsStore()
  const group = getGroup(id)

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
    <GroupSettings
      group={group}
      currentUser={currentUser}
      inviteLink={`https://dibs.app/join/${group.id}`}
      onBack={() => router.push(`/groups/${group.id}`)}
      onUpdateName={(name) => updateGroupName(group.id, name)}
      onUpdateEmoji={(emoji) => updateGroupEmoji(group.id, emoji)}
      onUpdateColor={(color) => updateGroupColor(group.id, color)}
      onUpdateImage={(file) => updateGroupImage(group.id, file)}
      onRemoveImage={() => removeGroupImage(group.id)}
      onRemoveMember={(memberId) => removeMember(group.id, memberId)}
      onLeaveGroup={() => {
        if (confirm('Leave this group?')) {
          leaveGroup(group.id)
          router.push('/groups')
        }
      }}
      onDeleteGroup={() => {
        if (confirm('Delete this group permanently?')) {
          deleteGroup(group.id)
          router.push('/groups')
        }
      }}
    />
  )
}
