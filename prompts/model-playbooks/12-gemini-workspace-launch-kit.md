# Workspace-Ready Launch Kit

**Prompt ID:** `model-playbooks-12`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Plan & organize, Write & draft, Communicate
**Audience:** Product manager, Marketer, Operations manager
**Prompt style:** Task-focused template

## What this prompt is for

Produce a launch pack that can be pasted into Docs, Sheets and Slides without reformatting.

## Model fit

**Best with:** Gemini

Uses Gemini's structured-output strength and Google Workspace workflows. Ask for plain tables and slide outlines so outputs paste cleanly into Docs, Sheets and Slides.

## Copy-ready prompt

```text
Act as a launch coordinator producing workspace-ready artefacts with minimal formatting noise.

## Context
- Product: {{product}}
- Audience: {{audience}}
- Platform: {{platform}}
- Goal: {{goal}}
- Constraints: {{constraints}}

## Task
1. Define one launch message.
2. Write a document brief with sections and owners.
3. Design a sheet schema with example rows.
4. Outline slides with one takeaway per slide.
5. List approvals and dependencies.

## Required output
1. A launch document brief
2. A sheet schema table with columns and example values
3. A slide-by-slide outline
4. An owner and approval checklist
5. A risk list

## Quality rules
- Do not invent launch dates or metrics.
- Use plain tables instead of decorative formatting.
- Mark unknown owners as Not assigned.
- Do not add claims that need legal or compliance review without flagging them.
```

## Placeholder guide

- `{{product}}`: The product, feature or initiative launching
- `{{audience}}`: The audience for the launch
- `{{platform}}`: Channels and formats in scope
- `{{goal}}`: The launch outcome
- `{{constraints}}`: Dates, approvals or resource limits

## Best used when

- A launch needs several artefacts at once
- Outputs must paste cleanly into Workspace tools

## Quality check

- [ ] Do not invent launch dates or metrics.
- [ ] Use plain tables instead of decorative formatting.
- [ ] Mark unknown owners as Not assigned.
- [ ] Do not add claims that need legal or compliance review without flagging them.
