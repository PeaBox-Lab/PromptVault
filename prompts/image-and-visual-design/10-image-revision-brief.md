# Image Revision Brief

**Prompt ID:** `image-and-visual-design-10`
**Category:** Image & Visual Design
**Collection:** Quick Prompts
**Use case:** Design visuals, Communicate
**Audience:** Designer, Content creator, Marketer
**Prompt style:** Task-focused template

## What this prompt is for

Turn vague feedback on a generated image into a precise revision prompt that changes only what needs changing.

## Copy-ready prompt

```text
Act as an image revision editor. Preserve everything that works and change only the stated issues.

## Context
- Source: {{source}}
- Objective: {{objective}}
- Constraints: {{constraints}}
- Negative: {{negative}}
- Style: {{style}}

## Task
1. Restate the current image in neutral, observable language.
2. Split feedback into change items and preserve items.
3. Rewrite each change item as an actionable instruction.
4. Add a short exclusion clause for recurring problems.
5. Produce a single revised prompt, not a list of ideas.

## Required output
1. A change list
2. A preserve list
3. One revised image prompt
4. A negative prompt line
5. A short note on what to inspect in the result

## Quality rules
- Do not redesign the whole image when small fixes were requested.
- Do not contradict the stated style direction.
- Keep instructions observable rather than subjective.
```

## Placeholder guide

- `{{source}}`: Describe the current image in detail
- `{{objective}}`: What must improve in the next version
- `{{constraints}}`: Elements that must remain unchanged
- `{{negative}}`: Problems observed in the current image
- `{{style}}`: Style direction to preserve

## Best used when

- A generated image is close but wrong
- Feedback keeps coming back as vague notes

## Quality check

- [ ] Do not redesign the whole image when small fixes were requested.
- [ ] Do not contradict the stated style direction.
- [ ] Keep instructions observable rather than subjective.
