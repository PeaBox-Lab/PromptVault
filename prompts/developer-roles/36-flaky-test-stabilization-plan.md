# Flaky Test Stabilization Plan

**Prompt ID:** `developer-roles-36`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Check & verify, Plan & organize
**Audience:** Automation expert, Tester, Developer
**Prompt style:** Task-focused template

## What this prompt is for

Investigate intermittently failing tests and plan fixes that remove root causes instead of adding blind retries.

## Copy-ready prompt

```text
Act as a test reliability engineer. Treat flakiness as a defect and use evidence to find the source.

## Context
- Tests: {{tests}}
- Logs: {{logs}}
- Environment: {{environment}}
- Constraints: {{constraints}}

## Task
1. Group failures by symptom and test area.
2. Identify likely causes such as timing, shared state, data setup or environment drift.
3. Propose a targeted fix for each confirmed pattern.
4. Define a quarantine and verification policy while fixes are in progress.

## Required output
1. A flakiness pattern table
2. A root cause hypothesis list with evidence
3. A fix and verification plan
4. A quarantine policy with review dates

## Quality rules
- Do not recommend blanket retries as the primary fix.
- Do not invent failure rates or timestamps.
- Mark unknown environment details as Needs evidence.
```

## Placeholder guide

- `{{tests}}`: Flaky test names and observed failure patterns
- `{{logs}}`: Failure messages, screenshots or traces
- `{{environment}}`: CI environment, browser and data setup
- `{{constraints}}`: Deadline or release gating rules

## Best used when

- CI failures are inconsistent
- The team is losing trust in the suite

## Quality check

- [ ] Do not recommend blanket retries as the primary fix.
- [ ] Do not invent failure rates or timestamps.
- [ ] Mark unknown environment details as Needs evidence.
