# Test Specs: The Courtroom

## User Flow Tests

### Flow 1: Plead Into a Case

1. User sees a card with status "Awaiting plea (action required)"
2. User taps the card → case detail opens on the Conflict stage
3. User reads the case summary and both booking blocks
4. User taps "I Solemnly Swear"
5. **Expected:** `onPledgeIn(caseId)` called; UI advances to the Questions stage

### Flow 2: Submit Testimony

1. User is on the Questions stage with their own questions shown
2. User fills textareas for each question
3. User taps "Submit Testimony"
4. **Expected:** `onSubmitAnswers(caseId, answers)` called; view transitions to "Waiting for [other party]" state

**Failure paths:**
- [ ] Empty answer on a required question → validation error, submit disabled
- [ ] Submitting twice is prevented

### Flow 3: Read a Verdict

1. User taps a case with status "Verdict"
2. Case detail opens on the Verdict stage
3. **Expected:**
   - "THE COURT HAS RULED" eyebrow with gavel ornament
   - Crowned winner avatar, large winner name, "Prevails" label, "over [loser]"
   - Pulled-quote decree with serif opening quote
   - Collapsible "Read the Court's Reasoning" — tap expands inline
   - If current user is the loser: Appeal form at bottom

### Flow 4: File an Appeal

1. User is the losing party viewing the Verdict stage
2. User fills appeal reason → "File Appeal"
3. **Expected:** `onFileAppeal(caseId, reason)` called; case status moves to appeal_in_progress

### Flow 5: Browse Past Rulings

1. User taps "Past Rulings" on the courtroom list
2. **Expected:** Archive opens showing cases > 7 days old with crowned winner avatars

## Empty State Tests

- **No active cases:** Shows "No active cases" message in the active cases section
- **No recent verdicts:** Hides the "Recent Verdicts" section entirely
- **No past rulings:** Archive shows "No past rulings yet" message

## Component Interaction Tests

### CaseCard
- [ ] Shows group/case emoji + AI-generated case name + group name
- [ ] Shows date in the top right (month + day, no weekday)
- [ ] Displays VS layout with avatars and names (no times)
- [ ] Status line is centered and purple
- [ ] Shows "(action required)" suffix when current user must act
- [ ] Shows clock icon + deadline below status for non-verdict cases
- [ ] Hides deadline for verdict cases
- [ ] Shows crown on winning avatar when `showWinner: true`
- [ ] Current user's name renders as "You" in rose

### CaseDetail
- [ ] Step indicator shows all 4 stages with current stage highlighted
- [ ] Completed stages are tappable to jump back
- [ ] Future stages are not tappable
- [ ] Header shows emoji + case name + group name
- [ ] Bottom Back/Next navigation where applicable

### Questions stage
- [ ] Current user only sees their own questions during in_session
- [ ] Both parties' Q&A visible at verdict stage

## Edge Cases

- [ ] Deadline passed with unanswered questions — Judge still rules
- [ ] Waiting state shown when one party has answered but not the other
- [ ] Appeal only available to losing party, only once
- [ ] Long case names truncate on card
- [ ] Case with a party whose userId is not the current user renders their real name

## Accessibility

- [ ] Step indicator announces current stage to screen readers
- [ ] Appeal form has labeled fields
- [ ] Verdict reveal respects reduced-motion preference
- [ ] All interactive elements are keyboard-accessible
