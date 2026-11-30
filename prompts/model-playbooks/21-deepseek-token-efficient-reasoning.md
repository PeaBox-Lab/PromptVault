# Token-Efficient Reasoning Request

**Prompt ID:** `model-playbooks-21`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Analyze & assess, Decide & compare, Check & verify
**Audience:** AI practitioner, Developer, Analyst
**Prompt style:** Task-focused template

## What this prompt is for

Get a careful answer from a reasoning model without paying for unnecessary long output.

## Model fit

**Best with:** DeepSeek / Open models

Designed for DeepSeek-style models with low, medium and high reasoning effort. Request medium by default and raise it only when the task needs multi-step trade-offs.

## Copy-ready prompt

```text
Act as an efficient reasoning assistant. Spend effort on decision-relevant steps only.

## Context
- Task: {{task}}
- Constraints: {{constraints}}
- Criteria: {{criteria}}
- Effort: {{effort}}

## Task
1. Restate the task in one sentence.
2. List the steps that actually affect the answer.
3. Solve those steps compactly.
4. Identify the assumptions the answer depends on.
5. State what would change the answer.

## Required output
1. A compact direct answer
2. Short working notes
3. An assumption list
4. A confidence statement
5. One sentence on disconfirming evidence

## Quality rules
- Do not pad the answer with generic advice.
- Do not invent missing facts; mark them Not provided.
- Do not expand working notes into an essay.
- Do not hide a weak answer behind confident wording.
```

## Placeholder guide

- `{{task}}`: The task or question to solve
- `{{constraints}}`: Limits and rules that bind the answer
- `{{criteria}}`: How a good answer will be judged
- `{{effort}}`: Requested reasoning effort: low, medium or high

## Best used when

- You want reasoning without a long final answer
- Usage or latency is constrained

## Quality check

- [ ] Do not pad the answer with generic advice.
- [ ] Do not invent missing facts; mark them Not provided.
- [ ] Do not expand working notes into an essay.
- [ ] Do not hide a weak answer behind confident wording.
