# The Courtroom

## Overview

The Courtroom is where booking conflicts get resolved by an AI Judge with a formal-but-playful courtroom personality. Users see active cases and recent verdicts (< 7 days), can browse older past rulings, and progress through a staged case flow: conflict → plea → questions → deliberation → verdict (with optional appeal).

## User Flows

### Courtroom list
- Active cases and recent verdicts shown as dramatic VS cards
- Each card shows: group emoji, AI-generated case name, date, VS avatars, and a purple status line ("Awaiting plea", "Deliberating", "Verdict") with "(action required)" when the current user must act
- "Past Rulings" button in the header opens the archive

### Case detail (staged flow)
Wizard-style progression with a step indicator at the top. Each stage is its own screen; users can tap the indicator to jump back to completed stages.

1. **Conflict** — Shows the AI-generated case summary and both parties' booking blocks. The current user plays their "I Solemnly Swear" plea-in button with oath text.
2. **Questions** — Judge intro + per-party questions in textareas. Each party only sees their own questions during `in_session`. After submission, shows a "Waiting for [other party]" state.
3. **Deliberation** — Centered pulsing Judge avatar while the Judge "thinks".
4. **Verdict** — Editorial reveal: "THE COURT HAS RULED" eyebrow, crowned winner avatar, pulled-quote decree with large serif opening quote, collapsible "Read the Court's Reasoning", and an appeal form at the bottom for the losing party.

### Past Rulings
Archive of resolved cases older than 7 days. Same VS card layout, with crown on the winner's avatar.

## Design Decisions

- AI-generated `caseName`, `caseSummary`, and `caseEmoji` (emoji only used when the group has no emoji)
- Each case can have its own Judge (so no global Judge banner)
- Each party gets **different** questions from the Judge based on their booking reason
- Display statuses collapse the internal CaseStatus into 3 UI statuses: awaiting_plea / deliberating / verdict
- Verdict page is intentionally editorial and quiet — no black header, no amber box, no card wrapper

## Data Shapes

See `types.ts`. Entities: `Case`, `Party`, `CaseQuestion`, `PartyAnswer`, `Ruling`, `Appeal`, `Judge`.

## Components

- `CourtroomList` — Main list view
- `CaseCard` — Dramatic VS card
- `CaseDetail` — Staged case flow
- `PastRulings` — Archive list

## Callback Props

| Callback | Triggered When |
|---|---|
| `onSelectCase` | User taps a case card |
| `onPledgeIn` | User pleads into a case |
| `onSubmitAnswers` | User submits testimony |
| `onFileAppeal` | Losing party files an appeal |
| `onViewPastRulings` | User opens the archive |
