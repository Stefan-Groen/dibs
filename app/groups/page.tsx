'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { GroupsList, CreateGroupWizard, useGroupsStore } from '@/app/_components/groups'

export default function GroupsPage() {
  const router = useRouter()
  const { groups, currentUser, createGroup } = useGroupsStore()
  const [wizardOpen, setWizardOpen] = useState(false)

  return (
    <>
      <GroupsList
        groups={groups}
        currentUser={currentUser}
        onSelectGroup={(id) => router.push(`/groups/${id}`)}
        onCreateGroup={() => setWizardOpen(true)}
      />
      <CreateGroupWizard
        key={wizardOpen ? 'open' : 'closed'}
        isOpen={wizardOpen}
        onClose={() => setWizardOpen(false)}
        onSubmit={(data) => {
          const g = createGroup(data)
          setWizardOpen(false)
          router.push(`/groups/${g.id}`)
        }}
      />
    </>
  )
}
