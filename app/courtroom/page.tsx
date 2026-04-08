'use client'

import { useRouter } from 'next/navigation'
import { CourtroomList, useCourtroomStore } from '@/app/_components/courtroom'
import { useGroupsStore } from '@/app/_components/groups'

export default function CourtroomPage() {
  const router = useRouter()
  const { currentUser } = useGroupsStore()
  const { activeCases, recentVerdicts } = useCourtroomStore()

  const cases = [...activeCases, ...recentVerdicts]

  return (
    <CourtroomList
      currentUser={{ id: currentUser.id, name: currentUser.name }}
      cases={cases}
      onSelectCase={(id) => router.push(`/courtroom/${id}`)}
      onViewPastRulings={() => router.push('/courtroom/past')}
    />
  )
}
