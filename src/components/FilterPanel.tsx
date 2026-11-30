import { useState } from 'react'
import { ChevronDown, Heart, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react'
import type { Catalog, Filters } from '../types'
import { countBy } from '../lib/catalog'
import { formatNumber } from '../lib/prompt'

type FacetProps = {
  title: string
  items: Array<{ value: string; count: number }>
  selected: string[]
  onToggle: (value: string) => void
  limit?: number
}

function Facet({ title, items, selected, onToggle, limit = 8 }: FacetProps) {
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? items : items.slice(0, limit)
  return (
    <div className="facet">
      <h4>{title}</h4>
      <div className="facet-options">
        {visible.map((item) => (
          <button
            type="button"
            key={item.value}
            className={`facet-option${selected.includes(item.value) ? ' selected' : ''}`}
            aria-pressed={selected.includes(item.value)}
            onClick={() => onToggle(item.value)}
          >
            <span>{item.value}</span>
            <span className="facet-count">{formatNumber(item.count)}</span>
          </button>
        ))}
      </div>
      {items.length > limit && (
        <button type="button" className="facet-more" onClick={() => setExpanded((value) => !value)}>
          {expanded ? 'Show less' : `Show all ${items.length}`}
          <ChevronDown size={14} className={expanded ? 'rotate' : ''} />
        </button>
      )}
    </div>
  )
}

type Props = {
  catalog: Catalog
  filters: Filters
  onChange: (patch: Partial<Filters>) => void
  onClear: () => void
  favoriteCount: number
  open: boolean
  onClose: () => void
}

export function FilterPanel({ catalog, filters, onChange, onClear, favoriteCount, open, onClose }: Props) {
  const prompts = catalog.prompts
  const toggle = (key: keyof Filters, value: string) => {
    const current = filters[key] as string[]
    onChange({ [key]: current.includes(value) ? current.filter((item) => item !== value) : [...current, value] } as Partial<Filters>)
  }

  const domains = countBy(prompts, (prompt) => [prompt.domain])
  const categoryItems = [...countBy(prompts, (prompt) => [prompt.category]).entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([name, count]) => ({
      value: catalog.categories.find((entry) => entry.name === name)?.slug || name,
      count,
    }))

  const toItems = (map: Map<string, number>) => [...map.entries()].map(([value, count]) => ({ value, count }))
  const audiences = toItems(countBy(prompts, (prompt) => prompt.audience))
  const useCases = toItems(countBy(prompts, (prompt) => prompt.useCases))
  const outputs = toItems(countBy(prompts, (prompt) => prompt.outputs))
  const collections = toItems(countBy(prompts, (prompt) => [prompt.collection]))

  return (
    <>
      <div className={`filter-backdrop${open ? ' visible' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`filter-panel${open ? ' open' : ''}`} aria-label="Prompt filters">
        <div className="filter-head">
          <div className="filter-title"><SlidersHorizontal size={18} /> Filters</div>
          <div className="filter-head-actions">
            <button type="button" className="text-button" onClick={onClear} title="Clear all filters">
              <RotateCcw size={14} /> Reset
            </button>
            <button type="button" className="icon-button mobile-only" onClick={onClose} aria-label="Close filters">
              <X size={18} />
            </button>
          </div>
        </div>

        <label className="filter-search">
          <Search size={16} />
          <input
            type="search"
            value={filters.q}
            placeholder="Search prompts, topics, variables..."
            onChange={(event) => onChange({ q: event.target.value })}
          />
        </label>

        <button
          type="button"
          className={`favorite-toggle${filters.favoritesOnly ? ' active' : ''}`}
          onClick={() => onChange({ favoritesOnly: !filters.favoritesOnly })}
          aria-pressed={filters.favoritesOnly}
        >
          <Heart size={16} fill={filters.favoritesOnly ? 'currentColor' : 'none'} />
          <span>Saved prompts</span>
          <span className="facet-count">{favoriteCount}</span>
        </button>

        <Facet
          title="Difficulty"
          items={['Starter', 'Intermediate', 'Advanced'].map((value) => ({
            value,
            count: prompts.filter((prompt) => prompt.difficulty === value).length,
          }))}
          selected={filters.difficulties}
          onToggle={(value) => toggle('difficulties', value)}
          limit={3}
        />
        <Facet
          title="AI model"
          items={catalog.models.map((value) => ({ value, count: prompts.filter((prompt) => prompt.models.includes(value)).length }))}
          selected={filters.models}
          onToggle={(value) => toggle('models', value)}
          limit={6}
        />
        <Facet title="Use case" items={useCases} selected={filters.useCases} onToggle={(value) => toggle('useCases', value)} />
        <Facet title="Audience" items={audiences} selected={filters.audiences} onToggle={(value) => toggle('audiences', value)} />
        <Facet title="Domain" items={toItems(domains)} selected={filters.domains} onToggle={(value) => toggle('domains', value)} limit={8} />
        <Facet title="Category" items={categoryItems} selected={filters.categories} onToggle={(value) => toggle('categories', value)} />
        <Facet title="Output" items={outputs} selected={filters.outputs} onToggle={(value) => toggle('outputs', value)} />
        <Facet title="Collection" items={collections} selected={filters.collections} onToggle={(value) => toggle('collections', value)} limit={4} />
      </aside>
    </>
  )
}
