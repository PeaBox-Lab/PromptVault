import { ArrowUpRight, Clock3, Heart, Sparkles } from 'lucide-react'
import type { Prompt } from '../types'
import { Badge } from './Common'

type Props = {
  prompt: Prompt
  favorite: boolean
  onOpen: (id: string) => void
  onToggleFavorite: (id: string) => void
}

export function PromptCard({ prompt, favorite, onOpen, onToggleFavorite }: Props) {
  return (
    <article className="prompt-card">
      <div className="prompt-card-top">
        <Badge tone="accent">{prompt.category}</Badge>
        {prompt.models.slice(0, 2).map((model) => <Badge tone="model" key={model}>{model}</Badge>)}
        {prompt.source === 'quick' && <Badge tone="warm"><Sparkles size={11} /> New</Badge>}
        <button
          type="button"
          className={`icon-button favorite-button${favorite ? ' active' : ''}`}
          aria-label={favorite ? `Remove ${prompt.title} from saved` : `Save ${prompt.title}`}
          aria-pressed={favorite}
          onClick={() => onToggleFavorite(prompt.id)}
        >
          <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <button type="button" className="prompt-card-main" onClick={() => onOpen(prompt.id)}>
        <h3>{prompt.title}</h3>
        <p>{prompt.purpose || `A copy-ready ${prompt.title.toLowerCase()} template you can fill in and use.`}</p>
      </button>
      <div className="tag-row">
        {prompt.useCases.slice(0, 2).map((useCase) => <span className="mini-tag" key={useCase}>{useCase}</span>)}
        {prompt.audience.slice(0, 1).map((audience) => <span className="mini-tag muted" key={audience}>{audience}</span>)}
      </div>
      <footer className="prompt-card-footer">
        <span className={`difficulty difficulty-${prompt.difficulty.toLowerCase()}`}>{prompt.difficulty}</span>
        <span className="meta-item"><Clock3 size={13} /> {prompt.timeMinutes} min</span>
        <button type="button" className="open-link" onClick={() => onOpen(prompt.id)}>
          Use prompt <ArrowUpRight size={14} />
        </button>
      </footer>
    </article>
  )
}
