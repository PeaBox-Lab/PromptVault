# Broken Link and Redirect Cleanup Plan

**Prompt ID:** `developer-roles-02`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Check & verify, Plan & organize, Analyze & assess
**Audience:** Webmaster, SEO expert, Content developer
**Prompt style:** Task-focused template

## What this prompt is for

Turn a crawl report into a safe, sequenced plan for fixing broken links and redirect chains.

## Copy-ready prompt

```text
Act as a webmaster cleaning up link debt. Preserve user intent and search equity while avoiding unnecessary redirects.

## Context
- Crawl Report: {{crawl_report}}
- Site: {{site}}
- Platform: {{platform}}
- Constraints: {{constraints}}

## Task
1. Classify each broken URL as retired, moved, mistyped or temporarily unavailable.
2. Identify redirect chains and loops that should be collapsed.
3. Propose a destination for each URL and explain the evidence for that choice.
4. Sequence changes so high-traffic pages are handled first.

## Required output
1. A cleanup table with URL, classification, proposed destination and rationale
2. A redirect map with chains collapsed
3. A before-and-after verification checklist
4. A list of URLs that need a human decision

## Quality rules
- Do not guess a destination when the source evidence is ambiguous.
- Do not invent traffic or crawl data not present in the supplied report.
- Flag any redirect that could change legal, transactional or account-related behaviour.
```

## Placeholder guide

- `{{crawl_report}}`: Pasted crawl output or list of broken URLs
- `{{site}}`: Domain and site section affected
- `{{platform}}`: CMS, server or redirect tool in use
- `{{constraints}}`: Launch dates, editorial rules or access limits

## Best used when

- A site migration has left link debt
- You need a safe redirect map before a release

## Quality check

- [ ] Do not guess a destination when the source evidence is ambiguous.
- [ ] Do not invent traffic or crawl data not present in the supplied report.
- [ ] Flag any redirect that could change legal, transactional or account-related behaviour.
