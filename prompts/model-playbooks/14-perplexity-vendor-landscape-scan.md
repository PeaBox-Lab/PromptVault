# Vendor Landscape Scan

**Prompt ID:** `model-playbooks-14`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Research, Decide & compare, Check & verify
**Audience:** Procurement lead, Consultant, Business leader
**Prompt style:** Task-focused template

## What this prompt is for

Compare current vendors in a category using live web evidence and a fixed set of buying criteria.

## Model fit

**Best with:** Perplexity

Uses Perplexity's multi-step search and source comparison. Ask for dated evidence per cell so the landscape can be rechecked before a purchase decision.

## Copy-ready prompt

```text
Act as a procurement researcher using current web sources. Separate vendor claims from independent evidence.

## Context
- Category: {{category}}
- Criteria: {{criteria}}
- Geography: {{geography}}
- Budget: {{budget}}

## Task
1. Define a shortlist rule and apply it consistently.
2. Find vendors that meet the basic scope and geography.
3. Capture pricing, limits and dates for each vendor.
4. Compare each vendor against the supplied criteria.
5. Flag fields where reliable evidence is missing.

## Required output
1. A shortlist table with dated evidence per cell
2. A criteria scorecard
3. A source list with publisher and access date
4. A missing-data register
5. Three follow-up questions per shortlisted vendor

## Quality rules
- Do not invent prices or plan limits.
- Label vendor claims as vendor claims unless independently confirmed.
- Do not assume a free tier exists without evidence.
- Mark unsupported scores as Unverified.
```

## Placeholder guide

- `{{category}}`: The product category to scan
- `{{criteria}}`: The buying criteria and weights
- `{{geography}}`: Market or region in scope
- `{{budget}}`: Budget or cost ceiling

## Best used when

- A buying decision needs a current shortlist
- Pricing and limits change often

## Quality check

- [ ] Do not invent prices or plan limits.
- [ ] Label vendor claims as vendor claims unless independently confirmed.
- [ ] Do not assume a free tier exists without evidence.
- [ ] Mark unsupported scores as Unverified.
