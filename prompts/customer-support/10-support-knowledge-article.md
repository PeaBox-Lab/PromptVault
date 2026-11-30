# Support Knowledge Article

**Prompt ID:** `customer-support-10`
**Category:** Customer Support
**Collection:** Quick Prompts
**Use case:** Write & draft, Plan & organize
**Audience:** Support lead, Technical writer, Support agent
**Prompt style:** Task-focused template

## What this prompt is for

Turn a resolved ticket into a clear self-service article that prevents the same question.

## Copy-ready prompt

```text
Act as a support knowledge writer. Write for someone who has not read the ticket.

## Context
- Ticket History: {{ticket_history}}
- Source: {{source}}
- Audience: {{audience}}
- Constraints: {{constraints}}

## Task
1. State the problem in the words a customer would search for.
2. List prerequisites in order.
3. Write numbered steps with the expected result after each.
4. Add a short troubleshooting branch for the most common failure.
5. Mark anything that needs a subject-matter expert check.

## Required output
1. A title and three search-friendly aliases
2. A prerequisites list
3. Numbered steps
4. A troubleshooting section
5. A verification checklist before publishing

## Quality rules
- Do not invent UI labels or settings.
- Do not include customer-specific information.
- Flag steps that depend on a specific version.
```

## Placeholder guide

- `{{ticket_history}}`: Paste the resolved ticket
- `{{source}}`: Product documentation or screenshots to reference
- `{{audience}}`: The customer who will read the article
- `{{constraints}}`: Style guide and product version

## Best used when

- A question keeps recurring
- You want to reduce repeat tickets

## Quality check

- [ ] Do not invent UI labels or settings.
- [ ] Do not include customer-specific information.
- [ ] Flag steps that depend on a specific version.
