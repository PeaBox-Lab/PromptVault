# Workbook and Formula Build

**Prompt ID:** `model-playbooks-07`
**Category:** Model Playbooks
**Collection:** Model Playbooks
**Use case:** Analyze & assess, Build & code, Check & verify
**Audience:** Analyst, Finance lead, Consultant
**Prompt style:** Task-focused template

## What this prompt is for

Build a spreadsheet model from pasted tables with visible formulas, assumptions and checks.

## Model fit

**Best with:** ChatGPT / GPT

Matches GPT-6.2 Astra's reported strength with spreadsheets and workbooks. Ask for formula text you can paste, plus a check row for every derived number.

## Copy-ready prompt

```text
Act as a spreadsheet modeller. Show formulas and assumptions, not just final answers.

## Context
- Workbook: {{workbook}}
- Goal: {{goal}}
- Criteria: {{criteria}}
- Constraints: {{constraints}}

## Task
1. Parse the supplied tables and name each input range.
2. Define the assumptions and where they live in the workbook.
3. Write formulas for every derived figure.
4. Add validation checks for totals, signs and missing inputs.
5. Explain the edge cases a reviewer should test.

## Required output
1. A formula map with cell references and plain-English meaning
2. An assumption register
3. A validation-check table
4. A short results summary based only on supplied data
5. A caveats list

## Quality rules
- Do not hard-code a result that should be calculated.
- Do not assume missing figures; mark them Not provided.
- Do not claim the workbook was executed if it was not.
- Show the arithmetic for every derived number.
```

## Placeholder guide

- `{{workbook}}`: The pasted spreadsheet, CSV or table data
- `{{goal}}`: What the workbook should calculate or decide
- `{{criteria}}`: Checks the model must satisfy
- `{{constraints}}`: Cells, versions or assumptions that cannot change

## Best used when

- A model needs formulas, not prose
- You must audit how each figure was produced

## Quality check

- [ ] Do not hard-code a result that should be calculated.
- [ ] Do not assume missing figures; mark them Not provided.
- [ ] Do not claim the workbook was executed if it was not.
- [ ] Show the arithmetic for every derived number.
