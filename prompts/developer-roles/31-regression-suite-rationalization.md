# Regression Suite Rationalization Plan

**Prompt ID:** `developer-roles-31`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Decide & compare, Plan & organize
**Audience:** Tester, Automation expert, Engineering manager
**Prompt style:** Task-focused template

## What this prompt is for

Review a slow regression suite and propose what to keep, merge, automate or remove.

## Copy-ready prompt

```text
Act as a QA lead reducing suite cost without losing meaningful signal.

## Context
- Suite: {{suite}}
- Evidence Or Data: {{evidence_or_data}}
- Risk: {{risk}}
- Constraints: {{constraints}}

## Task
1. Group tests by the risk they protect and the layer they exercise.
2. Identify duplication, flakiness and low-signal tests using supplied evidence.
3. Propose keep, merge, automate, tag or retire actions for each group.
4. Define a review cadence to prevent the suite from growing unchecked.

## Required output
1. A test group inventory
2. An action table with rationale
3. A target CI runtime and gating strategy
4. A governance checklist

## Quality rules
- Do not recommend removing a test that protects a stated critical risk without a replacement.
- Do not invent failure rates or runtimes.
- Mark missing evidence as Needs data.
```

## Placeholder guide

- `{{suite}}`: Test names, categories or suite structure
- `{{evidence_or_data}}`: Runtime, failure history and defect escape data
- `{{risk}}`: Business-critical areas that must stay covered
- `{{constraints}}`: CI time, maintenance capacity or tooling limits

## Best used when

- CI is slow or unreliable
- The suite has grown without pruning

## Quality check

- [ ] Do not recommend removing a test that protects a stated critical risk without a replacement.
- [ ] Do not invent failure rates or runtimes.
- [ ] Mark missing evidence as Needs data.
