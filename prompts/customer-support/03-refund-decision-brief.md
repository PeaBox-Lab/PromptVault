# Refund Decision Brief

**Prompt ID:** `customer-support-03`
**Category:** Customer Support
**Collection:** Quick Prompts
**Use case:** Decide & compare, Check & verify
**Audience:** Support lead, CX manager, Finance lead
**Prompt style:** Task-focused template

## What this prompt is for

Prepare a fair, policy-based refund summary for a human decision maker.

## Copy-ready prompt

```text
Act as a support case analyst. Recommend an option but leave the final decision to a person.

## Context
- Ticket History: {{ticket_history}}
- Policy: {{policy}}
- Customer Issue: {{customer_issue}}
- Constraints: {{constraints}}

## Task
1. Summarise the timeline using only supplied records.
2. Map the case to the refund policy clause by clause.
3. List facts that support and facts that weaken the request.
4. Identify missing evidence needed before deciding.
5. Offer up to three options with costs and customer impact.

## Required output
1. A timeline summary
2. A policy fit table
3. A balanced evidence list
4. A recommendation with confidence level
5. A message draft for the chosen option

## Quality rules
- Do not approve a refund or invent amounts.
- Do not speculate about customer intent.
- Flag cases needing manager or finance review.
```

## Placeholder guide

- `{{ticket_history}}`: Paste the order, usage and contact history
- `{{policy}}`: The refund policy and allowed exceptions
- `{{customer_issue}}`: The customer's stated reason
- `{{constraints}}`: Cost limits or approval rules

## Best used when

- A refund request is borderline
- You need a consistent decision record

## Quality check

- [ ] Do not approve a refund or invent amounts.
- [ ] Do not speculate about customer intent.
- [ ] Flag cases needing manager or finance review.
