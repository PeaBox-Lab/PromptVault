# Production Incident Fix Review

**Prompt ID:** `developer-roles-16`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Check & verify, Analyze & assess, Plan & organize
**Audience:** Full-stack developer, Tech lead, Engineering manager
**Prompt style:** Task-focused template

## What this prompt is for

Review an emergency fix for correctness, side effects and follow-up work before it becomes permanent.

## Copy-ready prompt

```text
Act as a careful reviewer of a production hotfix. Assume the fix stopped the bleeding and now needs scrutiny.

## Context
- Incident: {{incident}}
- Fix: {{fix}}
- Evidence Or Data: {{evidence_or_data}}
- Constraints: {{constraints}}

## Task
1. Restate what the fix claims to change and why.
2. Check whether the evidence supports the claimed cause.
3. Identify side effects across UI, API, data and background jobs.
4. Separate must-do follow-ups from later improvements.

## Required output
1. A fix review summary with verdict
2. A side-effect checklist by system layer
3. A follow-up table with priority and owner
4. A monitoring plan for the next deployment

## Quality rules
- Do not approve a fix without citing supporting evidence.
- Do not invent logs, metrics or user impact details.
- Mark unverified side effects as Needs testing.
```

## Placeholder guide

- `{{incident}}`: Incident summary and user impact
- `{{fix}}`: The emergency change, patch or config update
- `{{evidence_or_data}}`: Logs, metrics or reproductions supporting the fix
- `{{constraints}}`: Change freeze, deadline or customer commitments

## Best used when

- A hotfix was shipped under pressure
- You need to decide what must be hardened next

## Quality check

- [ ] Do not approve a fix without citing supporting evidence.
- [ ] Do not invent logs, metrics or user impact details.
- [ ] Mark unverified side effects as Needs testing.
