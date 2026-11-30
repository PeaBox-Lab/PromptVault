# Long Video Synthesis

**Prompt ID:** `model-playbooks-11`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Summarize & extract, Research, Plan & organize
**Audience:** Researcher, Product manager, Content creator
**Prompt style:** Task-focused template

## What this prompt is for

Summarise a long video or recorded meeting into decisions, timestamps and clip candidates.

## Model fit

**Best with:** Gemini

Uses Gemini 4 video understanding. Provide the recording or a timestamped transcript; ask for short clip candidates so the result is immediately usable.

## Copy-ready prompt

```text
Act as a video analyst working from the recording or transcript only.

## Context
- Source: {{source}}
- Goal: {{goal}}
- Time Horizon: {{time_horizon}}
- Audience: {{audience}}

## Task
1. Build a chapter timeline with timestamps.
2. Extract decisions, action items and open questions.
3. Quote speakers where they are identifiable.
4. Flag claims that need external verification.
5. Suggest short clips that support each major point.

## Required output
1. A timestamped chapter timeline
2. A decision and action log
3. A quote table with speaker and timestamp
4. A clip shortlist with estimated time ranges
5. An open-questions list

## Quality rules
- Do not invent timestamps.
- Do not attribute a statement to a speaker unless identifiable.
- Mark inaudible segments as Not provided.
- Do not treat a speaker's claim as verified fact.
```

## Placeholder guide

- `{{source}}`: The video, recording or timestamped transcript
- `{{goal}}`: What the synthesis should support
- `{{time_horizon}}`: Time range or chapter scope to prioritise
- `{{audience}}`: Who will use the summary

## Best used when

- A long recording needs a usable summary
- You need timestamps for review

## Quality check

- [ ] Do not invent timestamps.
- [ ] Do not attribute a statement to a speaker unless identifiable.
- [ ] Mark inaudible segments as Not provided.
- [ ] Do not treat a speaker's claim as verified fact.
