import type { Catalog, Filters, Prompt, Route, SortKey } from '../types'

export const emptyFilters: Filters = {
  q: '',
  domains: [],
  categories: [],
  audiences: [],
  useCases: [],
  outputs: [],
  models: [],
  difficulties: [],
  collections: [],
  favoritesOnly: false,
  sort: 'relevance',
}

export async function loadCatalog(): Promise<Catalog> {
  const url = `${import.meta.env.BASE_URL}data/catalog.json`
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Could not load the prompt catalog (${response.status})`)
  const catalog = (await response.json()) as Catalog
  if (!catalog.prompts?.length) throw new Error('The prompt catalog is empty')
  return catalog
}

export function parseHash(hash = window.location.hash): Route {
  const raw = hash.replace(/^#\/?/, '')
  const [path = '', query = ''] = raw.split('?')
  const segments = path.split('/').filter(Boolean)
  const viewMap: Record<string, Route['view']> = {
    '': 'home',
    browse: 'browse',
    prompt: 'prompt',
    collection: 'collection',
    quality: 'quality',
  }
  const first = segments[0] || ''
  return {
    view: viewMap[first] || 'home',
    id: segments[1] ? decodeURIComponent(segments[1]) : undefined,
    params: new URLSearchParams(query),
  }
}

const listParam = (params: URLSearchParams, key: string) =>
  (params.get(key) || '').split(',').filter(Boolean)

export function filtersFromParams(params: URLSearchParams): Filters {
  const sortParam = params.get('sort') as SortKey | null
  return {
    q: params.get('q') || '',
    domains: listParam(params, 'domain'),
    categories: listParam(params, 'category'),
    audiences: listParam(params, 'audience'),
    useCases: listParam(params, 'use'),
    outputs: listParam(params, 'output'),
    models: listParam(params, 'model'),
    difficulties: listParam(params, 'level'),
    collections: listParam(params, 'collection'),
    favoritesOnly: params.get('fav') === '1',
    sort: sortParam && ['relevance', 'title', 'newest', 'shortest', 'quality'].includes(sortParam)
      ? sortParam
      : 'relevance',
  }
}

export function filtersToParams(filters: Filters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.q.trim()) params.set('q', filters.q.trim())
  const pairs: Array<[string, string[]]> = [
    ['domain', filters.domains],
    ['category', filters.categories],
    ['audience', filters.audiences],
    ['use', filters.useCases],
    ['output', filters.outputs],
    ['model', filters.models],
    ['level', filters.difficulties],
    ['collection', filters.collections],
  ]
  for (const [key, values] of pairs) if (values.length) params.set(key, values.join(','))
  if (filters.favoritesOnly) params.set('fav', '1')
  if (filters.sort !== 'relevance') params.set('sort', filters.sort)
  return params
}

export function routeHash(route: Pick<Route, 'view'> & { id?: string; params?: URLSearchParams }): string {
  const path = route.view === 'home' ? '/' : `/${route.view}${route.id ? `/${encodeURIComponent(route.id)}` : ''}`
  const query = route.params?.toString()
  return `#${path}${query ? `?${query}` : ''}`
}

export function activeFilterCount(filters: Filters): number {
  return (
    filters.domains.length +
    filters.categories.length +
    filters.audiences.length +
    filters.useCases.length +
    filters.outputs.length +
    filters.models.length +
    filters.difficulties.length +
    filters.collections.length +
    (filters.favoritesOnly ? 1 : 0)
  )
}

function scorePrompt(prompt: Prompt, terms: string[]): number {
  const title = prompt.title.toLowerCase()
  const purpose = prompt.purpose.toLowerCase()
  const category = prompt.category.toLowerCase()
  const tags = [...prompt.useCases, ...prompt.audience, ...prompt.outputs, ...prompt.models, prompt.domain].join(' ').toLowerCase()
  const body = prompt.prompt.toLowerCase()
  let score = 0
  for (const term of terms) {
    if (title === term) score += 12
    else if (title.includes(term)) score += 7
    if (category.includes(term)) score += 4
    if (purpose.includes(term)) score += 3
    if (tags.includes(term)) score += 3
    if (body.includes(term)) score += 1
  }
  return score
}

export function filterPrompts(
  prompts: Prompt[],
  filters: Filters,
  favorites: Set<string>,
): Prompt[] {
  const terms = filters.q.toLowerCase().split(/\s+/).filter(Boolean)
  const result = prompts.filter((prompt) => {
    if (filters.domains.length && !filters.domains.includes(prompt.domain)) return false
    if (filters.categories.length && !filters.categories.includes(prompt.categorySlug)) return false
    if (filters.audiences.length && !prompt.audience.some((a) => filters.audiences.includes(a))) return false
    if (filters.useCases.length && !prompt.useCases.some((u) => filters.useCases.includes(u))) return false
    if (filters.outputs.length && !prompt.outputs.some((o) => filters.outputs.includes(o))) return false
    if (filters.models.length && !prompt.models.some((m) => filters.models.includes(m))) return false
    if (filters.difficulties.length && !filters.difficulties.includes(prompt.difficulty)) return false
    if (filters.collections.length && !filters.collections.includes(prompt.collection)) return false
    if (filters.favoritesOnly && !favorites.has(prompt.id)) return false
    if (terms.length) {
      const haystack = `${prompt.title} ${prompt.category} ${prompt.purpose} ${prompt.useCases.join(' ')} ${prompt.audience.join(' ')} ${prompt.outputs.join(' ')} ${prompt.models.join(' ')} ${prompt.modelNote} ${prompt.prompt}`.toLowerCase()
      if (!terms.every((term) => haystack.includes(term))) return false
    }
    return true
  })

  if (filters.sort === 'title') {
    return result.sort((a, b) => a.title.localeCompare(b.title))
  }
  if (filters.sort === 'newest') {
    return result.sort((a, b) => b.id.localeCompare(a.id))
  }
  if (filters.sort === 'shortest') {
    return result.sort((a, b) => a.wordCount - b.wordCount || a.title.localeCompare(b.title))
  }
  if (filters.sort === 'quality') {
    return result.sort((a, b) => b.quality.score - a.quality.score || a.wordCount - b.wordCount)
  }
  if (terms.length) {
    return result.sort((a, b) => scorePrompt(b, terms) - scorePrompt(a, terms) || b.quality.score - a.quality.score)
  }
  return result.sort((a, b) => b.quality.score - a.quality.score || a.title.localeCompare(b.title))
}

export function countBy<T extends string>(prompts: Prompt[], pick: (prompt: Prompt) => T[]): Map<T, number> {
  const counts = new Map<T, number>()
  for (const prompt of prompts) {
    for (const value of pick(prompt)) counts.set(value, (counts.get(value) || 0) + 1)
  }
  return counts
}
