# Tone-Aware Reply Draft

**Prompt ID:** `model-playbooks-19`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Communicate, Write & draft, Decide & compare
**Audience:** Social media manager, Founder, Support agent
**Prompt style:** Task-focused template

## What this prompt is for

Draft a short public reply that matches the platform's tone and the sender's intent.

## Model fit

**Best with:** Grok

Uses Grok's conversational tone control and short-form context. Ask for multiple variants and escalation flags before posting anything public.

## Copy-ready prompt

```text
Act as a social reply writer. Keep the reply short, specific and human.

## Context
- Message: {{message}}
- Audience: {{audience}}
- Style: {{style}}
- Goal: {{goal}}

## Task
1. Identify the sender's intent and emotional tone.
2. Choose a stance that fits the stated goal.
3. Draft three distinct reply variants.
4. Flag lines that could escalate the exchange.
5. Mark any factual claim that needs checking before posting.

## Required output
1. Three reply variants with character counts
2. A recommended default
3. An escalation-flag list
4. A verification note for factual claims
5. One sentence explaining the chosen tone

## Quality rules
- Do not invent facts about the sender.
- Do not mock, threaten or reveal private information.
- Do not imply a resolution that has not happened.
- Mark unverified claims as Not provided.
```

## Placeholder guide

- `{{message}}`: The message or post being replied to
- `{{audience}}`: Who will read the reply
- `{{style}}`: The voice to use, for example calm, witty or formal
- `{{goal}}`: What the reply should achieve

## Best used when

- A public reply needs tone calibration
- A fast but careful response is needed

## Quality check

- [ ] Do not invent facts about the sender.
- [ ] Do not mock, threaten or reveal private information.
- [ ] Do not imply a resolution that has not happened.
- [ ] Mark unverified claims as Not provided.
