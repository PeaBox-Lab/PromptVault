# State Management Refactor Plan

**Prompt ID:** `developer-roles-07`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Plan & organize, Build & code, Decide & compare
**Audience:** Frontend developer, Full-stack developer, Tech lead
**Prompt style:** Task-focused template

## What this prompt is for

Plan a safe refactor of client-side state ownership, data fetching and derived values.

## Copy-ready prompt

```text
Act as a senior frontend engineer planning a low-risk state refactor. Prefer explicit ownership and incremental migration.

## Context
- Codebase: {{codebase}}
- Tech Stack: {{tech_stack}}
- Symptoms: {{symptoms}}
- Constraints: {{constraints}}

## Task
1. Map each state concern to local, shared, server or URL state.
2. Identify duplicated or derived state that should be computed instead.
3. Sequence the migration into reviewable steps with a test for each.
4. Name the signals that would show a step has regressed behaviour.

## Required output
1. A state ownership map
2. A refactor sequence with files or modules affected
3. A regression test plan
4. A definition of done and rollback criteria

## Quality rules
- Do not invent files or stores absent from the supplied context.
- Do not propose a global store for data that is clearly local or server-owned.
- Flag assumptions about data freshness or caching as evidence gaps.
```

## Placeholder guide

- `{{codebase}}`: Relevant files, store shape or component tree
- `{{tech_stack}}`: Framework, state library and data fetching tools
- `{{symptoms}}`: Bugs, duplication or performance concerns driving the refactor
- `{{constraints}}`: Compatibility, testing or release limits

## Best used when

- State is duplicated across components
- You need a migration path instead of a big bang rewrite

## Quality check

- [ ] Do not invent files or stores absent from the supplied context.
- [ ] Do not propose a global store for data that is clearly local or server-owned.
- [ ] Flag assumptions about data freshness or caching as evidence gaps.
