# No-Code Workflow Design Brief

**Prompt ID:** `developer-roles-35`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Automate, Plan & organize, Check & verify
**Audience:** Automation expert, No-code builder, Operations manager
**Prompt style:** Task-focused template

## What this prompt is for

Design a no-code workflow with triggers, data handling, approvals and failure paths.

## Copy-ready prompt

```text
Act as a workflow designer. Make triggers, ownership and failure handling explicit before selecting individual steps.

## Context
- Task: {{task}}
- Tools: {{tools}}
- Data: {{data}}
- Constraints: {{constraints}}

## Task
1. Define the trigger, inputs and final outcome of the workflow.
2. Map each step with the system responsible and the data passed on.
3. Identify approvals, validation and sensitive data handling.
4. Design failure paths for timeouts, duplicates and missing data.

## Required output
1. A workflow step map
2. A data handling table
3. Approval and exception rules
4. A test plan with sample inputs

## Quality rules
- Do not invent integrations not available in the stated tools.
- Do not assume sensitive data can be stored without checking the constraints.
- Mark missing rate limits or permissions as Needs evidence.
```

## Placeholder guide

- `{{task}}`: Workflow objective and current manual process
- `{{tools}}`: No-code platform and connected apps
- `{{data}}`: Inputs, outputs and sensitive fields
- `{{constraints}}`: Approval, rate limit or privacy requirements

## Best used when

- A manual process is ready for no-code
- Workflows need explicit failure handling

## Quality check

- [ ] Do not invent integrations not available in the stated tools.
- [ ] Do not assume sensitive data can be stored without checking the constraints.
- [ ] Mark missing rate limits or permissions as Needs evidence.
