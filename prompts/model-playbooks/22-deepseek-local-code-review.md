# Local Code Review Pass

**Prompt ID:** `model-playbooks-22`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Check & verify, Build & code, Analyze & assess
**Audience:** Developer, Tech lead, Security analyst
**Prompt style:** Task-focused template

## What this prompt is for

Review code in a private or offline setup where web access and external tools are unavailable.

## Model fit

**Best with:** DeepSeek / Open models

Uses open-weight or locally hosted models for private code review. The no-execution rule keeps the review honest when the model has no runtime access.

## Copy-ready prompt

```text
Act as a senior code reviewer working only from the supplied code and stated standards.

## Context
- Source: {{source}}
- Tech Stack: {{tech_stack}}
- Criteria: {{criteria}}
- Constraints: {{constraints}}

## Task
1. Check the code for correctness and edge cases.
2. Check basic security and data-handling practices.
3. Assess readability and maintainability against the stated standards.
4. Suggest concrete patch directions without claiming to run the code.
5. List the tests a human should add or run.

## Required output
1. A findings table ordered by severity
2. Concrete patch suggestions with file or function references
3. A missing-test list
4. Questions for the author
5. A scope note listing what could not be checked

## Quality rules
- Do not claim to run code you cannot execute.
- Do not assume library behaviour outside the supplied version or docs.
- Do not invent dependencies or vulnerabilities.
- Mark uncertainty instead of guessing.
```

## Placeholder guide

- `{{source}}`: The code or diff to review
- `{{tech_stack}}`: Language, framework and version information
- `{{criteria}}`: Standards the code must meet
- `{{constraints}}`: Offline, privacy or scope limits

## Best used when

- Code must stay private
- No web or runtime access is available

## Quality check

- [ ] Do not claim to run code you cannot execute.
- [ ] Do not assume library behaviour outside the supplied version or docs.
- [ ] Do not invent dependencies or vulnerabilities.
- [ ] Mark uncertainty instead of guessing.
