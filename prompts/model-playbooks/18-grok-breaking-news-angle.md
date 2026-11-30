# Breaking News Angle

**Prompt ID:** `model-playbooks-18`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Research, Write & draft, Check & verify
**Audience:** Journalist, Content creator, Communications lead
**Prompt style:** Task-focused template

## What this prompt is for

Frame a fast-moving news item for publication without overstating what is confirmed.

## Model fit

**Best with:** Grok

Uses Grok's real-time search strength for fast framing. The confirmed and unverified split protects against the main failure mode of breaking-news drafting.

## Copy-ready prompt

```text
Act as a news desk editor working under time pressure. Separate confirmed facts from reports and rumours.

## Context
- Event: {{event}}
- Audience: {{audience}}
- Platform: {{platform}}
- Constraints: {{constraints}}

## Task
1. Verify the core facts against at least two current sources.
2. List what remains unconfirmed.
3. Draft a short angle that does not outrun the evidence.
4. Suggest headline options with different confidence levels.
5. Set triggers that should cause an update.

## Required output
1. A confirmed-facts box with sources and last-checked time
2. An unverified-reports section
3. A short angle paragraph
4. Three headline options
5. An update checklist

## Quality rules
- Do not state rumours as facts.
- Do not add dates or numbers not present in the sources.
- Do not infer motive or causality without evidence.
- State the last-checked time.
```

## Placeholder guide

- `{{event}}`: The event or developing story
- `{{audience}}`: Who the update is for
- `{{platform}}`: Where the update will be published
- `{{constraints}}`: House style, legal or safety limits

## Best used when

- A story is still developing
- You need speed without sacrificing accuracy

## Quality check

- [ ] Do not state rumours as facts.
- [ ] Do not add dates or numbers not present in the sources.
- [ ] Do not infer motive or causality without evidence.
- [ ] State the last-checked time.
