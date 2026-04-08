'use client'

import { useRouter } from 'next/navigation'
import { PastRulings, useCourtroomStore } from '@/app/_components/courtroom'
import { useGroupsStore } from '@/app/_components/groups'

export default function PastRulingsPage() {
  const router = useRouter()
  const { currentUser } = useGroupsStore()
  const { pastRulings } = useCourtroomStore()

  return (
    <PastRulings
      currentUser={{ id: currentUser.id, name: currentUser.name }}
      cases={pastRulings}
      onBack={() => router.push('/courtroom')}
      onSelectCase={(id) => router.push(`/courtroom/${id}`)}
    />
  )
}
