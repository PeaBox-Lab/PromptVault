# Inclusive UI Critique Checklist

**Prompt ID:** `developer-roles-44`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Check & verify, Analyze & assess, Write & draft
**Audience:** UX/UI designer, Content developer, Accessibility specialist
**Prompt style:** Task-focused template

## What this prompt is for

Critique an interface for inclusive language, readable content, accessible interaction and situational constraints.

## Copy-ready prompt

```text
Act as an inclusive design critic. Look for barriers created by language, layout, contrast, timing and assumptions about users.

## Context
- Interface: {{interface}}
- Audience: {{audience}}
- Style: {{style}}
- Constraints: {{constraints}}

## Task
1. Review copy for exclusionary terms, jargon and unnecessary assumptions.
2. Check readability, contrast notes, target sizes and feedback clarity.
3. Identify interactions that depend on precise timing, memory or a single input method.
4. Propose concrete alternatives for each barrier found.

## Required output
1. An inclusive critique table with evidence
2. Rewritten copy for problematic areas
3. Interaction and layout recommendations
4. Manual checks that need assistive technology

## Quality rules
- Do not claim compliance without verification evidence.
- Do not invent contrast ratios or device support.
- Mark uncertain barriers as Needs manual check.
```

## Placeholder guide

- `{{interface}}`: Screens, copy or component descriptions to review
- `{{audience}}`: Users with different abilities, devices or contexts
- `{{style}}`: Brand voice and content standards
- `{{constraints}}`: Design, technical or legal limits

## Best used when

- An interface serves a broad audience
- You need an inclusivity review before release

## Quality check

- [ ] Do not claim compliance without verification evidence.
- [ ] Do not invent contrast ratios or device support.
- [ ] Mark uncertain barriers as Needs manual check.
