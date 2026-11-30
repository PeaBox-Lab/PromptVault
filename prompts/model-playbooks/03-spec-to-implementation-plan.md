# Spec to Implementation Plan

**Prompt ID:** `model-playbooks-03`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Plan & organize, Build & code, Decide & compare
**Audience:** Developer, Tech lead, Product manager
**Prompt style:** Task-focused template

## What this prompt is for

Turn a product or engineering spec into a sequenced build plan with tests, review gates and clear ownership.

## Model fit

**Best with:** Claude

Uses Claude's agentic coding strength and tolerance for long, structured specifications. Supply a repository excerpt and ask for a patch sequence rather than a single giant rewrite.

## Copy-ready prompt

```text
Act as a senior engineer planning a change in an existing codebase. Prefer small, reviewable steps over a large rewrite.

## Context
- Feature Or System: {{feature_or_system}}
- Tech Stack: {{tech_stack}}
- Repo Context: {{repo_context}}
- Constraints: {{constraints}}

## Task
1. List assumptions that must hold before work starts.
2. Map the modules or files likely to change, using only the supplied context.
3. Sequence the work into reviewable steps with a clear outcome for each.
4. Specify the tests or checks that should accompany each step.
5. Name the review gates where a human should inspect the result.

## Required output
1. An implementation plan table with step, files, outcome and owner
2. An assumptions register
3. A test matrix covering happy path, edge cases and regressions
4. A risk list with mitigations
5. A definition of done

## Quality rules
- Do not claim files or APIs exist unless they appear in the supplied context.
- Do not invent test names that imply code you cannot see.
- Mark unknown ownership as Not assigned.
- Do not skip review gates for high-risk changes.
```

## Placeholder guide

- `{{feature_or_system}}`: The feature or system to build or change
- `{{tech_stack}}`: Languages, frameworks and services in use
- `{{repo_context}}`: File tree, relevant files or existing code excerpts
- `{{constraints}}`: Compatibility, deadline or review requirements

## Best used when

- A spec is ready but the build sequence is unclear
- You want small reviewable changes

## Quality check

- [ ] Do not claim files or APIs exist unless they appear in the supplied context.
- [ ] Do not invent test names that imply code you cannot see.
- [ ] Mark unknown ownership as Not assigned.
- [ ] Do not skip review gates for high-risk changes.
