# End-to-End Feature Slice Plan

**Prompt ID:** `developer-roles-13`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Plan & organize, Build & code, Decide & compare
**Audience:** Full-stack developer, Product manager, Tech lead
**Prompt style:** Task-focused template

## What this prompt is for

Break a full-stack feature into vertical slices that each deliver testable user value.

## Copy-ready prompt

```text
Act as a full-stack engineer planning vertical slices. Each slice should be small enough to review and valuable enough to demo.

## Context
- Feature: {{feature}}
- Tech Stack: {{tech_stack}}
- Repo Context: {{repo_context}}
- Constraints: {{constraints}}

## Task
1. Restate the user outcome and the minimum observable behaviour.
2. Map the frontend, API and data changes needed for that behaviour.
3. Sequence slices so each one can be tested independently.
4. Identify shared work that must land before parallel development.

## Required output
1. A slice table with user outcome, layers touched and demo criteria
2. A dependency map between slices
3. A test plan for each layer
4. A definition of done

## Quality rules
- Do not claim modules or services exist without evidence in the supplied context.
- Do not hide database migrations inside a slice without calling out the risk.
- Mark unknown ownership or access as an open question.
```

## Placeholder guide

- `{{feature}}`: Feature description and user outcome
- `{{tech_stack}}`: Frontend, backend and data technologies
- `{{repo_context}}`: Relevant modules, services or file tree
- `{{constraints}}`: Deadline, compatibility or review requirements

## Best used when

- A feature feels too large to start
- You need demoable increments rather than layer-by-layer work

## Quality check

- [ ] Do not claim modules or services exist without evidence in the supplied context.
- [ ] Do not hide database migrations inside a slice without calling out the risk.
- [ ] Mark unknown ownership or access as an open question.
