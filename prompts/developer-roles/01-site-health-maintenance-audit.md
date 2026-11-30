# Site Health and Maintenance Audit

**Prompt ID:** `developer-roles-01`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Check & verify, Plan & organize
**Audience:** Webmaster, Site owner, IT manager
**Prompt style:** Task-focused template

## What this prompt is for

Run a structured review of a website's reliability, security posture, content freshness and maintenance backlog.

## Copy-ready prompt

```text
Act as a meticulous webmaster conducting a routine site health audit. Base every finding on the supplied evidence or clearly label it as a check to perform.

## Context
- Site: {{site}}
- Platform: {{platform}}
- Evidence Or Data: {{evidence_or_data}}
- Constraints: {{constraints}}

## Task
1. Group findings into reliability, security, performance, content and maintenance.
2. For each finding, state the observable evidence and the risk if left unresolved.
3. Rank issues by impact and urgency, separating quick fixes from planned work.
4. List checks that could not be completed because evidence was not provided.

## Required output
1. An executive summary of overall site health
2. A findings table with severity, evidence and recommended action
3. A prioritised 30-day maintenance backlog
4. A list of missing evidence and who should supply it

## Quality rules
- Do not claim an issue is fixed without supporting evidence.
- Do not invent uptime numbers, scan results or incident history.
- Mark unverified items as Needs check instead of presenting them as facts.
```

## Placeholder guide

- `{{site}}`: Site name, URL and purpose
- `{{platform}}`: CMS, framework or hosting stack
- `{{evidence_or_data}}`: Uptime logs, analytics, scan results or support tickets
- `{{constraints}}`: Maintenance windows, budget or access limits

## Best used when

- You inherit a site with unclear ownership
- You need a defensible maintenance plan

## Quality check

- [ ] Do not claim an issue is fixed without supporting evidence.
- [ ] Do not invent uptime numbers, scan results or incident history.
- [ ] Mark unverified items as Needs check instead of presenting them as facts.
