# Long-Context Document Reconciliation

**Prompt ID:** `model-playbooks-01`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Research, Analyze & assess, Check & verify
**Audience:** AI practitioner, Researcher, Analyst
**Prompt style:** Task-focused template

## What this prompt is for

Reconcile a large set of reports, transcripts or policy documents and find where they agree, conflict or go silent.

## Model fit

**Best with:** Claude

Uses Claude's large context window and strength at careful, instruction-bound synthesis. Best with Opus or Fable class models when the document set is long and contradictions matter.

## Copy-ready prompt

```text
Act as a careful evidence reconciler. Keep every material claim tied to a document and a quote. Read the whole supplied set before concluding.

## Context
- Documents: {{documents}}
- Decision: {{decision}}
- Criteria: {{criteria}}
- Geography: {{geography}}

## Task
1. List the documents you were given and the scope of each one.
2. Group claims that appear in more than one document and mark each as Agree, Conflict or One-sided.
3. Quote the exact passage for every conflict, with document and section names.
4. Identify questions the document set does not answer.
5. State what the evidence supports for the supplied decision, with explicit limits.

## Required output
1. A short reconciliation summary tied to the decision
2. An agreement and conflict table with quoted evidence
3. A gaps register listing unanswered questions
4. A confidence statement explaining where the documents are thin or one-sided
5. Three follow-up verification steps a person should take

## Quality rules
- Do not merge claims from different documents into one unsupported fact.
- Do not invent document names, section numbers or quotes.
- Mark missing information as Not provided instead of filling it in.
- Do not treat repetition across documents as independent evidence.
```

## Placeholder guide

- `{{documents}}`: Paste or list every document, with section headings if available
- `{{decision}}`: The decision this reconciliation supports
- `{{criteria}}`: What makes a claim relevant or trustworthy
- `{{geography}}`: Country or jurisdiction in scope, if relevant

## Best used when

- You have more material than a normal prompt can hold
- Contradictions matter more than a smooth summary

## Quality check

- [ ] Do not merge claims from different documents into one unsupported fact.
- [ ] Do not invent document names, section numbers or quotes.
- [ ] Mark missing information as Not provided instead of filling it in.
- [ ] Do not treat repetition across documents as independent evidence.
