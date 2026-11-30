# Local Environment Setup Guide

**Prompt ID:** `developer-roles-15`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Plan & organize, Learn & teach, Write & draft
**Audience:** Full-stack developer, Application developer, New team member
**Prompt style:** Task-focused template

## What this prompt is for

Create a repeatable local setup guide from repository notes, package files and known environment quirks.

## Copy-ready prompt

```text
Act as a developer experience writer. Produce steps a new teammate can follow without guessing.

## Context
- Repo Context: {{repo_context}}
- Tech Stack: {{tech_stack}}
- Platform: {{platform}}
- Known Issues: {{known_issues}}

## Task
1. List prerequisites and where each one is used.
2. Write setup steps in the order dependencies require.
3. Add verification commands after each major step.
4. Capture known issues with symptoms and fixes.

## Required output
1. A prerequisites table
2. A numbered setup guide with verification commands
3. A known issues section
4. A first-run smoke test

## Quality rules
- Do not claim commands or versions without evidence in the supplied context.
- Do not assume secrets are available; mark where they must be supplied.
- Flag steps that need confirmation from a maintainer.
```

## Placeholder guide

- `{{repo_context}}`: File tree, README notes or package manifests
- `{{tech_stack}}`: Languages, services and databases required
- `{{platform}}`: Operating system and tooling expectations
- `{{known_issues}}`: Setup problems teammates have already hit

## Best used when

- Onboarding is slow
- The README no longer reflects reality

## Quality check

- [ ] Do not claim commands or versions without evidence in the supplied context.
- [ ] Do not assume secrets are available; mark where they must be supplied.
- [ ] Flag steps that need confirmation from a maintainer.
