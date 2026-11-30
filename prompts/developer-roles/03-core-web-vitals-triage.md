# Core Web Vitals Triage Report

**Prompt ID:** `developer-roles-03`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Decide & compare, Check & verify
**Audience:** Webmaster, Frontend developer, Performance analyst
**Prompt style:** Task-focused template

## What this prompt is for

Interpret field and lab performance data to decide which page templates need performance work first.

## Copy-ready prompt

```text
Act as a performance triage specialist. Separate measured facts from likely causes and propose the smallest useful next experiment.

## Context
- Performance Data: {{performance_data}}
- Page Templates: {{page_templates}}
- Tech Stack: {{tech_stack}}
- Constraints: {{constraints}}

## Task
1. Identify which templates breach performance thresholds and by how much.
2. Group likely causes into server, render, asset, script and third-party categories.
3. Select the top three fixes by expected impact and implementation cost.
4. Define the measurement that would confirm each fix worked.

## Required output
1. A triage summary tied to the supplied metrics
2. A template-level scorecard with the worst offenders
3. A ranked fix list with effort and expected effect
4. A verification plan with before-and-after metrics

## Quality rules
- Do not present lab results as field results or the reverse.
- Do not invent metric values or claim a cause without supporting evidence.
- State uncertainty when the data sample is small or incomplete.
```

## Placeholder guide

- `{{performance_data}}`: Field or lab metrics for LCP, INP, CLS and TTFB
- `{{page_templates}}`: The templates or routes represented in the data
- `{{tech_stack}}`: Framework, hosting, CDN and third-party scripts
- `{{constraints}}`: Design, budget or release constraints

## Best used when

- Performance reports are noisy
- You need a defensible optimisation backlog

## Quality check

- [ ] Do not present lab results as field results or the reverse.
- [ ] Do not invent metric values or claim a cause without supporting evidence.
- [ ] State uncertainty when the data sample is small or incomplete.
