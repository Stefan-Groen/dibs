'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Calendar, Scale, Users } from 'lucide-react'
import { AppShell, type NavigationItem } from './shell'
import { GroupsProvider } from './groups'
import { ConflictBridge, CourtroomProvider } from './courtroom'

const MOCK_USER = { name: 'Stefan Tilkov' }

export function AppShellClient({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname() ?? '/'

  const navigationItems: NavigationItem[] = [
    {
      label: 'Calendar',
      href: '/calendar',
      icon: <Calendar className="w-5 h-5" strokeWidth={1.5} />,
      isActive: pathname.startsWith('/calendar'),
    },
    {
      label: 'Groups',
      href: '/groups',
      icon: <Users className="w-5 h-5" strokeWidth={1.5} />,
      isActive: pathname === '/' || pathname.startsWith('/groups'),
    },
    {
      label: 'Courtroom',
      href: '/courtroom',
      icon: <Scale className="w-5 h-5" strokeWidth={1.5} />,
      isActive: pathname.startsWith('/courtroom'),
    },
  ]

  return (
    <GroupsProvider>
      <CourtroomProvider>
        <ConflictBridge />
        <AppShell
          navigationItems={navigationItems}
          user={MOCK_USER}
          onNavigate={(href) => router.push(href)}
          onLogout={() => console.log('logout')}
        >
          {children}
        </AppShell>
      </CourtroomProvider>
    </GroupsProvider>
  )
}
