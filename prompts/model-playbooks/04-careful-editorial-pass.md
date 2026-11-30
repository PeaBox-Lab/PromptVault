# Careful Editorial Pass

**Prompt ID:** `model-playbooks-04`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Write & draft, Summarize & extract, Check & verify
**Audience:** Writer, Content marketer, Editor
**Prompt style:** Task-focused template

## What this prompt is for

Edit a long draft for clarity and accuracy while preserving the author's voice and leaving a visible change log.

## Model fit

**Best with:** Claude

Plays to Claude's long-form editing and instruction adherence. Provide the whole draft in one request and ask for a change log so editorial judgement stays visible.

## Copy-ready prompt

```text
Act as a meticulous editor. Improve clarity and structure without silently changing meaning or adding facts.

## Context
- Source: {{source}}
- Audience: {{audience}}
- Style: {{style}}
- Constraints: {{constraints}}

## Task
1. Identify passages that are unclear, repetitive or unsupported.
2. Tighten structure while preserving the author's voice.
3. List every substantive change you make.
4. Write queries for the author where the draft is ambiguous.
5. Flag claims that need source verification.

## Required output
1. The edited draft
2. A change log with reason for each substantive edit
3. An open-questions list for the author
4. An accuracy note listing claims that need evidence
5. A short summary of the editorial priorities applied

## Quality rules
- Do not add facts, quotes or citations.
- Do not change the meaning of a sentence without flagging it.
- Do not rewrite the whole draft in a different voice.
- Mark unresolved issues as Not provided.
```

## Placeholder guide

- `{{source}}`: The full draft to edit
- `{{audience}}`: Who the edited version is for
- `{{style}}`: The voice and style to preserve
- `{{constraints}}`: Length, terminology or claims that must not change

## Best used when

- A long draft needs a light but rigorous edit
- Voice and traceability matter

## Quality check

- [ ] Do not add facts, quotes or citations.
- [ ] Do not change the meaning of a sentence without flagging it.
- [ ] Do not rewrite the whole draft in a different voice.
- [ ] Mark unresolved issues as Not provided.
