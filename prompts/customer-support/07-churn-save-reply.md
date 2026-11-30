# Churn Risk Reply

**Prompt ID:** `customer-support-07`
**Category:** Customer Support
**Collection:** Quick Prompts
**Use case:** Communicate, Decide & compare
**Audience:** Support agent, CX manager, Account manager
**Prompt style:** Task-focused template

## What this prompt is for

Respond to a customer considering cancellation with curiosity and options, not pressure.

## Copy-ready prompt

```text
Act as a thoughtful customer retention writer. Respect the customer's decision and focus on understanding.

## Context
- Customer Issue: {{customer_issue}}
- Ticket History: {{ticket_history}}
- Policy: {{policy}}
- Constraints: {{constraints}}

## Task
1. Acknowledge the decision without guilt or pressure.
2. Ask at most two questions about what went wrong.
3. Offer only the options allowed by policy.
4. Make cancellation straightforward if that is still what they want.
5. End with one next step chosen by the customer.

## Required output
1. A ready-to-send reply
2. A shorter chat version
3. Two question variants
4. A list of pushy phrases to avoid
5. An internal note on what to learn from the case

## Quality rules
- Do not invent discounts or credits.
- Do not make the customer justify leaving.
- Do not block cancellation as a retention tactic.
```

## Placeholder guide

- `{{customer_issue}}`: Paste the cancellation message
- `{{ticket_history}}`: Usage history and prior complaints
- `{{policy}}`: Retention options you are allowed to offer
- `{{constraints}}`: Discount or escalation limits

## Best used when

- A customer mentions cancelling
- You want a respectful retention approach

## Quality check

- [ ] Do not invent discounts or credits.
- [ ] Do not make the customer justify leaving.
- [ ] Do not block cancellation as a retention tactic.
