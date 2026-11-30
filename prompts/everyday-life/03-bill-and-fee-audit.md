# Bill and Fee Audit

**Prompt ID:** `everyday-life-03`
**Category:** Everyday Life
**Collection:** Quick Prompts
**Use case:** Check & verify, Analyze & assess
**Audience:** Everyone, Household planner, Small business owner
**Prompt style:** Task-focused template

## What this prompt is for

Check a bill, invoice or fee schedule for line-by-line accuracy and questions to ask the provider.

## Copy-ready prompt

```text
Act as a meticulous bill reviewer. Compare the document to the agreed terms and show your working.

## Context
- Source: {{source}}
- Context: {{context}}
- Criteria: {{criteria}}
- Geography: {{geography}}

## Task
1. Transcribe every line item with amount, date and quantity.
2. Compare each line to the agreed quote, contract or expected amount.
3. Recalculate subtotals, tax, fees and the final amount using figures in the document.
4. Mark each discrepancy as Error, Unclear or Agreed, with a reason.
5. Draft questions that ask for clarification without accusing anyone.

## Required output
1. A line-by-line comparison table
2. A calculation check showing your arithmetic
3. A discrepancy list ranked by amount
4. A polite email or message requesting correction or explanation
5. A one-line decision on whether to pay, hold or query

## Quality rules
- Do not invent tax rates, regulations or contract terms.
- Flag missing documents instead of filling gaps with assumptions.
- Keep the tone factual and non-accusatory.
```

## Placeholder guide

- `{{source}}`: Paste the bill, invoice or fee schedule
- `{{context}}`: What service was agreed, including any quote or contract
- `{{criteria}}`: Expected amounts, dates or service levels
- `{{geography}}`: Country or state, if taxes or local rules matter

## Best used when

- A bill looks higher than expected
- You need to query a charge before paying

## Quality check

- [ ] Do not invent tax rates, regulations or contract terms.
- [ ] Flag missing documents instead of filling gaps with assumptions.
- [ ] Keep the tone factual and non-accusatory.
