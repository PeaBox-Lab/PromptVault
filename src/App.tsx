import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowLeft, BookOpen, Heart, Menu, Moon, ShieldCheck, Sun, X } from 'lucide-react'
import type { Catalog, Filters, Prompt, Route, View } from './types'
import { activeFilterCount, emptyFilters, filterPrompts, filtersFromParams, filtersToParams, loadCatalog, parseHash, routeHash } from './lib/catalog'
import { formatNumber, readStoredArray, readStoredSet, writeStoredArray } from './lib/prompt'
import { collectionInfo, HomeView } from './components/HomeView'
import { FilterPanel } from './components/FilterPanel'
import { PromptCard } from './components/PromptCard'
import { PromptDetail } from './components/PromptDetail'
import { QualityView } from './components/QualityView'
import { EmptyState } from './components/Common'

// Keep the original keys so existing saved prompts, recents and theme survive the rename.
const FAVORITES_KEY = 'promptvault:favorites'
const RECENT_KEY = 'promptvault:recent'
const THEME_KEY = 'promptvault:theme'

function navigate(view: View, id?: string, params?: URLSearchParams) {
  window.location.hash = routeHash({ view, id, params })
}

export default function App() {
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [error, setError] = useState('')
  const [route, setRoute] = useState<Route>(() => parseHash())
  const [filters, setFilters] = useState<Filters>(() => filtersFromParams(parseHash().params))
  const [favorites, setFavorites] = useState<Set<string>>(() => readStoredSet(FAVORITES_KEY))
  const [recentIds, setRecentIds] = useState<string[]>(() => readStoredArray(RECENT_KEY))
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'))
  const [filterOpen, setFilterOpen] = useState(false)
  const [visibleCount, setVisibleCount] = useState(36)

  useEffect(() => {
    loadCatalog().then(setCatalog).catch((cause: Error) => setError(cause.message))
  }, [])

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash()
      setRoute(next)
      if (next.view === 'browse') setFilters(filtersFromParams(next.params))
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (route.view !== 'browse') return
    const target = routeHash({ view: 'browse', params: filtersToParams(filters) })
    if (window.location.hash !== target) window.history.replaceState(null, '', target)
  }, [filters, route.view])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    writeStoredArray(FAVORITES_KEY, [...favorites])
  }, [favorites])

  useEffect(() => {
    writeStoredArray(RECENT_KEY, recentIds)
  }, [recentIds])

  useEffect(() => {
    setVisibleCount(36)
  }, [filters, route.view, route.id])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFilterOpen(false)
      const target = event.target as HTMLElement
      if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(target.tagName)) {
        event.preventDefault()
        if (route.view !== 'browse') navigate('browse')
        window.setTimeout(() => document.querySelector<HTMLInputElement>('.filter-search input')?.focus(), 50)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [route.view])

  const prompts = catalog?.prompts || []
  const byId = useMemo(() => new Map(prompts.map((prompt) => [prompt.id, prompt])), [prompts])
  const results = useMemo(() => filterPrompts(prompts, filters, favorites), [prompts, filters, favorites])
  const recent = recentIds.map((id) => byId.get(id)).filter((item): item is Prompt => Boolean(item))

  const openPrompt = useCallback((id: string) => {
    setRecentIds((current) => [id, ...current.filter((item) => item !== id)].slice(0, 12))
    navigate('prompt', id)
  }, [])

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const updateFilters = (patch: Partial<Filters>) => setFilters((current) => ({ ...current, ...patch }))

  const openBrowseWith = (patch: Partial<Filters>) => {
    const next = { ...emptyFilters, ...patch }
    setFilters(next)
    navigate('browse', undefined, filtersToParams(next))
  }

  const goHome = () => navigate('home')
  const goBrowse = () => navigate('browse', undefined, filtersToParams(filters))
  const goQuality = () => navigate('quality')

  const activeChips = useMemo(() => {
    const chips: Array<{ label: string; key: keyof Filters; value?: string }> = []
    const groups: Array<[keyof Filters, string]> = [
      ['domains', 'Domain'],
      ['categories', 'Category'],
      ['audiences', 'Audience'],
      ['useCases', 'Use case'],
      ['outputs', 'Output'],
      ['models', 'AI model'],
      ['difficulties', 'Level'],
      ['collections', 'Collection'],
    ]
    for (const [key, label] of groups) {
      for (const value of filters[key] as string[]) chips.push({ label: `${label}: ${value}`, key, value })
    }
    if (filters.q) chips.push({ label: `Search: ${filters.q}`, key: 'q' })
    if (filters.favoritesOnly) chips.push({ label: 'Saved only', key: 'favoritesOnly' })
    return chips
  }, [filters])

  const removeChip = (chip: { key: keyof Filters; value?: string }) => {
    if (chip.key === 'q') updateFilters({ q: '' })
    else if (chip.key === 'favoritesOnly') updateFilters({ favoritesOnly: false })
    else updateFilters({ [chip.key]: (filters[chip.key] as string[]).filter((item) => item !== chip.value) } as Partial<Filters>)
  }

  if (error) {
    return (
      <div className="loading-screen">
        <h1>Something went wrong</h1>
        <p>{error}</p>
        <p>Run <code>npm run prepare-data</code> and start the app with <code>npm run dev</code>.</p>
      </div>
    )
  }

  if (!catalog) {
    return <div className="loading-screen"><div className="loader" /> Building your prompt library...</div>
  }

  const currentPrompt = route.view === 'prompt' && route.id ? byId.get(route.id) : undefined
  const collectionIds = route.view === 'collection' && route.id ? catalog.curated[route.id] || [] : []

  return (
    <div className="app-shell">
      <header className="site-header">
        <button type="button" className="brand" onClick={goHome} aria-label="AI Prompts Library home by Peabox Labs">
          <span className="brand-mark">AI</span>
          <span className="brand-text">
            <strong>AI Prompts Library</strong>
            <small>by Peabox Labs</small>
          </span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          <button type="button" className={route.view === 'home' ? 'active' : ''} onClick={goHome}>Home</button>
          <button type="button" className={route.view === 'browse' ? 'active' : ''} onClick={goBrowse}>Browse</button>
          <button type="button" className={route.view === 'quality' ? 'active' : ''} onClick={goQuality}>Quality</button>
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className={`header-icon${filters.favoritesOnly ? ' active' : ''}`}
            onClick={() => openBrowseWith({ favoritesOnly: true })}
            title="Saved prompts"
            aria-label="Saved prompts"
          >
            <Heart size={18} fill={filters.favoritesOnly ? 'currentColor' : 'none'} />
            {favorites.size > 0 && <span className="count-dot">{favorites.size}</span>}
          </button>
          <button
            type="button"
            className="header-icon"
            onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle colour theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" className="primary-button header-cta" onClick={goBrowse}>Explore prompts</button>
        </div>
      </header>

      <main className="site-main">
        {route.view === 'home' && (
          <HomeView
            catalog={catalog}
            recent={recent}
            favorites={favorites}
            onSearch={(query) => openBrowseWith({ q: query })}
            onFilter={(key, value) => openBrowseWith(
              key === 'audience' ? { audiences: [value] } : key === 'models' ? { models: [value] } : { useCases: [value] },
            )}
            onOpen={openPrompt}
            onOpenCollection={(key) => navigate('collection', key)}
            onQuality={goQuality}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {route.view === 'browse' && (
          <div className="browse-page">
            <div className="browse-heading">
              <div>
                <span className="section-kicker"><BookOpen size={14} /> The library</span>
                <h1>{formatNumber(results.length)} {results.length === 1 ? 'prompt' : 'prompts'}</h1>
              </div>
              <div className="browse-controls">
                <button type="button" className="secondary-button mobile-only" onClick={() => setFilterOpen(true)}>
                  <Menu size={16} /> Filters {activeFilterCount(filters) > 0 && `(${activeFilterCount(filters)})`}
                </button>
                <label className="sort-select">
                  <span>Sort</span>
                  <select value={filters.sort} onChange={(event) => updateFilters({ sort: event.target.value as Filters['sort'] })}>
                    <option value="relevance">Best match</option>
                    <option value="quality">Quality score</option>
                    <option value="title">Title A-Z</option>
                    <option value="newest">Newest first</option>
                    <option value="shortest">Shortest first</option>
                  </select>
                </label>
              </div>
            </div>

            {activeChips.length > 0 && (
              <div className="active-chips">
                {activeChips.map((chip) => (
                  <button type="button" key={`${chip.key}-${chip.value || 'q'}`} onClick={() => removeChip(chip)}>
                    {chip.label} <X size={13} />
                  </button>
                ))}
                <button type="button" className="clear-all" onClick={() => setFilters(emptyFilters)}>Clear all</button>
              </div>
            )}

            <div className="browse-layout">
              <FilterPanel
                catalog={catalog}
                filters={filters}
                onChange={updateFilters}
                onClear={() => setFilters(emptyFilters)}
                favoriteCount={favorites.size}
                open={filterOpen}
                onClose={() => setFilterOpen(false)}
              />
              <div className="browse-results">
                {results.length === 0 ? (
                  <EmptyState
                    title="No prompts match those filters"
                    description="Try removing a filter or searching for a broader term."
                    action={<button type="button" className="primary-button" onClick={() => setFilters(emptyFilters)}>Reset filters</button>}
                  />
                ) : (
                  <>
                    <div className="card-grid">
                      {results.slice(0, visibleCount).map((prompt) => (
                        <PromptCard
                          key={prompt.id}
                          prompt={prompt}
                          favorite={favorites.has(prompt.id)}
                          onOpen={openPrompt}
                          onToggleFavorite={toggleFavorite}
                        />
                      ))}
                    </div>
                    {visibleCount < results.length && (
                      <button type="button" className="load-more" onClick={() => setVisibleCount((current) => current + 36)}>
                        Show more prompts ({formatNumber(results.length - visibleCount)} remaining)
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {route.view === 'prompt' && (
          currentPrompt ? (
            <PromptDetail
              prompt={currentPrompt}
              related={currentPrompt.related.map((id) => byId.get(id)).filter((item): item is Prompt => Boolean(item))}
              favorite={favorites.has(currentPrompt.id)}
              onToggleFavorite={toggleFavorite}
              onBack={goBrowse}
              onOpen={openPrompt}
              onOpenModel={(model) => openBrowseWith({ models: [model] })}
            />
          ) : (
            <EmptyState title="Prompt not found" description="This prompt may have moved. Head back to the library and search again." action={<button type="button" className="primary-button" onClick={goBrowse}>Browse prompts</button>} />
          )
        )}

        {route.view === 'collection' && (
          <div className="collection-page">
            <button type="button" className="back-button" onClick={goHome}><ArrowLeft size={16} /> Back home</button>
            <header className="detail-header">
              <span className="section-kicker"><BookOpen size={14} /> Curated collection</span>
              <h1>{collectionInfo[route.id || '']?.title || 'Collection'}</h1>
              <p>{collectionInfo[route.id || '']?.description || 'A hand-picked set of prompts.'}</p>
            </header>
            <div className="card-grid">
              {collectionIds.map((id) => byId.get(id)).filter((item): item is Prompt => Boolean(item)).map((prompt) => (
                <PromptCard
                  key={prompt.id}
                  prompt={prompt}
                  favorite={favorites.has(prompt.id)}
                  onOpen={openPrompt}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          </div>
        )}

        {route.view === 'quality' && <QualityView catalog={catalog} onBack={goHome} />}
      </main>

      <footer className="site-footer">
        <span>
          AI Prompts Library by <a href="https://peabox.in" target="_blank" rel="noreferrer">Peabox Labs</a> · {formatNumber(catalog.stats.prompts)} prompts · {catalog.stats.categories} categories
        </span>
        <button type="button" onClick={goQuality}><ShieldCheck size={14} /> Quality report</button>
      </footer>
    </div>
  )
}
