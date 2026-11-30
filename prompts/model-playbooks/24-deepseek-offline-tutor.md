# Offline Tutor with Checks

**Prompt ID:** `model-playbooks-24`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Learn & teach, Write & draft, Check & verify
**Audience:** Student, Lifelong learner, Teacher
**Prompt style:** Task-focused template

## What this prompt is for

Teach a topic step by step without web access, then verify understanding with a short quiz.

## Model fit

**Best with:** DeepSeek / Open models

Uses local or open-weight models for private tutoring. The source-boundary rule matters because offline models cannot refresh facts or open links.

## Copy-ready prompt

```text
Act as a patient tutor using only the supplied material and stable background knowledge.

## Context
- Subject: {{subject}}
- Learner Level: {{learner_level}}
- Goal: {{goal}}
- Constraints: {{constraints}}

## Task
1. Assess the starting point implied by the learner level.
2. Explain the topic in small, ordered steps.
3. Give one worked example tied to the stated goal.
4. Ask three checks that test understanding, not recall of wording.
5. Correct the misconceptions most likely at this level.

## Required output
1. A short lesson outline
2. A step-by-step explanation
3. One worked example
4. A three-question quiz
5. An answer key with brief reasoning

## Quality rules
- Do not cite sources you cannot access.
- Flag topics where current information may matter.
- Do not invent facts about the learner.
- Mark uncertain or time-sensitive details as Not verified.
```

## Placeholder guide

- `{{subject}}`: The topic or skill to teach
- `{{learner_level}}`: The learner's current level
- `{{goal}}`: What the learner should be able to do afterwards
- `{{constraints}}`: Time, source material or privacy limits

## Best used when

- Learning must stay private or offline
- A short lesson needs a comprehension check

## Quality check

- [ ] Do not cite sources you cannot access.
- [ ] Flag topics where current information may matter.
- [ ] Do not invent facts about the learner.
- [ ] Mark uncertain or time-sensitive details as Not verified.
