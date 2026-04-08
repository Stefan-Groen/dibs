'use client'

import type { GroupColor } from '@/app/_lib/groups/types'

export const COLOR_MAP: Record<GroupColor, { bg: string; text: string; ring: string; border: string }> = {
  rose: { bg: 'bg-rose-100 dark:bg-rose-500/15', text: 'text-rose-600 dark:text-rose-400', ring: 'ring-rose-200 dark:ring-rose-500/30', border: 'border-rose-200 dark:border-rose-500/30' },
  sky: { bg: 'bg-sky-100 dark:bg-sky-500/15', text: 'text-sky-600 dark:text-sky-400', ring: 'ring-sky-200 dark:ring-sky-500/30', border: 'border-sky-200 dark:border-sky-500/30' },
  emerald: { bg: 'bg-emerald-100 dark:bg-emerald-500/15', text: 'text-emerald-600 dark:text-emerald-400', ring: 'ring-emerald-200 dark:ring-emerald-500/30', border: 'border-emerald-200 dark:border-emerald-500/30' },
  amber: { bg: 'bg-amber-100 dark:bg-amber-500/15', text: 'text-amber-600 dark:text-amber-400', ring: 'ring-amber-200 dark:ring-amber-500/30', border: 'border-amber-200 dark:border-amber-500/30' },
  violet: { bg: 'bg-violet-100 dark:bg-violet-500/15', text: 'text-violet-600 dark:text-violet-400', ring: 'ring-violet-200 dark:ring-violet-500/30', border: 'border-violet-200 dark:border-violet-500/30' },
  indigo: { bg: 'bg-indigo-100 dark:bg-indigo-500/15', text: 'text-indigo-600 dark:text-indigo-400', ring: 'ring-indigo-200 dark:ring-indigo-500/30', border: 'border-indigo-200 dark:border-indigo-500/30' },
  teal: { bg: 'bg-teal-100 dark:bg-teal-500/15', text: 'text-teal-600 dark:text-teal-400', ring: 'ring-teal-200 dark:ring-teal-500/30', border: 'border-teal-200 dark:border-teal-500/30' },
  orange: { bg: 'bg-orange-100 dark:bg-orange-500/15', text: 'text-orange-600 dark:text-orange-400', ring: 'ring-orange-200 dark:ring-orange-500/30', border: 'border-orange-200 dark:border-orange-500/30' },
}

interface GroupAvatarProps {
  color: GroupColor
  emoji: string
  imageUrl?: string | null
  size?: 'sm' | 'md' | 'lg'
}

const SIZE_MAP = {
  sm: { container: 'w-9 h-9', emoji: 'text-base' },
  md: { container: 'w-11 h-11', emoji: 'text-xl' },
  lg: { container: 'w-14 h-14', emoji: 'text-2xl' },
}

export function GroupAvatar({ color, emoji, imageUrl, size = 'md' }: GroupAvatarProps) {
  const colors = COLOR_MAP[color] || COLOR_MAP.rose
  const sizeClasses = SIZE_MAP[size]

  if (imageUrl) {
    return (
      <div className={`${sizeClasses.container} rounded-2xl ring-1 ${colors.ring} overflow-hidden shrink-0`}>
        {/* User-uploaded object URL; next/image can't optimize blob: URLs. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageUrl} alt="" className="w-full h-full object-cover" />
      </div>
    )
  }

  return (
    <div className={`${sizeClasses.container} rounded-2xl ${colors.bg} ring-1 ${colors.ring} flex items-center justify-center shrink-0`}>
      <span className={sizeClasses.emoji} role="img">{emoji}</span>
    </div>
  )
}
