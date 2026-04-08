'use client'

import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Scale,
  Gavel,
  Crown,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Send,
  Clock,
} from 'lucide-react'
import type { CaseDetailProps, Party, PartyAnswer } from '@/app/_lib/courtroom/types'

function PartyAvatar({
  party,
  isCurrentUser,
  isWinner,
  size = 'md',
}: {
  party: Party
  isCurrentUser: boolean
  isWinner?: boolean
  size?: 'sm' | 'md' | 'lg'
}) {
  const initials = party.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
  const sizeClasses =
    size === 'sm' ? 'w-8 h-8 text-xs' : size === 'lg' ? 'w-16 h-16 text-lg' : 'w-12 h-12 text-sm'

  return (
    <div className="relative inline-block">
      <div
        className={`${sizeClasses} rounded-full flex items-center justify-center font-bold ${
          isWinner
            ? 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 ring-2 ring-emerald-400'
            : isCurrentUser
              ? 'bg-rose-100 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400'
              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
        }`}
      >
        {initials}
      </div>
      {isWinner && (
        <Crown className="w-5 h-5 text-amber-500 fill-amber-500 absolute -top-2 -right-2" strokeWidth={1.5} />
      )}
    </div>
  )
}

type Stage = 'conflict' | 'questions' | 'deliberation' | 'verdict'

function getAvailableStages(status: string): Stage[] {
  switch (status) {
    case 'awaiting_plea':
      return ['conflict']
    case 'in_session':
      return ['conflict', 'questions']
    case 'deliberating':
      return ['conflict', 'questions', 'deliberation']
    case 'verdict_delivered':
    case 'appeal_in_progress':
      return ['conflict', 'questions', 'deliberation', 'verdict']
    default:
      return ['conflict']
  }
}

function getActiveStage(status: string): Stage {
  switch (status) {
    case 'awaiting_plea':
      return 'conflict'
    case 'in_session':
      return 'questions'
    case 'deliberating':
      return 'deliberation'
    case 'verdict_delivered':
    case 'appeal_in_progress':
      return 'verdict'
    default:
      return 'conflict'
  }
}

const STAGE_LABELS: Record<Stage, string> = {
  conflict: 'Conflict',
  questions: 'Questions',
  deliberation: 'Deliberation',
  verdict: 'Verdict',
}

export function CaseDetail({
  currentUser,
  caseData,
  onBack,
  onPledgeIn,
  onSubmitAnswers,
  onFileAppeal,
}: CaseDetailProps) {
  const availableStages = getAvailableStages(caseData.status)
  const activeStage = getActiveStage(caseData.status)
  const [currentStage, setCurrentStage] = useState<Stage>(activeStage)

  const [draftAnswers, setDraftAnswers] = useState<Record<string, string>>({})
  const [expandedReasoning, setExpandedReasoning] = useState(false)
  const [appealReason, setAppealReason] = useState('')

  const { parties, judge } = caseData
  const myParty = parties.find((p) => p.userId === currentUser.id) ?? null
  const otherParties = parties.filter((p) => p.userId !== currentUser.id)

  const currentStageIndex = availableStages.indexOf(currentStage)
  const canGoBack = currentStageIndex > 0
  const canGoForward = currentStageIndex < availableStages.length - 1

  const [hoursLeft] = useState(() => {
    const deadlineDate = new Date(caseData.deadlineAt)
    return Math.max(0, Math.round((deadlineDate.getTime() - Date.now()) / (1000 * 60 * 60)))
  })

  const winnerParty = caseData.ruling
    ? parties.find((p) => p.userId === caseData.ruling!.winnerId) ?? null
    : null
  const isLoser =
    !!caseData.ruling && !!myParty && caseData.ruling.winnerId !== currentUser.id

  const handleSubmitAnswers = () => {
    if (!myParty) return
    const answers: PartyAnswer[] = myParty.questions.map((q) => ({
      questionId: q.id,
      text: draftAnswers[q.id] || '',
    }))
    onSubmitAnswers?.(caseData.id, answers)
  }

  const waitingOnOthers =
    !!myParty && myParty.answers.length > 0 && otherParties.some((p) => p.answers.length === 0)

  return (
    <div className="min-h-full flex flex-col">
      <div className="sticky top-0 z-30 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-200/60 dark:border-zinc-800/60">
        <div className="flex items-center px-4 py-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors -ml-1"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back
          </button>
          <div className="ml-4 flex items-center gap-2 min-w-0">
            {(caseData.groupEmoji || caseData.caseEmoji) && (
              <span className="text-lg shrink-0" role="img">
                {caseData.groupEmoji || caseData.caseEmoji}
              </span>
            )}
            <div className="min-w-0">
              <h2
                className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 truncate"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                {caseData.caseName}
              </h2>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 truncate">{caseData.groupName}</p>
            </div>
          </div>
        </div>

        <div className="px-4 pb-3">
          <div className="flex items-center gap-2">
            {(['conflict', 'questions', 'deliberation', 'verdict'] as Stage[]).map((stage) => {
              const isAvailable = availableStages.includes(stage)
              const isCurrent = stage === currentStage
              const isCompleted =
                isAvailable && availableStages.indexOf(stage) < availableStages.indexOf(activeStage)

              return (
                <button
                  key={stage}
                  onClick={() => isAvailable && setCurrentStage(stage)}
                  disabled={!isAvailable}
                  className="flex-1 flex flex-col items-center gap-1.5"
                >
                  <div
                    className={`w-full h-1 rounded-full transition-colors ${
                      isCurrent || isCompleted
                        ? 'bg-rose-500'
                        : isAvailable
                          ? 'bg-rose-200 dark:bg-rose-500/30'
                          : 'bg-zinc-200 dark:bg-zinc-700'
                    }`}
                  />
                  <span
                    className={`text-[10px] font-semibold tracking-wide ${
                      isCurrent
                        ? 'text-rose-600 dark:text-rose-400'
                        : isCompleted
                          ? 'text-rose-400 dark:text-rose-500'
                          : isAvailable
                            ? 'text-zinc-500 dark:text-zinc-400'
                            : 'text-zinc-300 dark:text-zinc-600'
                    }`}
                  >
                    {STAGE_LABELS[stage]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 py-5">
        {/* ─── STAGE: Conflict + Plead In ─── */}
        {currentStage === 'conflict' && (
          <div className="space-y-5">
            {caseData.status !== 'verdict_delivered' && caseData.status !== 'appeal_in_progress' && (
              <div
                className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium ${
                  hoursLeft <= 6
                    ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-500/20'
                    : 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20'
                }`}
              >
                <Clock className="w-4 h-4" strokeWidth={1.5} />
                {hoursLeft > 0 ? `${hoursLeft} hours remaining` : 'Deadline has passed'}
              </div>
            )}

            <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-500" strokeWidth={1.5} />
                <h3
                  className="text-sm font-bold text-zinc-900 dark:text-zinc-50"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  Booking Conflict
                </h3>
              </div>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">{caseData.caseSummary}</p>

              <div className="space-y-2">
                {parties.map((party) => (
                  <div
                    key={party.userId}
                    className="flex items-start gap-3 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50"
                  >
                    <PartyAvatar party={party} isCurrentUser={party.userId === currentUser.id} size="sm" />
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          party.userId === currentUser.id
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-zinc-900 dark:text-zinc-100'
                        }`}
                      >
                        {party.userId === currentUser.id ? 'You' : party.name}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {new Date(party.bookingDate + 'T00:00:00').toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}{' '}
                        · {party.bookingStart}–{party.bookingEnd}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">{party.bookingReason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {caseData.status === 'awaiting_plea' && (
              <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Gavel className="w-4 h-4 text-zinc-500 dark:text-zinc-400" strokeWidth={1.5} />
                  <h3
                    className="text-sm font-bold text-zinc-900 dark:text-zinc-50"
                    style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                  >
                    Enter the Courtroom
                  </h3>
                </div>

                {myParty && !myParty.hasPledgedIn ? (
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-full bg-zinc-800 dark:bg-zinc-700 flex items-center justify-center mx-auto mb-4 ring-2 ring-amber-500/50">
                      <Scale className="w-6 h-6 text-amber-400" strokeWidth={1.5} />
                    </div>
                    <p
                      className="text-sm text-zinc-600 dark:text-zinc-400 mb-1 italic"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                      &ldquo;{judge.name} presiding&rdquo;
                    </p>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-5">
                      By entering you swear to tell the truth, the whole truth, and nothing but the truth.
                    </p>
                    <button
                      onClick={() => onPledgeIn?.(caseData.id)}
                      className="w-full py-3.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-bold hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.98] transition-all"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                      I Solemnly Swear
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {parties.map((party) => (
                      <div
                        key={party.userId}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50"
                      >
                        <div
                          className={`w-2.5 h-2.5 rounded-full ${
                            party.hasPledgedIn ? 'bg-emerald-500' : 'bg-zinc-300 dark:bg-zinc-600 animate-pulse'
                          }`}
                        />
                        <span
                          className={`text-sm font-medium ${
                            party.userId === currentUser.id
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-zinc-900 dark:text-zinc-100'
                          }`}
                        >
                          {party.userId === currentUser.id ? 'You' : party.name}
                        </span>
                        <span
                          className={`text-[11px] ml-auto ${
                            party.hasPledgedIn
                              ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                              : 'text-zinc-400 dark:text-zinc-500 italic'
                          }`}
                        >
                          {party.hasPledgedIn ? 'Sworn in' : 'Awaiting…'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        {/* ─── STAGE: Questions ─── */}
        {currentStage === 'questions' && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-zinc-800 dark:bg-zinc-700 flex items-center justify-center shrink-0 ring-1 ring-amber-500/50">
                <Scale className="w-4 h-4 text-amber-400" strokeWidth={1.5} />
              </div>
              <div>
                <p
                  className="text-sm font-bold text-zinc-900 dark:text-zinc-50"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  {judge.name}
                </p>
                <p className="text-[11px] text-zinc-400 dark:text-zinc-500 italic">
                  &ldquo;The Court requires your testimony.&rdquo;
                </p>
              </div>
            </div>

            {myParty && myParty.questions.length > 0 && (
              <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4">
                <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-4">
                  Your Questions
                </h3>

                <div className="space-y-4">
                  {myParty.questions.map((q, qi) => {
                    const myAnswer = myParty.answers.find((a) => a.questionId === q.id)
                    return (
                      <div key={q.id}>
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-2">
                          <span className="text-rose-500 dark:text-rose-400 font-bold mr-1.5">Q{qi + 1}.</span>
                          {q.text}
                        </p>

                        {myAnswer ? (
                          <div className="ml-5 p-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/5 border border-rose-100 dark:border-rose-500/10">
                            <p className="text-sm text-zinc-700 dark:text-zinc-300">{myAnswer.text}</p>
                          </div>
                        ) : (
                          <div className="ml-5">
                            <textarea
                              value={draftAnswers[q.id] || ''}
                              onChange={(e) =>
                                setDraftAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                              }
                              placeholder="Type your testimony..."
                              rows={2}
                              className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/40 resize-none"
                            />
                          </div>
                        )}
                      </div>
                    )
                  })}

                  {myParty.answers.length === 0 && (
                    <button
                      onClick={handleSubmitAnswers}
                      disabled={
                        Object.keys(draftAnswers).length < myParty.questions.length ||
                        Object.values(draftAnswers).some((v) => !v.trim())
                      }
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-500 hover:bg-rose-600 active:bg-rose-700 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 text-white disabled:text-zinc-400 dark:disabled:text-zinc-600 text-sm font-semibold transition-colors"
                    >
                      <Send className="w-4 h-4" strokeWidth={1.5} />
                      Submit Testimony
                    </button>
                  )}
                </div>
              </section>
            )}

            {waitingOnOthers && (
              <div className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-dashed border-zinc-200 dark:border-zinc-700">
                <div className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-600 animate-pulse" />
                <p className="text-sm text-zinc-400 dark:text-zinc-500 italic">
                  Waiting for other parties to submit their testimony…
                </p>
              </div>
            )}

            {myParty && myParty.questions.length === 0 && (
              <div className="flex flex-col items-center justify-center py-10 text-zinc-400 dark:text-zinc-500">
                <MessageSquare className="w-8 h-8 mb-2" strokeWidth={1.5} />
                <p className="text-sm font-medium">The Judge is preparing questions…</p>
                <p className="text-xs mt-1">You&apos;ll be notified when they&apos;re ready.</p>
              </div>
            )}
          </div>
        )}

        {/* ─── STAGE: Deliberation ─── */}
        {currentStage === 'deliberation' && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-20 h-20 rounded-full bg-zinc-800 dark:bg-zinc-700 flex items-center justify-center mb-4 ring-2 ring-amber-500/30 animate-pulse">
              <Scale className="w-8 h-8 text-amber-400" strokeWidth={1.5} />
            </div>
            <h3
              className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-2"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              The Court is Deliberating
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center max-w-[280px]">
              {judge.name} has reviewed all testimony and is preparing the verdict…
            </p>
          </div>
        )}

        {/* ─── STAGE: Verdict ─── */}
        {currentStage === 'verdict' && caseData.ruling && winnerParty && (
          <div className="space-y-8 py-2">
            <div className="text-center">
              <p
                className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.25em] mb-2"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                The Court Has Ruled
              </p>
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="h-px w-8 bg-zinc-300 dark:bg-zinc-700" />
                <Gavel className="w-4 h-4 text-zinc-400 dark:text-zinc-600" strokeWidth={1.5} />
                <div className="h-px w-8 bg-zinc-300 dark:bg-zinc-700" />
              </div>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 italic">presided over by {judge.name}</p>
            </div>

            <div className="text-center">
              <div className="relative inline-block">
                <PartyAvatar
                  party={winnerParty}
                  isCurrentUser={caseData.ruling.winnerId === currentUser.id}
                  isWinner
                  size="lg"
                />
              </div>
              <p
                className="text-2xl font-black text-zinc-900 dark:text-zinc-50 mt-3 leading-none"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                {caseData.ruling.winnerId === currentUser.id ? 'You' : caseData.ruling.winnerName}
              </p>
              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mt-1">
                Prevails
              </p>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-3">
                over{' '}
                <span className="font-medium text-zinc-500 dark:text-zinc-400">
                  {parties
                    .filter((p) => p.userId !== caseData.ruling!.winnerId)
                    .map((p) => (p.userId === currentUser.id ? 'you' : p.name))
                    .join(', ')}
                </span>
              </p>
            </div>

            <div className="relative px-2">
              <div className="absolute left-0 top-0 text-5xl leading-none text-zinc-200 dark:text-zinc-700 font-serif select-none">
                &ldquo;
              </div>
              <p
                className="text-base text-zinc-800 dark:text-zinc-200 leading-relaxed pl-7 pr-2 italic"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                {caseData.ruling.decree}
              </p>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 text-right mt-3 pr-2">— {judge.name}</p>
            </div>

            <div>
              <button
                onClick={() => setExpandedReasoning(!expandedReasoning)}
                className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.5} />
                {expandedReasoning ? 'Hide' : 'Read'} the Court&apos;s Reasoning
                {expandedReasoning ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
              {expandedReasoning && (
                <div className="mt-3 px-2">
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed whitespace-pre-line">
                    {caseData.ruling.reasoning}
                  </p>
                </div>
              )}
            </div>

            {isLoser && !caseData.appeal && (
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-2 text-center">
                  Disagree with the ruling? You may file one appeal.
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={appealReason}
                    onChange={(e) => setAppealReason(e.target.value)}
                    placeholder="Reason for appeal..."
                    className="flex-1 px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/40"
                  />
                  <button
                    onClick={() => appealReason.trim() && onFileAppeal?.(caseData.id, appealReason)}
                    disabled={!appealReason.trim()}
                    className="px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-semibold disabled:opacity-40 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                  >
                    Appeal
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="sticky bottom-0 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-lg border-t border-zinc-200/60 dark:border-zinc-800/60 px-4 py-3">
        <div className="flex items-center gap-3">
          {canGoBack && (
            <button
              onClick={() => setCurrentStage(availableStages[currentStageIndex - 1])}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              Back
            </button>
          )}
          <div className="flex-1" />
          {canGoForward && (
            <button
              onClick={() => setCurrentStage(availableStages[currentStageIndex + 1])}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white text-sm font-semibold transition-colors"
            >
              Next
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
