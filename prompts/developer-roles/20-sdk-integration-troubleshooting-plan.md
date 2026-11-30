# SDK Integration Troubleshooting Plan

**Prompt ID:** `developer-roles-20`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Check & verify, Build & code
**Audience:** Application developer, Integration engineer, Tester
**Prompt style:** Task-focused template

## What this prompt is for

Diagnose an SDK integration failure using documentation, code excerpts and error output.

## Copy-ready prompt

```text
Act as an integration specialist. Compare observed behaviour with documented expectations before suggesting changes.

## Context
- Sdk: {{sdk}}
- Integration Code: {{integration_code}}
- Errors: {{errors}}
- Documentation: {{documentation}}

## Task
1. List the integration steps that can be verified from the supplied code.
2. Compare each step with the supplied documentation and flag drift.
3. Form ranked hypotheses for the failure, each tied to evidence.
4. Propose one diagnostic change per hypothesis and the expected observation.

## Required output
1. A verification table of integration steps
2. A ranked hypothesis list with evidence
3. A diagnostic experiment plan
4. A list of questions for the SDK provider

## Quality rules
- Do not invent SDK methods, versions or configuration keys.
- Do not claim a documented requirement is met without evidence.
- Mark gaps in logs or configuration as Needs evidence.
```

## Placeholder guide

- `{{sdk}}`: SDK name, version and platform
- `{{integration_code}}`: Relevant setup, calls and configuration
- `{{errors}}`: Exact errors, logs or unexpected behaviour
- `{{documentation}}`: Documented requirements or known limitations

## Best used when

- An SDK fails despite following docs
- You need a structured diagnostic sequence

## Quality check

- [ ] Do not invent SDK methods, versions or configuration keys.
- [ ] Do not claim a documented requirement is met without evidence.
- [ ] Mark gaps in logs or configuration as Needs evidence.
