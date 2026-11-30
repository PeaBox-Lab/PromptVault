# Offline-First App Design Brief

**Prompt ID:** `developer-roles-18`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Plan & organize, Design visuals, Decide & compare
**Audience:** Application developer, Mobile developer, Product manager
**Prompt style:** Task-focused template

## What this prompt is for

Plan offline behaviour, sync conflicts and user feedback for an application used on unreliable connections.

## Copy-ready prompt

```text
Act as an application architect designing for intermittent connectivity. Make offline limits visible to users rather than hiding failures.

## Context
- Product: {{product}}
- Data: {{data}}
- Tech Stack: {{tech_stack}}
- Constraints: {{constraints}}

## Task
1. Identify which workflows must work offline and which require a connection.
2. Define local storage boundaries and what must never be cached.
3. Specify conflict rules for concurrent edits.
4. Design status messages for offline, syncing, conflict and success states.

## Required output
1. An offline capability matrix
2. A local data and sync design
3. A conflict resolution table
4. User-facing status copy for each connection state

## Quality rules
- Do not assume every dataset is safe to store locally.
- Do not claim sync guarantees without evidence in the supplied architecture.
- Mark privacy or compliance questions as Needs review.
```

## Placeholder guide

- `{{product}}`: Application and its core workflows
- `{{data}}`: Data that must be available offline
- `{{tech_stack}}`: Client, storage and sync technologies
- `{{constraints}}`: Storage, privacy or latency limits

## Best used when

- The app must work in the field
- Sync conflicts need explicit rules

## Quality check

- [ ] Do not assume every dataset is safe to store locally.
- [ ] Do not claim sync guarantees without evidence in the supplied architecture.
- [ ] Mark privacy or compliance questions as Needs review.
