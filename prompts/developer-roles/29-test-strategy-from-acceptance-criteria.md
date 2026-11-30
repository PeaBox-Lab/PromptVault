# Test Strategy from Acceptance Criteria

**Prompt ID:** `developer-roles-29`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Plan & organize, Check & verify, Analyze & assess
**Audience:** Tester, QA engineer, Product owner
**Prompt style:** Task-focused template

## What this prompt is for

Convert acceptance criteria into a balanced test strategy covering positive, negative and edge cases.

## Copy-ready prompt

```text
Act as a test strategist. Cover the behaviour that matters without inflating the suite with low-value cases.

## Context
- Feature: {{feature}}
- Acceptance Criteria: {{acceptance_criteria}}
- Tech Stack: {{tech_stack}}
- Constraints: {{constraints}}

## Task
1. Turn each acceptance criterion into testable conditions.
2. Design positive, negative and boundary cases for each condition.
3. Decide which checks belong in unit, integration, API or UI tests.
4. Identify risks that manual exploration should cover.

## Required output
1. A criteria-to-test-case matrix
2. A test level assignment
3. A risk and coverage note
4. A list of missing criteria or assumptions

## Quality rules
- Do not invent acceptance criteria beyond the supplied source.
- Do not claim coverage without linking tests to criteria.
- Mark unclear criteria as Needs clarification.
```

## Placeholder guide

- `{{feature}}`: Feature or user story under test
- `{{acceptance_criteria}}`: The agreed acceptance criteria
- `{{tech_stack}}`: Application layers and test tooling
- `{{constraints}}`: Time, environment or data limits

## Best used when

- A story is ready for test planning
- Coverage needs to be explained to stakeholders

## Quality check

- [ ] Do not invent acceptance criteria beyond the supplied source.
- [ ] Do not claim coverage without linking tests to criteria.
- [ ] Mark unclear criteria as Needs clarification.
