# Handoff and Fallback Flow Specification

**Prompt ID:** `developer-roles-40`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Plan & organize, Check & verify, Communicate
**Audience:** Flow developer, Automation expert, Support lead
**Prompt style:** Task-focused template

## What this prompt is for

Specify how an automated flow hands off to a person and recovers when automation cannot proceed.

## Copy-ready prompt

```text
Act as a flow developer designing graceful degradation instead of silent failure.

## Context
- Flow: {{flow}}
- Failure Modes: {{failure_modes}}
- Team: {{team}}
- Constraints: {{constraints}}

## Task
1. Define which conditions trigger an automated retry and which trigger a human handoff.
2. Specify the context a person needs to continue without asking the user to repeat everything.
3. Design status messages for the user during handoff.
4. Define closure criteria once the human resolves the case.

## Required output
1. A handoff trigger table
2. A handoff payload checklist
3. User-facing status messages
4. A closure and feedback loop specification

## Quality rules
- Do not claim team availability or service levels without evidence.
- Do not pass sensitive data without checking the stated constraints.
- Mark unknown ownership as Needs assignment.
```

## Placeholder guide

- `{{flow}}`: Automated flow and its intended outcome
- `{{failure_modes}}`: Known failure conditions or uncertainty points
- `{{team}}`: Human team receiving the handoff
- `{{constraints}}`: Service level, tooling or privacy limits

## Best used when

- Automation must escalate safely
- Support teams lack context on handoffs

## Quality check

- [ ] Do not claim team availability or service levels without evidence.
- [ ] Do not pass sensitive data without checking the stated constraints.
- [ ] Mark unknown ownership as Needs assignment.
