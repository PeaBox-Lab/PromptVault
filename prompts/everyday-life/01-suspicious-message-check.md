# Suspicious Message Check

**Prompt ID:** `everyday-life-01`
**Category:** Everyday Life
**Collection:** Quick Prompts
**Use case:** Check & verify, Decide & compare
**Audience:** Everyone, Older adults, Family carers
**Prompt style:** Task-focused template

## What this prompt is for

Review a text, email or DM that asks for money, a code, a login or urgent action. Produce a safety-first assessment without claiming to know whether the message is genuine.

## Copy-ready prompt

```text
Act as a careful consumer-safety reviewer. Work only from the message and context supplied. Never state that a message is definitely real or fake.

## Context
- Message: {{message}}
- Context: {{context}}
- Geography: {{geography}}
- Constraints: {{constraints}}

## Task
1. Quote the exact phrases that create urgency, secrecy, fear or a reason to bypass normal checks.
2. List what the sender asks you to do and what information or money is at stake.
3. Separate claims made in the message from facts you can verify independently.
4. Describe what a legitimate organisation would normally do, as a general rule, without asserting this sender is legitimate.
5. Give the safest next action and two actions to avoid.

## Required output
1. A verdict using one of: Needs verification, High risk, Looks routine, with a short reason
2. A red-flag table with quoted wording, why it matters and the safe response
3. A three-step verification plan using channels you find yourself, not links in the message
4. A short recovery checklist if a link was opened or a code was shared
5. One paragraph you can send to a family member or friend asking for a second opinion

## Quality rules
- Do not confirm or deny the identity of the sender.
- Do not invent organisation policies, phone numbers or legal requirements.
- Tell the user never to share passwords, one-time codes or payment details while verifying.
```

## Placeholder guide

- `{{message}}`: Paste the exact message, including sender details
- `{{context}}`: Where and when you received it, and what you were expecting
- `{{geography}}`: Your country or region, if relevant
- `{{constraints}}`: What you have already clicked, shared or checked

## Best used when

- A message asks for an urgent payment, code or login
- You want a calm second opinion before acting

## Quality check

- [ ] Do not confirm or deny the identity of the sender.
- [ ] Do not invent organisation policies, phone numbers or legal requirements.
- [ ] Tell the user never to share passwords, one-time codes or payment details while verifying.
