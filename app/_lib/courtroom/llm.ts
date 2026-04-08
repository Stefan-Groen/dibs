import 'server-only'
import type { Case, CaseQuestion, Party } from './types'

const BASE_URL = process.env.MINIMAX_BASE_URL ?? 'https://api.minimaxi.com/v1'
const MODEL = process.env.MINIMAX_MODEL ?? 'MiniMax-M2.7'

interface ChatMessage {
  role: 'system' | 'user'
  content: string
}

async function chat(messages: ChatMessage[]): Promise<string> {
  const key = process.env.MINIMAX_API_KEY
  if (!key) throw new Error('MINIMAX_API_KEY is not set')

  const res = await fetch(`${BASE_URL}/text/chatcompletion_v2`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      response_format: { type: 'json_object' },
    }),
  })

  if (!res.ok) {
    throw new Error(`Minimax ${res.status}: ${await res.text()}`)
  }
  const data = await res.json()
  const content = data?.choices?.[0]?.message?.content
  if (typeof content !== 'string') throw new Error('Minimax: unexpected response shape')
  return content
}

function extractJson<T>(text: string): T {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/)
  const raw = fenced ? fenced[1] : text
  return JSON.parse(raw) as T
}

// ── Call 1: case intro (name, summary, emoji) ──────────────

export interface IntroInput {
  groupName: string
  parties: Array<{ name: string; bookingDate: string; bookingStart: string; bookingEnd: string; bookingReason: string }>
}

export async function generateCaseIntro(input: IntroInput): Promise<{ caseName: string; caseSummary: string; caseEmoji: string }> {
  const system = `You are the editorial clerk of a playful small-claims court that resolves shared-resource booking conflicts.
Given a conflict, produce a short editorial case name, a one- or two-sentence plain-language summary, and a single fitting emoji.
Respond ONLY with JSON: {"caseName": string, "caseSummary": string, "caseEmoji": string}.`
  const user = JSON.stringify(input)
  const reply = await chat([
    { role: 'system', content: system },
    { role: 'user', content: user },
  ])
  return extractJson(reply)
}

// ── Call 2: coordinated questions for every party ─────────

export async function generateQuestions(caseData: Case): Promise<Record<string, CaseQuestion[]>> {
  const system = `You are the Judge of a playful small-claims court.
You will receive a case with all parties. For EACH party, generate exactly 2 concise, pointed questions that clarify their claim.
Coordinate the questions across parties so they complement each other — avoid redundancy, and probe for information the Court needs to rule fairly.
Respond ONLY with JSON of the form:
{"questionsPerParty": {"<userId>": [{"id": string, "text": string}, {"id": string, "text": string}]}}
The "id" values must be unique within the case.`
  const user = JSON.stringify({
    caseName: caseData.caseName,
    caseSummary: caseData.caseSummary,
    parties: caseData.parties.map((p) => ({
      userId: p.userId,
      name: p.name,
      bookingDate: p.bookingDate,
      bookingStart: p.bookingStart,
      bookingEnd: p.bookingEnd,
      bookingReason: p.bookingReason,
    })),
  })
  const reply = await chat([
    { role: 'system', content: system },
    { role: 'user', content: user },
  ])
  const parsed = extractJson<{ questionsPerParty: Record<string, CaseQuestion[]> }>(reply)
  return parsed.questionsPerParty
}

// ── Call 3: the verdict ────────────────────────────────────

export async function generateVerdict(caseData: Case): Promise<{ winnerId: string; winnerName: string; decree: string; reasoning: string }> {
  const system = `You are The Honorable Judge Dibs, presiding over a playful but fair small-claims court for shared-resource booking conflicts.
You have heard testimony from every party. Weigh necessity against convenience, and deliver a verdict for exactly ONE winner.
Respond ONLY with JSON: {"winnerId": string, "winnerName": string, "decree": string, "reasoning": string}.
- "decree" is a short formal 1-2 sentence ruling.
- "reasoning" is a longer editorial paragraph explaining the logic, written in the Judge's voice.
- "winnerId" MUST match one of the party userIds in the input.`
  const parties = caseData.parties.map((p: Party) => ({
    userId: p.userId,
    name: p.name,
    bookingDate: p.bookingDate,
    bookingStart: p.bookingStart,
    bookingEnd: p.bookingEnd,
    bookingReason: p.bookingReason,
    testimony: p.questions.map((q) => ({
      question: q.text,
      answer: p.answers.find((a) => a.questionId === q.id)?.text ?? '',
    })),
  }))
  const user = JSON.stringify({
    caseName: caseData.caseName,
    caseSummary: caseData.caseSummary,
    groupName: caseData.groupName,
    parties,
  })
  const reply = await chat([
    { role: 'system', content: system },
    { role: 'user', content: user },
  ])
  return extractJson(reply)
}
