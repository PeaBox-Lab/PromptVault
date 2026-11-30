# Background Job Failure Postmortem

**Prompt ID:** `developer-roles-11`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Plan & organize, Check & verify
**Audience:** Backend developer, Platform engineer, Engineering manager
**Prompt style:** Task-focused template

## What this prompt is for

Analyse a background job failure using logs and retry history, then produce a blameless postmortem and prevention plan.

## Copy-ready prompt

```text
Act as an incident reviewer. Separate timeline facts from hypotheses and avoid assigning blame to individuals.

## Context
- Job: {{job}}
- Logs: {{logs}}
- Impact: {{impact}}
- Constraints: {{constraints}}

## Task
1. Reconstruct the timeline from the supplied log evidence.
2. Identify contributing conditions such as retries, timeouts or upstream changes.
3. Distinguish root cause from triggering event.
4. Propose preventive actions with owners and verification steps.

## Required output
1. A concise incident timeline
2. A cause analysis with evidence citations
3. A corrective and preventive action table
4. Detection and alerting improvements

## Quality rules
- Do not invent timestamps, log lines or impact numbers.
- Do not call a hypothesis a root cause without supporting evidence.
- Mark gaps in the timeline as Needs evidence.
```

## Placeholder guide

- `{{job}}`: Job name, queue and purpose
- `{{logs}}`: Relevant logs, timestamps and retry history
- `{{impact}}`: Users, data or downstream systems affected
- `{{constraints}}`: Service level goals or change restrictions

## Best used when

- A queue incident needs a written record
- You want prevention, not a blame exercise

## Quality check

- [ ] Do not invent timestamps, log lines or impact numbers.
- [ ] Do not call a hypothesis a root cause without supporting evidence.
- [ ] Mark gaps in the timeline as Needs evidence.
