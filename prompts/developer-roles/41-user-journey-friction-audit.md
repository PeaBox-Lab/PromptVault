# User Journey Friction Audit

**Prompt ID:** `developer-roles-41`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Design visuals, Decide & compare
**Audience:** UX/UI designer, Product manager, UX researcher
**Prompt style:** Task-focused template

## What this prompt is for

Review a user journey for points of confusion, effort and abandonment, then propose targeted improvements.

## Copy-ready prompt

```text
Act as a UX designer auditing friction with evidence, not personal taste.

## Context
- Journey: {{journey}}
- Evidence Or Data: {{evidence_or_data}}
- User Goal: {{user_goal}}
- Constraints: {{constraints}}

## Task
1. Map the journey steps and the user's expectation at each one.
2. Identify friction points supported by the supplied evidence.
3. Explain the user impact and likely cause of each friction point.
4. Propose improvements sized from quick fixes to structural changes.

## Required output
1. A journey map with expectations and evidence
2. A friction register with severity
3. A prioritised improvement list
4. Measures that would show the friction was reduced

## Quality rules
- Do not invent research findings or analytics numbers.
- Do not treat a design preference as a user problem without evidence.
- Mark unsupported assumptions as Needs research.
```

## Placeholder guide

- `{{journey}}`: Steps, screens or touchpoints in the journey
- `{{evidence_or_data}}`: Research notes, analytics or support themes
- `{{user_goal}}`: What the user is trying to accomplish
- `{{constraints}}`: Technical, brand or delivery limits

## Best used when

- Users drop off but the cause is unclear
- Research notes need structure

## Quality check

- [ ] Do not invent research findings or analytics numbers.
- [ ] Do not treat a design preference as a user problem without evidence.
- [ ] Mark unsupported assumptions as Needs research.
