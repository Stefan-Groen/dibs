'use client'

import { Plus, FolderOpen } from 'lucide-react'
import type { GroupsListProps } from '@/app/_lib/groups/types'
import { GroupCard } from './GroupCard'

export function GroupsList({ groups, onSelectGroup, onCreateGroup }: GroupsListProps) {
  return (
    <div className="min-h-full">
      <div className="px-4 pt-5 pb-4">
        <h1
          className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight"
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
        >
          Your Groups
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          {groups.length} {groups.length === 1 ? 'group' : 'groups'}
        </p>
      </div>

      {groups.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
            <FolderOpen className="w-7 h-7 text-zinc-400 dark:text-zinc-500" strokeWidth={1.5} />
          </div>
          <h3
            className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-1"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            No groups yet
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-[260px] mb-5">
            Create your first group to start sharing a resource with others.
          </p>
          <button
            onClick={onCreateGroup}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" strokeWidth={2} />
            Create your first group
          </button>
        </div>
      ) : (
        <>
          <div className="px-4 space-y-2.5 pb-6">
            {groups.map((group) => (
              <GroupCard
                key={group.id}
                group={group}
                onSelect={() => onSelectGroup?.(group.id)}
              />
            ))}
          </div>

          {/* Floating create button */}
          <div className="fixed bottom-28 right-5 lg:bottom-6 lg:right-8 z-40">
            <button
              onClick={onCreateGroup}
              aria-label="Create group"
              className="flex items-center justify-center w-14 h-14 rounded-full bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white shadow-lg shadow-rose-500/25 transition-all active:scale-95"
            >
              <Plus className="w-6 h-6" strokeWidth={2} />
            </button>
          </div>
        </>
      )}
    </div>
  )
}
