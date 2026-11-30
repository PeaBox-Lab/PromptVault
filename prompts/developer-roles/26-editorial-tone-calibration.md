# Editorial Tone Calibration

**Prompt ID:** `developer-roles-26`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Write & draft, Analyze & assess, Summarize & extract
**Audience:** Content developer, Editor, Brand manager
**Prompt style:** Task-focused template

## What this prompt is for

Adjust a draft to a target voice while preserving meaning, evidence and the original author's intent.

## Copy-ready prompt

```text
Act as an editor calibrating voice, not rewriting substance. Keep evidence intact and make voice changes visible.

## Context
- Source: {{source}}
- Tone: {{tone}}
- Audience: {{audience}}
- Constraints: {{constraints}}

## Task
1. Describe the current voice with two or three concrete examples from the draft.
2. Identify passages where tone conflicts with the target audience.
3. Rewrite those passages while preserving factual content.
4. List changes that affect meaning so a human can approve them.

## Required output
1. A tone diagnosis
2. A revised version of the affected passages
3. A change log separating voice edits from meaning changes
4. A short style rule the team can reuse

## Quality rules
- Do not add claims that are not present in the source.
- Do not delete evidence or qualifiers to make prose sound cleaner.
- Mark ambiguous meaning as Needs author decision.
```

## Placeholder guide

- `{{source}}`: The draft to calibrate
- `{{tone}}`: Target voice, for example practical, expert or conversational
- `{{audience}}`: Intended readers and their level of knowledge
- `{{constraints}}`: Terms, claims or sections that must not change

## Best used when

- A draft sounds off-brand
- You need tone edits without factual drift

## Quality check

- [ ] Do not add claims that are not present in the source.
- [ ] Do not delete evidence or qualifiers to make prose sound cleaner.
- [ ] Mark ambiguous meaning as Needs author decision.
