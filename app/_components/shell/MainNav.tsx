'use client'

import type { NavigationItem } from './AppShell'

interface MainNavProps {
  items: NavigationItem[]
  onNavigate?: (href: string) => void
}

export function MainNav({ items, onNavigate }: MainNavProps) {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-center px-4 pb-5">
      <div className="flex items-center justify-around w-full max-w-md bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200/60 dark:border-zinc-700/60 rounded-full shadow-lg shadow-zinc-900/10 dark:shadow-black/30 px-2 py-2">
        {items.map((item) => (
          <button
            key={item.href}
            onClick={() => onNavigate?.(item.href)}
            className={`relative flex flex-col items-center gap-0.5 px-4 py-2 rounded-full transition-all ${
              item.isActive
                ? 'text-rose-500 dark:text-rose-400'
                : 'text-zinc-400 dark:text-zinc-500 active:text-zinc-600 dark:active:text-zinc-300'
            }`}
          >
            {/* Active pill indicator */}
            {item.isActive && (
              <span className="absolute inset-0 bg-rose-50 dark:bg-rose-500/10 rounded-full" />
            )}
            <span className="relative z-10">{item.icon}</span>
            <span
              className="relative z-10 text-[10px] font-semibold tracking-wide"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  )
}
