/**
 * Builds the web app's searchable catalog from the Markdown-first library.
 *
 * Responsibilities:
 *  1. Materialise the curated "Quick Prompts" additions into Markdown files.
 *  2. Keep prompts.json, CATALOG.md and category READMEs in sync.
 *  3. Normalise legacy {single_brace} placeholders to {{double_brace}} in the app data.
 *  4. Derive web-only metadata (domain, audience, use case, output, model fit, difficulty, related prompts).
 *  5. Emit public/data/catalog.json consumed by the React app.
 *
 * Run with: npm run prepare-data
 */

import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const promptsDir = path.join(root, 'prompts')
const catalogPath = path.join(root, 'prompts.json')
const extrasPath = path.join(root, 'data', 'new-prompts.json')
const modelExtrasPath = path.join(root, 'data', 'model-prompts.json')
const roleExtrasPath = path.join(root, 'data', 'role-prompts.json')
const webCatalogPath = path.join(root, 'public', 'data', 'catalog.json')

const readText = (file) => fs.readFile(file, 'utf8')
const writeText = async (file, text) => {
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, text, 'utf8')
}
const readJson = async (file) => JSON.parse(await readText(file))
const writeJson = async (file, value, pretty = true) =>
  writeText(file, (pretty ? JSON.stringify(value, null, 2) : JSON.stringify(value)) + '\n')
const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
const humanize = (name) =>
  name
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())

const PLACEHOLDER_HINTS = {
  audience: 'Who will read or use the result',
  subject: 'The main topic, product, company or situation',
  tone: 'Desired voice, for example concise, warm or formal',
  format: 'Requested format, for example email, memo, table or bullets',
  focus_area: 'The specific angle you want prioritised',
  constraints: 'Limits, rules or non-negotiables to respect',
  time_horizon: 'Time window, for example 30 days, this quarter or 2027',
  geography: 'Country, region or jurisdiction in scope',
  alternatives: 'The options you want compared',
  known_facts: 'Facts or evidence you have already verified',
  decision: 'The decision you need to make',
  decision_criteria: 'How the options will be judged',
  objective: 'The outcome you are trying to achieve',
  success_measures: 'How success will be measured',
  output_format: 'The exact deliverable format you want',
  role_or_team: 'Your role or the team you are supporting',
  sector: 'Your industry or sector',
  task: 'The specific job to be done',
  context: 'Background material, constraints and situation',
  evidence_or_data: 'Source documents, data or research you can supply',
  criteria: 'The criteria that define a good answer',
  product: 'The product, service or feature in question',
  feature_or_system: 'The feature, component or system involved',
  tech_stack: 'Languages, frameworks and tools in use',
  learner_level: 'The learner’s current level',
  dataset: 'The dataset or data sample being used',
  message: 'The exact message or text to review',
  goal: 'The outcome you want to reach',
  deadline: 'Any date or time limit that applies',
  budget: 'The budget or cost ceiling',
  source: 'The document, link or text to work from',
  audience_segment: 'The specific group of people involved',
  platform: 'The channel or platform, for example LinkedIn or Instagram',
  style: 'The visual or written style you want',
  image_subject: 'The main subject of the image',
  light: 'Lighting conditions, for example soft window light',
  lens: 'Camera or lens look, for example 35mm film',
  negative: 'Elements to avoid in the result',
  customer_issue: 'The customer problem or ticket text',
  ticket_history: 'Previous messages and actions on the ticket',
  policy: 'The policy, plan or guidelines to apply',
  cause: 'The organisation, campaign or initiative',
  grant: 'The grant or funding opportunity',
  documents: 'The documents, links or pasted text to work from',
  codebase: 'Pasted files, file tree or repository excerpt to inspect',
  question: 'The exact question the answer must resolve',
  research_question: 'The research question and the decision it supports',
  claim: 'The exact claim to check, with enough context to interpret it',
  topic: 'The subject area or conversation being scanned',
  event: 'The event or news item to frame',
  effort: 'How much reasoning effort to spend, for example low, medium or high',
  workbook: 'The spreadsheet, CSV or table to work from',
}

const DOMAIN_BY_CATEGORY = {
  writing: 'Writing & Communication',
  communication: 'Writing & Communication',
  'creative-ideation': 'Writing & Communication',
  'media-and-creator-economy': 'Writing & Communication',
  'social-media-and-creator': 'Writing & Communication',
  'business-and-strategy': 'Business & Strategy',
  'product-management': 'Business & Strategy',
  entrepreneurship: 'Business & Strategy',
  operations: 'Business & Strategy',
  procurement: 'Business & Strategy',
  sales: 'Business & Strategy',
  'negotiation-and-decisions': 'Business & Strategy',
  'software-development': 'Technology & Engineering',
  'ai-and-prompting': 'Technology & Engineering',
  'prompt-engineering': 'Technology & Engineering',
  'cloud-and-devops': 'Technology & Engineering',
  'api-and-integration': 'Technology & Engineering',
  'quality-engineering': 'Technology & Engineering',
  'no-code-and-low-code': 'Technology & Engineering',
  'open-source-and-github': 'Technology & Engineering',
  automation: 'Technology & Engineering',
  'enterprise-architecture': 'Technology & Engineering',
  'data-and-analytics': 'Technology & Engineering',
  'data-science': 'Technology & Engineering',
  research: 'Research & Analysis',
  'deep-research': 'Research & Analysis',
  'market-intelligence': 'Research & Analysis',
  'customer-discovery': 'Research & Analysis',
  'company-intelligence': 'Research & Analysis',
  'investment-research': 'Research & Analysis',
  'academic-research': 'Research & Analysis',
  'technical-research': 'Research & Analysis',
  'product-discovery': 'Research & Analysis',
  'ux-research': 'Research & Analysis',
  'content-research': 'Research & Analysis',
  'policy-and-regulation': 'Research & Analysis',
  'finance-and-investing': 'Finance & Money',
  'finance-operations': 'Finance & Money',
  'banking-insurance-fintech': 'Finance & Money',
  'personal-finance': 'Finance & Money',
  'hr-and-people': 'People & Learning',
  'hr-systems': 'People & Learning',
  'talent-and-workforce': 'People & Learning',
  leadership: 'People & Learning',
  'career-development': 'People & Learning',
  'change-management': 'People & Learning',
  'education-and-learning': 'People & Learning',
  'education-academia': 'People & Learning',
  'education-operations': 'People & Learning',
  'healthcare-life-sciences': 'Industry & Society',
  'healthcare-operations': 'Industry & Society',
  'manufacturing-industrial': 'Industry & Society',
  manufacturing: 'Industry & Society',
  'supply-chain-logistics': 'Industry & Society',
  'supply-chain': 'Industry & Society',
  'retail-ecommerce-cpg': 'Industry & Society',
  'retail-and-ecommerce': 'Industry & Society',
  'energy-utilities-sustainability': 'Industry & Society',
  'sustainability-and-esg': 'Industry & Society',
  'agriculture-food': 'Industry & Society',
  'real-estate-construction': 'Industry & Society',
  'real-estate': 'Industry & Society',
  'travel-and-hospitality': 'Industry & Society',
  'government-public-policy': 'Industry & Society',
  'government-and-public-sector': 'Industry & Society',
  'legal-operations': 'Industry & Society',
  'legal-compliance-governance': 'Industry & Society',
  cybersecurity: 'Industry & Society',
  'cybersecurity-privacy': 'Industry & Society',
  'privacy-and-governance': 'Industry & Society',
  'document-intelligence': 'Industry & Society',
  'analytics-leadership': 'Industry & Society',
  'knowledge-management': 'Industry & Society',
  'project-management': 'Industry & Society',
  'everyday-life': 'Personal & Everyday',
  'image-and-visual-design': 'Writing & Communication',
  'customer-support': 'Business & Strategy',
  'community-and-nonprofit': 'Industry & Society',
  'model-playbooks': 'Technology & Engineering',
  'developer-roles': 'Technology & Engineering',
}

const AUDIENCE_BY_CATEGORY = {
  writing: ['Content marketer', 'Consultant', 'Founder'],
  communication: ['Manager', 'Team lead', 'Everyone'],
  'creative-ideation': ['Content creator', 'Marketer', 'Designer'],
  'media-and-creator-economy': ['Content creator', 'Social media manager'],
  'social-media-and-creator': ['Content creator', 'Social media manager', 'Founder'],
  'business-and-strategy': ['Founder', 'Strategy consultant', 'Business leader'],
  'product-management': ['Product manager', 'Product owner', 'Founder'],
  entrepreneurship: ['Founder', 'Small business owner', 'Investor'],
  operations: ['Operations manager', 'Business leader', 'Consultant'],
  procurement: ['Procurement lead', 'Finance lead', 'Operations manager'],
  sales: ['Sales representative', 'Sales manager', 'Founder'],
  'negotiation-and-decisions': ['Business leader', 'Founder', 'Everyone'],
  'software-development': ['Developer', 'Tech lead', 'Engineering manager'],
  'ai-and-prompting': ['AI practitioner', 'Product manager', 'Developer'],
  'prompt-engineering': ['AI practitioner', 'Developer', 'Prompt engineer'],
  'cloud-and-devops': ['DevOps engineer', 'Platform engineer', 'Developer'],
  'api-and-integration': ['Developer', 'Integration engineer', 'Architect'],
  'quality-engineering': ['QA engineer', 'Developer', 'Engineering manager'],
  'no-code-and-low-code': ['No-code builder', 'Operations manager', 'Founder'],
  'open-source-and-github': ['Maintainer', 'Developer', 'Community manager'],
  automation: ['Operations manager', 'Developer', 'No-code builder'],
  'enterprise-architecture': ['Architect', 'Technology leader', 'Consultant'],
  'data-and-analytics': ['Analyst', 'Data scientist', 'Business leader'],
  'data-science': ['Data scientist', 'Analyst', 'Researcher'],
  research: ['Researcher', 'Analyst', 'Consultant'],
  'deep-research': ['Researcher', 'Analyst', 'Strategy consultant'],
  'market-intelligence': ['Market researcher', 'Product manager', 'Strategy consultant'],
  'customer-discovery': ['Product manager', 'UX researcher', 'Founder'],
  'company-intelligence': ['Analyst', 'Sales leader', 'Investor'],
  'investment-research': ['Investor', 'Analyst', 'Portfolio manager'],
  'academic-research': ['Student', 'Academic researcher', 'Writer'],
  'technical-research': ['Developer', 'Architect', 'Researcher'],
  'product-discovery': ['Product manager', 'UX researcher', 'Founder'],
  'ux-research': ['UX researcher', 'Designer', 'Product manager'],
  'content-research': ['Content marketer', 'Writer', 'Researcher'],
  'policy-and-regulation': ['Policy analyst', 'Compliance lead', 'Consultant'],
  'finance-and-investing': ['Investor', 'Finance lead', 'Analyst'],
  'finance-operations': ['Finance manager', 'Controller', 'Analyst'],
  'banking-insurance-fintech': ['Banking professional', 'Risk analyst', 'Compliance lead'],
  'personal-finance': ['Individual', 'Household planner', 'Everyone'],
  'hr-and-people': ['HR manager', 'People operations', 'Team lead'],
  'hr-systems': ['HR operations', 'People operations', 'HR manager'],
  'talent-and-workforce': ['Recruiter', 'HR manager', 'Workforce planner'],
  leadership: ['Manager', 'Team lead', 'Executive'],
  'career-development': ['Job seeker', 'Professional', 'Manager'],
  'change-management': ['Change manager', 'Manager', 'Consultant'],
  'education-and-learning': ['Student', 'Teacher', 'Lifelong learner'],
  'education-academia': ['Teacher', 'Professor', 'Student'],
  'education-operations': ['School administrator', 'Education leader', 'Teacher'],
  'healthcare-life-sciences': ['Clinician', 'Researcher', 'Healthcare leader'],
  'healthcare-operations': ['Healthcare administrator', 'Clinician', 'Operations manager'],
  'manufacturing-industrial': ['Plant manager', 'Engineer', 'Operations manager'],
  manufacturing: ['Manufacturing engineer', 'Plant manager', 'Quality lead'],
  'supply-chain-logistics': ['Supply chain manager', 'Logistics lead', 'Operations manager'],
  'supply-chain': ['Supply chain planner', 'Logistics lead', 'Operations manager'],
  'retail-ecommerce-cpg': ['Ecommerce manager', 'Retail buyer', 'Brand manager'],
  'retail-and-ecommerce': ['Store manager', 'Ecommerce manager', 'Marketer'],
  'energy-utilities-sustainability': ['Energy analyst', 'Sustainability lead', 'Engineer'],
  'sustainability-and-esg': ['Sustainability lead', 'ESG analyst', 'Compliance lead'],
  'agriculture-food': ['Farm manager', 'Food producer', 'Agribusiness analyst'],
  'real-estate-construction': ['Developer', 'Construction manager', 'Investor'],
  'real-estate': ['Home buyer', 'Landlord', 'Real estate agent'],
  'travel-and-hospitality': ['Travel planner', 'Hotel manager', 'Everyone'],
  'government-public-policy': ['Policy analyst', 'Public servant', 'Consultant'],
  'government-and-public-sector': ['Public servant', 'Program manager', 'Policy analyst'],
  'legal-operations': ['Legal operations', 'Paralegal', 'Lawyer'],
  'legal-compliance-governance': ['Compliance lead', 'Lawyer', 'Risk manager'],
  cybersecurity: ['Security analyst', 'IT manager', 'Developer'],
  'cybersecurity-privacy': ['Security analyst', 'Privacy lead', 'IT manager'],
  'privacy-and-governance': ['Privacy lead', 'Compliance lead', 'Legal operations'],
  'document-intelligence': ['Knowledge manager', 'Analyst', 'Operations manager'],
  'analytics-leadership': ['Analytics leader', 'Data lead', 'Business leader'],
  'knowledge-management': ['Knowledge manager', 'Team lead', 'Consultant'],
  'project-management': ['Project manager', 'Team lead', 'Coordinator'],
  'everyday-life': ['Everyone', 'Household planner', 'Student'],
  'image-and-visual-design': ['Designer', 'Content creator', 'Marketer'],
  'customer-support': ['Support agent', 'Support lead', 'CX manager'],
  'community-and-nonprofit': ['Nonprofit leader', 'Grant writer', 'Volunteer coordinator'],
  'model-playbooks': ['AI practitioner', 'Developer', 'Prompt engineer'],
  'developer-roles': ['Developer', 'Tech lead', 'Engineering manager'],
}

const USE_CASE_RULES = [
  ['Research', /\b(research|literature|source|evidence|investigat|scan|benchmark|findings)\b/i],
  ['Write & draft', /\b(write|draft|copy|compose|email|letter|post|script|story|brief|article|bio)\b/i],
  ['Analyze & assess', /\b(analy[sz]|assess|evaluat|review|audit|diagnos|interpret|score|triage)\b/i],
  ['Plan & organize', /\b(plan|roadmap|strategy|agenda|schedule|timeline|workflow|checklist|onboard|kickoff)\b/i],
  ['Decide & compare', /\b(decision|decide|choose|compar|trade.?off|prioriti|rank|select|option)\b/i],
  ['Summarize & extract', /\b(summar|brief|extract|digest|key points|rewrite|tighten|condense)\b/i],
  ['Brainstorm & create', /\b(idea|brainstorm|creative|concept|ideation|name|innovate|storyboard)\b/i],
  ['Build & code', /\b(source code|code snippet|script|api|schema|function|unit test|debug|implement|formula|sql query)\b/i],
  ['Check & verify', /\b(check|verify|validat|quality|complian|risk|fact.?check|fraud|safety|red flag)\b/i],
  ['Learn & teach', /\b(learn|teach|tutor|explain|study|lesson|quiz|training|coach|course)\b/i],
  ['Communicate', /\b(email|message|reply|negotiate|conversation|feedback|announce|apolog|follow.?up)\b/i],
  ['Automate', /\b(automat|template|pipeline|no.?code|integration|workflow)\b/i],
  ['Design visuals', /\b(image|visual|design|portrait|scene|poster|render|photograph|style)\b/i],
  ['Support customers', /\b(support|ticket|complaint|escalation|help desk|customer service|refund)\b/i],
  ['Fundraise & grants', /\b(grant|donor|fundrais|volunteer|nonprofit|campaign)\b/i],
]

const OUTPUT_RULES = [
  ['Article or post', /\b(blog|post|article|caption|newsletter|thread|story)\b/i],
  ['Checklist', /\b(checklist|questions to ask|criteria list)\b/i],
  ['Comparison matrix', /\b(comparison|matrix|options table|scorecard|benchmark)\b/i],
  ['Report', /\b(report|analysis|briefing|assessment|review)\b/i],
  ['Memo', /\b(memo|decision memo|brief|note)\b/i],
  ['Plan', /\b(plan|roadmap|timeline|schedule|agenda|workflow|strategy)\b/i],
  ['Email or message', /\b(email|message|reply|letter|follow.?up|announcement)\b/i],
  ['Summary', /\b(summary|abstract|digest|key points|one.?pager)\b/i],
  ['Code or formula', /\b(code|script|function|formula|query|regex|sql)\b/i],
  ['Outline', /\b(outline|structure|skeleton|storyline|slides)\b/i],
  ['Visual prompt', /\b(image prompt|visual prompt|portrait|scene|poster|render)\b/i],
  ['Script', /\b(script|talk track|speaker notes|story)\b/i],
  ['Recommendation', /\b(recommend|advice|next steps|actions)\b/i],
]

const MODEL_RULES = [
  ['Claude', /\bclaude\b/i],
  ['ChatGPT / GPT', /\bchatgpt\b|\bgpt[-\s]?\d/i],
  ['Gemini', /\bgemini\b/i],
  ['Perplexity', /\bperplexity\b/i],
  ['Grok', /\bgrok\b/i],
  ['DeepSeek / Open models', /\bdeepseek\b|open.weight|local model|small model/i],
]

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'from', 'this', 'into', 'your', 'you', 'are', 'how', 'what',
  'when', 'where', 'which', 'about', 'using', 'build', 'builder', 'prompt', 'create', 'make', 'work',
])

function normalisePlaceholders(text) {
  return text.replace(/(?<!\{)\{([a-zA-Z][a-zA-Z0-9_]*)\}(?!\})/g, '{{$1}}')
}

function extractSection(markdown, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = markdown.match(new RegExp(`^## ${escaped}\\s*\\n([\\s\\S]*?)(?=^## |$(?![\\s\\S]))`, 'm'))
  return match ? match[1].trim() : ''
}

function bullets(section) {
  return section
    .split('\n')
    .map((line) => line.trim().replace(/^[-*]\s*(\[[ xX]\]\s*)?/, ''))
    .filter(Boolean)
}

function parsePromptMarkdown(markdown) {
  const fence = markdown.match(/```(?:text|markdown|md)?\s*\n([\s\S]*?)```/i)
  const rawPrompt = fence ? fence[1].trim() : ''
  const prompt = normalisePlaceholders(rawPrompt)
  const purposeSection = extractSection(markdown, 'What this prompt is for') || extractSection(markdown, 'Purpose')
  const purpose = purposeSection.split('\n').find((line) => line.trim())?.trim() ?? ''
  const guideSection = extractSection(markdown, 'Placeholder guide') || extractSection(markdown, 'Placeholders')
  const guide = {}
  for (const line of guideSection.split('\n')) {
    const match = line.match(/\{\{([a-zA-Z][a-zA-Z0-9_]*)\}\}\s*`?\s*:\s*(.+)/)
    if (match) guide[match[1]] = match[2].trim()
  }
  const placeholderNames = [...new Set([...prompt.matchAll(/\{\{([a-zA-Z][a-zA-Z0-9_]*)\}\}/g)].map((m) => m[1]))]
  const placeholders = placeholderNames.map((name) => ({
    name,
    label: humanize(name),
    description: guide[name] || PLACEHOLDER_HINTS[name] || `Replace with your ${humanize(name).toLowerCase()}. Use "Not provided" if unknown.`,
  }))
  return {
    prompt,
    rawPrompt,
    purpose: purpose.replace(/\*\*/g, ''),
    guideCount: Object.keys(guide).length,
    placeholders,
    usedSingleBrace: rawPrompt !== prompt,
    bestUsedWhen: bullets(extractSection(markdown, 'Best used when')),
    adaptation: bullets(extractSection(markdown, 'How to adapt it') || extractSection(markdown, 'Adaptation notes') || extractSection(markdown, 'Usage')),
    qualityChecks: bullets(extractSection(markdown, 'Quality check') || extractSection(markdown, 'Quality checks') || extractSection(markdown, 'Quality checklist')),
    wordCount: prompt.split(/\s+/).filter(Boolean).length,
  }
}

function deriveMetadata(entry, parsed) {
  // Use the title and purpose only: generic instruction text in every template would
  // otherwise tag every prompt with every use case.
  const hasCuratedMetadata = entry.source === 'model' || entry.source === 'role'
  const haystack = `${entry.title} ${parsed.purpose}`
  const derivedUseCases = USE_CASE_RULES.filter(([, pattern]) => pattern.test(haystack)).map(([tag]) => tag).slice(0, 4)
  if (!derivedUseCases.length) derivedUseCases.push('Analyze & assess')
  const useCases = hasCuratedMetadata && entry.useCases?.length ? entry.useCases : derivedUseCases
  const derivedOutputs = OUTPUT_RULES.filter(([, pattern]) => pattern.test(haystack)).map(([tag]) => tag).slice(0, 2)
  if (!derivedOutputs.length) derivedOutputs.push('Report')
  const outputs = hasCuratedMetadata && entry.outputs?.length ? entry.outputs : derivedOutputs

  const collection = entry.collection || 'Research Library'
  const difficulty = entry.difficulty || (
    collection === 'Core Library'
      ? 'Starter'
      : collection === 'Expansion Library' || collection === 'Quick Prompts'
        ? 'Intermediate'
        : 'Advanced'
  )
  const timeMinutes = difficulty === 'Starter' ? 4 : difficulty === 'Intermediate' ? 8 : 15
  const models = entry.models?.length
    ? entry.models
    : MODEL_RULES.filter(([, pattern]) => pattern.test(`${entry.title} ${parsed.purpose}`)).map(([name]) => name)

  const quality = {
    hasPurpose: parsed.purpose.length > 30,
    hasPlaceholderGuide: parsed.guideCount > 0 || parsed.placeholders.length === 0,
    hasQualityChecks: parsed.qualityChecks.length > 0,
    hasOutputSpec: /## (Required output|Output standard|Output style)|Produce a structured/i.test(parsed.prompt),
    hasEvidenceRules: /fabricat|evidence|source|uncertaint/i.test(parsed.prompt),
    legacySyntaxFixed: parsed.usedSingleBrace,
  }
  quality.score = [
    quality.hasPurpose,
    quality.hasPlaceholderGuide,
    quality.hasQualityChecks,
    quality.hasOutputSpec,
    quality.hasEvidenceRules,
  ].filter(Boolean).length
  quality.maxScore = 5

  return {
    domain: DOMAIN_BY_CATEGORY[path.posix.basename(path.posix.dirname(entry.path))] || 'Industry & Society',
    audience: hasCuratedMetadata && entry.audience?.length
      ? entry.audience
      : AUDIENCE_BY_CATEGORY[path.posix.basename(path.posix.dirname(entry.path))] || ['Professional', 'Team lead'],
    useCases,
    outputs,
    difficulty,
    timeMinutes,
    models,
    modelNote: entry.modelNote || '',
    quality,
    wordCount: parsed.wordCount,
  }
}

function tokensFor(prompt) {
  const text = `${prompt.title} ${prompt.category} ${prompt.useCases.join(' ')} ${prompt.outputs.join(' ')}`
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s&-]/g, ' ')
      .split(/\s+/)
      .filter((word) => word.length > 3 && !STOP_WORDS.has(word)),
  )
}

function computeRelated(prompts) {
  const tokenSets = prompts.map(tokensFor)
  for (let i = 0; i < prompts.length; i += 1) {
    const scored = []
    for (let j = 0; j < prompts.length; j += 1) {
      if (i === j) continue
      let score = 0
      if (prompts[i].category === prompts[j].category) score += 5
      if (prompts[i].domain === prompts[j].domain) score += 1.5
      for (const useCase of prompts[i].useCases) if (prompts[j].useCases.includes(useCase)) score += 1.2
      for (const audience of prompts[i].audience) if (prompts[j].audience.includes(audience)) score += 0.4
      for (const token of tokenSets[i]) if (tokenSets[j].has(token)) score += 0.6
      if (score > 0) scored.push({ id: prompts[j].id, score })
    }
    scored.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
    prompts[i].related = scored.slice(0, 6).map((item) => item.id)
  }
}

function renderExtraMarkdown(group, prompt, index) {
  const id = `${group.slug}-${String(index + 1).padStart(2, '0')}`
  const context = prompt.placeholders.map((item) => `- ${humanize(item.name)}: {{${item.name}}}`).join('\n')
  const tasks = prompt.task.map((item, i) => `${i + 1}. ${item}`).join('\n')
  const outputs = prompt.output.map((item, i) => `${i + 1}. ${item}`).join('\n')
  const rules = prompt.rules.map((item) => `- ${item}`).join('\n')
  const guide = prompt.placeholders
    .map((item) => `- \`{{${item.name}}}\`: ${item.description}`)
    .join('\n')
  const best = (prompt.bestUsedWhen || [])
    .map((item) => `- ${item}`)
    .join('\n')
  const checks = prompt.rules
    .map((item) => `- [ ] ${item}`)
    .join('\n')

  const models = prompt.models || []
  const modelLines = models.length
    ? `\n## Model fit\n\n**Best with:** ${models.join(', ')}\n\n${prompt.modelNote || ''}\n`
    : ''

  return `# ${prompt.title}

**Prompt ID:** \`${id}\`
**Category:** ${group.name}
**Collection:** ${group.collection || 'Quick Prompts'}
**Use case:** ${prompt.useCases.join(', ')}
**Audience:** ${prompt.audience.join(', ')}
**Prompt style:** Task-focused template

## What this prompt is for

${prompt.useWhen}
${modelLines}
## Copy-ready prompt

\`\`\`text
${prompt.role}

## Context
${context}

## Task
${tasks}

## Required output
${outputs}

## Quality rules
${rules}
\`\`\`

## Placeholder guide

${guide}

## Best used when

${best}

## Quality check

${checks}
`
}

function renderCategoryReadme(group, prompts) {
  const lines = [
    `# ${group.name}`,
    '',
    `${prompts.length} copy-ready prompt templates. Every prompt includes a variable-filled prompt, a placeholder guide and a quality checklist.`,
    '',
    '| # | Prompt | Use case |',
    '|---:|---|---|',
  ]
  prompts.forEach((prompt, index) => {
    lines.push(`| ${String(index + 1).padStart(2, '0')} | [${prompt.title}](${String(index + 1).padStart(2, '0')}-${prompt.slug}.md) | ${prompt.useCases[0]} |`)
  })
  lines.push('')
  return lines.join('\n')
}

function renderCatalogMd(categories) {
  const lines = [
    '# Prompt library catalog',
    '',
    `${categories.reduce((sum, item) => sum + item.count, 0)} prompts across ${categories.length} categories. Generated by \`npm run prepare-data\`; edit prompt files, not this index.`,
    '',
  ]
  for (const category of categories) {
    lines.push(`## ${category.name} (${category.count})`, '', `[Open category README](prompts/${category.slug}/README.md)`, '')
  }
  return lines.join('\n')
}

async function materialiseExtras(baseEntries) {
  const extras = [
    ...await readJson(extrasPath),
    ...await readJson(modelExtrasPath),
    ...await readJson(roleExtrasPath),
  ]
  const existingIds = new Set(baseEntries.map((entry) => entry.id))
  const entries = [...baseEntries]

  for (const group of extras) {
    const dir = path.join(promptsDir, group.slug)
    await fs.mkdir(dir, { recursive: true })
    const generated = []
    for (let index = 0; index < group.prompts.length; index += 1) {
      const prompt = group.prompts[index]
      const id = `${group.slug}-${String(index + 1).padStart(2, '0')}`
      const relativePath = `prompts/${group.slug}/${String(index + 1).padStart(2, '0')}-${prompt.slug}.md`
      await writeText(path.join(root, relativePath), renderExtraMarkdown(group, prompt, index))
      const placeholderNames = prompt.placeholders.map((item) => item.name)
      generated.push({
        id,
        title: prompt.title,
        category: group.name,
        collection: group.collection || 'Quick Prompts',
        source: group.source || 'quick',
        path: relativePath,
        placeholders: placeholderNames,
        ...(prompt.difficulty ? { difficulty: prompt.difficulty } : {}),
        ...(prompt.models ? { models: prompt.models } : {}),
        ...(prompt.modelNote ? { modelNote: prompt.modelNote } : {}),
        ...(prompt.audience ? { audience: prompt.audience } : {}),
        ...(prompt.useCases ? { useCases: prompt.useCases } : {}),
        ...(prompt.outputs ? { outputs: prompt.outputs } : {}),
      })
    }
    await writeText(path.join(dir, 'README.md'), renderCategoryReadme(group, group.prompts))
    for (const entry of generated) {
      if (!existingIds.has(entry.id)) {
        entries.push(entry)
        existingIds.add(entry.id)
      }
    }
  }
  return entries
}

function selectCurated(prompts) {
  const pick = (filter, limit) => {
    const pool = prompts.filter(filter).sort((a, b) => b.quality.score - a.quality.score || a.id.localeCompare(b.id))
    return pool.slice(0, limit).map((prompt) => prompt.id)
  }
  return {
    'start-here': pick((prompt) => prompt.difficulty === 'Starter', 10),
    'deep-work': pick((prompt) => prompt.difficulty === 'Advanced' && ['Research & Analysis', 'Business & Strategy'].includes(prompt.domain), 8),
    'life-admin': pick((prompt) => ['Personal & Everyday', 'Finance & Money', 'People & Learning'].includes(prompt.domain) && prompt.difficulty !== 'Advanced', 8),
    'create-visuals': pick((prompt) => prompt.domain === 'Writing & Communication' && prompt.useCases.includes('Design visuals'), 8),
    'content-engine': pick((prompt) => ['writing', 'marketing', 'social-media-and-creator', 'content-research'].includes(prompt.categorySlug), 8),
    'model-playbooks': pick((prompt) => prompt.categorySlug === 'model-playbooks', 8),
    'developer-playbooks': pick((prompt) => prompt.source === 'role', 8),
  }
}

async function main() {
  const baseEntries = await readJson(catalogPath)
  const entries = await materialiseExtras(baseEntries)
  await writeJson(catalogPath, entries)

  const prompts = []
  for (const entry of entries) {
    const file = path.join(root, entry.path)
    const markdown = await readText(file)
    const parsed = parsePromptMarkdown(markdown)
    prompts.push({
      id: entry.id,
      title: entry.title,
      category: entry.category,
      categorySlug: path.posix.basename(path.posix.dirname(entry.path)),
      collection: entry.collection || 'Research Library',
      path: entry.path,
      source: entry.source || (entry.collection === 'Quick Prompts' ? 'quick' : 'library'),
      domain: '',
      audience: [],
      useCases: [],
      outputs: [],
      difficulty: '',
      timeMinutes: 0,
      qualityChecks: parsed.qualityChecks,
      adaptation: parsed.adaptation,
      bestUsedWhen: parsed.bestUsedWhen,
      purpose: parsed.purpose,
      guideCount: parsed.guideCount,
      legacySyntaxFixed: parsed.usedSingleBrace,
      placeholders: parsed.placeholders,
      prompt: parsed.prompt,
      wordCount: parsed.wordCount,
      related: [],
      ...deriveMetadata(entry, parsed),
    })
  }

  computeRelated(prompts)

  const categoryMap = new Map()
  for (const prompt of prompts) {
    if (!categoryMap.has(prompt.categorySlug)) {
      categoryMap.set(prompt.categorySlug, { slug: prompt.categorySlug, name: prompt.category, domain: prompt.domain, count: 0 })
    }
    categoryMap.get(prompt.categorySlug).count += 1
  }
  const categories = [...categoryMap.values()].sort((a, b) => a.name.localeCompare(b.name))
  const domains = [...new Set(prompts.map((prompt) => prompt.domain))].sort()
  const audiences = [...new Set(prompts.flatMap((prompt) => prompt.audience))].sort()
  const useCases = [...new Set(prompts.flatMap((prompt) => prompt.useCases))].sort()
  const outputs = [...new Set(prompts.flatMap((prompt) => prompt.outputs))].sort()
  const collections = [...new Set(prompts.map((prompt) => prompt.collection))].sort()
  const models = [...new Set(prompts.flatMap((prompt) => prompt.models))].sort()

  const quality = {
    total: prompts.length,
    legacyPlaceholdersFixed: prompts.filter((prompt) => prompt.legacySyntaxFixed).length,
    withQualityChecks: prompts.filter((prompt) => prompt.qualityChecks.length > 0).length,
    withPlaceholderGuide: prompts.filter((prompt) => prompt.guideCount > 0 || prompt.placeholders.length === 0).length,
    scoreDistribution: [0, 1, 2, 3, 4, 5].map((score) => ({
      score,
      count: prompts.filter((prompt) => prompt.quality.score === score).length,
    })),
    averageScore: Number((prompts.reduce((sum, prompt) => sum + prompt.quality.score, 0) / prompts.length).toFixed(2)),
  }

  const catalog = {
    generatedAt: new Date().toISOString(),
    stats: {
      prompts: prompts.length,
      categories: categories.length,
      domains: domains.length,
      audiences: audiences.length,
      useCases: useCases.length,
      quickPrompts: prompts.filter((prompt) => prompt.source === 'quick').length,
      modelPrompts: prompts.filter((prompt) => prompt.source === 'model').length,
      rolePrompts: prompts.filter((prompt) => prompt.source === 'role').length,
      models: models.length,
    },
    categories,
    domains,
    audiences,
    useCases,
    outputs,
    collections,
    models,
    quality,
    curated: selectCurated(prompts),
    prompts,
  }

  await writeJson(webCatalogPath, catalog, false)
  await writeText(path.join(root, 'CATALOG.md'), renderCatalogMd(categories))
  console.log(`Built catalog: ${prompts.length} prompts, ${categories.length} categories, ${catalog.stats.quickPrompts} task prompts, ${catalog.stats.modelPrompts} model playbooks, ${catalog.stats.rolePrompts} role playbooks.`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
