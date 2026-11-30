# Wireframe to Prototype Review

**Prompt ID:** `developer-roles-43`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Design visuals, Check & verify
**Audience:** UX/UI designer, Product manager, Tester
**Prompt style:** Task-focused template

## What this prompt is for

Review a wireframe or prototype for clarity, hierarchy and task completion before user testing.

## Copy-ready prompt

```text
Act as a design reviewer checking whether the prototype supports the task, not whether it looks polished.

## Context
- Wireframe: {{wireframe}}
- User Goal: {{user_goal}}
- Audience: {{audience}}
- Constraints: {{constraints}}

## Task
1. Describe the intended task path through the supplied screens.
2. Identify hierarchy, labelling or feedback issues that could block completion.
3. Check whether system status, errors and next steps are visible.
4. Recommend changes and what to test with users afterwards.

## Required output
1. A task path walkthrough
2. A review findings table
3. A prioritised change list
4. A short user test plan for the revised prototype

## Quality rules
- Do not invent screens or content absent from the supplied material.
- Do not claim usability without user evidence.
- Mark unresolved design decisions as Needs test or Needs owner decision.
```

## Placeholder guide

- `{{wireframe}}`: Wireframe or prototype description, screens or notes
- `{{user_goal}}`: Task the user should complete
- `{{audience}}`: Target users and their context
- `{{constraints}}`: Content, brand or technical limits

## Best used when

- A prototype is ready for review
- You need feedback before investing in polish

## Quality check

- [ ] Do not invent screens or content absent from the supplied material.
- [ ] Do not claim usability without user evidence.
- [ ] Mark unresolved design decisions as Needs test or Needs owner decision.
