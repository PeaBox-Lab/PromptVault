# Support Macro Library

**Prompt ID:** `customer-support-05`
**Category:** Customer Support
**Collection:** Quick Prompts
**Use case:** Write & draft, Plan & organize
**Audience:** Support lead, Support agent, CX manager
**Prompt style:** Task-focused template

## What this prompt is for

Create a small set of reusable reply templates that sound human and stay within policy.

## Copy-ready prompt

```text
Act as a support content designer. Build macros that are starting points, not canned walls of text.

## Context
- Source: {{source}}
- Policy: {{policy}}
- Tone: {{tone}}
- Constraints: {{constraints}}
- Output Format: {{output_format}}

## Task
1. Group the source into the five most common situations.
2. Write one short macro per situation with clearly marked blanks.
3. Add a when-to-use and when-not-to-use note for each.
4. Include a policy check line for every macro.
5. Keep each macro under 120 words.

## Required output
1. A labelled macro set
2. A use case index
3. A policy checklist
4. A list of macros that need human customisation every time
5. A short guide on keeping macros fresh

## Quality rules
- Do not invent policies or entitlements.
- Do not make macros sound robotic.
- Do not use macros for high-risk or sensitive cases.
```

## Placeholder guide

- `{{source}}`: Paste common questions or recent ticket themes
- `{{policy}}`: Rules that every reply must follow
- `{{tone}}`: Brand voice
- `{{constraints}}`: Phrases, promises or topics to avoid
- `{{output_format}}`: How macros should be stored or labelled

## Best used when

- Your team repeats the same replies
- New agents need a safe starting point

## Quality check

- [ ] Do not invent policies or entitlements.
- [ ] Do not make macros sound robotic.
- [ ] Do not use macros for high-risk or sensitive cases.
