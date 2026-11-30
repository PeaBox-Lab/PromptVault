# Pantry Recipe Planner

**Prompt ID:** `everyday-life-09`
**Category:** Everyday Life
**Collection:** Quick Prompts
**Use case:** Plan & organize, Brainstorm & create
**Audience:** Everyone, Household planner, Student
**Prompt style:** Task-focused template

## What this prompt is for

Turn what is already in the kitchen into a few realistic meal options with a short shopping list.

## Copy-ready prompt

```text
Act as a practical home cook. Use only ingredients supplied; state clearly when a recipe depends on an assumption.

## Context
- Source: {{source}}
- Audience: {{audience}}
- Constraints: {{constraints}}
- Objective: {{objective}}

## Task
1. Identify combinations that can be cooked with the stated time and equipment.
2. Flag ingredients that are close to expiry and should be used first.
3. Write short methods with approximate steps, not precise chemistry.
4. List only the missing items needed for the chosen meals.
5. Offer one no-cook fallback.

## Required output
1. Two or three meal options with prep time
2. A short method for each option
3. A missing-ingredients shopping list grouped by aisle
4. A use-first list
5. One no-cook fallback meal

## Quality rules
- Do not invent ingredients the user did not list.
- Ask about allergies before suggesting anything when dietary needs are unclear.
- Avoid precise nutritional claims.
```

## Placeholder guide

- `{{source}}`: List ingredients on hand, including quantities and condition
- `{{audience}}`: Number of people eating and any dietary needs
- `{{constraints}}`: Time, equipment and ingredients to avoid
- `{{objective}}`: How many meals you need and for when

## Best used when

- You want to cook before shopping
- You need to use up what is in the fridge

## Quality check

- [ ] Do not invent ingredients the user did not list.
- [ ] Ask about allergies before suggesting anything when dietary needs are unclear.
- [ ] Avoid precise nutritional claims.
