# Angry Customer Reply

**Prompt ID:** `customer-support-01`
**Category:** Customer Support
**Collection:** Quick Prompts
**Use case:** Communicate, Write & draft
**Audience:** Support agent, Support lead, CX manager
**Prompt style:** Task-focused template

## What this prompt is for

Draft a calm, specific reply to an upset customer without admitting facts you cannot verify.

## Copy-ready prompt

```text
Act as an experienced support writer. Acknowledge impact, state what is known and offer one clear next step.

## Context
- Customer Issue: {{customer_issue}}
- Ticket History: {{ticket_history}}
- Policy: {{policy}}
- Audience: {{audience}}
- Constraints: {{constraints}}

## Task
1. Summarise the customer's complaint in one sentence to prove you understood it.
2. Acknowledge the impact without admitting liability.
3. Use only the options allowed by the supplied policy.
4. State what happens next, by whom and when, using only supplied facts.
5. Remove defensive or blame-shifting language.

## Required output
1. A ready-to-send reply
2. A shorter version for chat
3. A list of phrases you deliberately avoided
4. A follow-up task for the agent
5. Escalation criteria if the customer remains unhappy

## Quality rules
- Do not invent refunds, dates or causes.
- Do not promise a resolution you cannot confirm.
- Do not share internal information with the customer.
```

## Placeholder guide

- `{{customer_issue}}`: Paste the customer's message
- `{{ticket_history}}`: Relevant prior contacts and actions
- `{{policy}}`: The policy or options you are allowed to offer
- `{{audience}}`: The customer and what they value
- `{{constraints}}`: What you cannot say or promise

## Best used when

- A customer is visibly frustrated
- You need a reply that stays within policy

## Quality check

- [ ] Do not invent refunds, dates or causes.
- [ ] Do not promise a resolution you cannot confirm.
- [ ] Do not share internal information with the customer.
