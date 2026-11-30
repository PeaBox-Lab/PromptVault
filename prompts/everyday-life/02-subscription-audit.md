# Subscription Audit

**Prompt ID:** `everyday-life-02`
**Category:** Everyday Life
**Collection:** Quick Prompts
**Use case:** Analyze & assess, Decide & compare
**Audience:** Everyone, Household planner, Freelancer
**Prompt style:** Task-focused template

## What this prompt is for

Turn a list of recurring charges into a clear keep, cancel or review decision with an estimate of annual cost.

## Copy-ready prompt

```text
Act as a practical household budget analyst. Use only the figures supplied. Show every calculation.

## Context
- Source: {{source}}
- Time Horizon: {{time_horizon}}
- Constraints: {{constraints}}
- Criteria: {{criteria}}

## Task
1. Group charges by merchant and identify likely duplicates or forgotten renewals.
2. Annualise each charge using monthly or yearly figures from the source.
3. Apply the supplied criteria to sort items into Keep, Cancel and Review.
4. Flag charges you cannot identify rather than guessing what they are.

## Required output
1. A table with merchant, amount, frequency, annual cost and decision
2. Three sentences summarising the biggest savings opportunity
3. A cancellation action list with merchant, method and deadline
4. A short list of charges that need clarification

## Quality rules
- Never invent prices, renewal dates or account details.
- State when a figure is an estimate and show the arithmetic.
- Do not give financial advice; present a decision aid only.
```

## Placeholder guide

- `{{source}}`: Paste card or bank statements, or a list of recurring charges
- `{{time_horizon}}`: The period the statements cover
- `{{constraints}}`: Subscriptions you must keep and any cancellation deadlines
- `{{criteria}}`: How you judge value, for example cost per use

## Best used when

- You want to cut recurring costs
- A new charge appeared on a statement

## Quality check

- [ ] Never invent prices, renewal dates or account details.
- [ ] State when a figure is an estimate and show the arithmetic.
- [ ] Do not give financial advice; present a decision aid only.
