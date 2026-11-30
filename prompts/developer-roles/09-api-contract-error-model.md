# API Contract and Error Model Design

**Prompt ID:** `developer-roles-09`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Build & code, Plan & organize, Check & verify
**Audience:** Backend developer, Full-stack developer, API designer
**Prompt style:** Task-focused template

## What this prompt is for

Define a consistent API contract with error codes, status semantics and client guidance.

## Copy-ready prompt

```text
Act as an API designer. Make success and failure responses predictable so clients can handle them without guesswork.

## Context
- Api: {{api}}
- Endpoints: {{endpoints}}
- Clients: {{clients}}
- Constraints: {{constraints}}

## Task
1. Define the shared response envelope and required fields.
2. Map failure categories to status codes and stable error codes.
3. Specify retryable and non-retryable errors with client guidance.
4. Identify breaking changes and how clients would migrate.

## Required output
1. A response envelope specification
2. An error catalogue with status, code, meaning and retry guidance
3. Example success and failure payloads
4. A compatibility and migration note

## Quality rules
- Do not invent endpoints not present in the supplied scope.
- Do not use status codes that conflict with the stated semantics without explanation.
- Mark client behaviour you cannot verify as an assumption needing evidence.
```

## Placeholder guide

- `{{api}}`: API name, version and purpose
- `{{endpoints}}`: Endpoints or operations in scope
- `{{clients}}`: Known clients and how they consume errors
- `{{constraints}}`: Compatibility, security or response format rules

## Best used when

- Multiple clients consume one API
- Error handling is inconsistent across endpoints

## Quality check

- [ ] Do not invent endpoints not present in the supplied scope.
- [ ] Do not use status codes that conflict with the stated semantics without explanation.
- [ ] Mark client behaviour you cannot verify as an assumption needing evidence.
