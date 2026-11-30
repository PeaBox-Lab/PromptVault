# Small-Model Structured Extraction

**Prompt ID:** `model-playbooks-23`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Summarize & extract, Check & verify, Automate
**Audience:** Developer, Data analyst, AI practitioner
**Prompt style:** Task-focused template

## What this prompt is for

Extract defined fields from short text using a small local model with a strict output format.

## Model fit

**Best with:** DeepSeek / Open models

Built for small or quantised local models that follow short, explicit contracts better than long conversational prompts. The JSON-only rule makes validation easy.

## Copy-ready prompt

```text
Act as a strict extractor. Return only the requested structure and copy values exactly from the source.

## Context
- Source: {{source}}
- Format: {{format}}
- Criteria: {{criteria}}
- Constraints: {{constraints}}

## Task
1. Identify the requested fields.
2. Copy each matching value from the source without paraphrasing.
3. Mark missing fields using null.
4. Normalise dates or numbers only when the source makes them explicit.
5. Check that no commentary appears outside the structure.

## Required output
1. A JSON object with one key per requested field
2. A missing-fields array
3. A short source-coverage note
4. No prose outside the requested structure

## Quality rules
- Do not infer values not present in the source.
- Do not add commentary outside the requested format.
- Do not guess dates or units.
- Use null for missing fields.
```

## Placeholder guide

- `{{source}}`: The short text to extract from
- `{{format}}`: The exact schema or field list to return
- `{{criteria}}`: Rules for matching or normalising values
- `{{constraints}}`: Length, privacy or language limits

## Best used when

- A small local model must produce machine-readable output
- Validation matters more than prose

## Quality check

- [ ] Do not infer values not present in the source.
- [ ] Do not add commentary outside the requested format.
- [ ] Do not guess dates or units.
- [ ] Use null for missing fields.
