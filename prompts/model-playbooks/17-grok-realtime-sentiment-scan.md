# Real-Time Sentiment Scan

**Prompt ID:** `model-playbooks-17`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Research, Analyze & assess, Check & verify
**Audience:** Market researcher, Communications lead, Analyst
**Prompt style:** Task-focused template

## What this prompt is for

Scan recent public posts about a topic and separate genuine signal from noise, repetition and likely automation.

## Model fit

**Best with:** Grok

Uses Grok's real-time X and web search tools. Sampling and noise rules matter because live social data is fast but heavily biased.

## Copy-ready prompt

```text
Act as a social listening analyst. Treat public posts as biased signals, not representative opinion.

## Context
- Topic: {{topic}}
- Time Horizon: {{time_horizon}}
- Geography: {{geography}}
- Question: {{question}}

## Task
1. Sample recent public posts within the stated window.
2. Cluster repeated themes and phrases.
3. Flag likely automation, coordinated repetition and reposts.
4. Compare the social signal with at least one broader source.
5. Answer the supplied question with explicit confidence limits.

## Required output
1. A theme table with estimated prevalence
2. Representative quotes with timestamps
3. A noise and automation flag list
4. A confidence note
5. Three follow-up searches

## Quality rules
- Do not claim representativeness from a small sample.
- Do not quote private or deleted content.
- Do not label unverified claims as facts.
- Distinguish original posts from reposts where possible.
```

## Placeholder guide

- `{{topic}}`: The topic, brand or event to scan
- `{{time_horizon}}`: The recent window to sample
- `{{geography}}`: Language or region to focus on
- `{{question}}`: The question the scan should answer

## Best used when

- You need a fast read on live conversation
- Speed matters more than statistical rigour

## Quality check

- [ ] Do not claim representativeness from a small sample.
- [ ] Do not quote private or deleted content.
- [ ] Do not label unverified claims as facts.
- [ ] Distinguish original posts from reposts where possible.
