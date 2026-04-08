'use client'

import { ArrowLeft, Scale } from 'lucide-react'
import type { PastRulingsProps } from '@/app/_lib/courtroom/types'
import { CaseCard } from './CaseCard'

export function PastRulings({ currentUser, cases, onBack, onSelectCase }: PastRulingsProps) {
  return (
    <div className="min-h-full">
      <div className="sticky top-0 z-30 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-200/60 dark:border-zinc-800/60">
        <div className="flex items-center px-4 py-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors -ml-1"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back
          </button>
          <h2
            className="ml-4 text-sm font-semibold text-zinc-900 dark:text-zinc-50"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Past Rulings
          </h2>
        </div>
      </div>

      <div className="px-4 py-4">
        {cases.length > 0 ? (
          <div className="space-y-3">
            {cases.map((c) => (
              <CaseCard
                key={c.id}
                caseData={c}
                currentUser={currentUser}
                onSelect={() => onSelectCase?.(c.id)}
                showWinner
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-zinc-400 dark:text-zinc-500">
            <Scale className="w-10 h-10 mb-3" strokeWidth={1.5} />
            <p
              className="text-sm font-semibold mb-1"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              No past rulings yet
            </p>
            <p className="text-xs text-center max-w-[240px]">
              Resolved cases older than 7 days will appear here as a record of the Court&apos;s decisions.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
