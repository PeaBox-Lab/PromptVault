import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckSquare,
  Clipboard,
  Download,
  ExternalLink,
  FileText,
  Heart,
  Info,
  Lightbulb,
  Sparkles,
  WandSparkles,
} from 'lucide-react'
import type { Prompt } from '../types'
import { assistantLinks, copyText, countFilled, downloadText, fillPrompt, preferredAssistant, sourceUrl } from '../lib/prompt'
import { Badge } from './Common'

type Props = {
  prompt: Prompt
  related: Prompt[]
  favorite: boolean
  onToggleFavorite: (id: string) => void
  onBack: () => void
  onOpen: (id: string) => void
  onOpenModel: (model: string) => void
}

type Tab = 'use' | 'details' | 'related'

export function PromptDetail({ prompt, related, favorite, onToggleFavorite, onBack, onOpen, onOpenModel }: Props) {
  const [values, setValues] = useState<Record<string, string>>({})
  const [tab, setTab] = useState<Tab>('use')
  const [toast, setToast] = useState('')
  const [showTemplate, setShowTemplate] = useState(false)
  const [edited, setEdited] = useState<string | null>(null)

  useEffect(() => {
    setValues({})
    setTab('use')
    setShowTemplate(false)
    setEdited(null)
    setToast('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [prompt.id])

  useEffect(() => {
    if (!toast) return
    const timeout = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(timeout)
  }, [toast])

  const filled = useMemo(() => fillPrompt(prompt, values), [prompt, values])
  const output = showTemplate ? prompt.prompt : (edited ?? filled)
  const filledCount = countFilled(prompt, values)
  const progress = prompt.placeholders.length ? Math.round((filledCount / prompt.placeholders.length) * 100) : 100
  const preferred = preferredAssistant(prompt.models)
  const links = [...assistantLinks(output)].sort((a, b) => Number(b.name === preferred) - Number(a.name === preferred))

  const handleCopy = async (text: string, message: string) => {
    try {
      await copyText(text)
      setToast(message)
    } catch {
      setToast('Clipboard blocked. Select the text and copy manually.')
    }
  }

  return (
    <div className="detail-page">
      <button type="button" className="back-button" onClick={onBack}>
        <ArrowLeft size={16} /> Back to library
      </button>

      <header className="detail-header">
        <div className="detail-badges">
          <Badge tone="accent">{prompt.category}</Badge>
          <Badge>{prompt.domain}</Badge>
          <Badge tone="success">{prompt.difficulty}</Badge>
          {prompt.models.map((model) => <Badge tone="model" key={model}>{model}</Badge>)}
          {prompt.source === 'quick' && <Badge tone="warm"><Sparkles size={11} /> New</Badge>}
        </div>
        <h1>{prompt.title}</h1>
        <p>{prompt.purpose}</p>
        <div className="detail-meta">
          <span>{prompt.collection}</span>
          <span>{prompt.placeholders.length} variables</span>
          <span>{prompt.wordCount} words</span>
          <span>Quality {prompt.quality.score}/{prompt.quality.maxScore}</span>
          <button
            type="button"
            className={`text-button${favorite ? ' active' : ''}`}
            onClick={() => onToggleFavorite(prompt.id)}
            aria-pressed={favorite}
          >
            <Heart size={15} fill={favorite ? 'currentColor' : 'none'} />
            {favorite ? 'Saved' : 'Save prompt'}
          </button>
        </div>
      </header>

      <nav className="tabs" aria-label="Prompt sections">
        <button type="button" className={tab === 'use' ? 'active' : ''} onClick={() => setTab('use')}>Use this prompt</button>
        <button type="button" className={tab === 'details' ? 'active' : ''} onClick={() => setTab('details')}>Why it works</button>
        <button type="button" className={tab === 'related' ? 'active' : ''} onClick={() => setTab('related')}>Related prompts</button>
      </nav>

      {tab === 'use' && (
        <div className="detail-use-grid">
          <section className="panel inputs-panel">
            <div className="panel-head">
              <div>
                <h2><Lightbulb size={18} /> Fill in your inputs</h2>
                <p>Only fill what you know. Unfilled fields become <code>Not provided</code> so the model does not guess.</p>
              </div>
              <span className="progress-pill">{filledCount}/{prompt.placeholders.length || 0}</span>
            </div>
            <div className="progress-track"><div style={{ width: `${progress}%` }} /></div>
            <div className="field-grid">
              {prompt.placeholders.map((placeholder) => (
                <label className="field" key={placeholder.name}>
                  <span className="field-label">{placeholder.label}</span>
                  <span className="field-hint">{placeholder.description}</span>
                  <textarea
                    rows={2}
                    value={values[placeholder.name] || ''}
                    placeholder="Not provided"
                    onChange={(event) => {
                      setEdited(null)
                      setValues((current) => ({ ...current, [placeholder.name]: event.target.value }))
                    }}
                  />
                </label>
              ))}
              {!prompt.placeholders.length && (
                <p className="muted-copy">This prompt has no variables. Copy it as-is or open it directly in an assistant.</p>
              )}
            </div>
          </section>

          <section className="panel output-panel">
            <div className="panel-head">
              <div>
                <h2><Clipboard size={18} /> Ready to paste</h2>
                <p>{showTemplate ? 'Original template with variables.' : 'Your filled prompt. Edit the text below before copying if needed.'}</p>
              </div>
            </div>
            <div className="output-actions">
              <button type="button" className="primary-button" onClick={() => handleCopy(output, 'Prompt copied to clipboard')}>
                <Check size={16} /> Copy filled prompt
              </button>
              <button type="button" className="secondary-button" onClick={() => { setShowTemplate((value) => !value); setEdited(null) }}>
                <FileText size={15} /> {showTemplate ? 'Show filled' : 'Show template'}
              </button>
              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  downloadText(`${prompt.id}.txt`, output)
                  setToast('Prompt downloaded')
                }}
              >
                <Download size={15} /> Download
              </button>
            </div>
            <textarea
              className="prompt-output"
              aria-label="Filled prompt text"
              value={output}
              onChange={(event) => setEdited(event.target.value)}
              readOnly={showTemplate}
              spellCheck={false}
            />
            <div className="assistant-row">
              <span>Open with</span>
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  title={link.hint}
                  onClick={link.name === 'Gemini' ? () => void handleCopy(output, 'Copied - paste into Gemini') : undefined}
                >
                  {link.name} <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
            <p className="fine-print">Deep links may be blocked by your browser. The prompt is copied first where possible.</p>
          </section>
        </div>
      )}

      {tab === 'details' && (
        <div className="detail-info-grid">
          <section className="panel">
            <h2><Info size={18} /> What this prompt is for</h2>
            <p>{prompt.purpose}</p>
            <h3>Best used when</h3>
            <ul className="check-list">
              {(prompt.bestUsedWhen.length ? prompt.bestUsedWhen : [
                'You need a structured first draft you can refine.',
                'The task is too complex for a one-line instruction.',
              ]).map((item) => <li key={item}><Check size={14} /> {item}</li>)}
            </ul>
          </section>
          {prompt.models.length > 0 && (
            <section className="panel model-fit-panel">
              <h2><WandSparkles size={18} /> Model fit</h2>
              <p><strong>Best with:</strong> {prompt.models.join(', ')}</p>
              {prompt.modelNote && <p>{prompt.modelNote}</p>}
              <p className="fine-print">Capability notes are guidance based on published model features, not benchmark results or head-to-head testing. Model versions, plan access and behaviour change over time, so confirm the result in your own account.</p>
              <div className="model-link-row">
                {prompt.models.map((model) => (
                  <button type="button" key={model} className="secondary-button" onClick={() => onOpenModel(model)}>
                    Browse {model} prompts <ArrowUpRight size={14} />
                  </button>
                ))}
              </div>
            </section>
          )}
          <section className="panel">
            <h2><Lightbulb size={18} /> How to adapt it</h2>
            {prompt.adaptation.length ? (
              <ol className="number-list">
                {prompt.adaptation.map((item) => <li key={item}>{item}</li>)}
              </ol>
            ) : (
              <p>Replace each variable, attach source material where needed, and remove sections that do not apply. For high-stakes work, have a qualified person review the result.</p>
            )}
          </section>
          <section className="panel">
            <h2><CheckSquare size={18} /> Quality checklist</h2>
            <ul className="check-list">
              {prompt.qualityChecks.map((item) => <li key={item}><Check size={14} /> {item}</li>)}
            </ul>
            <h3>Tags</h3>
            <div className="tag-row">
              {prompt.useCases.map((item) => <span className="mini-tag" key={item}>{item}</span>)}
              {prompt.outputs.map((item) => <span className="mini-tag muted" key={item}>{item}</span>)}
            </div>
            <h3>Built for</h3>
            <div className="tag-row">
              {prompt.audience.map((item) => <span className="mini-tag muted" key={item}>{item}</span>)}
            </div>
          </section>
          <section className="panel">
            <h2><FileText size={18} /> Source and review</h2>
            <p>This prompt is stored as Markdown in the open-source library. You can inspect or improve the source directly.</p>
            <a className="source-link" href={sourceUrl(prompt)} target="_blank" rel="noreferrer">
              View Markdown source <ExternalLink size={14} />
            </a>
            <ul className="quality-facts">
              <li><Check size={14} /> Quality checks present</li>
              <li><Check size={14} /> Variables normalised to <code>{'{{name}}'}</code></li>
              {prompt.legacySyntaxFixed && <li><Check size={14} /> Legacy single-brace syntax repaired</li>}
              {prompt.quality.hasOutputSpec && <li><Check size={14} /> Output contract specified</li>}
              {prompt.quality.hasEvidenceRules && <li><Check size={14} /> Anti-fabrication guidance included</li>}
            </ul>
            <p className="fine-print">Automated structural checks only. Always verify important output before using it.</p>
          </section>
        </div>
      )}

      {tab === 'related' && (
        <section className="panel">
          <h2>Related prompts</h2>
          <p>Hand-picked by shared topic, use case and audience.</p>
          <div className="related-grid">
            {related.map((item) => (
              <button type="button" className="related-card" key={item.id} onClick={() => onOpen(item.id)}>
                <span>{item.category}</span>
                <strong>{item.title}</strong>
                <small>{item.useCases[0]}</small>
              </button>
            ))}
          </div>
        </section>
      )}

      {toast && <div className="toast" role="status"><Check size={16} /> {toast}</div>}
    </div>
  )
}
