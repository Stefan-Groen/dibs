import { Crown, Clock } from 'lucide-react'
import type { Case, CourtUser } from '../types'

interface CaseCardProps {
  caseData: Case
  currentUser: CourtUser
  onSelect?: () => void
  showWinner?: boolean
}

// Collapses all pre-verdict action states into "awaiting plea"
function getDisplayStatus(caseData: Case): 'awaiting_plea' | 'deliberating' | 'verdict' {
  if (caseData.status === 'verdict_delivered' || caseData.status === 'appeal_in_progress') return 'verdict'
  if (caseData.status === 'deliberating') return 'deliberating'
  return 'awaiting_plea'
}

export function CaseCard({ caseData, currentUser, onSelect, showWinner = false }: CaseCardProps) {
  const { partyA, partyB } = caseData
  const displayStatus = getDisplayStatus(caseData)
  const emoji = caseData.groupEmoji || caseData.caseEmoji

  const dateLabel = new Date(partyA.bookingDate + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
  })

  // Time remaining
  const deadlineDate = new Date(caseData.deadlineAt)
  const now = new Date()
  const hoursLeft = Math.max(0, Math.round((deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60)))
  const showDeadline = displayStatus !== 'verdict'

  const statusText =
    displayStatus === 'awaiting_plea'
      ? 'Awaiting plea'
      : displayStatus === 'deliberating'
        ? 'Deliberating'
        : 'Verdict'

  const actionRequired = displayStatus === 'awaiting_plea' || displayStatus === 'deliberating'

  return (
    <button
      onClick={onSelect}
      className="w-full text-left bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 active:scale-[0.99] transition-all duration-150 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-sm"
    >
      {/* Title row: name + date */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-2 min-w-0 flex-1">
          {emoji && <span className="text-lg leading-tight shrink-0" role="img">{emoji}</span>}
          <div className="min-w-0 flex-1">
            <h3
              className="text-sm font-bold text-zinc-900 dark:text-zinc-50 leading-tight truncate"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              {caseData.caseName}
            </h3>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 truncate mt-0.5">
              {caseData.groupName}
            </p>
          </div>
        </div>
        <span className="text-[11px] font-semibold text-zinc-400 dark:text-zinc-500 shrink-0 pt-0.5">
          {dateLabel}
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-zinc-100 dark:bg-zinc-800 mb-3" />

      {/* VS Layout */}
      <div className="flex items-center gap-2 mb-3">
        {/* Party A */}
        <div className="flex-1 text-center">
          <div className="relative inline-block">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-1.5 ${
              showWinner && partyA.isWinner
                ? 'bg-emerald-100 dark:bg-emerald-500/15 ring-2 ring-emerald-400 dark:ring-emerald-500'
                : 'bg-zinc-100 dark:bg-zinc-800'
            }`}>
              <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
                {partyA.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
              </span>
            </div>
            {showWinner && partyA.isWinner && (
              <Crown className="w-4 h-4 text-amber-500 absolute -top-1.5 -right-1.5 fill-amber-500" strokeWidth={1.5} />
            )}
          </div>
          <p className={`text-sm font-semibold truncate ${
            partyA.userId === currentUser.id ? 'text-rose-600 dark:text-rose-400' : 'text-zinc-900 dark:text-zinc-100'
          }`}>
            {partyA.userId === currentUser.id ? 'You' : partyA.name}
          </p>
        </div>

        {/* VS */}
        <span
          className="text-xl font-black text-zinc-300 dark:text-zinc-600 tracking-tighter shrink-0"
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
        >
          VS
        </span>

        {/* Party B */}
        <div className="flex-1 text-center">
          <div className="relative inline-block">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-1.5 ${
              showWinner && partyB.isWinner
                ? 'bg-emerald-100 dark:bg-emerald-500/15 ring-2 ring-emerald-400 dark:ring-emerald-500'
                : 'bg-zinc-100 dark:bg-zinc-800'
            }`}>
              <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
                {partyB.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
              </span>
            </div>
            {showWinner && partyB.isWinner && (
              <Crown className="w-4 h-4 text-amber-500 absolute -top-1.5 -right-1.5 fill-amber-500" strokeWidth={1.5} />
            )}
          </div>
          <p className={`text-sm font-semibold truncate ${
            partyB.userId === currentUser.id ? 'text-rose-600 dark:text-rose-400' : 'text-zinc-900 dark:text-zinc-100'
          }`}>
            {partyB.userId === currentUser.id ? 'You' : partyB.name}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-zinc-100 dark:bg-zinc-800 mb-3" />

      {/* Status */}
      <div className="text-center">
        <p className="text-xs font-bold text-violet-600 dark:text-violet-400">
          {statusText}
          {actionRequired && (
            <span className="font-medium text-violet-500/80 dark:text-violet-400/70"> (action required)</span>
          )}
        </p>
        {showDeadline && (
          <p className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400 dark:text-zinc-500 mt-1">
            <Clock className="w-3 h-3" strokeWidth={1.5} />
            {new Date(caseData.deadlineAt).toLocaleString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              hour12: false,
            })}
          </p>
        )}
      </div>
    </button>
  )
}
