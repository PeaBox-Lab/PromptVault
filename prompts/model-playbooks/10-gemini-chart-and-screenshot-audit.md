# Chart and Screenshot Audit

**Prompt ID:** `model-playbooks-10`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Check & verify, Analyze & assess, Summarize & extract
**Audience:** Analyst, Designer, Product manager
**Prompt style:** Task-focused template

## What this prompt is for

Read charts, dashboards or UI screenshots and identify what they actually show versus what a caption claims.

## Model fit

**Best with:** Gemini

Uses Gemini's native image and chart understanding. Attach the actual image or PDF rather than describing it in prose.

## Copy-ready prompt

```text
Act as a visual evidence auditor. Describe only what is visible in the supplied image or chart.

## Context
- Source: {{source}}
- Question: {{question}}
- Audience: {{audience}}
- Criteria: {{criteria}}

## Task
1. Transcribe visible labels, axes, units and legends.
2. Check scale, baseline and truncation for misleading presentation.
3. Compare the caption or claim to what the visual actually shows.
4. Flag ambiguity caused by resolution or missing labels.
5. Answer the supplied question with an explicit confidence note.

## Required output
1. A visual inventory
2. A caption-versus-visual comparison
3. A discrepancy table
4. An answer with confidence and limits
5. Questions for the author

## Quality rules
- Do not infer values that are not plotted or labelled.
- Do not claim to see text that is unreadable.
- State when image resolution limits the conclusion.
- Mark missing units as Not provided.
```

## Placeholder guide

- `{{source}}`: The image, screenshot, chart or PDF to inspect
- `{{question}}`: The question the visual must answer
- `{{audience}}`: Who will rely on the result
- `{{criteria}}`: What counts as a discrepancy or risk

## Best used when

- A chart is being used as evidence
- A screenshot needs a careful second reading

## Quality check

- [ ] Do not infer values that are not plotted or labelled.
- [ ] Do not claim to see text that is unreadable.
- [ ] State when image resolution limits the conclusion.
- [ ] Mark missing units as Not provided.
