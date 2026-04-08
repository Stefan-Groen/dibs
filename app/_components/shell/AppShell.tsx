'use client'

import { useState } from 'react'
import { MainNav } from './MainNav'
import { MobileHeader } from './MobileHeader'
import { UserMenu } from './UserMenu'

export interface NavigationItem {
  label: string
  href: string
  icon: React.ReactNode
  isActive?: boolean
}

export interface AppShellProps {
  children: React.ReactNode
  navigationItems: NavigationItem[]
  user?: { name: string; avatarUrl?: string }
  onNavigate?: (href: string) => void
  onLogout?: () => void
}

export default function AppShell({
  children,
  navigationItems,
  user,
  onNavigate,
  onLogout,
}: AppShellProps) {
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-zinc-50 dark:bg-zinc-950" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Desktop sidebar — hidden on mobile */}
      <aside className="hidden lg:flex flex-col w-60 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-zinc-100 dark:border-zinc-800">
          <h1
            className="text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Dibs
          </h1>
        </div>

        {/* Sidebar nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navigationItems.map((item) => (
            <button
              key={item.href}
              onClick={() => onNavigate?.(item.href)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.isActive
                  ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <span className={item.isActive ? 'text-rose-500 dark:text-rose-400' : 'text-zinc-400 dark:text-zinc-500'}>
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* User menu in sidebar */}
        {user && (
          <div className="border-t border-zinc-100 dark:border-zinc-800 p-3">
            <UserMenu
              user={user}
              isOpen={userMenuOpen}
              onToggle={() => setUserMenuOpen(!userMenuOpen)}
              onLogout={onLogout}
              variant="sidebar"
            />
          </div>
        )}
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Mobile header — hidden on desktop */}
        <MobileHeader
          user={user}
          userMenuOpen={userMenuOpen}
          onToggleUserMenu={() => setUserMenuOpen(!userMenuOpen)}
          onLogout={onLogout}
        />

        {/* Content */}
        <main className="flex-1 overflow-y-auto pb-24 lg:pb-0">
          {children}
        </main>

        {/* Mobile bottom tab bar — hidden on desktop */}
        <MainNav
          items={navigationItems}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  )
}
