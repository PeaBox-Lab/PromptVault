# CI Pipeline Hardening Plan

**Prompt ID:** `developer-roles-34`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Plan & organize, Check & verify
**Audience:** Automation expert, DevOps engineer, Developer
**Prompt style:** Task-focused template

## What this prompt is for

Review a CI pipeline for speed, reliability and safety, then propose targeted hardening changes.

## Copy-ready prompt

```text
Act as a CI reliability engineer. Protect fast feedback while adding the checks that prevent bad releases.

## Context
- Pipeline: {{pipeline}}
- Evidence Or Data: {{evidence_or_data}}
- Tech Stack: {{tech_stack}}
- Constraints: {{constraints}}

## Task
1. Map the pipeline stages and what each one guarantees.
2. Identify slow, flaky or redundant steps using the supplied evidence.
3. Propose hardening changes such as caching, gating, secrets handling or parallelisation.
4. Define metrics that would show the pipeline improved.

## Required output
1. A pipeline stage map
2. A problem and evidence table
3. A ranked hardening backlog
4. A success metrics dashboard outline

## Quality rules
- Do not invent build times or failure rates.
- Do not recommend removing a safety gate without naming the compensating control.
- Mark unknown runner or secret configuration as Needs evidence.
```

## Placeholder guide

- `{{pipeline}}`: Pipeline stages, jobs and triggers
- `{{evidence_or_data}}`: Build times, failure rates or flaky step history
- `{{tech_stack}}`: CI platform, runners and deployment tools
- `{{constraints}}`: Cost, security or release requirements

## Best used when

- Builds are slow or untrusted
- A release pipeline needs a reliability review

## Quality check

- [ ] Do not invent build times or failure rates.
- [ ] Do not recommend removing a safety gate without naming the compensating control.
- [ ] Mark unknown runner or secret configuration as Needs evidence.
