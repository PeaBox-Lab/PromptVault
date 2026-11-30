export type Quality = {
  hasPurpose: boolean
  hasPlaceholderGuide: boolean
  hasQualityChecks: boolean
  hasOutputSpec: boolean
  hasEvidenceRules: boolean
  legacySyntaxFixed: boolean
  score: number
  maxScore: number
}

export type Placeholder = {
  name: string
  label: string
  description: string
}

export type Prompt = {
  id: string
  title: string
  category: string
  categorySlug: string
  collection: string
  path: string
  source: 'quick' | 'library' | 'model' | 'role'
  domain: string
  audience: string[]
  useCases: string[]
  outputs: string[]
  models: string[]
  modelNote: string
  difficulty: 'Starter' | 'Intermediate' | 'Advanced'
  timeMinutes: number
  purpose: string
  guideCount: number
  legacySyntaxFixed: boolean
  qualityChecks: string[]
  adaptation: string[]
  bestUsedWhen: string[]
  placeholders: Placeholder[]
  prompt: string
  wordCount: number
  related: string[]
  quality: Quality
}

export type Category = {
  slug: string
  name: string
  domain: string
  count: number
}

export type Catalog = {
  generatedAt: string
  stats: {
    prompts: number
    categories: number
    domains: number
    audiences: number
    useCases: number
    quickPrompts: number
    modelPrompts: number
    rolePrompts: number
    models: number
  }
  categories: Category[]
  domains: string[]
  audiences: string[]
  useCases: string[]
  outputs: string[]
  collections: string[]
  models: string[]
  quality: {
    total: number
    legacyPlaceholdersFixed: number
    withQualityChecks: number
    withPlaceholderGuide: number
    scoreDistribution: Array<{ score: number; count: number }>
    averageScore: number
  }
  curated: Record<string, string[]>
  prompts: Prompt[]
}

export type SortKey = 'relevance' | 'title' | 'newest' | 'shortest' | 'quality'

export type Filters = {
  q: string
  domains: string[]
  categories: string[]
  audiences: string[]
  useCases: string[]
  outputs: string[]
  models: string[]
  difficulties: string[]
  collections: string[]
  favoritesOnly: boolean
  sort: SortKey
}

export type View = 'home' | 'browse' | 'prompt' | 'collection' | 'quality'

export type Route = {
  view: View
  id?: string
  params: URLSearchParams
}
