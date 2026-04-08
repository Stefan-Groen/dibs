'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { CaseDetail, useCourtroomStore } from '@/app/_components/courtroom'
import { useGroupsStore } from '@/app/_components/groups'

export default function CaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { currentUser } = useGroupsStore()
  const { getCase, pledgeIn, submitAnswers, fileAppeal } = useCourtroomStore()

  const caseData = getCase(id)

  if (!caseData) {
    return (
      <div className="p-6 text-sm text-zinc-500 dark:text-zinc-400">
        Case not found.{' '}
        <button onClick={() => router.push('/courtroom')} className="underline">
          Back to Courtroom
        </button>
      </div>
    )
  }

  return (
    <CaseDetail
      currentUser={{ id: currentUser.id, name: currentUser.name }}
      caseData={caseData}
      onBack={() => router.push('/courtroom')}
      onPledgeIn={(caseId) => pledgeIn(caseId, currentUser.id)}
      onSubmitAnswers={(caseId, answers) => submitAnswers(caseId, currentUser.id, answers)}
      onFileAppeal={(caseId, reason) => fileAppeal(caseId, currentUser.id, reason)}
    />
  )
}
