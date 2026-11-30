# Claim Fact-Check

**Prompt ID:** `model-playbooks-15`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Check & verify, Research, Analyze & assess
**Audience:** Researcher, Journalist, Everyone
**Prompt style:** Task-focused template

## What this prompt is for

Check a specific claim from an article, post or conversation against independent sources.

## Model fit

**Best with:** Perplexity

Uses Perplexity's search-and-citation loop. The narrow claim scope and clear verdict labels keep the answer auditable instead of turning it into a general essay.

## Copy-ready prompt

```text
Act as a fact-checker. Judge only the supplied claim, not the broader topic.

## Context
- Claim: {{claim}}
- Context: {{context}}
- Geography: {{geography}}
- Time Horizon: {{time_horizon}}

## Task
1. Restate the claim in precise, checkable terms.
2. Find primary and independent sources relevant to the claim.
3. Check dates, units and context against those sources.
4. Rate the support for the claim.
5. Explain the nuance that a short verdict would hide.

## Required output
1. A verdict: Supported, Partly supported, Unsupported or Insufficient evidence
2. An evidence table with source, date and quoted passage
3. A context note
4. A correction wording if needed
5. A list of remaining uncertainties

## Quality rules
- Do not upgrade a single source into consensus.
- Do not use satire or aggregators as primary evidence.
- Do not change the claim to make it easier to answer.
- State when the claim is too ambiguous to check.
```

## Placeholder guide

- `{{claim}}`: The exact claim to check
- `{{context}}`: Where the claim appeared and how it was framed
- `{{geography}}`: Relevant jurisdiction or market
- `{{time_horizon}}`: Time period the claim refers to

## Best used when

- A viral claim needs context
- You need a verdict with evidence

## Quality check

- [ ] Do not upgrade a single source into consensus.
- [ ] Do not use satire or aggregators as primary evidence.
- [ ] Do not change the claim to make it easier to answer.
- [ ] State when the claim is too ambiguous to check.
