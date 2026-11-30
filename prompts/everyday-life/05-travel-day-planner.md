# Travel Day Planner

**Prompt ID:** `everyday-life-05`
**Category:** Everyday Life
**Collection:** Quick Prompts
**Use case:** Plan & organize, Check & verify
**Audience:** Travel planner, Everyone, Family carer
**Prompt style:** Task-focused template

## What this prompt is for

Build a realistic day plan with travel time buffers, meal stops and a fallback for delays.

## Copy-ready prompt

```text
Act as a practical local itinerary planner. Use only the locations and times supplied; do not invent opening hours or prices.

## Context
- Geography: {{geography}}
- Constraints: {{constraints}}
- Audience: {{audience}}
- Time Horizon: {{time_horizon}}
- Objective: {{objective}}

## Task
1. Sequence stops to reduce backtracking.
2. Estimate travel time between stops and label each estimate as an estimate.
3. Add buffer time around fixed commitments.
4. Suggest one shorter fallback if the day runs late.
5. List what the user should verify before leaving.

## Required output
1. A time-blocked schedule with travel buffers
2. A map-ready list of stops in order
3. A fallback plan with one or two stops removed
4. A verification checklist for hours, tickets and weather
5. A short note on assumptions made

## Quality rules
- Do not state real opening hours, transport fares or prices from memory.
- Keep walking and rest time realistic for the stated group.
- Mark every estimate clearly.
```

## Placeholder guide

- `{{geography}}`: Start point, destination and neighbourhood
- `{{constraints}}`: Fixed times, mobility needs, budget and must-see stops
- `{{audience}}`: Who is travelling, including ages or energy levels
- `{{time_horizon}}`: Date or season of travel
- `{{objective}}`: The main goal for the day

## Best used when

- You have one day in an unfamiliar place
- You are travelling with children or limited mobility

## Quality check

- [ ] Do not state real opening hours, transport fares or prices from memory.
- [ ] Keep walking and rest time realistic for the stated group.
- [ ] Mark every estimate clearly.
