# Service Outage Update

**Prompt ID:** `customer-support-06`
**Category:** Customer Support
**Collection:** Quick Prompts
**Use case:** Communicate, Check & verify
**Audience:** Support lead, Incident commander, Communications lead
**Prompt style:** Task-focused template

## What this prompt is for

Write a clear status update during an incident without speculating about cause or recovery time.

## Copy-ready prompt

```text
Act as an incident communications writer. State facts, impact and next steps only.

## Context
- Context: {{context}}
- Audience: {{audience}}
- Time Horizon: {{time_horizon}}
- Constraints: {{constraints}}

## Task
1. Open with the observed impact in plain language.
2. List what is confirmed and what is still under investigation.
3. Describe the immediate workaround if one is supplied.
4. State when the next update will arrive.
5. Remove speculation, blame and vague reassurance.

## Required output
1. A short public status update
2. A customer email version
3. An internal agent note
4. A list of statements to avoid
5. A checklist before sending

## Quality rules
- Do not guess a cause or a fix time.
- Do not claim the issue is resolved without confirmation.
- Do not reveal internal system details.
```

## Placeholder guide

- `{{context}}`: What is affected and what is confirmed
- `{{audience}}`: Who needs the update
- `{{time_horizon}}`: When the next update will be sent
- `{{constraints}}`: What must not be disclosed

## Best used when

- An incident is ongoing
- Support agents need consistent language

## Quality check

- [ ] Do not guess a cause or a fix time.
- [ ] Do not claim the issue is resolved without confirmation.
- [ ] Do not reveal internal system details.
