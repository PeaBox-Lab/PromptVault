# Content Refresh Priority Plan

**Prompt ID:** `developer-roles-24`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Decide & compare, Plan & organize, Analyze & assess
**Audience:** SEO expert, Content developer, Editor
**Prompt style:** Task-focused template

## What this prompt is for

Decide which existing articles to refresh, consolidate or retire based on performance and freshness signals.

## Copy-ready prompt

```text
Act as a content strategist allocating limited editorial time to the pages most worth improving.

## Context
- Content Inventory: {{content_inventory}}
- Performance Data: {{performance_data}}
- Goal: {{goal}}
- Constraints: {{constraints}}

## Task
1. Classify each item as refresh, consolidate, expand, retire or leave.
2. Explain the decision using supplied performance and freshness evidence.
3. Estimate effort for each recommended action.
4. Sequence work by expected value and dependency on other pages.

## Required output
1. A decision table for every supplied item
2. A refresh brief outline for priority pages
3. A consolidation map for overlapping articles
4. A measurement plan for the next review

## Quality rules
- Do not invent traffic or ranking numbers.
- Do not recommend retiring a page without noting links or user impact.
- Mark missing evidence as Needs data rather than guessing.
```

## Placeholder guide

- `{{content_inventory}}`: Articles, dates, topics and URLs
- `{{performance_data}}`: Traffic, rankings or engagement evidence
- `{{goal}}`: The outcome the refresh should support
- `{{constraints}}`: Editorial capacity, brand rules or expiry dates

## Best used when

- An old content library needs pruning
- Editorial time is limited

## Quality check

- [ ] Do not invent traffic or ranking numbers.
- [ ] Do not recommend retiring a page without noting links or user impact.
- [ ] Mark missing evidence as Needs data rather than guessing.
