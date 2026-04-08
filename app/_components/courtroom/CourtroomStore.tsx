'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type {
  Case,
  CaseQuestion,
  Party,
  PartyAnswer,
  Ruling,
} from '@/app/_lib/courtroom/types'
import { SEED_CASES, SEED_JUDGE } from '@/app/_lib/courtroom/seed'
import { stubIntro, stubQuestions, stubVerdict } from '@/app/_lib/courtroom/stub'
import type { Booking, Group } from '@/app/_lib/groups/types'

const PAST_RULING_DAYS = 7

interface CourtroomStore {
  cases: Case[]
  getCase: (id: string) => Case | undefined
  activeCases: Case[]
  recentVerdicts: Case[]
  pastRulings: Case[]
  fileCaseFromConflict: (group: Group, overlapping: Booking[]) => Case
  pledgeIn: (caseId: string, userId: string) => void
  submitAnswers: (caseId: string, userId: string, answers: PartyAnswer[]) => void
  fileAppeal: (caseId: string, filedBy: string, reason: string) => void
}

const Ctx = createContext<CourtroomStore | null>(null)

let idCounter = 2000
const nextId = (prefix: string) => `${prefix}-${++idCounter}`

function daysAgo(iso: string): number {
  return (Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24)
}

export function CourtroomProvider({ children }: { children: React.ReactNode }) {
  const [cases, setCases] = useState<Case[]>(SEED_CASES)

  const patchCase = useCallback((caseId: string, patch: (c: Case) => Case) => {
    setCases((prev) => prev.map((c) => (c.id === caseId ? patch(c) : c)))
  }, [])

  // ── LLM orchestration ──────────────────────────────

  const fetchIntro = useCallback(
    async (groupName: string, parties: Party[]): Promise<{ caseName: string; caseSummary: string; caseEmoji: string }> => {
      const payload = {
        groupName,
        parties: parties.map((p) => ({
          name: p.name,
          bookingDate: p.bookingDate,
          bookingStart: p.bookingStart,
          bookingEnd: p.bookingEnd,
          bookingReason: p.bookingReason,
        })),
      }
      try {
        const res = await fetch('/api/courtroom/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kind: 'intro', payload }),
        })
        if (!res.ok) throw new Error(String(res.status))
        return await res.json()
      } catch {
        return stubIntro({
          groupName,
          parties: parties.map((p) => ({ userId: p.userId, name: p.name, bookingReason: p.bookingReason, bookingDate: p.bookingDate, bookingStart: p.bookingStart, bookingEnd: p.bookingEnd })),
        })
      }
    },
    [],
  )

  const fetchQuestions = useCallback(async (caseForPrompt: Case): Promise<Record<string, CaseQuestion[]>> => {
    try {
      const res = await fetch('/api/courtroom/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'questions', payload: caseForPrompt }),
      })
      if (!res.ok) throw new Error(String(res.status))
      const data = await res.json()
      return data.questionsPerParty
    } catch {
      return stubQuestions(caseForPrompt.parties)
    }
  }, [])

  const runVerdict = useCallback(
    async (caseForPrompt: Case) => {
      let verdict: { winnerId: string; winnerName: string; decree: string; reasoning: string }
      try {
        const res = await fetch('/api/courtroom/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kind: 'verdict', payload: caseForPrompt }),
        })
        if (!res.ok) throw new Error(String(res.status))
        verdict = await res.json()
      } catch {
        verdict = stubVerdict(caseForPrompt)
      }
      const ruling: Ruling = {
        id: nextId('ruling'),
        winnerId: verdict.winnerId,
        winnerName: verdict.winnerName,
        decree: verdict.decree,
        reasoning: verdict.reasoning,
        deliveredAt: new Date().toISOString(),
      }
      patchCase(caseForPrompt.id, (c) => ({
        ...c,
        status: 'verdict_delivered',
        ruling,
        parties: c.parties.map((p) => ({ ...p, isWinner: p.userId === verdict.winnerId })),
      }))
    },
    [patchCase],
  )

  // ── Public actions ─────────────────────────────────

  const fileCaseFromConflict = useCallback(
    (group: Group, overlapping: Booking[]): Case => {
      const parties: Party[] = overlapping.map((b) => ({
        userId: b.userId,
        name: b.userName,
        hasPledgedIn: false,
        bookingDate: b.date,
        bookingStart: b.startTime,
        bookingEnd: b.endTime,
        bookingReason: b.reason,
        questions: [],
        answers: [],
        isWinner: null,
      }))
      const now = new Date()
      const deadline = new Date(now.getTime() + 24 * 60 * 60 * 1000)
      const newCase: Case = {
        id: nextId('case'),
        groupId: group.id,
        groupName: group.name,
        groupEmoji: group.emoji,
        groupColor: group.color,
        caseName: `${group.name} conflict`,
        caseSummary: 'The Court has been convened to resolve a booking conflict.',
        caseEmoji: '⚖️',
        status: 'awaiting_plea',
        createdAt: now.toISOString(),
        deadlineAt: deadline.toISOString(),
        judge: SEED_JUDGE,
        parties,
        ruling: null,
        appeal: null,
      }
      setCases((prev) => [newCase, ...prev])
      void (async () => {
        const intro = await fetchIntro(group.name, parties)
        const withIntro: Case = { ...newCase, ...intro }
        patchCase(newCase.id, (c) => ({ ...c, ...intro }))
        const perParty = await fetchQuestions(withIntro)
        patchCase(newCase.id, (c) => ({
          ...c,
          parties: c.parties.map((p) => ({ ...p, questions: perParty[p.userId] ?? p.questions })),
        }))
      })()
      return newCase
    },
    [fetchIntro, fetchQuestions, patchCase],
  )

  const pledgeIn = useCallback((caseId: string, userId: string) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c
        const parties = c.parties.map((p) => (p.userId === userId ? { ...p, hasPledgedIn: true } : p))
        const allIn = parties.every((p) => p.hasPledgedIn)
        return { ...c, parties, status: allIn && c.status === 'awaiting_plea' ? 'in_session' : c.status }
      }),
    )
  }, [])

  const submitAnswers = useCallback(
    (caseId: string, userId: string, answers: PartyAnswer[]) => {
      let deliberatingCase: Case | null = null
      setCases((prev) =>
        prev.map((c) => {
          if (c.id !== caseId) return c
          const parties = c.parties.map((p) => (p.userId === userId ? { ...p, answers } : p))
          const allAnswered = parties.every((p) => p.answers.length > 0 && p.answers.length >= p.questions.length)
          if (allAnswered && c.status === 'in_session') {
            const next: Case = { ...c, parties, status: 'deliberating' }
            deliberatingCase = next
            return next
          }
          return { ...c, parties }
        }),
      )
      if (deliberatingCase) {
        void runVerdict(deliberatingCase)
      }
    },
    [runVerdict],
  )

  const fileAppeal = useCallback((caseId: string, filedBy: string, reason: string) => {
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? {
              ...c,
              status: 'appeal_in_progress',
              appeal: {
                id: nextId('appeal'),
                filedBy,
                reason,
                filedAt: new Date().toISOString(),
              },
            }
          : c,
      ),
    )
  }, [])

  const getCase = useCallback((id: string) => cases.find((c) => c.id === id), [cases])

  const { activeCases, recentVerdicts, pastRulings } = useMemo(() => {
    const active: Case[] = []
    const recent: Case[] = []
    const past: Case[] = []
    for (const c of cases) {
      const isVerdict = c.status === 'verdict_delivered' || c.status === 'appeal_in_progress'
      if (!isVerdict) {
        active.push(c)
      } else if (daysAgo(c.ruling?.deliveredAt ?? c.createdAt) <= PAST_RULING_DAYS) {
        recent.push(c)
      } else {
        past.push(c)
      }
    }
    return { activeCases: active, recentVerdicts: recent, pastRulings: past }
  }, [cases])

  const value = useMemo<CourtroomStore>(
    () => ({
      cases,
      getCase,
      activeCases,
      recentVerdicts,
      pastRulings,
      fileCaseFromConflict,
      pledgeIn,
      submitAnswers,
      fileAppeal,
    }),
    [cases, getCase, activeCases, recentVerdicts, pastRulings, fileCaseFromConflict, pledgeIn, submitAnswers, fileAppeal],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCourtroomStore(): CourtroomStore {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useCourtroomStore must be used inside <CourtroomProvider>')
  return ctx
}
