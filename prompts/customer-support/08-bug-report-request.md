# Bug Report Request

**Prompt ID:** `customer-support-08`
**Category:** Customer Support
**Collection:** Quick Prompts
**Use case:** Communicate, Check & verify
**Audience:** Support agent, QA engineer, Developer
**Prompt style:** Task-focused template

## What this prompt is for

Ask a customer for the exact information needed to reproduce a bug, without making them feel interrogated.

## Copy-ready prompt

```text
Act as a support engineer. Ask only for information that will change what happens next.

## Context
- Customer Issue: {{customer_issue}}
- Context: {{context}}
- Constraints: {{constraints}}

## Task
1. Identify what is already known and should not be asked again.
2. List the minimum extra details needed to reproduce the issue.
3. Explain why each detail matters in one short phrase.
4. Give safe examples of what to include and what to redact.
5. Write the request as a friendly message.

## Required output
1. A ready-to-send information request
2. A checklist of requested details
3. A redaction guide
4. A short note on what you will do once they reply
5. A list of questions to drop

## Quality rules
- Do not ask for passwords, full card numbers or unrelated personal data.
- Do not assume the customer's environment.
- Do not speculate about the cause.
```

## Placeholder guide

- `{{customer_issue}}`: Paste the customer's description of the problem
- `{{context}}`: Product, version and environment details you already have
- `{{constraints}}`: Data the customer should not share

## Best used when

- A bug ticket lacks detail
- You keep going back and forth with the customer

## Quality check

- [ ] Do not ask for passwords, full card numbers or unrelated personal data.
- [ ] Do not assume the customer's environment.
- [ ] Do not speculate about the cause.
