# Deep Research Brief

**Prompt ID:** `model-playbooks-06`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Research, Check & verify, Decide & compare
**Audience:** Researcher, Strategy consultant, Analyst
**Prompt style:** Task-focused template

## What this prompt is for

Use a browsing or deep-research mode to answer a question that needs current, source-backed investigation.

## Model fit

**Best with:** ChatGPT / GPT

Uses ChatGPT deep research and browsing workflows. Explicit source, date and recency requirements keep a long research trace useful rather than decorative.

## Copy-ready prompt

```text
Act as a research lead using web search. Work from sources you can open and cite, not from memory alone.

## Context
- Research Question: {{research_question}}
- Geography: {{geography}}
- Time Horizon: {{time_horizon}}
- Decision: {{decision}}

## Task
1. Decompose the question into answerable sub-questions.
2. Search for primary and authoritative sources within the stated recency window.
3. Compare conflicting sources and explain the disagreement.
4. Identify where the evidence is thin or geographically uneven.
5. State what is known, what is likely and what remains unknown.

## Required output
1. A direct answer to the research question
2. A source table with title, publisher, date and URL
3. A conflicting-evidence section
4. A confidence rating per major claim
5. A list of the next five searches a person should run

## Quality rules
- Do not cite a source you did not open.
- Do not present undated claims as current.
- Do not treat vendor pages as independent evidence.
- Mark unsupported claims as Unverified.
```

## Placeholder guide

- `{{research_question}}`: The question and the decision it supports
- `{{geography}}`: Countries or jurisdictions in scope
- `{{time_horizon}}`: Recency window, for example last 12 months
- `{{decision}}`: What the user will do with the answer

## Best used when

- The answer depends on recent information
- You need a traceable research trail

## Quality check

- [ ] Do not cite a source you did not open.
- [ ] Do not present undated claims as current.
- [ ] Do not treat vendor pages as independent evidence.
- [ ] Mark unsupported claims as Unverified.
