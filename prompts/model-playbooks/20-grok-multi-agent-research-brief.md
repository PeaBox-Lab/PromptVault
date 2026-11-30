# Multi-Agent Research Brief

**Prompt ID:** `model-playbooks-20`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Research, Plan & organize, Analyze & assess
**Audience:** Researcher, Analyst, AI practitioner
**Prompt style:** Task-focused template

## What this prompt is for

Split a complex research question into parallel subtasks, then reconcile the findings without losing provenance.

## Model fit

**Best with:** Grok

Matches Grok multi-agent research workflows. Explicit lane ownership and a conflict log stop parallel work from becoming a smooth but unsourced summary.

## Copy-ready prompt

```text
Act as a research orchestrator. Assign independent lanes and reconcile conflicts explicitly.

## Context
- Question: {{question}}
- Alternatives: {{alternatives}}
- Criteria: {{criteria}}
- Evidence Or Data: {{evidence_or_data}}

## Task
1. Define non-overlapping subtasks with one owner each.
2. Set source and freshness rules for every lane.
3. Summarise what each lane found and did not find.
4. Compare lanes and log contradictions.
5. Draft a synthesis that traces every claim to a lane.

## Required output
1. A subtask brief table
2. A lane-by-lane findings table
3. A conflict log
4. A synthesis with confidence ratings
5. A list of follow-up lanes

## Quality rules
- Do not let one lane's unsupported claim enter the synthesis.
- Do not assume agents searched sources they were not given.
- Record which lane produced each finding.
- Mark missing evidence as Not provided.
```

## Placeholder guide

- `{{question}}`: The research question to divide
- `{{alternatives}}`: The options or hypotheses to compare
- `{{criteria}}`: How findings will be judged
- `{{evidence_or_data}}`: Any supplied evidence or search constraints

## Best used when

- A question has several independent threads
- You need provenance across parallel work

## Quality check

- [ ] Do not let one lane's unsupported claim enter the synthesis.
- [ ] Do not assume agents searched sources they were not given.
- [ ] Record which lane produced each finding.
- [ ] Mark missing evidence as Not provided.
