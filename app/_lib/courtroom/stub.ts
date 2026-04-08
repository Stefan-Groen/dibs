import type { Case, CaseQuestion, Party } from './types'

export interface IntroSeedInput {
  groupName: string
  parties: Array<{ userId: string; name: string; bookingReason: string; bookingDate: string; bookingStart: string; bookingEnd: string }>
}

export function stubIntro(input: IntroSeedInput): { caseName: string; caseSummary: string; caseEmoji: string } {
  const names = input.parties.map((p) => p.name).join(' vs. ')
  return {
    caseName: `${input.groupName}: ${names}`,
    caseSummary: `${input.parties.length} parties have overlapping bookings for ${input.groupName}. The Court has been convened to resolve the conflict.`,
    caseEmoji: '⚖️',
  }
}

export function stubQuestions(parties: Party[]): Record<string, CaseQuestion[]> {
  const out: Record<string, CaseQuestion[]> = {}
  for (const p of parties) {
    out[p.userId] = [
      { id: `stub-${p.userId}-1`, text: 'Why is your booking essential and can it be rescheduled?' },
      { id: `stub-${p.userId}-2`, text: 'Is there an alternative that would let the other party proceed?' },
    ]
  }
  return out
}

export function stubVerdict(caseData: Case): { winnerId: string; winnerName: string; decree: string; reasoning: string } {
  const winner = caseData.parties[0]
  return {
    winnerId: winner.userId,
    winnerName: winner.name,
    decree: `The Court finds in favor of ${winner.name}. In the absence of a working Judge this ruling is provisional.`,
    reasoning: 'This is a stubbed verdict produced locally because the LLM was unreachable. All claims were considered equally; the first party was selected by default.',
  }
}
