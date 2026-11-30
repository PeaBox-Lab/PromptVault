import type { Prompt } from '../types'

export function fillPrompt(prompt: Prompt, values: Record<string, string>): string {
  return prompt.prompt.replace(/\{\{([a-zA-Z][a-zA-Z0-9_]*)\}\}/g, (_match, name: string) => {
    const value = values[name]?.trim()
    return value || 'Not provided'
  })
}

export function countFilled(prompt: Prompt, values: Record<string, string>): number {
  return prompt.placeholders.filter((item) => values[item.name]?.trim()).length
}

export function humanize(name: string): string {
  return name.replace(/[_-]+/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase())
}

export async function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const area = document.createElement('textarea')
  area.value = text
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  document.execCommand('copy')
  area.remove()
}

export function downloadText(filename: string, text: string): void {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}

export function assistantLinks(text: string): Array<{ name: string; url: string; hint: string }> {
  const encoded = encodeURIComponent(text)
  return [
    { name: 'ChatGPT', url: `https://chatgpt.com/?q=${encoded}`, hint: 'Opens with your filled prompt' },
    { name: 'Claude', url: `https://claude.ai/new?q=${encoded}`, hint: 'Opens with your filled prompt' },
    { name: 'Perplexity', url: `https://www.perplexity.ai/?q=${encoded}`, hint: 'Opens with your filled prompt' },
    { name: 'Gemini', url: 'https://gemini.google.com/app', hint: 'Paste from your clipboard' },
  ]
}

const ASSISTANT_BY_MODEL: Record<string, string> = {
  Claude: 'Claude',
  'ChatGPT / GPT': 'ChatGPT',
  Gemini: 'Gemini',
  Perplexity: 'Perplexity',
}

export function preferredAssistant(models: string[]): string | null {
  return models.map((model) => ASSISTANT_BY_MODEL[model]).find(Boolean) || null
}

export function sourceUrl(prompt: Prompt): string {
  return `https://github.com/PeaBox-Lab/PromptVault/blob/main/${prompt.path}`
}

export function readStoredArray(key: string): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : []
  } catch {
    return []
  }
}

export function readStoredSet(key: string): Set<string> {
  return new Set(readStoredArray(key))
}

export function writeStoredArray(key: string, values: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(values))
  } catch {
    // Storage can be unavailable in private browsing; the app still works in memory.
  }
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value)
}
