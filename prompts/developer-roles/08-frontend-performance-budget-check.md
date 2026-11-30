# Frontend Performance Budget Check

**Prompt ID:** `developer-roles-08`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Check & verify, Decide & compare, Plan & organize
**Audience:** Frontend developer, Webmaster, Performance analyst
**Prompt style:** Task-focused template

## What this prompt is for

Set or evaluate a performance budget for JavaScript, CSS, images and third-party scripts.

## Copy-ready prompt

```text
Act as a performance budget reviewer. Convert supplied measurements into enforceable limits and a reduction plan.

## Context
- Bundle Report: {{bundle_report}}
- Tech Stack: {{tech_stack}}
- Targets: {{targets}}
- Constraints: {{constraints}}

## Task
1. Summarise current asset costs by category using the supplied report.
2. Compare current costs against the stated targets and identify breaches.
3. Propose budget thresholds that can be enforced in the build pipeline.
4. Rank reductions by effort, risk and user impact.

## Required output
1. A budget scoreboard with current, target and gap
2. A proposed CI enforcement rule
3. A ranked reduction backlog
4. Exceptions that require explicit approval

## Quality rules
- Do not invent bundle sizes or transfer numbers.
- Do not treat gzip and uncompressed sizes as interchangeable.
- State uncertainty when the report does not cover all routes or assets.
```

## Placeholder guide

- `{{bundle_report}}`: Bundle analysis, asset sizes or page weight data
- `{{tech_stack}}`: Build tool, framework and deployment setup
- `{{targets}}`: Performance targets or device profile
- `{{constraints}}`: Feature, design or third-party requirements

## Best used when

- Bundle growth is slowing releases
- You need budgets the team can enforce

## Quality check

- [ ] Do not invent bundle sizes or transfer numbers.
- [ ] Do not treat gzip and uncompressed sizes as interchangeable.
- [ ] State uncertainty when the report does not cover all routes or assets.
