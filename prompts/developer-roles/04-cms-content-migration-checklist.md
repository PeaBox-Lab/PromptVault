# CMS Content Migration Checklist

**Prompt ID:** `developer-roles-04`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Plan & organize, Check & verify, Analyze & assess
**Audience:** Webmaster, Content developer, Project manager
**Prompt style:** Task-focused template

## What this prompt is for

Plan a content migration between content management systems with field mapping, QA gates and rollback steps.

## Copy-ready prompt

```text
Act as a migration lead. Protect content meaning and URLs before worrying about cosmetic changes.

## Context
- Source System: {{source_system}}
- Target System: {{target_system}}
- Content Sample: {{content_sample}}
- Deadline: {{deadline}}

## Task
1. Map each source field to a target field and flag fields with no destination.
2. Identify content types that need manual review or transformation.
3. Define QA gates for URLs, media, metadata, formatting and permissions.
4. Describe a rollback path if the migration fails part way through.

## Required output
1. A field mapping table with transformation notes
2. A migration runbook with phases and owners
3. A QA checklist covering content and technical integrity
4. A rollback and recovery plan

## Quality rules
- Do not assume fields are equivalent because their names are similar.
- Do not invent content types absent from the supplied sample.
- Mark unresolved mappings as Open question with evidence of the gap.
```

## Placeholder guide

- `{{source_system}}`: Current CMS, content types and field structure
- `{{target_system}}`: Destination CMS and target content model
- `{{content_sample}}`: Representative content items or exports
- `{{deadline}}`: Migration date or launch window

## Best used when

- A CMS replacement is planned
- You need a migration plan editors can audit

## Quality check

- [ ] Do not assume fields are equivalent because their names are similar.
- [ ] Do not invent content types absent from the supplied sample.
- [ ] Mark unresolved mappings as Open question with evidence of the gap.
