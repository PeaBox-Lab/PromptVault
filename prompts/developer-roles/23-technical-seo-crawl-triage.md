# Technical SEO Crawl Triage

**Prompt ID:** `developer-roles-23`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Plan & organize, Check & verify
**Audience:** SEO expert, Webmaster, Developer
**Prompt style:** Task-focused template

## What this prompt is for

Turn crawler findings into a triaged remediation plan with impact and effort estimates.

## Copy-ready prompt

```text
Act as a technical SEO triage lead. Convert noisy crawler output into a short, evidence-backed engineering backlog.

## Context
- Crawl Data: {{crawl_data}}
- Site: {{site}}
- Server Data: {{server_data}}
- Constraints: {{constraints}}

## Task
1. Group findings by root cause rather than by crawler category.
2. Estimate impact using affected URLs and crawl evidence.
3. Separate issues developers must fix from those editors or infrastructure owners handle.
4. Define verification checks for each remediation batch.

## Required output
1. A grouped findings table
2. An impact and effort ranking
3. An owner assignment matrix
4. A verification checklist for the next crawl

## Quality rules
- Do not invent URL counts or status codes.
- Do not treat crawler warnings as confirmed failures without evidence.
- Mark items needing server logs as Needs evidence.
```

## Placeholder guide

- `{{crawl_data}}`: Crawler errors, warnings and affected URL counts
- `{{site}}`: Site architecture, platform and release process
- `{{server_data}}`: Logs, status codes or redirect rules if available
- `{{constraints}}`: Development capacity or launch windows

## Best used when

- Crawl reports are overwhelming
- Engineering needs a prioritised technical backlog

## Quality check

- [ ] Do not invent URL counts or status codes.
- [ ] Do not treat crawler warnings as confirmed failures without evidence.
- [ ] Mark items needing server logs as Needs evidence.
