import { Scale, Archive } from 'lucide-react'
import type { CourtroomListProps } from '../types'
import { CaseCard } from './CaseCard'

export function CourtroomList({
  currentUser,
  cases,
  onSelectCase,
  onViewPastRulings,
}: CourtroomListProps) {
  const activeCases = cases.filter(c => c.status !== 'verdict_delivered')
  const recentVerdicts = cases.filter(c => c.status === 'verdict_delivered')

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-200/60 dark:border-zinc-800/60">
        <div className="flex items-center justify-between px-4 py-3">
          <h1
            className="text-lg font-bold text-zinc-900 dark:text-zinc-50"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            The Courtroom
          </h1>
          <button
            onClick={onViewPastRulings}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            <Archive className="w-3.5 h-3.5" strokeWidth={1.5} />
            Past Rulings
          </button>
        </div>
      </div>

      <div className="px-4 py-4 space-y-6">
        {/* Active cases */}
        {activeCases.length > 0 && (
          <section>
            <h2 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
              Active Cases ({activeCases.length})
            </h2>
            <div className="space-y-3">
              {activeCases.map((c) => (
                <CaseCard
                  key={c.id}
                  caseData={c}
                  currentUser={currentUser}
                  onSelect={() => onSelectCase?.(c.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Recent verdicts */}
        {recentVerdicts.length > 0 && (
          <section>
            <h2 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
              Recent Verdicts
            </h2>
            <div className="space-y-3">
              {recentVerdicts.map((c) => (
                <CaseCard
                  key={c.id}
                  caseData={c}
                  currentUser={currentUser}
                  onSelect={() => onSelectCase?.(c.id)}
                  showWinner
                />
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {cases.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-zinc-400 dark:text-zinc-500">
            <Scale className="w-10 h-10 mb-3" strokeWidth={1.5} />
            <p
              className="text-sm font-semibold mb-1"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Court is not in session
            </p>
            <p className="text-xs text-center max-w-[240px]">
              When booking conflicts arise, they'll appear here for the Judge to resolve.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
