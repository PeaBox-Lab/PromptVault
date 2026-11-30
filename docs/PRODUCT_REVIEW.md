# AI Prompts Library product review and improvement plan

**by Peabox Labs**

Reviewed 29 November 2026. Sources: [Implicator prompt library](https://implicator.ai/prompt-library), [PromptVault.us](https://promptvault.us), [PromptThisOne comparison](https://www.promptthisone.com/blog/best-ai-prompt-libraries-in-2026-an-honest-comparison-from-someone-who-built-one), plus the public positioning of FlowGPT, AIPRM, PromptBase, PromptHero, Snack Prompt and Civitai as summarised in that comparison.

## Why this review mattered

The repository was an excellent **content archive** but not a product: 1,000 Markdown files, a JSON index, no interface, no filters, no way to fill variables, and no way to move a prompt into an assistant without copying raw Markdown. The app built in this change turns the archive into a usable library.

## What the best sites do well

| Site | Strong idea we should borrow | Their weakness we should avoid |
|---|---|---|
| Implicator | Task-level prompts grouped by real-life job (career, email, car, taxes, scams), each tested on two models and labelled with confidence | 228 prompts, most locked; long-form reading rather than fast retrieval |
| PromptVault.us | Reusable `{{variables}}`, version history, team governance, browser extension, export | Account-first SaaS; free tier is a trial; browsing the public catalogue is secondary |
| PromptThisOne | Curated hand-written prompts, output previews across models, free browsing, weekly maintenance | Raw volume still large; image-first focus is narrow for text work |
| FlowGPT / PromptHero | Discovery by browsing and social proof | Millions of untested prompts; the user becomes the filter |
| AIPRM | Prompts inside the ChatGPT composer | ChatGPT-only; community prompts are voted, not tested |
| PromptBase | Buyers see sample output and reviews before paying | Discovery is purposely gated behind purchase |
| Snack Prompt | No signup, current prompts | A feed, not a reference library |

## The five tests we adopted

1. **Findability over volume.** A smaller, well-organised set beats a pile of untested prompts. Our app indexes all 1,118 prompts for full-text search and adds nine filter facets, including AI model.
2. **See the shape before committing.** Every card shows the use case, audience, difficulty, time and purpose before the prompt is opened.
3. **Variables must be fillable.** The app builds a form from each prompt's variables, fills the prompt live and lets the user copy or open it in an assistant.
4. **Free means free.** No account, no paywall, no API key. Favourites, recents and theme are local to the browser.
5. **Maintained, not archived.** A generator script rebuilds the catalog from source Markdown, so content and app never drift apart.

## What we found in the prompt corpus

A structural audit of all 1,000 original prompts found:

- **780 prompts** had a double-brace placeholder guide and consistent `{{name}}` variables.
- **270 prompts** used single-brace `{name}` variables and had empty `placeholders` arrays in `prompts.json`, so any third-party tool could not fill them. The app now normalises them to `{{name}}` and the generator records the repair.
- **All prompts** had some form of quality checklist, but 230 Core Library prompts shared a generic "structured creative brief" instruction regardless of the title. They are frameworks, not finished task prompts. The UI says this plainly in the quality report rather than pretending they are tested outputs.
- **Five titles** repeat across categories; the app always shows the category badge to disambiguate.
- There were **no example outputs, model-specific test runs or difficulty labels**. We added structural quality scoring, difficulty, time estimates and capability-based model targeting, but we have deliberately not invented test results.

## What changed in this release

### Web app

- Vite + React + TypeScript single-page app with hash routing, so it works on any static host.
- Home, Browse, Detail, Collection and Quality views.
- Full-text search across titles, purposes, tags and prompt bodies, with term scoring.
- Filters for domain, category, audience, use case, output type, AI model, difficulty, collection and saved prompts, all shareable through URL parameters.
- Sort by best match, quality score, title, newest or shortest.
- Detail view with a live variable form, progress indicator, editable filled prompt, copy/download actions and assistant deep links. Recommended assistants move to the front for model playbooks.
- Local favourites, recently viewed and light/dark theme.
- Curated collections: Start here, Deep research, Life admin, Visual ideas, Content engine, Model playbooks and Developer playbooks.
- Dedicated home-page tiles for the 11 developer roles, linked to the audience filter.
- Model badges on cards and a model fit panel that states why a prompt suits a family and how the capability note should be interpreted.
- Related prompts computed from shared category, use case, audience and title tokens.

### Content

- Added **50 new task-focused prompts** across five previously uncovered categories: Everyday Life, Image & Visual Design, Social Media & Creator, Customer Support, and Community & Nonprofit. These follow Implicator's job-to-be-done style with bounded, evidence-aware instructions.
- All new prompts are written to Markdown, indexed in `prompts.json`, listed in `CATALOG.md` and included in category READMEs by the generator.
- Derived metadata for all 1,118 prompts: domain, target audience, use cases, output type, difficulty, estimated time and structural quality score.
- Added **24 model playbooks** in a new Model Playbooks category, four prompts for each of six assistant families. These address the capability differences competitors highlight, without claiming benchmark superiority:
  - **Claude** — long-context document reconciliation, extended-thinking trade-off memos, spec-to-implementation planning and careful long-form editing.
  - **ChatGPT / GPT** — template-faithful deliverables, deep-research briefs, workbook/formula builds and paired visual campaign direction.
  - **Gemini** — very-large-context codebase mapping, chart and screenshot auditing, long-video synthesis and Workspace-ready launch artefacts.
  - **Perplexity** — cited answer briefs, vendor landscape scans, claim fact-checks and follow-up question sets.
  - **Grok** — real-time sentiment scans, breaking-news framing, tone-aware replies and multi-agent research briefs.
  - **DeepSeek / open models** — token-efficient reasoning, offline code review, small-model structured extraction and offline tutoring.
- Model fit is based on publicly documented features and workflows (Anthropic model and extended-thinking announcements, OpenAI GPT-6.2 and deep-research notes, Google Gemini 4 documentation, Perplexity Sonar citation docs, xAI Grok and multi-agent docs, and DeepSeek reasoning-effort release notes). These are targeting hints, not rankings.
- Added **44 developer role playbooks** in a new Developer Roles category, four prompts for each of 11 working roles: webmaster, frontend, backend, full-stack, application developer, SEO expert, content developer, tester, automation expert, flow developer and UX/UI designer. Each prompt includes bounded evidence rules and a role-specific audience, so role discovery works through the existing audience facet.
- Role playbooks cover the unglamorous work competitors often miss: site audits, redirect cleanup, accessibility reviews, query plans, incident fix reviews, release readiness, fact-checking, exploratory testing, CI hardening, workflow edge cases and inclusive design critiques. They are workflow guidance, not claims that one role or toolchain is superior.

### Quality and honesty

- A visible quality report explains what is checked automatically and what is not.
- Prompts keep their anti-fabrication and human-review instructions in the app view.
- No claims of model testing, expert review, accuracy or current rates are made where none exist.
- Model playbook notes explicitly say they reflect published capabilities, not head-to-head testing, and that versions, plan access and behaviour change over time.
- Role playbooks are hand-written workflow frameworks with structural quality checks; they have not been run against every toolchain or team process.

## What we would do next

1. **Test a focused set on real models and roles.** Start with the 24 model playbooks, the 44 role playbooks and 32 other high-use prompts, run each with the suggested setup and a comparator using the same inputs, and publish the outputs with confidence ratings, like Implicator. Mark the rest as untested frameworks and revise any playbook whose suggested fit does not hold up.
2. **Rewrite the generic Core templates** into task-specific prompts. The current wording asks for a "structured creative brief" even when the title promises a blog post or checklist.
3. **Add a browser extension** that inserts a filled prompt into ChatGPT, Claude and Gemini, following the PromptVault.us workflow.
4. **Add version history and personal collections** with export to Markdown/JSON for users who want a managed library.
5. **Add example outputs and model comparison** for visual prompts, the strongest differentiator identified by PromptThisOne.
6. **Crowdsource carefully**: accept community submissions behind a review queue; never mix untested contributions into the curated set.
7. **Instrument anonymous usage** (which filters and prompts are used) only after a privacy notice, to choose which prompts to test and improve first.

## Honest limitations of the current release

- This is a static library app. There is no account, sync, team sharing or server-side state.
- Assistant deep links depend on each provider accepting URL parameters; copy-to-clipboard is the reliable fallback.
- Metadata such as audience and use case is derived from category and title rules, not hand-labelled for every prompt.
- The quality score measures structure, not correctness, usefulness or model performance.
- Model fit is capability-based guidance, not a tested ranking. A feature documented for one model version may be absent from another plan or region.
- Role fit is workflow-based guidance, not a validated claim about a team's tools, process or skill level.
