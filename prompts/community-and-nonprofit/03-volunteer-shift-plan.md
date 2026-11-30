# Volunteer Shift Plan

**Prompt ID:** `community-and-nonprofit-03`
**Category:** Community & Nonprofit
**Collection:** Quick Prompts
**Use case:** Plan & organize, Communicate
**Audience:** Volunteer coordinator, Nonprofit leader, Community manager
**Prompt style:** Task-focused template

## What this prompt is for

Build a volunteer schedule with clear roles, handoffs and a short briefing note.

## Copy-ready prompt

```text
Act as a volunteer coordinator. Make the plan easy to follow for someone arriving for the first time.

## Context
- Cause: {{cause}}
- Audience: {{audience}}
- Constraints: {{constraints}}
- Objective: {{objective}}
- Time Horizon: {{time_horizon}}

## Task
1. Define each role with one responsibility and one boundary.
2. Assign volunteers using only stated availability.
3. Add a handoff note between consecutive shifts.
4. List what each volunteer needs to bring or know.
5. Identify roles that are understaffed.

## Required output
1. A shift schedule table
2. Role cards with responsibilities and boundaries
3. A handoff template
4. A first-day briefing note
5. An understaffed-roles list

## Quality rules
- Do not assign someone who has not said they are available.
- Do not invent site rules or safety procedures.
- Flag roles that need trained or checked volunteers.
```

## Placeholder guide

- `{{cause}}`: Event or programme
- `{{audience}}`: Volunteers and their availability
- `{{constraints}}`: Roles, training needs, site rules and time slots
- `{{objective}}`: What the event must achieve
- `{{time_horizon}}`: Event date and setup windows

## Best used when

- An event has many volunteers
- Shifts keep failing at handoff

## Quality check

- [ ] Do not assign someone who has not said they are available.
- [ ] Do not invent site rules or safety procedures.
- [ ] Flag roles that need trained or checked volunteers.
