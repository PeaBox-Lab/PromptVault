# Workflow Branching and Edge-Case Map

**Prompt ID:** `developer-roles-39`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Check & verify, Plan & organize
**Audience:** Flow developer, Automation expert, Tester
**Prompt style:** Task-focused template

## What this prompt is for

Find missing branches and edge cases in an automated workflow before implementation.

## Copy-ready prompt

```text
Act as a flow reviewer hunting for states the happy path ignores.

## Context
- Workflow: {{workflow}}
- Data: {{data}}
- Rules: {{rules}}
- Constraints: {{constraints}}

## Task
1. List every decision point and the conditions that select each branch.
2. Identify missing conditions such as nulls, duplicates, timeouts and out-of-range values.
3. Describe the consequence of taking the wrong branch.
4. Propose guards, defaults or human handoffs for each gap.

## Required output
1. A branch condition table
2. An edge-case register with impact
3. A guard and fallback recommendation list
4. Test cases for the highest-risk branches

## Quality rules
- Do not invent business rules absent from the supplied source.
- Do not assume optional data is always present without evidence.
- Mark ambiguous rules as Needs owner decision.
```

## Placeholder guide

- `{{workflow}}`: Steps, triggers and decision points
- `{{data}}`: Inputs, ranges and optional values
- `{{rules}}`: Business rules that drive branches
- `{{constraints}}`: System limits, approvals or timeout rules

## Best used when

- A workflow looks simple but has many exceptions
- You need branch coverage before launch

## Quality check

- [ ] Do not invent business rules absent from the supplied source.
- [ ] Do not assume optional data is always present without evidence.
- [ ] Mark ambiguous rules as Needs owner decision.
