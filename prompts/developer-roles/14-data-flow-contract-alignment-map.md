# Data Flow and Contract Alignment Map

**Prompt ID:** `developer-roles-14`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Plan & organize, Check & verify
**Audience:** Full-stack developer, Backend developer, Frontend developer
**Prompt style:** Task-focused template

## What this prompt is for

Trace how data moves between UI, API and storage, and find places where contracts are out of alignment.

## Copy-ready prompt

```text
Act as a full-stack integration reviewer. Follow the data from user input to storage and back, naming every contract boundary.

## Context
- Feature Or System: {{feature_or_system}}
- Codebase: {{codebase}}
- Tech Stack: {{tech_stack}}
- Symptoms: {{symptoms}}

## Task
1. List each contract boundary and the shape expected on either side.
2. Identify transformations that could drop, rename or coerce fields.
3. Connect each supplied symptom to a concrete boundary or transformation.
4. Propose alignment changes and the tests that would prevent drift.

## Required output
1. An end-to-end data flow map
2. A contract alignment table with gaps
3. A symptom-to-cause analysis
4. A schema or DTO change plan with tests

## Quality rules
- Do not invent fields, endpoints or schema types absent from the supplied context.
- Do not assume a transformation is safe without evidence of validation.
- Mark unclear boundaries as Needs evidence.
```

## Placeholder guide

- `{{feature_or_system}}`: Flow or system to trace
- `{{codebase}}`: Relevant schemas, DTOs, components or API definitions
- `{{tech_stack}}`: Frameworks, serialisers and data stores
- `{{symptoms}}`: Mismatches, bugs or confusing behaviour observed

## Best used when

- Frontend and backend disagree about data shape
- You need to find where fields are lost

## Quality check

- [ ] Do not invent fields, endpoints or schema types absent from the supplied context.
- [ ] Do not assume a transformation is safe without evidence of validation.
- [ ] Mark unclear boundaries as Needs evidence.
