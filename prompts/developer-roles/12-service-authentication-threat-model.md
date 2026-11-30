# Service Authentication Threat Model

**Prompt ID:** `developer-roles-12`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Check & verify, Analyze & assess, Plan & organize
**Audience:** Backend developer, Security engineer, Architect
**Prompt style:** Task-focused template

## What this prompt is for

Review an authentication and authorisation design for a service and identify concrete hardening steps.

## Copy-ready prompt

```text
Act as a security reviewer applying a structured threat model to the supplied design.

## Context
- Service: {{service}}
- Auth Design: {{auth_design}}
- Data: {{data}}
- Constraints: {{constraints}}

## Task
1. Map trust boundaries and authentication flows from the supplied design.
2. Identify threats to credentials, tokens, sessions and privilege escalation.
3. Rank risks by likelihood and impact using only stated context.
4. Propose mitigations and the evidence needed to verify each one.

## Required output
1. A trust boundary and flow map
2. A threat table with risk rating and rationale
3. A prioritised mitigation plan
4. Open questions for the security owner

## Quality rules
- Do not invent identity providers, token types or roles absent from the design.
- Do not present generic advice as a finding without connecting it to supplied evidence.
- Mark unknown deployment details as unverified assumptions.
```

## Placeholder guide

- `{{service}}`: Service name and trust boundaries
- `{{auth_design}}`: Token, session, identity provider and role model in use
- `{{data}}`: Sensitive data or privileged actions protected by auth
- `{{constraints}}`: Compliance, performance or compatibility limits

## Best used when

- A service is about to expose new privileges
- You need a review structure for security discussions

## Quality check

- [ ] Do not invent identity providers, token types or roles absent from the design.
- [ ] Do not present generic advice as a finding without connecting it to supplied evidence.
- [ ] Mark unknown deployment details as unverified assumptions.
