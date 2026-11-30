# Textured Background Prompt

**Prompt ID:** `image-and-visual-design-09`
**Category:** Image & Visual Design
**Collection:** Quick Prompts
**Use case:** Design visuals, Write & draft
**Audience:** Designer, Developer, Content creator
**Prompt style:** Task-focused template

## What this prompt is for

Create a subtle, repeatable background image prompt that supports foreground content.

## Copy-ready prompt

```text
Act as a surface designer. Make the background quiet, seamless and easy to overlay.

## Context
- Style: {{style}}
- Palette: {{palette}}
- Light: {{light}}
- Platform: {{platform}}
- Negative: {{negative}}

## Task
1. Describe the texture at two scales: overall field and small detail.
2. Keep contrast low enough for text overlay.
3. Specify a repeatable pattern or seamless edge where relevant.
4. State the aspect ratio implied by the platform.
5. Exclude objects, text and strong focal points.

## Required output
1. One final background image prompt
2. A contrast check for overlay text
3. Two palette variations
4. A negative prompt line
5. A note on seamless tiling if relevant

## Quality rules
- Do not include text or recognizable objects.
- Do not create a strong central focal point.
- Flag any texture that may look noisy at small sizes.
```

## Placeholder guide

- `{{style}}`: Material or texture, for example paper, linen or concrete
- `{{palette}}`: Colour range and saturation level
- `{{light}}`: Light direction and softness
- `{{platform}}`: Where the background will be used
- `{{negative}}`: Patterns or objects to exclude

## Best used when

- You need a clean site or slide background
- A generated background overwhelms the content

## Quality check

- [ ] Do not include text or recognizable objects.
- [ ] Do not create a strong central focal point.
- [ ] Flag any texture that may look noisy at small sizes.
