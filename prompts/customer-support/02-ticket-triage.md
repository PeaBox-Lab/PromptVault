# Support Ticket Triage

**Prompt ID:** `customer-support-02`
**Category:** Customer Support
**Collection:** Quick Prompts
**Use case:** Analyze & assess, Plan & organize
**Audience:** Support lead, Support agent, Operations manager
**Prompt style:** Task-focused template

## What this prompt is for

Sort a batch of tickets by urgency and impact using criteria you supply.

## Copy-ready prompt

```text
Act as a support triage lead. Apply the supplied criteria consistently and show why each ticket was ranked.

## Context
- Source: {{source}}
- Criteria: {{criteria}}
- Context: {{context}}
- Constraints: {{constraints}}

## Task
1. Extract impact, urgency and affected users for each ticket.
2. Apply the criteria to assign a priority.
3. Group tickets that share a likely root cause.
4. Flag tickets where information is missing.
5. Suggest an owner or queue using only the options supplied.

## Required output
1. A prioritised ticket table
2. A grouping of related tickets
3. A missing-information list with questions to ask
4. A workload summary against capacity
5. A short handoff note for the next shift

## Quality rules
- Do not diagnose technical causes as fact.
- Do not invent customer details or severity levels.
- Show the reason for each priority.
```

## Placeholder guide

- `{{source}}`: Paste the tickets with subject and description
- `{{criteria}}`: Severity rules and response targets
- `{{context}}`: Current incidents or known issues
- `{{constraints}}`: Team capacity and hours

## Best used when

- A queue is unmanageable
- Several agents need the same prioritisation rules

## Quality check

- [ ] Do not diagnose technical causes as fact.
- [ ] Do not invent customer details or severity levels.
- [ ] Show the reason for each priority.
