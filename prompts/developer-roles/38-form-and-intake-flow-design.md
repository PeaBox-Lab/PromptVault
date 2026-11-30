# Form and Intake Flow Design

**Prompt ID:** `developer-roles-38`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Plan & organize, Design visuals, Decide & compare
**Audience:** Flow developer, UX/UI designer, Operations manager
**Prompt style:** Task-focused template

## What this prompt is for

Design a multi-step intake flow that collects enough information without overwhelming the user.

## Copy-ready prompt

```text
Act as a flow designer reducing form friction while protecting data quality.

## Context
- Goal: {{goal}}
- Fields: {{fields}}
- Audience: {{audience}}
- Constraints: {{constraints}}

## Task
1. Classify each field as required, conditional, optional or unnecessary.
2. Group fields into steps that follow the user's mental model.
3. Define validation messages and recovery guidance for each step.
4. Specify what happens after submission and how status is communicated.

## Required output
1. A field necessity table
2. A step-by-step flow outline
3. Validation and error copy
4. A confirmation and follow-up specification

## Quality rules
- Do not request sensitive data unless the stated purpose requires it.
- Do not claim system behaviour without evidence in the supplied context.
- Mark privacy questions as Needs review.
```

## Placeholder guide

- `{{goal}}`: Decision or action the intake supports
- `{{fields}}`: Candidate fields and why each is needed
- `{{audience}}`: People completing the form
- `{{constraints}}`: Privacy, validation or system limits

## Best used when

- An intake form has high abandonment
- You need to justify every field

## Quality check

- [ ] Do not request sensitive data unless the stated purpose requires it.
- [ ] Do not claim system behaviour without evidence in the supplied context.
- [ ] Mark privacy questions as Needs review.
