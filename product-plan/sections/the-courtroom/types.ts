import type { GroupColor } from '../groups/types'

// ── Data types ──────────────────────────────────────────────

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
  /** Questions specific to this party from the Judge */
  questions: CaseQuestion[]
  answers: PartyAnswer[]
  isWinner: boolean | null
}

export interface Ruling {
  id: string
  winnerId: string
  winnerName: string
  loserId: string
  loserName: string
  /** The short formal decree text */
  decree: string
  /** Extended reasoning from the Judge */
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
  /** The group's emoji (may be null if the group uses a custom photo) */
  groupEmoji: string | null
  groupColor: GroupColor
  /** AI-generated short case title, e.g. "The Hockey vs. Late Shift Showdown" */
  caseName: string
  /** AI-generated 1-2 sentence case summary shown on the conflict screen */
  caseSummary: string
  /** AI-generated fallback emoji, used only when the group has no emoji */
  caseEmoji: string
  status: CaseStatus
  createdAt: string
  deadlineAt: string
  judge: Judge
  partyA: Party
  partyB: Party
  ruling: Ruling | null
  appeal: Appeal | null
}

// ── Props interfaces ────────────────────────────────────────

export interface CourtroomListProps {
  currentUser: CourtUser
  /** Cases less than 7 days old (active + recent verdicts) */
  cases: Case[]
  /** Called when user taps a case card */
  onSelectCase?: (caseId: string) => void
  /** Called when user taps "Past Rulings" */
  onViewPastRulings?: () => void
}

export interface CaseDetailProps {
  currentUser: CourtUser
  caseData: Case
  /** Called when user taps Back */
  onBack?: () => void
  /** Called when user pledges in */
  onPledgeIn?: (caseId: string) => void
  /** Called when user submits answers to Judge's questions */
  onSubmitAnswers?: (caseId: string, answers: PartyAnswer[]) => void
  /** Called when user files an appeal */
  onFileAppeal?: (caseId: string, reason: string) => void
}

export interface PastRulingsProps {
  currentUser: CourtUser
  /** Cases older than 7 days with verdicts */
  cases: Case[]
  /** Called when user taps Back */
  onBack?: () => void
  /** Called when user taps a case card */
  onSelectCase?: (caseId: string) => void
}
