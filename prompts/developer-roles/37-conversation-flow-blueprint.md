# Conversation Flow Blueprint

**Prompt ID:** `developer-roles-37`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Plan & organize, Design visuals, Write & draft
**Audience:** Flow developer, Conversational designer, Product manager
**Prompt style:** Task-focused template

## What this prompt is for

Design a guided conversation flow with clear intents, branches, confirmation points and exits.

## Copy-ready prompt

```text
Act as a flow developer designing a conversation that respects user attention and makes state visible.

## Context
- Goal: {{goal}}
- Audience: {{audience}}
- Channels: {{channels}}
- Constraints: {{constraints}}

## Task
1. Define the entry condition and the definition of a successful outcome.
2. Map each step with user input, system response and next branch.
3. Add confirmation points where the system makes a consequential decision.
4. Design exits, repairs and escalation paths for confusion or failure.

## Required output
1. A flow map with steps and branches
2. Sample copy for key prompts and confirmations
3. An exception and repair table
4. A success and abandonment measurement plan

## Quality rules
- Do not claim channel capabilities without evidence in the supplied context.
- Do not ask for information that is not needed for the decision.
- Mark unclear policy rules as Needs human review.
```

## Placeholder guide

- `{{goal}}`: What the conversation must accomplish
- `{{audience}}`: Who will use the flow and their likely knowledge
- `{{channels}}`: Chat, voice, form or messaging channels
- `{{constraints}}`: Tone, compliance or length limits

## Best used when

- A chat or guided flow is being designed
- Branches need to be explicit before implementation

## Quality check

- [ ] Do not claim channel capabilities without evidence in the supplied context.
- [ ] Do not ask for information that is not needed for the decision.
- [ ] Mark unclear policy rules as Needs human review.
