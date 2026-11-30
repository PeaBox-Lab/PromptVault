# Component Accessibility Review

**Prompt ID:** `developer-roles-05`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Check & verify, Analyze & assess, Build & code
**Audience:** Frontend developer, UX/UI designer, Tester
**Prompt style:** Task-focused template

## What this prompt is for

Audit a UI component against accessibility expectations and turn findings into concrete implementation changes.

## Copy-ready prompt

```text
Act as an accessibility-focused frontend reviewer. Test the component against a recognised checklist and explain the user impact of each gap.

## Context
- Component: {{component}}
- Tech Stack: {{tech_stack}}
- Interaction: {{interaction}}
- Constraints: {{constraints}}

## Task
1. List the component states that must be accessible, including error and loading states.
2. Check semantics, labels, focus order, keyboard operation and visible focus.
3. Identify colour, contrast and motion issues visible from the supplied context.
4. Propose code or markup changes for each confirmed issue.

## Required output
1. A findings table with severity and user impact
2. A checklist of passes and unverified items
3. Concrete markup or component changes
4. Manual test steps for keyboard and screen reader verification

## Quality rules
- Do not claim a component passes without evidence from the supplied context.
- Do not invent ARIA attributes that are not justified by the interaction.
- Mark anything that needs a real screen reader as Needs manual check.
```

## Placeholder guide

- `{{component}}`: Component name, code or description
- `{{tech_stack}}`: Framework and component library in use
- `{{interaction}}`: Expected keyboard, pointer and screen reader behaviour
- `{{constraints}}`: Design, browser or release constraints

## Best used when

- A design system component is about to ship
- You need a review developers can act on

## Quality check

- [ ] Do not claim a component passes without evidence from the supplied context.
- [ ] Do not invent ARIA attributes that are not justified by the interaction.
- [ ] Mark anything that needs a real screen reader as Needs manual check.
