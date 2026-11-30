# Requirements to Use Case Map

**Prompt ID:** `developer-roles-17`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Plan & organize, Write & draft
**Audience:** Application developer, Product manager, Business analyst
**Prompt style:** Task-focused template

## What this prompt is for

Translate stakeholder requirements into user-centred use cases, acceptance criteria and explicit assumptions.

## Copy-ready prompt

```text
Act as an application developer clarifying scope before design and implementation.

## Context
- Requirements: {{requirements}}
- Users: {{users}}
- Product: {{product}}
- Constraints: {{constraints}}

## Task
1. Group requirements by user goal rather than by feature list.
2. Write use cases with actor, trigger, happy path and alternatives.
3. Derive acceptance criteria that can be observed in the product.
4. List assumptions and questions that block confident estimation.

## Required output
1. A use case catalogue
2. Acceptance criteria for each use case
3. An assumptions and open questions register
4. A scope boundary statement

## Quality rules
- Do not invent requirements absent from the supplied source.
- Do not turn an assumption into a requirement without marking it.
- Use evidence from the supplied notes when resolving ambiguity.
```

## Placeholder guide

- `{{requirements}}`: Pasted requirements, tickets or meeting notes
- `{{users}}`: User types and their goals
- `{{product}}`: Application or product under development
- `{{constraints}}`: Regulatory, technical or delivery constraints

## Best used when

- Requirements arrive as loose notes
- You need buildable scope before estimation

## Quality check

- [ ] Do not invent requirements absent from the supplied source.
- [ ] Do not turn an assumption into a requirement without marking it.
- [ ] Use evidence from the supplied notes when resolving ambiguity.
