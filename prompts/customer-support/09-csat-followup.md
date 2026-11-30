# CSAT Follow-Up

**Prompt ID:** `customer-support-09`
**Category:** Customer Support
**Collection:** Quick Prompts
**Use case:** Communicate, Write & draft
**Audience:** Support agent, CX manager, Community manager
**Prompt style:** Task-focused template

## What this prompt is for

Write a short follow-up after a support interaction that invites honest feedback without pressuring the customer.

## Copy-ready prompt

```text
Act as a customer experience writer. Keep the message short, specific and easy to ignore if the customer wants.

## Context
- Context: {{context}}
- Audience: {{audience}}
- Objective: {{objective}}
- Constraints: {{constraints}}

## Task
1. Refer to the actual issue rather than a generic interaction.
2. Ask one focused question about the experience.
3. Make it clear that a low score is useful.
4. Include the remaining open item if there is one.
5. Remove any pressure language.

## Required output
1. A short email version
2. A chat version
3. The single feedback question
4. A list of phrases to avoid
5. A note on where responses should be recorded

## Quality rules
- Do not claim the issue is fixed if it is still open.
- Do not offer incentives that bias the answer.
- Do not invent a score or outcome.
```

## Placeholder guide

- `{{context}}`: What was resolved and what remains open
- `{{audience}}`: The customer and their communication preferences
- `{{objective}}`: What feedback you are trying to learn
- `{{constraints}}`: Length, links and topics to avoid

## Best used when

- You need better feedback after a case
- Your survey responses feel perfunctory

## Quality check

- [ ] Do not claim the issue is fixed if it is still open.
- [ ] Do not offer incentives that bias the answer.
- [ ] Do not invent a score or outcome.
