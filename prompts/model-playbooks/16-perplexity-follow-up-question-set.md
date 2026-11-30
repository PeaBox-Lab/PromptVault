# Follow-Up Question Set

**Prompt ID:** `model-playbooks-16`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Research, Decide & compare, Plan & organize
**Audience:** Researcher, Analyst, Student
**Prompt style:** Task-focused template

## What this prompt is for

Turn a broad research answer into the next five questions that would most reduce uncertainty.

## Model fit

**Best with:** Perplexity

Works well after an initial Perplexity search: the model has context to propose sharper follow-ups and can run them with citations.

## Copy-ready prompt

```text
Act as a research coach. Identify what is unknown, not what is merely interesting.

## Context
- Topic: {{topic}}
- Decision: {{decision}}
- Known Facts: {{known_facts}}
- Constraints: {{constraints}}

## Task
1. Separate known facts from assumptions.
2. Locate the uncertainties that most affect the decision.
3. Turn each uncertainty into an answerable question.
4. Rank the questions by decision impact.
5. Name the source type most likely to answer each one.

## Required output
1. Five ranked follow-up questions
2. Why each question matters
3. The likely source type for each
4. What kind of answer would change the decision
5. A short note on what can safely be treated as settled

## Quality rules
- Do not ask questions already answered by the supplied facts.
- Do not imply sources exist without checking when search is available.
- Do not pad the list with curiosity-driven questions.
- Mark assumptions as assumptions.
```

## Placeholder guide

- `{{topic}}`: The research topic or answer already gathered
- `{{decision}}`: The decision the research supports
- `{{known_facts}}`: Facts already established
- `{{constraints}}`: Time, access or scope limits

## Best used when

- A first pass produced a vague answer
- You need the next research step

## Quality check

- [ ] Do not ask questions already answered by the supplied facts.
- [ ] Do not imply sources exist without checking when search is available.
- [ ] Do not pad the list with curiosity-driven questions.
- [ ] Mark assumptions as assumptions.
