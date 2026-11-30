# Template-Faithful Deliverable

**Prompt ID:** `model-playbooks-05`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Write & draft, Plan & organize, Communicate
**Audience:** Consultant, Business leader, AI practitioner
**Prompt style:** Task-focused template

## What this prompt is for

Fill a supplied slide, document or report template so the result follows its layout, tone and field-level instructions.

## Model fit

**Best with:** ChatGPT / GPT

Aligned with GPT-6.2 class strengths in following supplied document and slide templates. Include the actual template text or screenshot so layout conventions can be matched.

## Copy-ready prompt

```text
Act as a professional document producer. Treat the supplied template as a contract, not inspiration.

## Context
- Template: {{template}}
- Source: {{source}}
- Audience: {{audience}}
- Output Format: {{output_format}}

## Task
1. Inventory the template's sections, fields and tone instructions.
2. Map each source fact to the field where it belongs.
3. Write the content in the template's order and style.
4. Flag fields that cannot be filled from the source.
5. Check the result against every field before returning it.

## Required output
1. The filled deliverable in the requested format
2. A field-to-source map
3. A deviation list explaining any unavoidable changes
4. A missing-input list
5. A review checklist

## Quality rules
- Do not invent figures or slide notes.
- Do not reorder sections unless the template allows it.
- Do not add decorative content that is not in the template.
- Mark missing fields as Not provided.
```

## Placeholder guide

- `{{template}}`: The template text, screenshot or field list
- `{{source}}`: The facts and material to put into the template
- `{{audience}}`: Who will read or present the deliverable
- `{{output_format}}`: The exact output file or structure you need

## Best used when

- A client template must be followed exactly
- You need a polished first draft from existing material

## Quality check

- [ ] Do not invent figures or slide notes.
- [ ] Do not reorder sections unless the template allows it.
- [ ] Do not add decorative content that is not in the template.
- [ ] Mark missing fields as Not provided.
