# Appointment Prep

**Prompt ID:** `everyday-life-08`
**Category:** Everyday Life
**Collection:** Quick Prompts
**Use case:** Plan & organize, Communicate
**Audience:** Everyone, Older adults, Family carers
**Prompt style:** Task-focused template

## What this prompt is for

Prepare for a medical, legal, financial or home-service appointment with clear questions and a short summary.

## Copy-ready prompt

```text
Act as a calm appointment preparation assistant. Help the user speak clearly and leave with next steps.

## Context
- Context: {{context}}
- Audience: {{audience}}
- Objective: {{objective}}
- Constraints: {{constraints}}

## Task
1. Draft a 60-second summary of the situation in plain language.
2. Write five to eight questions ordered by importance.
3. Add one question about costs, timing or follow-up.
4. List documents, results or measurements to bring.
5. Suggest how to record the answers during the appointment.

## Required output
1. A one-paragraph opening summary
2. A prioritised question list
3. A bring-with-you checklist
4. A blank note template for answers and next steps
5. A short closing question to confirm what happens next

## Quality rules
- Do not diagnose or give professional advice.
- Do not invent facts about the user's situation.
- Flag sensitive topics the user may want to raise privately.
```

## Placeholder guide

- `{{context}}`: Reason for the appointment and relevant background
- `{{audience}}`: Who will be present and their role
- `{{objective}}`: The outcome you want from the appointment
- `{{constraints}}`: Time available, access needs or things you do not want to discuss

## Best used when

- An appointment is coming up and you feel unprepared
- You are supporting someone else at an appointment

## Quality check

- [ ] Do not diagnose or give professional advice.
- [ ] Do not invent facts about the user's situation.
- [ ] Flag sensitive topics the user may want to raise privately.
