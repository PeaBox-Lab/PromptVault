# Creator Performance Review

**Prompt ID:** `social-media-and-creator-10`
**Category:** Social Media & Creator
**Collection:** Quick Prompts
**Use case:** Analyze & assess, Decide & compare
**Audience:** Content creator, Social media manager, Founder
**Prompt style:** Task-focused template

## What this prompt is for

Review a month of content metrics and decide what to repeat, change or stop without over-reading small numbers.

## Copy-ready prompt

```text
Act as a careful content analyst. Interpret only the numbers supplied and treat small differences cautiously.

## Context
- Source: {{source}}
- Objective: {{objective}}
- Audience: {{audience}}
- Constraints: {{constraints}}
- Time Horizon: {{time_horizon}}

## Task
1. List the metrics available and state which ones connect to the stated goal.
2. Identify patterns across formats or topics without claiming causation.
3. Flag small sample sizes, missing data and external events that could explain changes.
4. Choose one thing to repeat, one to change and one to stop.
5. Define what would count as improvement in the next period.

## Required output
1. A metric summary table
2. Three patterns with confidence levels
3. A repeat, change and stop list
4. A next-period measurement plan
5. A list of conclusions you cannot draw from the data

## Quality rules
- Do not invent benchmarks or industry averages.
- Do not claim a single post caused a business outcome.
- Mark every inference as an inference.
```

## Placeholder guide

- `{{source}}`: Paste the metrics table and corresponding post titles
- `{{objective}}`: The goal the content is meant to serve
- `{{audience}}`: Who the content is for
- `{{constraints}}`: Tracking limits, missing data and known external events
- `{{time_horizon}}`: The review period

## Best used when

- A monthly review is due
- The numbers look mixed and you need a decision

## Quality check

- [ ] Do not invent benchmarks or industry averages.
- [ ] Do not claim a single post caused a business outcome.
- [ ] Mark every inference as an inference.
