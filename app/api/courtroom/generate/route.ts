import { NextResponse } from 'next/server'
import { generateCaseIntro, generateQuestions, generateVerdict } from '@/app/_lib/courtroom/llm'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { kind } = body as { kind: 'intro' | 'questions' | 'verdict' }

    if (kind === 'intro') {
      const result = await generateCaseIntro(body.payload)
      return NextResponse.json(result)
    }
    if (kind === 'questions') {
      const result = await generateQuestions(body.payload)
      return NextResponse.json({ questionsPerParty: result })
    }
    if (kind === 'verdict') {
      const result = await generateVerdict(body.payload)
      return NextResponse.json(result)
    }
    return NextResponse.json({ error: 'unknown kind' }, { status: 400 })
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
