import { useState } from 'react'
import { ArrowRight, BookOpen, Bot, Code2, Compass, Heart, Layers3, Search, ShieldCheck, Sparkles, Users } from 'lucide-react'
import type { Catalog, Prompt } from '../types'
import { formatNumber } from '../lib/prompt'
import { PromptCard } from './PromptCard'
import { Stat } from './Common'

export const collectionInfo: Record<string, { title: string; description: string; icon: typeof Compass }> = {
  'start-here': { title: 'Start here', description: 'Ten versatile prompts that work across roles.', icon: Compass },
  'deep-work': { title: 'Deep research', description: 'Evidence-led prompts for hard decisions.', icon: Layers3 },
  'life-admin': { title: 'Life admin', description: 'Money, career and everyday decisions.', icon: Heart },
  'create-visuals': { title: 'Visual ideas', description: 'Image prompts with art direction built in.', icon: Sparkles },
  'content-engine': { title: 'Content engine', description: 'Write, repurpose and distribute faster.', icon: BookOpen },
  'model-playbooks': { title: 'Model playbooks', description: 'Prompts shaped around what each assistant does well.', icon: Bot },
  'developer-playbooks': { title: 'Developer playbooks', description: 'Role-specific prompts for the people who build and ship software.', icon: Code2 },
}

const roles = ['Founder', 'Developer', 'Marketer', 'Product manager', 'Researcher', 'HR manager', 'Student', 'Content creator']

const modelInitials: Record<string, string> = {
  Claude: 'Cl',
  'ChatGPT / GPT': 'GP',
  Gemini: 'Ge',
  Perplexity: 'Px',
  Grok: 'Gr',
  'DeepSeek / Open models': 'DS',
}

const developerRoles = [
  'Webmaster',
  'Frontend developer',
  'Backend developer',
  'Full-stack developer',
  'Application developer',
  'SEO expert',
  'Content developer',
  'Tester',
  'Automation expert',
  'Flow developer',
  'UX/UI designer',
]

const roleInitials: Record<string, string> = {
  Webmaster: 'WM',
  'Frontend developer': 'FE',
  'Backend developer': 'BE',
  'Full-stack developer': 'FS',
  'Application developer': 'AP',
  'SEO expert': 'SE',
  'Content developer': 'CO',
  Tester: 'QA',
  'Automation expert': 'AU',
  'Flow developer': 'FL',
  'UX/UI designer': 'UX',
}

type Props = {
  catalog: Catalog
  recent: Prompt[]
  favorites: Set<string>
  onSearch: (query: string) => void
  onFilter: (key: 'audience' | 'useCases' | 'models', value: string) => void
  onOpen: (id: string) => void
  onOpenCollection: (key: string) => void
  onQuality: () => void
  onToggleFavorite: (id: string) => void
}

export function HomeView({ catalog, recent, favorites, onSearch, onFilter, onOpen, onOpenCollection, onQuality, onToggleFavorite }: Props) {
  const [query, setQuery] = useState('')
  const byId = new Map(catalog.prompts.map((prompt) => [prompt.id, prompt]))
  const getPrompts = (ids: string[]) => ids.map((id) => byId.get(id)).filter((item): item is Prompt => Boolean(item))
  const newest = catalog.prompts
    .filter((prompt) => prompt.source === 'quick' || prompt.source === 'model' || prompt.source === 'role')
    .slice(-6)
    .reverse()
  const useCaseCounts = new Map<string, number>()
  for (const prompt of catalog.prompts) {
    for (const useCase of prompt.useCases) useCaseCounts.set(useCase, (useCaseCounts.get(useCase) || 0) + 1)
  }
  const popularUseCases = [...useCaseCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8)

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={14} /> {formatNumber(catalog.stats.prompts)} prompts, one search box</span>
          <h1>Find the right prompt.<br /><em>Fill it in. Ship it.</em></h1>
          <p>Browse a curated library of copy-ready AI prompts. Filter by what you do, who you are and which assistant you use, then paste a finished prompt and get to work.</p>
          <form
            className="hero-search"
            onSubmit={(event) => {
              event.preventDefault()
              onSearch(query)
            }}
          >
            <Search size={20} />
            <input
              type="search"
              value={query}
              placeholder="Try 'salary negotiation', 'suspicious message', 'product hero shot'..."
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search prompts"
            />
            <button type="submit" className="primary-button">Search <ArrowRight size={16} /></button>
          </form>
          <div className="hero-examples">
            <span>Popular:</span>
            {['interview', 'research plan', 'LinkedIn', 'refund'].map((term) => (
              <button type="button" key={term} onClick={() => onSearch(term)}>{term}</button>
            ))}
          </div>
        </div>
        <div className="hero-stats">
          <Stat value={formatNumber(catalog.stats.prompts)} label="Prompts" />
          <Stat value={String(catalog.stats.categories)} label="Categories" />
          <Stat value={String(catalog.stats.domains)} label="Domains" />
          <Stat value={String(catalog.stats.useCases)} label="Use cases" />
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <div>
            <span className="section-kicker"><Users size={14} /> Built for your role</span>
            <h2>Start with who you are</h2>
          </div>
          <p>Prompts are tagged with the people who use them most.</p>
        </div>
        <div className="tile-grid">
          {roles.map((role) => (
            <button type="button" className="tile" key={role} onClick={() => onFilter('audience', role)}>
              <span className="tile-icon">{role.slice(0, 1)}</span>
              <strong>{role}</strong>
              <small>Explore prompts</small>
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <div>
            <span className="section-kicker"><Code2 size={14} /> Developer roles</span>
            <h2>Prompts by build role</h2>
          </div>
          <p>Four focused playbooks each for webmasters, frontend, backend, full-stack, application, SEO, content, testing, automation, flow and UX/UI work.</p>
        </div>
        <div className="tile-grid role-tile-grid">
          {developerRoles.map((role) => (
            <button type="button" className="tile" key={role} onClick={() => onFilter('audience', role)}>
              <span className="tile-icon">{roleInitials[role] || role.slice(0, 2)}</span>
              <strong>{role}</strong>
              <small>{catalog.prompts.filter((prompt) => prompt.audience.includes(role)).length} prompts</small>
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <div>
            <span className="section-kicker"><Bot size={14} /> Choose your assistant</span>
            <h2>Prompts tuned to each model</h2>
          </div>
          <p>Short playbooks that lean on the strengths of Claude, GPT, Gemini, Perplexity, Grok and open models.</p>
        </div>
        <div className="tile-grid model-tile-grid">
          {catalog.models.map((model) => (
            <button type="button" className="tile" key={model} onClick={() => onFilter('models', model)}>
              <span className="tile-icon">{modelInitials[model] || model.slice(0, 2)}</span>
              <strong>{model}</strong>
              <small>{catalog.prompts.filter((prompt) => prompt.models.includes(model)).length} prompts</small>
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <div>
            <span className="section-kicker"><Layers3 size={14} /> By job to be done</span>
            <h2>Browse by use case</h2>
          </div>
          <p>Research, write, decide, check, plan and more.</p>
        </div>
        <div className="use-case-row">
          {popularUseCases.map(([useCase, count]) => (
            <button type="button" key={useCase} onClick={() => onFilter('useCases', useCase)}>
              <strong>{useCase}</strong>
              <span>{formatNumber(count)}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <div>
            <span className="section-kicker"><Compass size={14} /> Curated paths</span>
            <h2>Collections to get you moving</h2>
          </div>
        </div>
        <div className="collection-grid">
          {Object.entries(catalog.curated).map(([key, ids]) => {
            const info = collectionInfo[key]
            if (!info) return null
            const Icon = info.icon
            return (
              <button type="button" className="collection-card" key={key} onClick={() => onOpenCollection(key)}>
                <span className="collection-icon"><Icon size={20} /></span>
                <strong>{info.title}</strong>
                <span>{info.description}</span>
                <small>{ids.length} prompts <ArrowRight size={14} /></small>
              </button>
            )
          })}
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <div>
            <span className="section-kicker"><Sparkles size={14} /> Editor's picks</span>
            <h2>Start here</h2>
          </div>
          <p>Six versatile prompts with strong structure and clear output.</p>
        </div>
        <div className="card-grid">
          {getPrompts(catalog.curated['start-here'] || []).slice(0, 6).map((prompt) => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              favorite={favorites.has(prompt.id)}
              onOpen={onOpen}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>

      {recent.length > 0 && (
        <section className="home-section">
          <div className="section-head">
            <div>
              <span className="section-kicker"><Heart size={14} /> Pick up where you left off</span>
              <h2>Recently viewed</h2>
            </div>
          </div>
          <div className="card-grid">
            {recent.slice(0, 4).map((prompt) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                favorite={favorites.has(prompt.id)}
                onOpen={onOpen}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </section>
      )}

      <section className="home-section">
        <div className="section-head">
          <div>
            <span className="section-kicker"><Sparkles size={14} /> Just added</span>
            <h2>New use cases</h2>
          </div>
          <p>Fresh task prompts, model playbooks and role-specific developer workflows.</p>
        </div>
        <div className="card-grid">
          {newest.map((prompt) => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              favorite={favorites.has(prompt.id)}
              onOpen={onOpen}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>

      <section className="quality-banner">
        <div>
          <ShieldCheck size={22} />
          <div>
            <h3>Every prompt has a quality contract</h3>
            <p>Variables, output standards and anti-fabrication rules are checked automatically. See how the library holds up.</p>
          </div>
        </div>
        <button type="button" className="secondary-button" onClick={onQuality}>View quality report <ArrowRight size={15} /></button>
      </section>
    </div>
  )
}
