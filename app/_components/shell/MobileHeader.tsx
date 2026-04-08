'use client'

import { UserMenu } from './UserMenu'

interface MobileHeaderProps {
  user?: { name: string; avatarUrl?: string }
  userMenuOpen: boolean
  onToggleUserMenu: () => void
  onLogout?: () => void
}

export function MobileHeader({ user, userMenuOpen, onToggleUserMenu, onLogout }: MobileHeaderProps) {
  return (
    <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-white dark:bg-zinc-900 border-b border-zinc-100 dark:border-zinc-800">
      <h1
        className="text-lg font-bold text-zinc-900 dark:text-zinc-50 tracking-tight"
        style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
      >
        Dibs
      </h1>
      {user && (
        <UserMenu
          user={user}
          isOpen={userMenuOpen}
          onToggle={onToggleUserMenu}
          onLogout={onLogout}
          variant="header"
        />
      )}
    </header>
  )
}
