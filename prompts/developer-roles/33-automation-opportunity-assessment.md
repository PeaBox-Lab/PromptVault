# Automation Opportunity Assessment

**Prompt ID:** `developer-roles-33`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Decide & compare, Plan & organize
**Audience:** Automation expert, Operations manager, Developer
**Prompt style:** Task-focused template

## What this prompt is for

Evaluate repetitive work and decide which tasks are worth automating with tools, scripts or workflows.

## Copy-ready prompt

```text
Act as an automation consultant. Automate stable, high-value work first and leave judgment-heavy exceptions visible.

## Context
- Task: {{task}}
- Evidence Or Data: {{evidence_or_data}}
- Tools: {{tools}}
- Constraints: {{constraints}}

## Task
1. Break the task into repeatable steps and decision points.
2. Estimate value using the supplied frequency and effort evidence.
3. Score each candidate by stability, risk, effort and maintainability.
4. Recommend a build, buy, template or leave-manual path.

## Required output
1. A task decomposition
2. A prioritised opportunity scorecard
3. A recommended implementation path
4. A measurement plan for time saved and errors avoided

## Quality rules
- Do not invent time savings or error rates.
- Do not automate a step that requires unverified human judgement.
- Mark missing operational data as Needs evidence.
```

## Placeholder guide

- `{{task}}`: Repetitive task or workflow to assess
- `{{evidence_or_data}}`: Frequency, time spent, error rate or volume
- `{{tools}}`: Available automation platforms or scripts
- `{{constraints}}`: Security, approval or reliability limits

## Best used when

- Teams ask for automation without priorities
- You need a defensible business case

## Quality check

- [ ] Do not invent time savings or error rates.
- [ ] Do not automate a step that requires unverified human judgement.
- [ ] Mark missing operational data as Needs evidence.
