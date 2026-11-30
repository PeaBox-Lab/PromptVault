import { ArrowLeft, Check, ExternalLink, ShieldCheck } from 'lucide-react'
import type { Catalog } from '../types'
import { formatNumber } from '../lib/prompt'
import { Stat } from './Common'

type Props = {
  catalog: Catalog
  onBack: () => void
}

export function QualityView({ catalog, onBack }: Props) {
  const maxCount = Math.max(...catalog.quality.scoreDistribution.map((item) => item.count), 1)
  return (
    <div className="quality-page">
      <button type="button" className="back-button" onClick={onBack}><ArrowLeft size={16} /> Back home</button>
      <header className="detail-header">
        <span className="eyebrow"><ShieldCheck size={14} /> library audit</span>
        <h1>Quality report</h1>
        <p>What is checked automatically, what is curated by hand, and where you should still apply judgement.</p>
      </header>

      <div className="stat-strip">
        <Stat value={formatNumber(catalog.quality.total)} label="Prompts checked" />
        <Stat value={formatNumber(catalog.quality.withQualityChecks)} label="With quality checks" />
        <Stat value={formatNumber(catalog.quality.withPlaceholderGuide)} label="With variable guide" />
        <Stat value={String(catalog.quality.averageScore)} label="Average score" />
      </div>

      <div className="detail-info-grid">
        <section className="panel">
          <h2>Structural score distribution</h2>
          <p>Five checks per prompt: purpose, variable guide, quality checklist, output contract and evidence rules.</p>
          <div className="score-chart">
            {catalog.quality.scoreDistribution.map((item) => (
              <div className="score-row" key={item.score}>
                <span>{item.score}/5</span>
                <div className="score-bar"><div style={{ width: `${(item.count / maxCount) * 100}%` }} /></div>
                <strong>{formatNumber(item.count)}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <h2>What we improved</h2>
          <ul className="check-list">
            <li><Check size={14} /> {formatNumber(catalog.quality.legacyPlaceholdersFixed)} legacy single-brace variables normalised to <code>{'{{name}}'}</code></li>
            <li><Check size={14} /> Every prompt gets an interactive input form in the app</li>
            <li><Check size={14} /> All {formatNumber(catalog.quality.total)} prompts indexed for full-text search</li>
            <li><Check size={14} /> {catalog.stats.quickPrompts} new task-focused prompts added for uncovered use cases</li>
            <li><Check size={14} /> {catalog.stats.modelPrompts} model playbooks across {catalog.stats.models} assistant families</li>
            <li><Check size={14} /> {catalog.stats.rolePrompts} role playbooks for 11 developer and delivery roles</li>
            <li><Check size={14} /> Related prompts computed from topic, use case and audience</li>
          </ul>
        </section>

        <section className="panel">
          <h2>How to read the score</h2>
          <p>A high structural score means the prompt is well-specified. It does not mean the output is correct for your situation. The library contains framework templates as well as task-specific prompts; always add your own facts, constraints and evidence.</p>
          <ul className="check-list">
            <li><Check size={14} /> Never paste confidential data without checking your policy</li>
            <li><Check size={14} /> Verify numbers, dates, quotes and legal or medical claims</li>
            <li><Check size={14} /> Use the <code>Not provided</code> convention instead of letting the model invent gaps</li>
          </ul>
        </section>

        <section className="panel">
          <h2>Known limitations</h2>
          <ul className="plain-list">
            <li>Some older prompts share a generic template shape and need more of your context.</li>
            <li>A few titles repeat across categories; the category badge disambiguates them.</li>
            <li>Quality checks are automated structure checks, not independent expert review or model testing.</li>
            <li>Model fit notes describe published capabilities, not head-to-head benchmarks; availability changes between versions and plans.</li>
            <li>Role playbooks are workflow guidance, not tested performance claims for a particular team or toolchain.</li>
            <li>Domain-specific prompts are decision support, not professional advice.</li>
          </ul>
          <a className="source-link" href="https://github.com/PeaBox-Lab/PromptVault/blob/main/docs/PRODUCT_REVIEW.md" target="_blank" rel="noreferrer">
            Read the product and competitor review <ExternalLink size={14} />
          </a>
        </section>
      </div>
    </div>
  )
}
