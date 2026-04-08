'use client'

import { LogOut, User } from 'lucide-react'

interface UserMenuProps {
  user: { name: string; avatarUrl?: string }
  isOpen: boolean
  onToggle: () => void
  onLogout?: () => void
  variant: 'header' | 'sidebar'
}

export function UserMenu({ user, isOpen, onToggle, onLogout, variant }: UserMenuProps) {
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={`flex items-center gap-2.5 transition-colors ${
          variant === 'sidebar'
            ? 'w-full px-3 py-2.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800'
            : ''
        }`}
      >
        {/* Avatar */}
        {user.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-zinc-100 dark:ring-zinc-700"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-500/20 flex items-center justify-center">
            <span
              className="text-xs font-semibold text-rose-600 dark:text-rose-400"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              {initials}
            </span>
          </div>
        )}
        {variant === 'sidebar' && (
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 truncate">
            {user.name}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={onToggle} />
          <div
            className={`absolute z-50 w-48 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg shadow-zinc-900/10 dark:shadow-black/30 py-1 ${
              variant === 'sidebar'
                ? 'bottom-full left-0 mb-2'
                : 'top-full right-0 mt-2'
            }`}
          >
            <div className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-700">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{user.name}</p>
            </div>
            <button
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors"
            >
              <User className="w-4 h-4" strokeWidth={1.5} />
              Profile
            </button>
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.5} />
              Log out
            </button>
          </div>
        </>
      )}
    </div>
  )
}
