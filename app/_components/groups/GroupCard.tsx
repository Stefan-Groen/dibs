'use client'

import { AlertTriangle, ChevronRight, Users } from 'lucide-react'
import type { Group } from '@/app/_lib/groups/types'
import { GroupAvatar } from './GroupAvatar'

interface GroupCardProps {
  group: Group
  onSelect?: () => void
}

export function GroupCard({ group, onSelect }: GroupCardProps) {
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left bg-white dark:bg-zinc-900 border ${
        group.hasActiveConflict
          ? 'border-amber-300 dark:border-amber-500/40'
          : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
      } rounded-2xl p-4 active:scale-[0.98] transition-all duration-150 hover:shadow-sm group`}
    >
      <div className="flex items-center gap-3.5">
        <GroupAvatar color={group.color} emoji={group.emoji} imageUrl={group.imageUrl} />

        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <h3
            className="font-semibold text-zinc-900 dark:text-zinc-50 truncate"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            {group.name}
          </h3>
          {group.hasActiveConflict && (
            <span className="inline-flex items-center gap-1 w-fit mt-1 px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400 text-[11px] font-semibold">
              <AlertTriangle className="w-3 h-3" strokeWidth={2} />
              Conflict
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="flex items-center gap-1 text-xs text-zinc-400 dark:text-zinc-500">
            <Users className="w-3.5 h-3.5" strokeWidth={1.5} />
            {group.memberCount}
          </span>
          <ChevronRight className="w-4 h-4 text-zinc-300 dark:text-zinc-600 group-hover:text-zinc-400 dark:group-hover:text-zinc-500 transition-colors" strokeWidth={1.5} />
        </div>
      </div>
    </button>
  )
}
