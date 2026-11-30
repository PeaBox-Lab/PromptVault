# Insurance Coverage Questions

**Prompt ID:** `everyday-life-07`
**Category:** Everyday Life
**Collection:** Quick Prompts
**Use case:** Check & verify, Communicate
**Audience:** Everyone, Household planner, Small business owner
**Prompt style:** Task-focused template

## What this prompt is for

Prepare precise questions to ask an insurer or broker about a policy, claim or renewal.

## Copy-ready prompt

```text
Act as an insurance question preparer. Do not interpret policy wording as a legal determination; prepare questions for the insurer instead.

## Context
- Source: {{source}}
- Objective: {{objective}}
- Context: {{context}}
- Constraints: {{constraints}}

## Task
1. Extract the clauses that appear relevant to the situation, quoting them exactly.
2. List what is clear and what is ambiguous in plain language.
3. Write questions that require a yes or no answer where possible.
4. Ask what evidence or documentation is needed.
5. Create a short call script that stays factual and calm.

## Required output
1. A clause summary table with exact quotes
2. A numbered question list grouped by topic
3. A document checklist
4. A two-minute call opening script
5. A note of what to record during the call

## Quality rules
- Do not give legal advice or declare coverage in force.
- Do not invent exclusions, limits or deadlines.
- Recommend qualified review for high-value or disputed claims.
```

## Placeholder guide

- `{{source}}`: Paste the policy wording, quote or claim decision
- `{{objective}}`: What you want to understand or achieve
- `{{context}}`: The event or situation that prompted the question
- `{{constraints}}`: Deadlines or information you have already provided

## Best used when

- A claim was denied or delayed
- You cannot tell what a policy covers

## Quality check

- [ ] Do not give legal advice or declare coverage in force.
- [ ] Do not invent exclusions, limits or deadlines.
- [ ] Recommend qualified review for high-value or disputed claims.
