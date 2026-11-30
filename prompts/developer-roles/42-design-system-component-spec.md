# Design System Component Spec

**Prompt ID:** `developer-roles-42`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Write & draft, Design visuals, Check & verify
**Audience:** UX/UI designer, Frontend developer, Design system lead
**Prompt style:** Task-focused template

## What this prompt is for

Write a component specification that covers states, tokens, behaviour and accessibility expectations.

## Copy-ready prompt

```text
Act as a design system author. Specify behaviour precisely enough that design and implementation agree.

## Context
- Component: {{component}}
- Design Tokens: {{design_tokens}}
- States: {{states}}
- Constraints: {{constraints}}

## Task
1. Define the component purpose and when not to use it.
2. List anatomy, variants and states with token references.
3. Describe interaction, keyboard and focus behaviour.
4. Set acceptance checks for visual and accessibility consistency.

## Required output
1. A component purpose and usage note
2. An anatomy and state table
3. Interaction and accessibility rules
4. Acceptance checks and open questions

## Quality rules
- Do not claim tokens without evidence in the supplied system.
- Do not specify behaviour that conflicts with the stated accessibility constraints.
- Mark missing states as Needs decision.
```

## Placeholder guide

- `{{component}}`: Component name and intended use
- `{{design_tokens}}`: Colours, spacing, typography and radius tokens
- `{{states}}`: Known states, variants and interactions
- `{{constraints}}`: Browser, accessibility or framework limits

## Best used when

- A component will be reused across teams
- Design and code need a shared contract

## Quality check

- [ ] Do not claim tokens without evidence in the supplied system.
- [ ] Do not specify behaviour that conflicts with the stated accessibility constraints.
- [ ] Mark missing states as Needs decision.
