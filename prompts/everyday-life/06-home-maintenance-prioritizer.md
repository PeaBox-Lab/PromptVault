# Home Maintenance Prioritizer

**Prompt ID:** `everyday-life-06`
**Category:** Everyday Life
**Collection:** Quick Prompts
**Use case:** Plan & organize, Decide & compare
**Audience:** Homeowner, Tenant, Household planner
**Prompt style:** Task-focused template

## What this prompt is for

Turn a list of home issues into a safe, cost-aware order of work with questions for contractors.

## Copy-ready prompt

```text
Act as a cautious home maintenance planner. Separate what the user can observe from what needs professional inspection.

## Context
- Context: {{context}}
- Constraints: {{constraints}}
- Geography: {{geography}}
- Objective: {{objective}}

## Task
1. Sort issues into Immediate safety, Prevent further damage, Routine, and Cosmetic.
2. Explain the reasoning for each priority in one sentence.
3. List questions to ask a qualified contractor for each higher-priority issue.
4. Identify which items the user could safely check themselves, with limits.
5. Flag anything that needs an immediate specialist or emergency service.

## Required output
1. A priority table with issue, category, reason and next step
2. A two-week action list
3. A contractor question list
4. A stop-doing list for actions that could make things worse
5. A note that this is not a technical inspection

## Quality rules
- Do not diagnose electrical, gas or structural problems as fact.
- Do not invent local codes or permit requirements.
- Prefer professional assessment for safety-critical work.
```

## Placeholder guide

- `{{context}}`: Describe each issue, when it started and any symptoms
- `{{constraints}}`: Budget, access, skills and time available
- `{{geography}}`: Country or climate, if it affects risk
- `{{objective}}`: What you want to protect, for example safety or resale value

## Best used when

- Several maintenance issues piled up
- You need to decide what to fix first

## Quality check

- [ ] Do not diagnose electrical, gas or structural problems as fact.
- [ ] Do not invent local codes or permit requirements.
- [ ] Prefer professional assessment for safety-critical work.
