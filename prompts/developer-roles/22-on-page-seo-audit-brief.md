# On-Page SEO Audit Brief

**Prompt ID:** `developer-roles-22`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Check & verify, Analyze & assess, Write & draft
**Audience:** SEO expert, Webmaster, Content developer
**Prompt style:** Task-focused template

## What this prompt is for

Audit page-level elements such as titles, headings, internal links and content clarity.

## Copy-ready prompt

```text
Act as an on-page SEO reviewer focused on clarity for users first and search engines second.

## Context
- Page: {{page}}
- Page Content: {{page_content}}
- Site: {{site}}
- Constraints: {{constraints}}

## Task
1. Check whether the title and headings match the stated page purpose and target query.
2. Assess whether the opening answers the user's likely question.
3. Identify internal links that would help users and distribute context.
4. Propose specific rewrites rather than generic advice.

## Required output
1. A page audit table with issue, evidence and fix
2. Rewritten title and heading options
3. An internal linking shortlist
4. A priority order for implementation

## Quality rules
- Do not invent metadata or headings not present in the supplied content.
- Do not recommend keyword stuffing or invisible text.
- Mark ranking claims as unverified unless evidence is supplied.
```

## Placeholder guide

- `{{page}}`: URL, page purpose and target query
- `{{page_content}}`: Pasted title, headings, copy and metadata
- `{{site}}`: Site structure and related pages
- `{{constraints}}`: Brand voice, legal or template limits

## Best used when

- A page should rank but does not
- You need concrete edits for an editor

## Quality check

- [ ] Do not invent metadata or headings not present in the supplied content.
- [ ] Do not recommend keyword stuffing or invisible text.
- [ ] Mark ranking claims as unverified unless evidence is supplied.
