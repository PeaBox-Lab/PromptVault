# Keyword Intent and Content Gap Map

**Prompt ID:** `developer-roles-21`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Research, Analyze & assess, Plan & organize
**Audience:** SEO expert, Content developer, Marketer
**Prompt style:** Task-focused template

## What this prompt is for

Group search terms by intent and identify content gaps against topics the site already covers.

## Copy-ready prompt

```text
Act as an SEO strategist. Treat keyword lists as evidence of questions, not as a publishing schedule.

## Context
- Keywords: {{keywords}}
- Site: {{site}}
- Existing Content: {{existing_content}}
- Goal: {{goal}}

## Task
1. Cluster terms by user intent such as learn, compare, decide or act.
2. Map each cluster to existing content and mark overlaps or gaps.
3. Prioritise gaps by intent fit, existing authority and business relevance.
4. Recommend a content action for each cluster: create, update, consolidate or leave.

## Required output
1. An intent cluster table
2. A gap map against existing URLs
3. A prioritised action list
4. Metrics that would show the action worked

## Quality rules
- Do not invent search volumes or rankings absent from the supplied data.
- Do not assume keyword similarity means identical intent without evidence.
- State uncertainty when existing content is only partially described.
```

## Placeholder guide

- `{{keywords}}`: Keyword or query list with volume data if available
- `{{site}}`: Site, domain and main content sections
- `{{existing_content}}`: URLs, titles or topics already published
- `{{goal}}`: The business or audience outcome search should support

## Best used when

- You have a keyword export but no plan
- Content effort needs prioritisation

## Quality check

- [ ] Do not invent search volumes or rankings absent from the supplied data.
- [ ] Do not assume keyword similarity means identical intent without evidence.
- [ ] State uncertainty when existing content is only partially described.
