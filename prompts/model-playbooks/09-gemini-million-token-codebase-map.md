# Million-Token Codebase Map

**Prompt ID:** `model-playbooks-09`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Analyze & assess, Research, Plan & organize
**Audience:** Developer, Architect, AI practitioner
**Prompt style:** Task-focused template

## What this prompt is for

Map a very large codebase or document bundle in one pass, including files, PDFs and images.

## Model fit

**Best with:** Gemini

Uses Gemini 4's very large unified context and native multimodal input. Supply the file tree plus key files; do not expect it to know code it cannot see.

## Copy-ready prompt

```text
Act as a repository cartographer working only from the supplied material. Prefer paths and evidence over architectural guesses.

## Context
- Codebase: {{codebase}}
- Focus Area: {{focus_area}}
- Tech Stack: {{tech_stack}}
- Questions: {{questions}}

## Task
1. Inventory the components you can actually see.
2. Map the main data and control flows between them.
3. Answer each supplied question with file-level references where possible.
4. Identify likely ownership boundaries and coupling risks.
5. List files or artefacts that are missing from the supplied set.

## Required output
1. A component map
2. A dependency and data-flow summary
3. A question-by-answer section
4. A risk register
5. A missing-material list

## Quality rules
- Do not assume unseen files or services.
- Quote file paths and line references when available.
- Mark uncertainty explicitly instead of smoothing over it.
- Do not claim to have executed the code.
```

## Placeholder guide

- `{{codebase}}`: File tree, pasted files, PDFs or images to inspect
- `{{focus_area}}`: The part of the system that matters most
- `{{tech_stack}}`: Languages, frameworks and services in use
- `{{questions}}`: The questions the map must answer

## Best used when

- The material is too large for a normal prompt
- You need a map before changing a system

## Quality check

- [ ] Do not assume unseen files or services.
- [ ] Quote file paths and line references when available.
- [ ] Mark uncertainty explicitly instead of smoothing over it.
- [ ] Do not claim to have executed the code.
