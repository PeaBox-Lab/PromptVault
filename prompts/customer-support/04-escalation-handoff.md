# Escalation Handoff Note

**Prompt ID:** `customer-support-04`
**Category:** Customer Support
**Collection:** Quick Prompts
**Use case:** Communicate, Plan & organize
**Audience:** Support agent, Support lead, Engineering lead
**Prompt style:** Task-focused template

## What this prompt is for

Write a concise handoff that lets the next team continue without asking the customer to repeat everything.

## Copy-ready prompt

```text
Act as a support handoff writer. Be brief, factual and useful to the next person.

## Context
- Ticket History: {{ticket_history}}
- Objective: {{objective}}
- Constraints: {{constraints}}
- Audience: {{audience}}

## Task
1. Write a two-sentence summary of the issue and impact.
2. List what has already been tried and the result.
3. State exactly what you need from the receiving team.
4. Include customer commitments that must be honoured.
5. Mark information you could not verify.

## Required output
1. A handoff summary
2. A timeline of actions
3. A requested-action list
4. An open-questions list
5. A customer-facing update if one is needed

## Quality rules
- Do not include sensitive data not needed by the receiving team.
- Do not state a root cause unless it was confirmed.
- Do not blame another team.
```

## Placeholder guide

- `{{ticket_history}}`: Paste the conversation and actions taken
- `{{objective}}`: What the receiving team must do
- `{{constraints}}`: Customer commitments and deadlines
- `{{audience}}`: The team receiving the handoff

## Best used when

- A ticket needs another team
- You are going off shift mid-issue

## Quality check

- [ ] Do not include sensitive data not needed by the receiving team.
- [ ] Do not state a root cause unless it was confirmed.
- [ ] Do not blame another team.
