'use client'

import { useState } from 'react'
import { ArrowLeft, Link, Copy, Check as CheckIcon, UserMinus, LogOut, Trash2, Check, Pencil } from 'lucide-react'
import type { GroupSettingsProps } from '@/app/_lib/groups/types'
import { GroupAvatar } from './GroupAvatar'
import { AvatarPicker } from './AvatarPicker'

export function GroupSettings({
  group,
  currentUser,
  onBack,
  inviteLink,
  onCopyInviteLink,
  onRemoveMember,
  onUpdateName,
  onUpdateColor,
  onUpdateEmoji,
  onUpdateImage,
  onRemoveImage,
  onLeaveGroup,
  onDeleteGroup,
}: GroupSettingsProps) {
  const [editingName, setEditingName] = useState(false)
  const [nameDraft, setNameDraft] = useState(group.name)
  const [copied, setCopied] = useState(false)
  const isAdmin = group.members.some((m) => m.userId === currentUser.id && m.role === 'admin')

  const handleCopy = () => {
    if (inviteLink) {
      navigator.clipboard.writeText(inviteLink).catch(() => {})
    }
    onCopyInviteLink?.()
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-full">
      <div className="sticky top-0 z-30 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-200/60 dark:border-zinc-800/60">
        <div className="flex items-center px-4 py-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors -ml-1"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back
          </button>
          <h2
            className="ml-4 text-sm font-semibold text-zinc-900 dark:text-zinc-50"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Settings
          </h2>
        </div>
      </div>

      <div className="px-4 py-5 space-y-6">
        <section>
          <div className="flex items-center gap-3.5 mb-5">
            <GroupAvatar color={group.color} emoji={group.emoji} imageUrl={group.imageUrl} size="lg" />
            <div>
              {editingName ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-rose-500/40"
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      onUpdateName?.(nameDraft)
                      setEditingName(false)
                    }}
                    aria-label="Save name"
                    className="p-1.5 rounded-lg bg-rose-500 text-white"
                  >
                    <Check className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setNameDraft(group.name)
                    setEditingName(true)
                  }}
                  className="flex items-center gap-2 group"
                >
                  <h3
                    className="text-lg font-bold text-zinc-900 dark:text-zinc-50"
                    style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                  >
                    {group.name}
                  </h3>
                  <Pencil className="w-3 h-3 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={1.5} />
                </button>
              )}
            </div>
          </div>

          <AvatarPicker
            emoji={group.emoji}
            imageUrl={group.imageUrl}
            color={group.color}
            onEmojiChange={(emoji) => onUpdateEmoji?.(emoji)}
            onColorChange={(color) => onUpdateColor?.(color)}
            onImageUpload={(file) => onUpdateImage?.(file)}
            onImageRemove={() => onRemoveImage?.()}
          />
        </section>

        <div className="h-px bg-zinc-200 dark:bg-zinc-800" />

        <section>
          <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
            Members ({group.members.length})
          </h3>

          <div className="mb-3">
            <label className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-2">
              <Link className="w-3.5 h-3.5" strokeWidth={1.5} />
              Invite link
            </label>
            <div className="flex gap-2">
              <div className="flex-1 px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-500 dark:text-zinc-400 truncate select-all">
                {inviteLink || `dibs.app/join/${group.id}`}
              </div>
              <button
                onClick={handleCopy}
                aria-label="Copy invite link"
                className={`px-3 py-2.5 rounded-xl transition-all duration-200 ${
                  copied
                    ? 'bg-emerald-500 text-white scale-95'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {copied ? (
                  <CheckIcon className="w-4 h-4" strokeWidth={2} />
                ) : (
                  <Copy className="w-4 h-4" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>

          {group.members.length === 1 ? (
            <div className="flex flex-col items-center py-6 text-center">
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">You&apos;re the only member</p>
              <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1 max-w-[240px]">
                Copy the invite link above to bring other people in.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {group.members.map((member) => {
                const isSelf = member.userId === currentUser.id
                const initials = member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .toUpperCase()
                  .slice(0, 2)

                return (
                  <div key={member.id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center shrink-0">
                      <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">{initials}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                          {member.name}{isSelf && ' (you)'}
                        </span>
                        {member.role === 'admin' && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                            Admin
                          </span>
                        )}
                        {member.status === 'pending' && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400">
                            Pending
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-zinc-400 dark:text-zinc-500 truncate block">{member.email}</span>
                    </div>
                    {isAdmin && !isSelf && (
                      <button
                        onClick={() => onRemoveMember?.(member.id)}
                        aria-label={`Remove ${member.name}`}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                      >
                        <UserMinus className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </section>

        <div className="h-px bg-zinc-200 dark:bg-zinc-800" />

        <section className="space-y-2 pb-8">
          <button
            onClick={onLeaveGroup}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} />
            Leave group
          </button>
          {isAdmin && (
            <button
              onClick={onDeleteGroup}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
            >
              <Trash2 className="w-4 h-4" strokeWidth={1.5} />
              Delete group
            </button>
          )}
        </section>
      </div>
    </div>
  )
}
