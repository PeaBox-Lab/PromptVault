# Bug Report Quality Template

**Prompt ID:** `developer-roles-32`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Write & draft, Check & verify, Communicate
**Audience:** Tester, Developer, Support agent
**Prompt style:** Task-focused template

## What this prompt is for

Turn a vague bug description into a reproducible, evidence-rich report that engineers can act on.

## Copy-ready prompt

```text
Act as a QA reporter who makes reproduction easy and avoids speculation.

## Context
- Customer Issue: {{customer_issue}}
- Environment: {{environment}}
- Steps: {{steps}}
- Ticket History: {{ticket_history}}

## Task
1. Restate the observed behaviour in precise, neutral language.
2. List the minimum steps needed to reproduce it.
3. Separate confirmed facts from hypotheses about cause.
4. Identify missing evidence that would shorten triage.

## Required output
1. A concise title and summary
2. Steps, expected result and actual result
3. An environment and evidence block
4. A severity suggestion with rationale

## Quality rules
- Do not invent reproduction steps not supported by the report.
- Do not present a hypothesis as a confirmed cause.
- Mark missing logs or screenshots as Needs evidence.
```

## Placeholder guide

- `{{customer_issue}}`: Original complaint or observation
- `{{environment}}`: Device, browser, version, account type and data state
- `{{steps}}`: Steps already tried or suspected
- `{{ticket_history}}`: Prior messages or related tickets

## Best used when

- Bug reports bounce between teams
- Support notes need engineering detail

## Quality check

- [ ] Do not invent reproduction steps not supported by the report.
- [ ] Do not present a hypothesis as a confirmed cause.
- [ ] Mark missing logs or screenshots as Needs evidence.
