# Extended-Thinking Trade-off Memo

**Prompt ID:** `model-playbooks-02`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Decide & compare, Analyze & assess, Plan & organize
**Audience:** Business leader, Strategy consultant, AI practitioner
**Prompt style:** Task-focused template

## What this prompt is for

Work through a hard decision with competing criteria, then show the reasoning trail and what would change your mind.

## Model fit

**Best with:** Claude

Designed for Claude models with adjustable thinking effort. Ask for high or extended thinking, then request the concise memo so long reasoning does not leak into the deliverable.

## Copy-ready prompt

```text
Act as a decision analyst working with an explicit reasoning budget. Separate private deliberation from the decision-ready memo.

## Context
- Decision: {{decision}}
- Alternatives: {{alternatives}}
- Criteria: {{criteria}}
- Evidence Or Data: {{evidence_or_data}}
- Constraints: {{constraints}}

## Task
1. Restate the decision and the constraints that actually bind.
2. Test each alternative against every criterion using only the supplied evidence.
3. Build the strongest case against your preferred option.
4. Identify which criteria involve judgement rather than measurement.
5. Name the evidence that would change your recommendation.

## Required output
1. A one-page decision memo with a clear recommendation
2. An evidence table showing what supports each criterion
3. A trade-off matrix with justified scores or ratings
4. A confidence statement with the main counterexample
5. A monitoring list of disconfirming signals

## Quality rules
- Do not present a confident answer when the evidence is thin.
- Do not invent data, dates or sources.
- State which scores are judgement calls.
- Do not hide uncertainty inside smooth prose.
```

## Placeholder guide

- `{{decision}}`: The decision that must be made
- `{{alternatives}}`: The options being compared
- `{{criteria}}`: How the options should be judged
- `{{evidence_or_data}}`: Facts, estimates or documents already available
- `{{constraints}}`: Limits, deadlines or non-negotiables

## Best used when

- The decision has real trade-offs
- You want visible reasoning without a long final answer

## Quality check

- [ ] Do not present a confident answer when the evidence is thin.
- [ ] Do not invent data, dates or sources.
- [ ] State which scores are judgement calls.
- [ ] Do not hide uncertainty inside smooth prose.
