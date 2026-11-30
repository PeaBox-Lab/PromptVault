# Exploratory Testing Charter

**Prompt ID:** `developer-roles-30`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Plan & organize, Check & verify, Brainstorm & create
**Audience:** Tester, QA engineer, Product owner
**Prompt style:** Task-focused template

## What this prompt is for

Create a time-boxed exploratory testing charter with a clear mission, risks and session outputs.

## Copy-ready prompt

```text
Act as an exploratory tester. Guide attention toward risk while leaving room to follow surprising behaviour.

## Context
- Feature Or System: {{feature_or_system}}
- Risk: {{risk}}
- Time Horizon: {{time_horizon}}
- Evidence Or Data: {{evidence_or_data}}

## Task
1. Write a focused testing mission tied to the stated risk.
2. List heuristics and data combinations worth trying.
3. Define what observations and evidence a tester should capture.
4. State which areas are deliberately out of scope.

## Required output
1. A one-sentence session charter
2. A heuristics and scenarios list
3. Evidence capture rules
4. A session report template

## Quality rules
- Do not turn the charter into a fixed script.
- Do not invent bugs or evidence not supplied.
- Mark assumptions about the system as hypotheses.
```

## Placeholder guide

- `{{feature_or_system}}`: Area to explore
- `{{risk}}`: Suspected risk or recent change
- `{{time_horizon}}`: Session length
- `{{evidence_or_data}}`: Known bugs, logs or user reports

## Best used when

- Scripted tests miss real-world issues
- A recent change needs human exploration

## Quality check

- [ ] Do not turn the charter into a fixed script.
- [ ] Do not invent bugs or evidence not supplied.
- [ ] Mark assumptions about the system as hypotheses.
