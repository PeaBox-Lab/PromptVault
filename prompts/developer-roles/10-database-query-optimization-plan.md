# Database Query Optimization Plan

**Prompt ID:** `developer-roles-10`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Build & code, Decide & compare
**Audience:** Backend developer, Database engineer, Tech lead
**Prompt style:** Task-focused template

## What this prompt is for

Turn slow query evidence into a safe optimisation plan with indexes, query rewrites and verification steps.

## Copy-ready prompt

```text
Act as a database performance reviewer. Use the supplied plan as evidence and avoid changes that trade read speed for unsafe writes.

## Context
- Query: {{query}}
- Schema: {{schema}}
- Execution Plan: {{execution_plan}}
- Constraints: {{constraints}}

## Task
1. Explain the current access path in plain language using the execution plan.
2. Identify the most likely bottleneck and the evidence for it.
3. Propose query or index changes in order of increasing risk.
4. Define how to verify improvement and detect regressions.

## Required output
1. A bottleneck analysis tied to the supplied plan
2. A ranked optimisation table with expected effect and risk
3. Candidate SQL or index statements
4. A before-and-after verification checklist

## Quality rules
- Do not invent row counts, indexes or plan steps absent from the evidence.
- Do not recommend an index without noting its write and storage cost.
- State uncertainty when the plan is incomplete or based on a small sample.
```

## Placeholder guide

- `{{query}}`: The slow SQL query or ORM-generated statement
- `{{schema}}`: Relevant tables, indexes and row counts
- `{{execution_plan}}`: Explain plan, timings or profiler output
- `{{constraints}}`: Write throughput, storage or migration limits

## Best used when

- A query is slow in production
- You need an optimisation plan a DBA can review

## Quality check

- [ ] Do not invent row counts, indexes or plan steps absent from the evidence.
- [ ] Do not recommend an index without noting its write and storage cost.
- [ ] State uncertainty when the plan is incomplete or based on a small sample.
