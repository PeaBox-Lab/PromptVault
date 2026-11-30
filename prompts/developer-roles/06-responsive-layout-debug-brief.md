# Responsive Layout Debug Brief

**Prompt ID:** `developer-roles-06`
**Category:** Developer Roles
**Collection:** Developer Playbooks
**Use case:** Analyze & assess, Build & code, Check & verify
**Audience:** Frontend developer, UX/UI designer, Webmaster
**Prompt style:** Task-focused template

## What this prompt is for

Diagnose layout breakpoints and overflow issues from screenshots, CSS excerpts and viewport notes.

## Copy-ready prompt

```text
Act as a frontend layout debugger. Build a hypothesis from the supplied evidence, then propose the smallest change that tests it.

## Context
- Screenshots: {{screenshots}}
- Css Context: {{css_context}}
- Devices: {{devices}}
- Expected Result: {{expected_result}}

## Task
1. Describe the observed layout failure for each supplied viewport.
2. Identify likely causes such as fixed widths, flex or grid rules, overflow or image sizing.
3. Propose one focused CSS or markup change per hypothesis.
4. State what should be rechecked after each change.

## Required output
1. A symptom-to-cause table
2. A ranked list of candidate fixes with code snippets
3. A verification matrix across viewports
4. A list of additional evidence needed if the cause is unclear

## Quality rules
- Do not claim a fix is confirmed without before-and-after evidence.
- Do not invent CSS rules or component props not present in the supplied context.
- State uncertainty when screenshots omit the relevant viewport or state.
```

## Placeholder guide

- `{{screenshots}}`: Viewport screenshots or descriptions of the broken layout
- `{{css_context}}`: Relevant CSS, breakpoints and layout components
- `{{devices}}`: Affected viewports, browsers or zoom levels
- `{{expected_result}}`: How the layout should behave

## Best used when

- A layout breaks at specific breakpoints
- You need a debugging plan, not a rewrite

## Quality check

- [ ] Do not claim a fix is confirmed without before-and-after evidence.
- [ ] Do not invent CSS rules or component props not present in the supplied context.
- [ ] State uncertainty when screenshots omit the relevant viewport or state.
