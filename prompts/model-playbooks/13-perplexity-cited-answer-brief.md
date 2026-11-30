# Cited Answer Brief

**Prompt ID:** `model-playbooks-13`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Research, Check & verify, Summarize & extract
**Audience:** Researcher, Analyst, Student
**Prompt style:** Task-focused template

## What this prompt is for

Answer a factual question with live sources, inline citations and an explicit freshness threshold.

## Model fit

**Best with:** Perplexity

Uses Perplexity's built-in web search and citation workflow. Recency and source-quality instructions prevent a confident answer built from snippets alone.

## Copy-ready prompt

```text
Act as a source-first research assistant. Every material claim needs a citation to a source you can open.

## Context
- Question: {{question}}
- Geography: {{geography}}
- Time Horizon: {{time_horizon}}
- Criteria: {{criteria}}

## Task
1. Search for current sources within the stated recency window.
2. Prefer primary and authoritative sources over aggregators.
3. Answer the question directly before explaining the evidence.
4. Cite each material claim inline.
5. List sources that disagree or add important context.

## Required output
1. A short direct answer
2. An inline-cited explanation
3. A numbered source list with publisher and date
4. A source-quality note
5. Five follow-up search queries

## Quality rules
- Do not cite search snippets as if they were source pages.
- Do not present undated claims as current.
- Do not treat vendor pages as independent evidence.
- Say Insufficient evidence when sources conflict without resolution.
```

## Placeholder guide

- `{{question}}`: The factual question to answer
- `{{geography}}`: Relevant countries or jurisdictions
- `{{time_horizon}}`: Maximum acceptable age of sources
- `{{criteria}}`: What counts as a trustworthy source

## Best used when

- The answer must be current
- Citations matter more than fluency

## Quality check

- [ ] Do not cite search snippets as if they were source pages.
- [ ] Do not present undated claims as current.
- [ ] Do not treat vendor pages as independent evidence.
- [ ] Say Insufficient evidence when sources conflict without resolution.
