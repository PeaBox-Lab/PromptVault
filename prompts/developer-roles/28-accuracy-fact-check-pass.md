# Accuracy and Fact-Check Pass

**Prompt ID:** `developer-roles-28`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Check & verify, Analyze & assess, Write & draft
**Audience:** Content developer, Fact checker, Editor
**Prompt style:** Task-focused template

## What this prompt is for

Review a draft for unsupported claims, ambiguous numbers and statements that need verification before publication.

## Copy-ready prompt

```text
Act as a cautious fact checker. Separate claims supported by supplied evidence from claims that need a source.

## Context
- Source: {{source}}
- Known Facts: {{known_facts}}
- Audience: {{audience}}
- Constraints: {{constraints}}

## Task
1. List every material factual claim in the draft.
2. Mark each claim as Supported, Unsupported, Ambiguous or Needs source.
3. Quote the supporting evidence from the supplied material where possible.
4. Propose safer wording for claims that cannot be verified.

## Required output
1. A claim-by-claim verification table
2. A list of unsupported or ambiguous claims
3. Rewritten sentences with safer qualifiers
4. A publication readiness recommendation

## Quality rules
- Do not confirm a claim using only your general knowledge.
- Do not fabricate sources, dates or numbers.
- State uncertainty when the supplied evidence is incomplete.
```

## Placeholder guide

- `{{source}}`: Draft or text to fact-check
- `{{known_facts}}`: Facts, data and sources already verified
- `{{audience}}`: Readers who will rely on the claims
- `{{constraints}}`: Publication deadline or verification limits

## Best used when

- A draft contains numbers or expert claims
- Publication is near and verification is partial

## Quality check

- [ ] Do not confirm a claim using only your general knowledge.
- [ ] Do not fabricate sources, dates or numbers.
- [ ] State uncertainty when the supplied evidence is incomplete.
