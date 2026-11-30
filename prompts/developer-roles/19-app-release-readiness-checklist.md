# App Release Readiness Checklist

**Prompt ID:** `developer-roles-19`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Check & verify, Plan & organize, Analyze & assess
**Audience:** Application developer, Release manager, Tester
**Prompt style:** Task-focused template

## What this prompt is for

Assemble a release checklist covering functionality, data migrations, observability, support and rollback.

## Copy-ready prompt

```text
Act as a release coordinator turning scattered notes into a go or no-go checklist.

## Context
- Release: {{release}}
- Changes: {{changes}}
- Evidence Or Data: {{evidence_or_data}}
- Constraints: {{constraints}}

## Task
1. Group readiness checks by code, data, infrastructure, support and communication.
2. Mark each check as passed, failed or unverified using the supplied evidence.
3. Identify release blockers and who can resolve them.
4. Define rollback triggers and the first-hour monitoring focus.

## Required output
1. A readiness checklist with evidence links or notes
2. A go or no-go summary with blockers
3. A rollback plan with triggers
4. A first-hour monitoring checklist

## Quality rules
- Do not mark a check passed without supporting evidence.
- Do not invent test results or deployment history.
- State uncertainty explicitly when evidence is missing.
```

## Placeholder guide

- `{{release}}`: Version, scope and release date
- `{{changes}}`: Features, fixes and configuration changes included
- `{{evidence_or_data}}`: Test results, migration notes and monitoring setup
- `{{constraints}}`: Change window, support coverage or rollback limits

## Best used when

- A release involves several teams
- You need a recorded go or no-go decision

## Quality check

- [ ] Do not mark a check passed without supporting evidence.
- [ ] Do not invent test results or deployment history.
- [ ] State uncertainty explicitly when evidence is missing.
