import type { GroupColor } from '@/app/_lib/groups/types'

export type CaseStatus =
  | 'awaiting_plea'
  | 'in_session'
  | 'deliberating'
  | 'verdict_delivered'
  | 'appeal_in_progress'

export interface CourtUser {
  id: string
  name: string
}

export interface Judge {
  name: string
  avatarUrl: string | null
  title: string
}

export interface CaseQuestion {
  id: string
  text: string
}

export interface PartyAnswer {
  questionId: string
  text: string
}

export interface Party {
  userId: string
  name: string
  hasPledgedIn: boolean
  bookingDate: string
  bookingStart: string
  bookingEnd: string
  bookingReason: string
  questions: CaseQuestion[]
  answers: PartyAnswer[]
  isWinner: boolean | null
}

export interface Ruling {
  id: string
  winnerId: string
  winnerName: string
  decree: string
  reasoning: string
  deliveredAt: string
}

export interface Appeal {
  id: string
  filedBy: string
  reason: string
  filedAt: string
}

export interface Case {
  id: string
  groupId: string
  groupName: string
  groupEmoji: string | null
  groupColor: GroupColor
  caseName: string
  caseSummary: string
  caseEmoji: string
  status: CaseStatus
  createdAt: string
  deadlineAt: string
  judge: Judge
  parties: Party[]
  ruling: Ruling | null
  appeal: Appeal | null
}

export interface CourtroomListProps {
  currentUser: CourtUser
  cases: Case[]
  onSelectCase?: (caseId: string) => void
  onViewPastRulings?: () => void
}

export interface CaseDetailProps {
  currentUser: CourtUser
  caseData: Case
  onBack?: () => void
  onPledgeIn?: (caseId: string) => void
  onSubmitAnswers?: (caseId: string, answers: PartyAnswer[]) => void
  onFileAppeal?: (caseId: string, reason: string) => void
}

export interface PastRulingsProps {
  currentUser: CourtUser
  cases: Case[]
  onBack?: () => void
  onSelectCase?: (caseId: string) => void
}
